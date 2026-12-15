# Folder Toolkit

Folder Toolkit makes Obsidian's file explorer easier to scan and temporarily simplify. It combines independent folder and note colors, cascading folder styles, subtree borders, permanent hiding, and session-only folder focus.

<div align="center">
  <h3>Made by <a href="https://www.gabrielbacha.com/?utm_source=obsidian_community&amp;utm_medium=referral&amp;utm_campaign=obsidian_assets&amp;utm_content=folder_toolkit_readme_header">Gabriel Bacha</a> at <a href="https://mindfulapps.xyz/?utm_source=obsidian_community&amp;utm_medium=referral&amp;utm_campaign=obsidian_assets&amp;utm_content=folder_toolkit_readme_header">Mindful Apps</a></h3>
  <p>
    <a href="https://mindfulapps.xyz/folder-toolkit/?utm_source=obsidian_community&amp;utm_medium=referral&amp;utm_campaign=obsidian_assets&amp;utm_content=folder_toolkit_readme_header"><strong>Plugin page</strong></a>
    &nbsp;·&nbsp;
    <a href="https://community.obsidian.md/plugins/folder-toolkit"><strong>Obsidian Community</strong></a>
    &nbsp;·&nbsp;
    <a href="https://basestudio.dev/?utm_source=obsidian_community&amp;utm_medium=referral&amp;utm_campaign=obsidian_assets&amp;utm_content=folder_toolkit_readme_header"><strong>BaseStudio</strong></a>
    &nbsp;·&nbsp;
    <a href="https://mindfulapps.xyz/obsidian/?utm_source=obsidian_community&amp;utm_medium=referral&amp;utm_campaign=obsidian_assets&amp;utm_content=folder_toolkit_readme_header"><strong>More Obsidian plugins</strong></a>
    &nbsp;·&nbsp;
    <a href="https://github.com/gabrielbacha/Obsidian-Folder-Toolkit/issues/new?template=feature_request.yml"><strong>Request a feature</strong></a>
  </p>
</div>

## Demo

![Folder Toolkit: a file explorer with colored folders and subtree rails; the appearance editor gives 03 Reading an orange background that reaches its subfolders; Focus this folder shows only 01 Projects in the explorer; Exit folder focus brings the whole vault back](demo.gif)

## Screenshots

![Folder Toolkit file explorer styling with cascading colors, subtree borders, and shading](Screenshot1.png)

## Features

- Independent text, background, and border colors for folders and notes
- Eight one-click folder-row presets, six subfolder presets, and eight file presets with stable sibling-aware palette assignment
- Your own named presets, saved from the appearance editor or the file menu and applied in one click
- Conditional font, background, and border colors plus bold and strikethrough styling by file or folder name, with exact, prefix, suffix, and contains matching
- Per-effect folder cascading with explicit inheritance blockers
- Rounded-box or vertical-rail borders around folder subtrees, with optional shaded interiors
- Alternating active-palette borders for direct subfolders
- Optional colored backgrounds, borders, or both on open note tabs, with a per-item opt-out and a quick on/off command
- A live sample of each name rule while you edit it, and one-click rule duplication
- The same eight switchable palette templates as Bases Visuals, plus custom hex colors and adjustable color strength
- Permanent file and folder hiding with a searchable manager
- A temporary focused-folder view that presents any nested folder as the visible explorer root
- Segment-safe path updates when files and folders are renamed or deleted
- Reattach the appearance of items that were moved outside Obsidian
- Copy the appearance of a file or folder and its contents, and paste it in the same vault or another vault
- Multiple file-explorer panes, desktop, and mobile support
- Efficient differential explorer and tab updates that avoid rewriting unchanged DOM styles

## Usage

Right-click or long-press a file or folder and use the actions in Obsidian's plugin-action group:

