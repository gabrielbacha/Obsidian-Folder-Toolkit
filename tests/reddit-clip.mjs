// Record the Reddit launch clip of Folder Toolkit: focus one folder, hide a folder and a single note,
// then color a folder. Same made-up vault as tests/demo-clip.mjs, with the clutter of a real vault added.
//   OBSIDIAN_EXECUTABLE=/Applications/Obsidian.app/Contents/MacOS/Obsidian npm run reddit-clip
// Writes tools/demo-clip/assets/clips/reddit.mp4 and reddit.json (the time of each shot).
// `node scripts/build-clip.mjs reddit` in tools/demo-clip places the captions at those marks.
import { launchObsidian } from './obsidian-harness.mjs';
import { DEMO_VAULT } from './demo-vault.mjs';
import { addOverlay, painted, pause, startScreencast } from './screencast.mjs';
import { pointer } from './clip-pointer.mjs';

const WIDTH = 1280;
const HEIGHT = 600;
const SCALE = 2;
const OUT = 'tools/demo-clip/assets/clips/reddit.mp4';
const FOCUSED = '01 Projects';
const HIDDEN_FOLDER = 'Attachments';
const HIDDEN_FILE = 'Untitled 1.md';
const EDITED = '03 Reading';
const ORANGE = '#E67E22'; // slot 7 of the default palette

// The clutter most vaults collect at the top level. The images are only names: the explorer lists them.
const CLUTTER = {
	'Attachments/Pasted image 20261104.png': 'not an image',
	'Attachments/Pasted image 20261112.png': 'not an image',
	'Attachments/Scan 0042.pdf': 'not a PDF',
	'Templates/Daily note.md': '## Today\n',
	'Templates/Meeting.md': '## Attendees\n',
	'Untitled.md': '\n',
	'Untitled 1.md': '\n',
};

