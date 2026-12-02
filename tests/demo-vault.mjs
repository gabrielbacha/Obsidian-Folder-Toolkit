// A made-up personal vault for the demo clip (tests/demo-clip.mjs): a folder tree modelled on
// Obsidian-Plugins-GB/02 Sample Hierarchy, with Folder Toolkit settings seeded as its data.json.
// Every name and note here is invented.

// Obsidian shows the file name as the inline title, so a note starts with its text.
const note = (...lines) => `${lines.join('\n')}\n`;

const preset = slot => ({ kind: 'preset', slot });

/** Folder Toolkit settings (schema 8, `FolderToolkitSettings` in src/types.ts). */
export const DEMO_SETTINGS = {
	schemaVersion: 8,
	paletteTemplateId: 'default',
	tabStyle: 'off',
	tabStyleWhenOn: 'both',
	appearanceRules: {
		// Projects: tinted rows down the whole subtree, a rail along it, and a rail per subfolder.
		'01 Projects': {
			background: { choice: preset(0), cascade: true },
			border: { style: 'rail', color: preset(0), thickness: 'thin', shading: false },
			descendants: { enabled: true, style: 'rail', thickness: 'thin', shading: false },
		},
		// Areas: a rounded box around the subtree, shaded inside.
		'02 Areas': {
			background: { choice: preset(1), cascade: false },
			border: { style: 'box', color: preset(1), thickness: 'thin', shading: true },
		},
		'02 Areas/Finances': {
			text: { color: preset(1), inheritTypography: true, bold: true, strikethrough: false, cascade: false },
		},
		// Reading: plain on purpose; the clip colours it in the appearance editor.
		'03 Reading/Books/Deep Work.md': {
			text: { color: preset(6), inheritTypography: true, bold: false, strikethrough: false, cascade: false },
		},
		'04 Archive': {
			text: { color: { kind: 'custom', hex: '#9A9A9A', strength: 100 }, inheritTypography: true, bold: false, strikethrough: false, cascade: true },
		},
	},
	conditionalFormats: [
		{
			id: 'demo-inbox',
			target: 'file',
			match: 'equals',
			pattern: 'Inbox',
			fontEnabled: true,
			color: preset(7),
			backgroundEnabled: false,
			backgroundColor: preset(7),
			bold: true,
			strikethrough: false,
		},
	],
	savedPresets: [],
	hiddenPaths: [],
	showHiddenItems: false,
	nestedVaults: false,
	vaultMarker: 'off',
};

export const DEMO_VAULT = {
	'Inbox.md': note('- Call the plumber about the kitchen sink', '- Book a long run for Saturday', '- Read chapter 4 of Deep Work'),
	'01 Projects/Kitchen renovation/Budget.md': note('| Item | Estimate |', '|---|---|', '| Cabinets | 4,200 |', '| Worktop | 1,800 |', '| Plumbing | 950 |', '| Lighting | 600 |', '',
		'Keep 10% aside for surprises behind the old units.'),
	'01 Projects/Kitchen renovation/Contractor quotes.md': note('- Three quotes by the end of the month', '- Ask each one for a start date'),
	'01 Projects/Kitchen renovation/Ideas.md': note('Open shelves by the window, a deeper sink, warm under-cabinet light.'),
	'01 Projects/Website redesign/Brief.md': note('One page per service, a shorter contact form, faster images.'),
	'01 Projects/Website redesign/Launch checklist.md': note('- [ ] Redirects', '- [ ] Analytics', '- [ ] Favicon'),
	'01 Projects/Half marathon/Training plan.md': note('Twelve weeks, four runs a week, one long run on Saturday.'),
	'01 Projects/Half marathon/Race day.md': note('Gels at 7 km and 14 km. Start slower than feels right.'),
	'02 Areas/Health/Sleep log.md': note('Lights out by 23:00 on weekdays.'),
	'02 Areas/Health/Workouts.md': note('Strength on Tuesday and Friday.'),
	'02 Areas/Finances/Budget 2027.md': note('Rent, groceries, savings, travel.'),
	'02 Areas/Finances/Taxes.md': note('Collect receipts in one folder through the year.'),
	'02 Areas/Home/Maintenance.md': note('Boiler service in October. Gutters in November.'),
	'03 Reading/Books/Deep Work.md': note('Rules for focused success in a distracted world.'),
	'03 Reading/Books/Atomic Habits.md': note('Small changes, remarkable results.'),
	'03 Reading/Books/The Design of Everyday Things.md': note('Affordances, signifiers, feedback.'),
	'03 Reading/Articles/Slow productivity.md': note('Do fewer things, work at a natural pace.'),
	'04 Archive/2025 Review.md': note('What went well, what to drop, what to keep.'),
	'04 Archive/Old website notes.md': note('Superseded by the redesign brief.'),
	'.obsidian/plugins/folder-toolkit/data.json': `${JSON.stringify(DEMO_SETTINGS, null, '\t')}\n`,
};