- **Edit folder appearance…** or **Edit file appearance…** opens a unified background, border, and text editor with bold, strikethrough, and folder descendant-inheritance controls. New folder treatments start with **Include descendants** off. The folder editor splits presets into two groups that you can combine. **This folder** presets (Grouping folder, Shaded box, Section rail, Minimal label, Highlight, Attention, Muted, and Archived) set only the background, border, and label of the folder row. **Subfolders** presets (Folder only, Inherit colors, Subfolder rails, Shaded rails, Subfolder boxes, and Shaded boxes) set only how that style reaches subfolders and notes. The file editor offers Important, Index note, Tinted, Highlight, Attention, Draft, Done, and Muted presets. Presets sit in a collapsed section below the controls. Each preset button shows a live sample of the item and its contents with that style applied, using the active palette, and its description appears on hover. Palette-based presets pick the first color not already used by a sibling of the same kind. File presets replace the unsaved draft. Each folder preset group replaces only its own settings. All presets remain editable before Save. File borders enclose one explorer row; folder borders and optional shading enclose their subtree. **Clear border** returns to conditional or generated styling, while **No border** explicitly blocks it for that item. Direct subfolders can receive alternating colors from the active palette. Draft changes preview directly in the file explorer; **Save** keeps them and **Cancel** restores the saved rule. While a save is pending, **Close while saving** closes the editor but the already accepted save continues. The Save and Cancel bar stays visible at the bottom of the editor while you scroll.
- In the appearance editor, **Copy** in the bottom bar copies the style shown in the editor and the saved styles of every item inside the folder. **Paste** loads a copied style into the editor of another file or folder, in this vault or in another vault; **Save** keeps it. For a folder, Save also applies the copied styles of items inside to the items with the same relative path. Items that do not exist under the target are skipped. Styles of other items under the target stay unchanged. Palette colors use the palette of the vault where you paste.
- **Appearance** opens a submenu with **Copy appearance**, **Paste appearance**, **Save as preset…**, **Apply preset**, and **Reset to inherited**, so you can do these without opening the editor. Copy and paste work as in the editor; pasting on a folder also applies the copied styles of items inside it. **Reset to inherited** removes the item's own rule; rules of items inside a folder stay. The submenu also has **Show on note tabs** for the item and **Note tab colors** for the whole vault. Where Obsidian's menus have no submenus, the same actions appear in the file menu with an "Appearance:" prefix.
- **Hide file/folder** permanently removes the item from the explorer until hidden items are shown or the path is unhidden.
- **Focus this folder** temporarily hides unrelated branches. Use **Exit folder focus** from a visible folder or the command palette to restore the explorer.

Use **Folder Toolkit: Toggle hidden items** to reveal hidden paths. The settings tab uses Obsidian's own groups and lists, in this order: **Appearance** (color palette and note tab colors), **Presets**, **Name rules**, **Styled items**, **Missing items** (only when there are any), **Hidden items**, **Nested vaults**, and **About**. Presets, name rules, and styled items each show a sample row in their own style. **Styled items** is searchable by path; select a row or its edit button to open the appearance editor. **Hidden items** lists each hidden path with an **Unhide** button.

Set **Open note tabs** to **Colored background**, **Colored border**, or **Colored background and border** to carry each open note's effective cascaded colors into its workspace tab. The tab title uses the note's text color; a note without one takes the tab's border or background color, adjusted to stay readable. The background uses the note's background color. The border uses the note's own border color, or its background color when it has none. Run **Toggle note tab colors** from the command palette, or use **Note tab colors** in the Appearance submenu, to turn tab colors off and back on with the style you used last. To keep one note or every note in a folder off the tabs, clear **Show colors on this note's tab** (or **Show colors on the tabs of notes inside** for a folder) in the appearance editor, or use **Show on note tabs** in the Appearance submenu. The nearest folder that sets this decides for the notes inside it.

**Saved presets:** in the appearance editor, **Save as preset** in the bottom bar saves the style shown there under a name. **Save as preset…** in the Appearance submenu saves an item's saved style. Saved presets appear in a **Saved presets** group in the editor's Presets section, with a live sample, and under **Apply preset** in the Appearance submenu. A saved preset replaces the whole appearance of the item. On a file, subfolder styling and **Include descendants** are left out. Palette colors use the palette of the vault where you apply the preset. Rename or remove presets under **Presets** in settings.

