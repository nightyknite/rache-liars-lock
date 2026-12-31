# RACHE: LIAR'S LOCK — development guide

Shared rules for Muse, ChatGPT/Codex, and human developers. Keep this file current when architecture decisions change.

## Game overview
Browser psychological game. RACHE hides a gold key in her right hand, left hand, or hair; the other spots hold empty/trap. The player reads her mood (careless/guarded/clingy), statements, gaze, and reactions, using feint/ask/provoke/wait/callout, then opens one spot. QUICK PLAY and a 7-day STORY MODE with 4 endings (NORMAL/FRIEND/BAD/TRUE), memory/adaptation, collection, achievements, records. Japanese/English.

## Tech stack
- Vanilla HTML/CSS/JavaScript. No framework, no backend, no build required for the public version.
- GitHub Pages serves the `main` branch root directly. Do not add GitHub Actions deployment.
- Web Audio API synthesizes all BGM/SE; no audio files.
- Saves in localStorage. Never rename save keys, translation keys, image IDs, or ending IDs without a migration.

## Layout
- `index.html` — page structure only; images via `data-asset`, scripts loaded in order.
- `css/style.css` — all styles (single file is fine at current size).
- `js/asset-loader.js` — image loading: fetch Base64 source, cache as Data URI, preload/lazy rules.
- `js/i18n/ja-dialogue.js`, `js/i18n/en-dialogue.js` — dialogue data per language.
- `js/i18n/ui-text.js` — UI strings, language selection, `t()` helper.
- `js/dialogue-generator.js` — template-based line generation (no external service); mixes generated idle/wait lines with handwritten ones, never affects clue truth.
- `js/game-core.js` — SVG parts, DOM refs, state, BALANCE constants, audio, expressions/poses, dialogue view, opening, clues log.
- `js/actions.js` — post-open reveal analysis and player actions.
- `js/story.js` — story text, spot gestures, 7-day scenario, settings, memory, callout, story progress/autosave.
- `js/round-flow.js` — opening a spot, collection/records screens, ending screen, round flow, language toggle.
- `assets-src/<category>/<name>.b64` — one Base64 file per image; the single source of truth for art.
- `assets-src/manifest.json` — image name → source path + hashed output name.
- `tools/balance-sim.mjs`, `tools/balance-test.mjs` — simulation and regression tests sharing production BALANCE.
- `tools/build.mjs` — optional distribution builds (see below).
- `docs/` — BALANCE.md, BUILD.md, README screenshots.

Scripts are classic scripts sharing globals, loaded in the order listed in `index.html`. Do not reorder casually; later files use earlier definitions. ES Modules migration is optional and must be staged with tests.

## Naming
- Files/directories/CSS classes/image names: kebab-case. Variables/functions: camelCase. Constants: UPPER_SNAKE_CASE. HTML IDs: camelCase. Tests: `*.test.js` style where new.
- Booleans: `is`/`has`/`can`/`should` prefixes. Functions: verb phrases.
- Code identifiers in English; dialogue/UI text in ja/en data files.
- Short local variables and established names (e.g. `t()`, `D`) may stay; rename only with a full-reference check and tests.

## Glossary (one English term per concept)
mood 気分 / relationship 関係性 / heartLock 心の錠前 / spot 隠し場所 / clue 手がかり / feint 選ぶふり / ask 質問 / provoke 挑発 / wait 黙って待つ / callout イカサマ指摘 / adaptation 行動への適応 / memory 記憶 / key 鍵 / empty 空 / trap 罠 / round ラウンド / difficulty 難易度 / ending エンディング / honne 本音 (collection).

## State
State lives in globals grouped by concern in `js/game-core.js` (round state, locks/hearts), `js/story.js` (story progress, memory, settings), and save/load code. Rules:
- Hidden spot contents and mood are fixed at round start; never change the answer after the player chooses.
- No forced win/loss correction, no post-choice answer changes.
- Keep game logic separable from DOM where practical so simulation/tests stay UI-free.
- BALANCE in `js/game-core.js` is the single source shared by game and simulation.

## Images
- Add/replace: put Base64 (no data-URI prefix) in `assets-src/<category>/<kebab-name>.b64`, register it in `assets-src/manifest.json` with `sha256_16` = first 16 hex chars of SHA-256 of the Base64 text, and reference the source path from code or `data-asset`.
- No duplicate image data in HTML/JS. One image, one file.
- Expressions/poses/reveals preload (fetch + decode); ending images load lazily only when shown (spoiler care). Title images load first.
- `setAssetImage` always records the latest request; stale async loads never overwrite newer images. On fetch failure the previous image stays and the next request retries. Asset fetches use `cache: "no-cache"` revalidation so replaced art is not served stale.
- `tools/build.mjs` copies only an explicit whitelist of files the game uses.
- Relative paths only, so the GitHub Pages project URL works.

## Audio
Web Audio synthesis in `js/game-core.js`. Keep composition/scheduling/SFX/volume separable when editing; do not change melodies/timbres in refactors.

## Run locally
`python3 -m http.server` in repo root, open `http://localhost:8000/`. (fetch of Base64 assets needs http, not file://.)

## Tests and simulation
- `node tools/balance-test.mjs` — balance regression checks.
- `node tests/asset-loader.test.mjs` — image loading race/failure regression checks.
- `node tools/balance-sim.mjs --help` — full balance measurement (see docs/BALANCE.md).
- After refactors, confirm simulation results are unchanged under the same seed, syntax-check every JS file, and play QUICK + STORY start on PC and phone sizes.

## Optional builds
- `node tools/build.mjs` → `dist/` with hashed WebP images (spoiler-safe filenames).
- `node tools/build.mjs --single` → also `dist-single/index.html`, offline single file.
- `dist/` and `dist-single/` are generated; never commit them.

## Publishing
Push to `main`; GitHub Pages updates automatically. Verify the live page after push (allow a few minutes). Keep button positions/order/base colors stable; conversation choices stay directly above the dialogue window.

## AI development notes
- Check the latest repo state before editing; another AI/developer may have pushed.
- Small, meaningful commits; verify after each stage; do not change rules, balance, dialogue, art, music, UI design, or save format in refactors.
- Record important design decisions in this file or docs/.
