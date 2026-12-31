// Optional distribution builds (the public GitHub Pages version needs no build).
// Usage: node tools/build.mjs [--single]
//   dist/        hashed WebP images + separated HTML/CSS/JS
//   dist-single/ one offline-playable HTML with everything inlined
import { readFileSync, writeFileSync, mkdirSync, cpSync, rmSync, existsSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';

const single = process.argv.includes('--single');
const manifest = JSON.parse(readFileSync('assets-src/manifest.json', 'utf8'));

// Only files the game actually uses; legacy/unreferenced files never ship.
const DIST_FILES = [
  'index.html', 'README.md', 'README.en.md', 'css/style.css',
  'js/asset-loader.js', 'js/dialogue-generator.js', 'js/game-core.js', 'js/actions.js', 'js/story.js', 'js/round-flow.js',
  'js/i18n/ja-dialogue.js', 'js/i18n/en-dialogue.js', 'js/i18n/ui-text.js',
];

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist/assets', { recursive: true });
for (const f of DIST_FILES) {
  if (!existsSync(f)) throw new Error(`missing required file: ${f}`);
  mkdirSync(join('dist', dirname(f)), { recursive: true });
  cpSync(f, join('dist', f));
}

for (const [name, e] of Object.entries(manifest)) {
  const b64 = readFileSync(e.source, 'utf8').trim();
  const hash = createHash('sha256').update(b64).digest('hex').slice(0, 16);
  if (hash !== e.sha256_16) throw new Error(`hash mismatch for ${name}: manifest ${e.sha256_16} != actual ${hash}`);
  writeFileSync(join('dist', e.output), Buffer.from(b64, 'base64'));
}
// Point dist code at hashed WebP files instead of Base64 sources.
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
  // Inline CSS/JS regardless of cache-busting query parameters (?v=...).
  html = html.replace(/<link rel="stylesheet" href="(css\/[^"?]+)(?:\?[^"]*)?">/,
    (_, href) => `<style>${readFileSync(href, 'utf8')}</style>`);
  html = html.replace(/<script src="(js\/[^"?]+)(?:\?[^"]*)?"><\/script>/g,
    (_, src) => `<script>${readFileSync(src, 'utf8')}</script>`);
  for (const e of Object.values(manifest)) {
    const uri = `data:image/webp;base64,${readFileSync(e.source, 'utf8').trim()}`;
    html = html.split(e.source).join(uri);
  }
  if (/(src|href|data-asset)="(assets-src\/|js\/|css\/)/.test(html)) throw new Error('single build still references external files');
  writeFileSync('dist-single/index.html', html);
  console.log('built dist-single/index.html');
}