**Row width:** Obsidian 1.15 and later stretch each explorer row across the whole pane. Folder Toolkit paints backgrounds and borders of a row from the row's indent to the right edge, so nested rows line up with their level.

Use **Name rules** in settings to style items by name anywhere in the vault. Each rule appears as a sentence, such as *Folders named exactly “__system”*, with a sample row in its style and the number of items it matches. Drag a rule to reorder it, or select the delete button to remove it after a confirmation. Select a rule, or **Add name rule**, to open the rule editor. In the editor, choose files, folders, or both; match an exact name or a name that starts with, ends with, or contains a pattern; then turn on text color, background color, border, bold, or strikethrough in any combination. Each color has independent palette, custom color, and strength controls. Matching is case-insensitive, and exact or suffix matches work with or without a file extension. Direct item overrides take priority, and the last matching name rule wins independently for text color, background color, border, bold, and strikethrough. Muted text rules for `__system` folders, `__archive` file prefixes, and `_basefiles` folder suffixes are enabled by default. The editor shows a small preview: a sample item named from the pattern, by the rule's target, next to an item that does not match, with only this rule's styles applied. Below it, the editor says how many items in this vault the rule matches. Edits preview in the file explorer while the editor is open; **Save** keeps them, and **Cancel** or closing the editor discards them. A new rule that is closed without saving is removed. The **Rule** group moves the rule up or down, duplicates it right below (after you save or cancel your changes), or deletes it. Run **Open name rules** from the command palette, or assign it a hotkey in Settings → Hotkeys, to jump straight to these rules.

When a file or folder is renamed or moved, saved rules follow the path and open tabs immediately resolve their appearance from the new folder hierarchy.

Every device that runs Folder Toolkit on a synced vault must have this version loaded. An older version on another device removes the rules when the move reaches it, and Sync then copies the settings without them.

Obsidian cannot see a move made outside it, for example in Finder, with git, or by a sync tool. It reports the move as a delete. For this reason, Folder Toolkit keeps the rules of deleted items. In settings, **Missing items** shows how many there are; select **Review…** to see them, grouped by the topmost missing folder. Select **Reattach…**, then pick the item in its new place: the rules of that item and of everything inside it move there. A rule that the new place already has is kept. Select the remove button to discard rules of items that you deleted on purpose. You can also run **Folder Toolkit: Relink missing items** from the command palette. It opens the same list.

Folder focus lasts only for the current Obsidian session. Permanent hiding and appearance settings persist.

### Nested vaults

Nested discovery uses the same configuration-folder name as the outer vault. A nested vault with another configuration-folder name is treated as an ordinary folder; restart after changing the outer configuration-folder setting.

A folder can itself be a vault, for example when one vault holds several others. With **Nested vaults** on (the default), Folder Toolkit finds each nested vault that has its own Folder Toolkit settings and shows its appearance rules, name rules, and palette inside that folder. When you edit an item inside a nested vault, the editor says which vault it saves to, uses that vault's palette, and writes only that item's rule into that vault's settings file. Every other field in the file stays unchanged. If the nested vault does not have Folder Toolkit, the rule is saved in the current vault instead.

- **Vault marker** shows which folders are vaults: a crystal icon before the name, an accent frame around the whole folder, or both (the default). Highlights inside the folder stay inside the frame. A box border set with Folder Toolkit replaces the frame. Every folder that has its own configuration folder gets the marker, even when that vault does not use Folder Toolkit.
- A rule that the current vault saves for an exact path wins over nested rules. A deeper vault wins over an outer one.
- Name rules from a nested vault apply only inside that vault. Hidden paths from a nested vault do not apply.
- A nested vault that is open in another window reloads its settings when this vault writes them. This vault reads nested settings again when its window gets focus, or when you run **Reload appearance from nested vaults**.
- Renaming or moving an item inside a nested vault moves its rules in that vault's settings. Deleting an item leaves the nested settings unchanged. Rules of missing items in a nested vault appear under **Missing items** in that vault's own settings. Obsidian does not update links in the nested vault after a rename made from the outer vault, so rename notes from the vault that owns them.

