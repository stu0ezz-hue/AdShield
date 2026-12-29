# Architecture

- `src/background.js` enables the rulesets, registers content scripts and injects element-hiding CSS.
- `src/content.js` asks the worker to hide ads in each frame.
- `src/youtube-main.js` removes ad fields from player data.
- `src/youtube-dom.js` skips ads that still play.
- `popup.html`, `src/popup.css` and `src/popup.js` provide the popup.

Paths are relative to `apps/browser-extension`.
