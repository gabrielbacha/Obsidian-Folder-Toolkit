// Record the Folder Toolkit demo clip from the made-up demo vault, in an isolated, hidden Obsidian.
//   OBSIDIAN_EXECUTABLE=/Applications/Obsidian.app/Contents/MacOS/Obsidian npm run demo-clip
// Writes tools/demo-clip/assets/clips/explorer.mp4 and explorer.json (the time of each shot).
// The HyperFrames project in tools/demo-clip places its captions at those marks.
import { launchObsidian } from './obsidian-harness.mjs';
import { DEMO_VAULT } from './demo-vault.mjs';
import { addOverlay, painted, pause, startScreencast } from './screencast.mjs';

// CSS pixels of the window. The film shows it 1920 × 900 under a 180 px caption band,
// so Obsidian's text is 1.5 times its size; recorded at 2× for sharp frames.
const WIDTH = 1280;
const HEIGHT = 600;
const SCALE = 2;
const OUT = 'tools/demo-clip/assets/clips/explorer.mp4';
const EDITED = '03 Reading';
const FOCUSED = '01 Projects';
const ORANGE = '#E67E22'; // slot 7 of the default palette

const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/**
 * The drawn pointer (screencast.mjs's overlay follows it), moved by the clock: a glide lasts `ms`
 * however slowly the page answers, so the pace does not depend on the machine's load.
 * (screencast.mjs's `human` moves in a fixed number of steps and runs slower on a busy machine.)
 */
function pointer(page, start) {
	const at = { ...start };
	const glide = async (x, y, ms) => {
		const from = { ...at };
		const begin = performance.now();
		let t = 0;
		while (t < 1) {
			t = Math.min(1, (performance.now() - begin) / ms);
			const k = ease(t);
			await page.mouse.move(from.x + (x - from.x) * k, from.y + (y - from.y) * k);
			if (t < 1) await pause(12);
		}
		at.x = x;
		at.y = y;
	};
	return {
		at,
		glide,
		/** Glide to the target (its centre, or `offset` from its top left) and click it. */
		async click(locator, { ms = 350, after = 0, offset, button = 'left' } = {}) {
			await locator.waitFor({ state: 'visible' });
			const box = await locator.boundingBox();
			const x = box.x + (offset?.x ?? box.width / 2);
			const y = box.y + (offset?.y ?? box.height / 2);
			await glide(x, y, ms);
			await page.mouse.click(x, y, { button, delay: 60 });
			if (after) await pause(after);
		},
	};
}