## For other plugins

Other plugins can read the folder in focus and follow its changes:

```ts
const toolkit = app.plugins.getPlugin('folder-toolkit') as { getFocusedFolder?: () => string | null } | null;
const focused = toolkit?.getFocusedFolder?.() ?? null; // a vault path, or null when no folder is focused
app.workspace.on('folder-toolkit:focus-change', (path: string | null) => { /* ... */ });
```

Better Search uses this for its **Only the folder focused in Folder Toolkit** search toggle.

## Performance

Folder Toolkit updates explorer rows and open-note tabs only when their managed classes or colors actually change. Tab updates are driven by Obsidian workspace and vault events rather than observing every DOM mutation in the workspace, keeping typing and large file explorers responsive.

## Installation

### Community plugins

Install **Folder Toolkit** from **Settings → Community plugins → Browse**.

### Manual installation

Copy `main.js`, `manifest.json`, and `styles.css` into:

```text
<vault>/.obsidian/plugins/folder-toolkit/
```

Reload Obsidian and enable **Folder Toolkit**.

## Privacy

Folder Toolkit works entirely offline. It makes no network requests, collects no telemetry, and never modifies note content or frontmatter. Its stored data contains only vault-relative paths and visual preferences. With **Nested vaults** on, it also reads and writes the Folder Toolkit settings file of vaults that are folders inside the current vault, and nothing else outside the current vault's own settings.

## Development

```bash
npm install
npm run check
```

## License and acknowledgements

Folder Toolkit is MIT licensed. Its independently implemented feature set was inspired by the MIT-licensed File Color and File Hider community plugins.

## Settings safety and verification

**Typography inheritance and schema 7:** the text editor shows the effective Bold and Strikethrough values and their source. Changing either creates an explicit typography override. **Use inherited typography** removes that override while keeping the direct text color and other effects. Existing settings retain their prior appearance when migrated to schema 7. The new inheritance state is versioned so clients that support future-schema refusal cannot silently reinterpret it.

Settings saves use the public `DataAdapter.process` operation. Each save captures its request, merges only the changed known fields, preserves unknown data, and rejects a conflicting edit. A missing settings file is created through a staged candidate and create-only `DataAdapter.copy`. A recovery request is kept after a failure or migration; it contains the original bytes and intended change and is never replayed automatically. A future schema stays read-only. Cross-vault rule moves save and verify the destination before conditionally removing matching source rules; existing destination rules win, and partial moves keep a recovery intent.

Run `npm run check` for units, the root bundle, lint and release identity. The optional native check is `node tests/obsidian-runtime.mjs`, with `OBSIDIAN_EXECUTABLE` and, if needed, `OBSIDIAN_ASAR` set to installed code assets. It creates a new profile and vault, proves their binding and artifact hashes before UI actions, and removes its fixture only after its owned processes stop. Native results cover the reported Obsidian/macOS version; they do not establish physical mobile or arbitrary theme behavior.

Appearance strength defaults have one owner: `src/appearance-tokens.json`. Editor controls import that module. The build generates the matching custom-property header in the required root `styles.css`; the stylesheet body stays authored in that file. Development watch also watches the stylesheet, and unchanged generated headers are not rewritten. Preview and explorer selectors consume those same properties.

## More Obsidian tools by Gabriel Bacha

