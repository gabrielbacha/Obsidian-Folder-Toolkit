# Spec: Folder Toolkit demo clip (~18 s, silent)

## Strategy

- **Reader:** an Obsidian user who scrolls past a README, a forum showcase thread, r/ObsidianMD or X, usually with the sound off.
- **Problem:** a large vault's file explorer is one grey list: hard to scan, and hard to narrow to the one project you work on.
- **Lead proof:** a folder gets its color from the appearance editor in three clicks, and "Focus this folder" turns the explorer into that one folder.
- **One action:** install Folder Toolkit from Community plugins (end card: `mindfulapps.xyz/folder-toolkit`, checked: HTTP 200 on 3 December 2026).
- **Uses:** README top GIF, forum showcase, native video on Reddit and X, newsletter pitches.

## Beat sheet

Times come from the recorder's marks (`assets/clips/explorer.json`); `scripts/build-clip.mjs` places the captions at them.

| Mark | Picture (real recording) | Caption / second line (lands at) |
|---|---|---|
| `start` → `edit` | The explorer as the seeded settings color it: tinted 01 Projects with rails per subfolder, a shaded box around 02 Areas, blue Finances, grey 04 Archive, red Inbox | Folder Toolkit for Obsidian / Colored folders, rails and boxes in the file explorer (0.5 s) |
| `edit` → `focus` | Right-click 03 Reading, "Edit folder appearance…"; orange background swatch, "Include descendants", Save; 03 Reading and its subfolders turn orange | Give any folder a color / Pick a swatch, include descendants, save (`pick`) |
| `focus` → `exit` | Right-click 01 Projects, "Focus this folder"; the explorer shows only 01 Projects and its contents | Focus one folder / The explorer shows only "01 Projects" (`focused`) |
| `exit` → `end` | Right-click 01 Projects, "Exit folder focus"; the whole tree is back, Obsidian's "Folder focus cleared." notice | Exit folder focus / The whole vault is back (`restored`) |
| end card, 3.2 s | `#f6f6f4` ground | Folder Toolkit / Free in Obsidian's Community plugins / mindfulapps.xyz/folder-toolkit |

## Look

- 1920 × 1080, 30 fps. Caption band `#161616`, 180 px, at the top; the recording fills the 1920 × 900 below it (window 1280 × 600 CSS px, recorded at 2×, so Obsidian's text shows at 1.5×). The file explorer is 380 CSS px wide.
- Inter Variable: main line 700, 64 px, `#f4f4f4`; second line 500, 42 px, `#c4b9ff`. Accent `#7f6df2` (Obsidian's default accent, the editor's Save button) only on the end card's link. Same look as the Better Search clip, so the series reads as one.
- Default Obsidian light theme, the made-up demo vault (`tests/demo-vault.mjs`, with Folder Toolkit's `data.json`, schema 8, default palette). The pointer is drawn by `tests/screencast.mjs`'s overlay; nothing else is drawn over the app.

## Rules

- Every caption describes what the recording shows at that moment. No claim the clip does not show (no hiding, presets, tab colors or name rules).
- Context menus are DOM menus (`nativeMenus: false` in the vault's `app.json`), so the screencast records them.
- At the exit beat the recorder dismisses the earlier "Focused folder: 01 Projects…" notice (as a click on it does), so the last shot does not show a notice that contradicts it. Notices sit top right, over the note, never over the explorer.

## Rebuild

```bash
OBSIDIAN_EXECUTABLE=/Applications/Obsidian.app/Contents/MacOS/Obsidian npm run demo-clip   # repo root: new recording
node scripts/build-clip.mjs                                                                  # here: captions at the new marks
```

Then check, render to `out/folder-toolkit-demo.mp4` and make the GIF (commands in `REVIEW.md`). A new recording runs 15–16 s on a quiet machine; the recorder's pointer moves by the clock, but Obsidian's own waits (menus, the modal) take longer under load.