// Context menus as DOM menus, so the screencast records them.
const { page, close, errors } = await launchObsidian({ files: DEMO_VAULT, app: { nativeMenus: false } });
try {
	const session = await page.context().newCDPSession(page);
	await session.send('Emulation.setDeviceMetricsOverride', { width: WIDTH, height: HEIGHT, deviceScaleFactor: SCALE, mobile: false });
	// Obsidian opens a modal in the active document; in a hidden window that can be a blank page.
	await page.evaluate(() => {
		window.activeWindow = window;
		window.activeDocument = document;
	});

	// A wide file explorer with a few folders open, and a note open, as in a real vault.
	await page.evaluate(async () => {
		window.app.workspace.leftSplit.expand();
		window.app.workspace.leftSplit.setSize(380);
		const explorer = window.app.workspace.getLeavesOfType('file-explorer')[0];
		window.app.workspace.revealLeaf(explorer);
		const leaf = window.app.workspace.getLeavesOfType('markdown')[0] ?? window.app.workspace.getLeaf(true);
		await leaf.openFile(window.app.vault.getAbstractFileByPath('01 Projects/Kitchen renovation/Budget.md'));
		for (const path of ['01 Projects', '01 Projects/Kitchen renovation', '02 Areas', '03 Reading']) explorer.view.fileItems[path]?.setCollapsed(false);
	});
	await addOverlay(page);
	// The drawn pointer waits over the note, off the explorer, until it opens a menu.
	const you = pointer(page, { x: 900, y: 420 });
	await page.mouse.move(you.at.x, you.at.y);
	await pause(1000);
	await painted(page);

	const row = path => page.locator(`.nav-folder-title[data-path="${path}"]`);
	const menuItem = title => page.locator('.menu .menu-item', { hasText: new RegExp(`^${title}$`, 'u') });
	const rightClick = async locator => {
		await you.click(locator, { offset: { x: 90, y: 13 }, button: 'right', ms: 400 });
		await page.locator('.menu').waitFor({ state: 'visible' });
		await pause(250);
	};

	const film = await startScreencast(session, { width: WIDTH * SCALE, height: HEIGHT * SCALE });
	film.mark('start');
	// 0. The explorer as the seeded settings colour it: tinted rows, rails, a box, coloured names.
	await you.glide(250, 300, 500);
	await pause(1300);

	// 1. Open the appearance editor of a plain folder and give it a colour.
	film.mark('edit');
	await rightClick(row(EDITED));
	await you.click(menuItem('Edit folder appearance…'), { ms: 300, after: 150 });
	const modal = page.locator('.ft-appearance-modal');
	await modal.waitFor({ state: 'visible' });
	await pause(350); // the modal's opening animation, so the swatches stay put
	film.mark('pick');
	const background = modal.locator('.ft-color-card--background');
	await you.click(background.locator(`.ft-swatch[aria-label="${ORANGE}, color 7"]`), { ms: 380, after: 350 });
	film.mark('cascade');
	await you.click(background.locator('.ft-cascade-control'), { ms: 300, after: 450 });
	await you.click(modal.getByRole('button', { name: 'Save', exact: true }), { ms: 320, after: 0 });
	await modal.waitFor({ state: 'detached' });
	await painted(page);
	film.mark('saved');
	await pause(1400);

	// 2. Focus one folder: the explorer shows only that folder, as its root.
	film.mark('focus');
	await rightClick(row(FOCUSED));
	await you.click(menuItem('Focus this folder'), { ms: 300, after: 100 });
	await page.waitForFunction(path => window.app.plugins.getPlugin('folder-toolkit').focusPath === path, FOCUSED);
	await pause(150); // the explorer reconciles on the next frame
	await painted(page);
	film.mark('focused');
	await pause(1700);
	const focusedPath = await page.evaluate(() => window.app.plugins.getPlugin('folder-toolkit').focusPath);
	const visibleWhileFocused = await page.evaluate(() => [...document.querySelectorAll('.nav-files-container .tree-item-self[data-path]')]
		.filter(el => el.offsetParent !== null).map(el => el.dataset.path));

	// 3. Exit focus: the whole vault is back.
	film.mark('exit');
	// The "Focused folder" notice would still be up beside "Folder focus cleared"; dismiss it
	// as a click on it does, so the last shot shows only the notice that matches it.
	await page.evaluate(() => { for (const notice of document.querySelectorAll('.notice')) notice.click(); });
	await rightClick(row(FOCUSED));
	await you.click(menuItem('Exit folder focus'), { ms: 300, after: 100 });
	await page.waitForFunction(() => window.app.plugins.getPlugin('folder-toolkit').focusPath === null);
	await pause(150);
	await painted(page);
	film.mark('restored');
	await pause(1500);
	film.mark('end');

	const clip = await film.stop(OUT);
	console.log(`Wrote ${OUT}: ${clip.duration.toFixed(2)} s`, JSON.stringify(clip.marks));
	const saved = await page.evaluate(path => window.app.plugins.getPlugin('folder-toolkit').settings.appearanceRules[path], EDITED);
	console.log(`Saved appearance of "${EDITED}":`, JSON.stringify(saved));
	console.log('Focused folder path while focused:', focusedPath);
	console.log('Explorer rows visible while focused:', JSON.stringify(visibleWhileFocused));
	console.log('Focus after exit:', await page.evaluate(() => window.app.plugins.getPlugin('folder-toolkit').focusPath));
	if (errors.length) console.log('Renderer errors:', JSON.stringify(errors));
} finally {
	await close();
}
