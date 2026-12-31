// Build dist/ for GitHub Pages: decode assets-src/**/*.b64 to hashed WebP files.
// Usage: node tools/build.mjs [--single]  (--single also emits dist-single/index.html with everything inlined)
import { readFileSync, writeFileSync, mkdirSync, cpSync, rmSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

const single = process.argv.includes('--single');
const manifest = JSON.parse(readFileSync('assets-src/manifest.json', 'utf8'));

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist/assets', { recursive: true });
for (const f of ['index.html', 'README.md', 'README.en.md']) if (existsSync(f)) cpSync(f, join('dist', f));
for (const d of ['css', 'js', 'docs']) if (existsSync(d)) cpSync(d, join('dist', d), { recursive: true });

for (const [name, e] of Object.entries(manifest)) {
  const b64 = readFileSync(e.source, 'utf8').trim();
  const hash = createHash('sha256').update(b64).digest('hex').slice(0, 16);
  if (hash !== e.sha256_16) throw new Error(`hash mismatch for ${name}: manifest ${e.sha256_16} != actual ${hash}`);
  writeFileSync(join('dist', e.output), Buffer.from(b64, 'base64'));
}
// Point dist code at hashed WebP files instead of Base64 sources.
import { readdirSync, statSync } from 'node:fs';
function rewrite(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) rewrite(p);
    else if (/\.(html|js|css)$/.test(f)) {
      let t = readFileSync(p, 'utf8');
      for (const e of Object.values(manifest)) t = t.split(e.source).join(e.output);
      writeFileSync(p, t);
    }
  }
}
rewrite('dist');
console.log(`built dist/ with ${Object.keys(manifest).length} images`);

if (single) {
  rmSync('dist-single', { recursive: true, force: true });
  mkdirSync('dist-single', { recursive: true });
  let html = readFileSync('index.html', 'utf8');
  html = html.replace('<link rel="stylesheet" href="css/style.css">',
    () => `<style>${readFileSync('css/style.css', 'utf8')}</style>`);
  html = html.replace(/<script src="(js\/[^"]+)"><\/script>/g,
    (_, src) => `<script>${readFileSync(src, 'utf8')}</script>`);
  for (const e of Object.values(manifest)) {
    const uri = `data:image/webp;base64,${readFileSync(e.source, 'utf8').trim()}`;
    html = html.split(e.source).join(uri);
  }
  writeFileSync('dist-single/index.html', html);
  console.log('built dist-single/index.html');
}