- **[Better Search](https://mindfulapps.xyz/better-search/?utm_source=obsidian_community&utm_medium=referral&utm_campaign=obsidian_assets&utm_content=folder_toolkit_readme_crosslink)** — VS Code-style typo-tolerant fuzzy search with grouped matches and live preview.
- **[Bases Visuals](https://mindfulapps.xyz/bases-visuals/?utm_source=obsidian_community&utm_medium=referral&utm_campaign=obsidian_assets&utm_content=folder_toolkit_readme_crosslink)** — Notion-style pill colors, conditional formatting, and reusable layouts for Obsidian Bases.
- **[Prose Toolkit](https://mindfulapps.xyz/prose-toolkit/?utm_source=obsidian_community&utm_medium=referral&utm_campaign=obsidian_assets&utm_content=folder_toolkit_readme_crosslink)** — Sentence-level navigation, formatting, and Markdown highlight extraction.
- **[Section Variants](https://mindfulapps.xyz/section-variants/?utm_source=obsidian_community&utm_medium=referral&utm_campaign=obsidian_assets&utm_content=folder_toolkit_readme_crosslink)** — Switch and compare parallel versions of Markdown sections inside one note.
- **[Run in Background](https://mindfulapps.xyz/run-in-background/?utm_source=obsidian_community&utm_medium=referral&utm_campaign=obsidian_assets&utm_content=folder_toolkit_readme_crosslink)** — Keep desktop Obsidian vaults in the background or system tray so Sync continues.
- **[Trash Explorer for Sync](https://mindfulapps.xyz/trash-explorer-for-sync/?utm_source=obsidian_community&utm_medium=referral&utm_campaign=obsidian_assets&utm_content=folder_toolkit_readme_crosslink)** — Search, filter, preview, and restore files deleted through Obsidian Sync.
- **[Lucy Theme](https://mindfulapps.xyz/lucy/?utm_source=obsidian_community&utm_medium=referral&utm_campaign=obsidian_assets&utm_content=folder_toolkit_readme_crosslink)** — Clean, Notion-inspired writing theme for Obsidian, Typora, and Zed.
- **[BaseStudio](https://basestudio.dev/?utm_source=obsidian_community&utm_medium=referral&utm_campaign=obsidian_assets&utm_content=folder_toolkit_readme_crosslink)** — Local database app (tables, boards, calendars, timelines, CLI & MCP) built on Obsidian Bases and plain Markdown.
- **[Skillroom](https://mindfulapps.xyz/skillroom/?utm_source=obsidian_community&utm_medium=referral&utm_campaign=obsidian_assets&utm_content=folder_toolkit_readme_crosslink)** — Free desktop app that switches your Claude Code, Codex and Antigravity skills by task in one click, shows what each skill costs, and can undo any change.

> **Settings links disclosure:** This plugin's Settings tab includes static links to Gabriel Bacha's other Obsidian tools, BaseStudio, and GitHub. No network requests, remote ads, or telemetry are used.

---

<div align="center">
  <h3>Made by <a href="https://www.gabrielbacha.com/?utm_source=obsidian_community&amp;utm_medium=referral&amp;utm_campaign=obsidian_assets&amp;utm_content=folder_toolkit_readme_footer">Gabriel Bacha</a> at <a href="https://mindfulapps.xyz/?utm_source=obsidian_community&amp;utm_medium=referral&amp;utm_campaign=obsidian_assets&amp;utm_content=folder_toolkit_readme_footer">Mindful Apps</a></h3>
  <p>
    <a href="https://mindfulapps.xyz/folder-toolkit/?utm_source=obsidian_community&amp;utm_medium=referral&amp;utm_campaign=obsidian_assets&amp;utm_content=folder_toolkit_readme_footer"><strong>Plugin page</strong></a>
    &nbsp;·&nbsp;
    <a href="https://community.obsidian.md/plugins/folder-toolkit"><strong>Obsidian Community</strong></a>
    &nbsp;·&nbsp;
    <a href="https://basestudio.dev/?utm_source=obsidian_community&amp;utm_medium=referral&amp;utm_campaign=obsidian_assets&amp;utm_content=folder_toolkit_readme_footer"><strong>BaseStudio</strong></a>
    &nbsp;·&nbsp;
    <a href="https://mindfulapps.xyz/obsidian/?utm_source=obsidian_community&amp;utm_medium=referral&amp;utm_campaign=obsidian_assets&amp;utm_content=folder_toolkit_readme_footer"><strong>More Obsidian plugins</strong></a>
    &nbsp;·&nbsp;
    <a href="https://github.com/gabrielbacha/Obsidian-Folder-Toolkit/issues/new?template=feature_request.yml"><strong>Request a feature</strong></a>
  </p>
</div>
