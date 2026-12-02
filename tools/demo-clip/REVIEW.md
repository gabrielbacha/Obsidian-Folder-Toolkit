# Review: Folder Toolkit demo clip (3 December 2026)

18.2 s, 1920 × 1080, 30 fps, silent. `out/folder-toolkit-demo.mp4` (1.0 MB) and `out/folder-toolkit-demo.gif` (960 × 540, 12 fps, 1.3 MB; copied to the repo root as `demo.gif` for the README). `out/` is not in git.

## How it was made

- `npm run demo-clip` (repo root) started the installed Obsidian hidden, with a throwaway profile and the made-up demo vault (`tests/demo-vault.mjs`), loaded the freshly built plugin (SHA-256 of `main.js`, `manifest.json` and `styles.css` checked against the build), and recorded the window through the DevTools screencast. No visible window, no system pointer, no person.
- Two fixes in `tests/obsidian-harness.mjs` were needed: it wrote the vault settings to `.obsidian/window.app.json`, which Obsidian does not read (now `app.json`, so `nativeMenus: false` takes effect), and it enabled community plugins a second time after the trust button, which loaded Folder Toolkit twice and showed every menu item twice (now only when they are off, as in Better Search's harness). `tests/obsidian-runtime.mjs` still passes with both.
- The recorder printed the final state, so each caption's claim is what the plugin did:
  - `Saved appearance of "03 Reading": {"background":{"choice":{"kind":"preset","slot":6},"cascade":true}}` (orange, include descendants)
  - `Focused folder path while focused: 01 Projects`
  - `Explorer rows visible while focused:` only `01 Projects` and the six rows inside it
  - `Focus after exit: null`

## What was measured

- `hyperframes check --json`: 0 errors. 2 warnings, both accepted as in the Better Search clip: `film_silent` (silent by design: feeds autoplay muted) and `timeline_track_too_dense` (four caption groups in one file).
- Snapshots at every beat (1.2, 2.7, 4.0, 5.3, 7.0, 9.0, 11.0, 12.8, 14.3, 17.7 s) and a 1 fps contact sheet of the rendered MP4: each caption lands with the action it names; no clipped text; the context menus and the appearance editor stay inside the frame.
- 390 px phone width (the beat frames scaled to 390 px): both caption lines are readable, the second line small (about 8.5 px). The folder colors and the hoisted tree read at that width; Obsidian's own text (menu items, row names) does not, so the captions carry the meaning there.
- `npm run check` in the repo root: 207 tests pass, build, lint 0 errors (the 28 warnings are in `scripts/dev-vault.mjs` and `tests/listing-screenshots.mjs`), release 1.10.1 valid.

## What nobody checked

- Nobody watched it at full speed with human eyes.
- How the GIF looks on the Obsidian community listing page (it reads the README; relative image paths already work there for the screenshot).
- The dark theme: the clip shows only the default light theme.

## Commands

```bash
node scripts/build-clip.mjs
npx hyperframes check --json
npx hyperframes render -q delivery --video-frame-format png -o out/folder-toolkit-demo.mp4
ffmpeg -y -i out/folder-toolkit-demo.mp4 -vf "fps=12,scale=960:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=128:stats_mode=diff[p];[b][p]paletteuse=dither=sierra2_4a:diff_mode=rectangle" -loop 0 out/folder-toolkit-demo.gif
cp out/folder-toolkit-demo.gif ../../demo.gif
```

(`npx hyperframes` here means the hyperframes skill's launcher.)