const { page, close, errors } = await launchObsidian({ files: { ...DEMO_VAULT, ...CLUTTER }, app: { nativeMenus: false } });
try {
	const session = await page.context().newCDPSession(page);
	await session.send('Emulation.setDeviceMetricsOverride', { width: WIDTH, height: HEIGHT, deviceScaleFactor: SCALE, mobile: false });
	await page.evaluate(() => {
		window.activeWindow = window;
		window.activeDocument = document;
	});
	await page.evaluate(async () => {
		window.app.workspace.leftSplit.expand();
		window.app.workspace.leftSplit.setSize(380);
		const explorer = window.app.workspace.getLeavesOfType('file-explorer')[0];
		window.app.workspace.revealLeaf(explorer);
		const leaf = window.app.workspace.getLeavesOfType('markdown')[0] ?? window.app.workspace.getLeaf(true);
		await leaf.openFile(window.app.vault.getAbstractFileByPath('01 Projects/Kitchen renovation/Budget.md'));
		for (const path of ['01 Projects/Kitchen renovation', '01 Projects/Website redesign']) explorer.view.fileItems[path]?.setCollapsed(true);
		for (const path of ['01 Projects', '03 Reading', 'Attachments']) explorer.view.fileItems[path]?.setCollapsed(false);
	});
	await addOverlay(page);
	const you = pointer(page, { x: 900, y: 420 });
	await page.mouse.move(you.at.x, you.at.y);
	await pause(1000);
	await painted(page);

	const folderRow = path => page.locator(`.nav-folder-title[data-path="${path}"]`);
	const fileRow = path => page.locator(`.nav-file-title[data-path="${path}"]`);
	const menuItem = title => page.locator('.menu .menu-item', { hasText: new RegExp(`^${title}$`, 'u') });
	const rightClick = async locator => {
		await you.click(locator, { offset: { x: 90, y: 13 }, button: 'right', ms: 400 });
		await page.locator('.menu').waitFor({ state: 'visible' });
		await pause(250);
	};
	const dismissNotices = () => page.evaluate(() => { for (const notice of document.querySelectorAll('.notice')) notice.click(); });

	const film = await startScreencast(session, { width: WIDTH * SCALE, height: HEIGHT * SCALE });
	film.mark('start');
	// 0. A long explorer: colored projects and areas, then the attachments, templates and untitled notes.
	await you.glide(250, 330, 500);
	await pause(1100);

	// 1. Focus one folder: everything else leaves the explorer.
	film.mark('focus');
	await rightClick(folderRow(FOCUSED));
	await you.click(menuItem('Focus this folder'), { ms: 300, after: 100 });
	await page.waitForFunction(path => window.app.plugins.getPlugin('folder-toolkit').focusPath === path, FOCUSED);
	await pause(150);
	await painted(page);
	film.mark('focused');
	await pause(1600);
	const visibleWhileFocused = await page.evaluate(() => [...document.querySelectorAll('.nav-files-container .tree-item-self[data-path]')]
		.filter(el => el.offsetParent !== null).map(el => el.dataset.path));

	// 2. Exit focus: the whole vault is back.
	film.mark('exit');
	await dismissNotices();
	await rightClick(folderRow(FOCUSED));
	await you.click(menuItem('Exit folder focus'), { ms: 300, after: 100 });
	await page.waitForFunction(() => window.app.plugins.getPlugin('folder-toolkit').focusPath === null);
	await pause(150);
	await painted(page);
	film.mark('restored');
	await pause(900);

	// 3. Hide a folder you never open, then a single note.
	film.mark('hide');
	await dismissNotices();
	await rightClick(folderRow(HIDDEN_FOLDER));
	await you.click(menuItem('Hide folder'), { ms: 300, after: 100 });
	await page.waitForFunction(path => window.app.plugins.getPlugin('folder-toolkit').settings.hiddenPaths.includes(path), HIDDEN_FOLDER);
	await pause(150);
	await painted(page);
	film.mark('hidFolder');
	// Off the explorer, so Obsidian's folder tooltip does not open under the pointer.
	await you.glide(560, you.at.y, 250);
	await pause(650);
	await rightClick(fileRow(HIDDEN_FILE));
	await you.click(menuItem('Hide file'), { ms: 300, after: 100 });
	await page.waitForFunction(path => window.app.plugins.getPlugin('folder-toolkit').settings.hiddenPaths.includes(path), HIDDEN_FILE);
	await pause(150);
	await painted(page);
	film.mark('hidFile');
	await you.glide(560, you.at.y, 250);
	await pause(850);

	// 4. Give a plain folder a color that reaches its subfolders.
	film.mark('edit');
	await dismissNotices();
	await rightClick(folderRow(EDITED));
	await you.click(menuItem('Edit folder appearance…'), { ms: 300, after: 150 });
	const modal = page.locator('.ft-appearance-modal');
	await modal.waitFor({ state: 'visible' });
	await pause(350);
	film.mark('pick');
	const background = modal.locator('.ft-color-card--background');
	await you.click(background.locator(`.ft-swatch[aria-label="${ORANGE}, color 7"]`), { ms: 380, after: 300 });
	await you.click(background.locator('.ft-cascade-control'), { ms: 300, after: 400 });
	await you.click(modal.getByRole('button', { name: 'Save', exact: true }), { ms: 320, after: 0 });
	await modal.waitFor({ state: 'detached' });
	await painted(page);
	film.mark('saved');
	await pause(1500);
	film.mark('end');

	const clip = await film.stop(OUT);
	console.log(`Wrote ${OUT}: ${clip.duration.toFixed(2)} s`, JSON.stringify(clip.marks));
	console.log('Explorer rows visible while focused:', JSON.stringify(visibleWhileFocused));
	console.log('Hidden paths:', JSON.stringify(await page.evaluate(() => window.app.plugins.getPlugin('folder-toolkit').settings.hiddenPaths)));
	console.log(`Saved appearance of "${EDITED}":`, JSON.stringify(await page.evaluate(path => window.app.plugins.getPlugin('folder-toolkit').settings.appearanceRules[path], EDITED)));
	if (errors.length) console.log('Renderer errors:', JSON.stringify(errors));
} finally {
	await close();
}
