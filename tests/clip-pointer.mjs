// The drawn pointer for the demo recorders (tests/demo-clip.mjs, tests/reddit-clip.mjs).
import { pause } from './screencast.mjs';

const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/**
 * The drawn pointer (screencast.mjs's overlay follows it), moved by the clock: a glide lasts `ms`
 * however slowly the page answers, so the pace does not depend on the machine's load.
 * (screencast.mjs's `human` moves in a fixed number of steps and runs slower on a busy machine.)
 */
export function pointer(page, start) {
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
