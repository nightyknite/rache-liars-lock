# Build and distribution

Source layout:
- `index.html`, `css/`, `js/` — game code (no embedded images)
- `assets-src/<category>/<name>.b64` — one Base64 file per image (expressions, poses, reveals, endings, title)
- `assets-src/manifest.json` — maps each image to its source and hashed output name

Build:
- `node tools/build.mjs` — writes `dist/` with images decoded to `dist/assets/<hash>.webp` (hashed names avoid spoilers from filenames)
- `node tools/build.mjs --single` — also writes `dist-single/index.html`, a single offline-playable HTML with everything inlined

Deployment: GitHub Actions (`.github/workflows/pages.yml`) builds `dist/` and deploys it to GitHub Pages on every push to `main`. Pages source must be set to "GitHub Actions" in repository settings.

Balance simulation: see `docs/BALANCE.md`. It shares the production `BALANCE` constants.
