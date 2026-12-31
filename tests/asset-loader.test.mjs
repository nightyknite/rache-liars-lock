// Regression tests for js/asset-loader.js async races and failure handling.
// Run: node tests/asset-loader.test.mjs
import fs from 'node:fs';
import assert from 'node:assert';
import vm from 'node:vm';

const code = fs.readFileSync(new URL('../js/asset-loader.js', import.meta.url), 'utf8');

function makeEnv(fetchImpl) {
  const sandbox = {
    console, Promise,
    document: { addEventListener(){}, querySelectorAll(){ return []; } },
    Image: class { set src(v){ this._src = v; } decode(){ return Promise.resolve(); } },
    fetch: fetchImpl,
  };
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox);
  return sandbox;
}
function makeImg() {
  return { dataset: {}, _src: 'initial',
    getAttribute(k){ return k === 'src' ? this._src : null; },
    set src(v){ this._src = v; }, get src(){ return this._src; } };
}
const tick = () => new Promise(r => setTimeout(r, 0));
let passed = 0;
async function check(name, fn){ await fn(); passed++; console.log('ok -', name); }

// Delayed fetch whose resolution order we control.
function controlledFetch() {
  const pending = {};
  const fetch = (path) => new Promise((resolve, reject) => { pending[path] = { resolve, reject }; });
  const respond = (path, b64) => pending[path].resolve({ ok: true, text: async () => b64 });
  const fail = (path) => pending[path].reject(new Error('network'));
  return { fetch, respond, fail };
}

await check('uncached -> cached: late uncached does not overwrite cached', async () => {
  const { fetch, respond } = controlledFetch();
  const env = makeEnv(fetch);
  env.assetCache['b.b64'] = 'data:image/webp;base64,BBB';
  const img = makeImg();
  env.setAssetImage(img, 'a.b64');
  env.setAssetImage(img, 'b.b64');
  assert.equal(img.src, 'data:image/webp;base64,BBB');
  respond('a.b64', 'AAA');
  await tick(); await tick();
  assert.equal(img.src, 'data:image/webp;base64,BBB');
});

await check('uncached -> uncached: only latest wins, even if it resolves first', async () => {
  const { fetch, respond } = controlledFetch();
  const env = makeEnv(fetch);
  const img = makeImg();
  env.setAssetImage(img, 'a.b64');
  env.setAssetImage(img, 'b.b64');
  respond('b.b64', 'BBB');
  await tick(); await tick();
  assert.equal(img.src, 'data:image/webp;base64,BBB');
  respond('a.b64', 'AAA');
  await tick(); await tick();
  assert.equal(img.src, 'data:image/webp;base64,BBB');
});

await check('rapid repeated switching (blink/glance style) ends on latest', async () => {
  const { fetch, respond } = controlledFetch();
  const env = makeEnv(fetch);
  const img = makeImg();
  for (const p of ['a.b64','b.b64','a.b64','c.b64','b.b64']) env.setAssetImage(img, p);
  respond('c.b64', 'CCC'); respond('a.b64', 'AAA'); respond('b.b64', 'BBB');
  await tick(); await tick(); await tick();
  assert.equal(img.src, 'data:image/webp;base64,BBB');
});

await check('fetch failure keeps previous image and allows retry', async () => {
  const { fetch, respond, fail } = controlledFetch();
  const env = makeEnv(fetch);
  const img = makeImg();
  img.src = 'data:image/webp;base64,OLD';
  env.setAssetImage(img, 'a.b64');
  fail('a.b64');
  await tick(); await tick();
  assert.equal(img.src, 'data:image/webp;base64,OLD');
  assert.equal(env.assetCache['a.b64'], undefined);
  env.setAssetImage(img, 'a.b64');
  respond('a.b64', 'AAA');
  await tick(); await tick();
  assert.equal(img.src, 'data:image/webp;base64,AAA');
});

console.log(`${passed} asset-loader checks passed.`);
