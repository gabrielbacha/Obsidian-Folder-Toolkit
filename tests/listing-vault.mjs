// A made-up personal vault for the Community listing screenshots (tests/listing-screenshots.mjs):
// a PARA-style folder tree with Folder Toolkit settings seeded as its data.json. Every name and note
// here is invented.

const note = (...lines) => `${lines.join('\n')}\n`;
const preset = slot => ({ kind: 'preset', slot });

/** Folder Toolkit settings (schema 8, `FolderToolkitSettings` in src/types.ts). */
export const LISTING_SETTINGS = {
	schemaVersion: 8,
	paletteTemplateId: 'default',
	tabStyle: 'off',
	tabStyleWhenOn: 'background',
	appearanceRules: {
		// Projects: tinted rows down the whole subtree, a rail along it, and a rail per subfolder.
		'10 Projects': {
			background: { choice: preset(0), cascade: true },
			border: { style: 'rail', color: preset(0), thickness: 'thin', shading: false },
			descendants: { enabled: true, style: 'rail', thickness: 'thin', shading: false },
		},
		'10 Projects/Trip to Lisbon': {
			background: { choice: preset(4), cascade: true },
		},
		// Areas: a rounded, shaded box around the subtree.
		'20 Areas': {
			background: { choice: preset(1), cascade: false },
			border: { style: 'box', color: preset(1), thickness: 'thin', shading: true },
		},
		'20 Areas/Finances': {
			text: { color: preset(1), inheritTypography: true, bold: true, strikethrough: false, cascade: false },
		},
		// Reading: a box of its own colour, tinted inside.
		'30 Reading': {
			background: { choice: preset(2), cascade: true },
			border: { style: 'box', color: preset(2), thickness: 'thin', shading: false },
		},
		'40 Journal': {
			text: { color: preset(5), inheritTypography: true, bold: false, strikethrough: false, cascade: true },
		},
		'90 Archive': {
			text: { color: { kind: 'custom', hex: '#9A9A9A', strength: 100 }, inheritTypography: true, bold: false, strikethrough: false, cascade: true },
		},
	},
	conditionalFormats: [
		{
			id: 'listing-inbox',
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

export const LISTING_VAULT = {
	'Inbox.md': note('- Call the plumber about the kitchen sink', '- Book the long run for Saturday', '- Renew the library card'),
	'10 Projects/Kitchen renovation/Budget.md': note('| Item | Estimate |', '|---|---|', '| Cabinets | 4,200 |', '| Worktop | 1,800 |', '| Plumbing | 950 |', '| Lighting | 600 |', '',
		'Keep 10% aside for surprises behind the old units.'),
	'10 Projects/Kitchen renovation/Contractor quotes.md': note('- Three quotes by the end of the month', '- Ask each one for a start date'),
	'10 Projects/Kitchen renovation/Ideas.md': note('Open shelves by the window, a deeper sink, warm light under the cabinets.'),
	'10 Projects/Trip to Lisbon/Itinerary.md': note(
		'## Day 1 · Alfama',
		'- Morning walk up to the castle',
		'- Lunch near the cathedral',
		'- Sunset at the Graça viewpoint',
		'',
		'## Day 2 · Belém',
		'- Tram 15 from Praça da Figueira',
		'- Monastery and the tower before the crowds',
		'- Custard tarts, obviously',
		'',
		'## Day 3 · Sintra',
		'- Early train from Rossio',
		'- Pena Palace, then the Moorish castle',
		'',
		'## To book',
		'- [x] Flights',
		'- [x] Apartment in Alfama',
		'- [ ] Sintra palace tickets',
		'- [ ] Fado dinner on Friday',
	),
	'10 Projects/Trip to Lisbon/Packing list.md': note('- Walking shoes', '- Light rain jacket', '- Power adapter'),
	'10 Projects/Trip to Lisbon/Restaurants.md': note('Three places for grilled fish, one for petiscos.'),
	'10 Projects/Trip to Lisbon/Trip budget.md': note('Flights 380, apartment 640, food and trains 300.'),
	'10 Projects/Trip to Lisbon/Bookings/Flights.md': note('Outbound Thursday 07:40, back Monday 18:15.'),
	'10 Projects/Trip to Lisbon/Bookings/Apartment.md': note('Check-in from 15:00. Keys in the lockbox.'),
	'10 Projects/Trip to Lisbon/Day trips/Sintra.md': note('Train from Rossio, 40 minutes.'),
	'10 Projects/Trip to Lisbon/Day trips/Cascais.md': note('Coastal train from Cais do Sodré.'),
	'10 Projects/Half marathon/Training plan.md': note('Twelve weeks, four runs a week, one long run on Saturday.'),
	'10 Projects/Half marathon/Race day.md': note('Gels at 7 km and 14 km. Start slower than feels right.'),
	'20 Areas/Health/Sleep log.md': note('Lights out by 23:00 on weekdays.'),
	'20 Areas/Health/Workouts.md': note('Strength on Tuesday and Friday.'),
	'20 Areas/Finances/Budget 2027.md': note('Rent, groceries, savings, travel.'),
	'20 Areas/Finances/Taxes.md': note('Collect receipts in one folder through the year.'),
	'20 Areas/Home/Maintenance.md': note('Boiler service in October. Gutters in November.'),
	'30 Reading/Books/Deep Work.md': note('Rules for focused success in a distracted world.'),
	'30 Reading/Books/Atomic Habits.md': note('Small changes, remarkable results.'),
	'30 Reading/Articles/Slow productivity.md': note('Do fewer things, work at a natural pace.'),
	'40 Journal/2026-11-30.md': note('Long run in the rain. Felt good after 5 km.'),
	'40 Journal/2026-12-01.md': note('Booked the Lisbon apartment.'),
	'40 Journal/2026-12-02.md': note('Second contractor visit.'),
	'90 Archive/2025 Review.md': note('What went well, what to drop, what to keep.'),
	'90 Archive/Old website notes.md': note('Superseded by the new site.'),
	'.obsidian/plugins/folder-toolkit/data.json': `${JSON.stringify(LISTING_SETTINGS, null, '\t')}\n`,
};
