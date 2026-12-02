// Screenshots for the Obsidian Community listing, from the made-up listing vault, in an isolated, hidden Obsidian.
//   OBSIDIAN_EXECUTABLE=/Applications/Obsidian.app/Contents/MacOS/Obsidian node tests/listing-screenshots.mjs <out-dir>
// Writes desktop-1..3.png (1200 × 800) and mobile-1..2.png (900 × 1600, Obsidian's own mobile layout).
// Each is captured at 2× and scaled down to the listing's exact size.
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { launchObsidian } from './obsidian-harness.mjs';
import { LISTING_VAULT } from './listing-vault.mjs';

const OUT = process.argv[2];
if (!OUT) throw new Error('Usage: node tests/listing-screenshots.mjs <out-dir>');
mkdirSync(OUT, { recursive: true });

const { page, close } = await launchObsidian({ files: LISTING_VAULT });
try {
	const session = await page.context().newCDPSession(page);
	let size = { width: 1200, height: 800 };
	const setSize = async (width, height) => {
		size = { width, height };
		await session.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 2, mobile: false });
	};
	const shot = async name => {
		await page.mouse.move(size.width - 2, size.height - 2);
		await page.evaluate(() => document.querySelectorAll('.notice').forEach(notice => notice.remove()));
		await page.waitForTimeout(700);
		const file = path.join(OUT, `${name}.png`);
		await page.screenshot({ path: file });
		execFileSync('sips', ['--resampleHeightWidth', String(size.height * (name.startsWith('mobile') ? 2 : 1)), String(size.width * (name.startsWith('mobile') ? 2 : 1)), file], { stdio: 'ignore' });
		console.log('Wrote', file);
	};
	const focusMain = () => page.evaluate(() => {
		window.activeWindow = window;
		window.activeDocument = document;
	});
	const theme = async mode => {
		await page.evaluate(m => app.changeTheme(m), mode);
		await page.waitForTimeout(600);
	};
	const showExplorer = () => page.evaluate(() => {
		app.workspace.leftSplit.expand();
		const explorer = app.workspace.getLeavesOfType('file-explorer')[0];
		if (explorer) app.workspace.revealLeaf(explorer);
	});
	/** Expand exactly `open` in the explorer and collapse every other folder. */
	const expand = async open => {
		await page.evaluate(paths => {
			const items = app.workspace.getLeavesOfType('file-explorer')[0]?.view.fileItems ?? {};
			for (const [itemPath, item] of Object.entries(items)) {
				if (item.collapsed !== undefined && itemPath !== '/') item.setCollapsed(!paths.includes(itemPath));
			}
		}, open);
		await page.waitForTimeout(800);
	};
	/** Open each note in a tab of its own, the last one active. */
	const openNotes = notePaths => page.evaluate(async paths => {
		const [first, ...others] = app.workspace.getLeavesOfType('markdown');
		others.forEach(leaf => leaf.detach());
		let leaf = first ?? app.workspace.getLeaf(false);
		for (const [index, notePath] of paths.entries()) {
			if (index > 0) leaf = app.workspace.getLeaf('tab');
			await leaf.openFile(app.vault.getAbstractFileByPath(notePath));
		}
		app.workspace.setActiveLeaf(leaf, { focus: false });
		document.activeElement?.blur();
	}, notePaths);
	const plugin = 'app.plugins.getPlugin("folder-toolkit")';

	await setSize(1200, 800);
	await focusMain();
	await theme('moonstone');
	await showExplorer();
	await page.evaluate(() => app.workspace.rightSplit.collapse());

	// Desktop 1: cascading colours, a rail down Projects, boxes round Areas and Reading; a note open.
	await openNotes(['10 Projects/Trip to Lisbon/Itinerary.md']);
	await expand(['10 Projects', '10 Projects/Trip to Lisbon', '20 Areas', '20 Areas/Finances', '30 Reading', '30 Reading/Books']);
	await shot('desktop-1');

	// Desktop 2: Focus Mode on one nested project; the explorer starts at that folder.
	await page.evaluate(`${plugin}.focusFolder('10 Projects/Trip to Lisbon')`);
	await page.waitForTimeout(800);
	await expand(['10 Projects', '10 Projects/Trip to Lisbon', '10 Projects/Trip to Lisbon/Bookings', '10 Projects/Trip to Lisbon/Day trips']);
	await shot('desktop-2');
	await page.evaluate(`${plugin}.exitFocus(false)`);
	await page.waitForTimeout(800);

	// Desktop 3: dark mode, note tabs tinted with their folders' colours.
	await theme('obsidian');
	await page.evaluate(`${plugin}.setTabStyle('background')`);
	await openNotes(['10 Projects/Kitchen renovation/Budget.md', '30 Reading/Books/Deep Work.md', '10 Projects/Trip to Lisbon/Itinerary.md']);
	await expand(['10 Projects', '10 Projects/Kitchen renovation', '10 Projects/Trip to Lisbon', '20 Areas', '30 Reading', '30 Reading/Books']);
	await shot('desktop-3');
	await page.evaluate(`${plugin}.setTabStyle('off')`);
	await theme('moonstone');

	// Mobile: Obsidian's own mobile layout at a phone's width.
	await page.evaluate(() => app.emulateMobile(true));
	await page.waitForFunction(() => document.body.classList.contains('is-mobile'), undefined, { timeout: 30000 });
	await setSize(450, 800);
	await page.waitForTimeout(1500);
	await focusMain();
	await theme('moonstone');
	await openNotes(['10 Projects/Trip to Lisbon/Itinerary.md']);
	await showExplorer();
	await page.waitForTimeout(800);

	// Mobile 1: the explorer drawer with coloured folders, rails and boxes, light mode.
	await expand(['10 Projects', '10 Projects/Kitchen renovation']);
	await shot('mobile-1');

	// Mobile 2: Focus Mode on one project, dark mode.
	await theme('obsidian');
	await page.evaluate(`${plugin}.focusFolder('10 Projects/Trip to Lisbon')`);
	await page.waitForTimeout(800);
	await expand(['10 Projects', '10 Projects/Trip to Lisbon', '10 Projects/Trip to Lisbon/Bookings', '10 Projects/Trip to Lisbon/Day trips']);
	await shot('mobile-2');
	await page.evaluate(`${plugin}.exitFocus(false)`);
	await page.evaluate(() => app.emulateMobile(false));
} finally {
	await close();
}
