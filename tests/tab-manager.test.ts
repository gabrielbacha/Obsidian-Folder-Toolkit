import type { App, WorkspaceLeaf } from 'obsidian';
import { describe, expect, it, vi } from 'vitest';
import { TabManager, tabAccents, tabTitleColor, tabVisibility } from '../src/tab-manager';
import { adjustForContrast } from '../src/colors';
import type { FolderToolkitSettings } from '../src/types';

function settings(mode: 'off' | 'background' | 'border' | 'both'): FolderToolkitSettings {
	return {
		schemaVersion: 1,
		paletteTemplateId: 'default',
		tabStyle: mode,
		tabStyleWhenOn: 'both',
		savedPresets: [],
		appearanceRules: {
			A: { text: { color: { kind: 'preset', slot: 0 }, bold: false, strikethrough: false, cascade: true } },
			B: { background: { choice: { kind: 'preset', slot: 1 }, cascade: true } },
			C: {
				text: { color: { kind: 'preset', slot: 2 }, bold: false, strikethrough: false, cascade: true },
				background: { choice: { kind: 'preset', slot: 3 }, cascade: true },
			},
		},
		conditionalFormats: [],
		hiddenPaths: [],
		showHiddenItems: false,
		nestedVaults: false,
		vaultMarker: 'off',
	};
}

function createLeaf(containerEl: HTMLElement, path: string): WorkspaceLeaf {
	return {
		view: { containerEl },
		getViewState: () => ({ type: 'markdown', state: { file: path } }),
	} as unknown as WorkspaceLeaf;
}

function singleTab(path: string): { workspace: HTMLElement; header: HTMLElement; leaf: WorkspaceLeaf } {
	const workspace = document.createElement('div');
	const tabs = document.createElement('div');
	tabs.className = 'workspace-tabs';
	const header = document.createElement('div');
	header.className = 'workspace-tab-header';
	const leafElement = document.createElement('div');
	leafElement.className = 'workspace-leaf';
	const content = document.createElement('div');
	leafElement.append(content);
	tabs.append(header, leafElement);
	workspace.append(tabs);
	return { workspace, header, leaf: createLeaf(content, path) };
}

function watchDomWrites() {
	return {
		addClass: vi.spyOn(DOMTokenList.prototype, 'add'),
		removeClass: vi.spyOn(DOMTokenList.prototype, 'remove'),
		setStyle: vi.spyOn(CSSStyleDeclaration.prototype, 'setProperty'),
		removeStyle: vi.spyOn(CSSStyleDeclaration.prototype, 'removeProperty'),
	};
}

function restoreDomWriteSpies(spies: ReturnType<typeof watchDomWrites>): void {
	for (const spy of Object.values(spies)) spy.mockRestore();
}

describe('open note tabs', () => {
	it('resolves text and background as independent channels', () => {
		expect(tabAccents('A/note.md', settings('background'))).toEqual({ text: '#12856E', textDark: '#16A085', textStrength: null, background: null, backgroundStrength: null, border: null, borderStrength: null });
		expect(tabAccents('B/note.md', settings('background'))).toEqual({ text: null, textDark: null, textStrength: null, background: '#3498DB', backgroundStrength: null, border: null, borderStrength: null });
		expect(tabAccents('C/note.md', settings('background'))).toEqual({ text: '#8E44AD', textDark: '#AA73C2', textStrength: null, background: '#2C3E50', backgroundStrength: null, border: null, borderStrength: null });
		expect(tabAccents('Other.md', settings('background'))).toEqual({ text: null, textDark: null, textStrength: null, background: null, backgroundStrength: null, border: null, borderStrength: null });
	});

	it('hides tab colors where the nearest rule says so', () => {
		const current = settings('both');
		current.appearanceRules.B = { ...current.appearanceRules.B, tabs: false };
		current.appearanceRules['B/Keep'] = { tabs: true };
		expect(tabVisibility('B/note.md', current.appearanceRules)).toEqual({ visible: false, origin: 'B' });
		expect(tabAccents('B/note.md', current).background).toBeNull();
		expect(tabVisibility('B/Keep/note.md', current.appearanceRules)).toEqual({ visible: true, origin: 'B/Keep' });
		expect(tabAccents('B/Keep/note.md', current).background).toBe('#3498DB');
		expect(tabVisibility('A/note.md', current.appearanceRules)).toEqual({ visible: true, origin: null });
	});

	it('uses the item border color for tab borders', () => {
		const current = settings('border');
		current.appearanceRules['B/note.md'] = { border: { style: 'box', color: { kind: 'custom', hex: '#E74C3C', strength: 50 } } };
		expect(tabAccents('B/note.md', current)).toMatchObject({ background: '#3498DB', border: '#E74C3C', borderStrength: 50 });
	});

	it('colors the tab title with the shown accent when the note has no text color', () => {
		const none = { text: null, textDark: null, textStrength: null, background: null, backgroundStrength: null, border: null, borderStrength: null };
		expect(tabTitleColor(none, null)).toEqual({ light: null, dark: null, strength: null });
		expect(tabTitleColor({ ...none, background: '#3498DB' }, '#3498DB')).toEqual({
			light: adjustForContrast('#3498DB', '#FFFFFF'), dark: adjustForContrast('#3498DB', '#1E1E1E'), strength: null,
		});
		// A pale custom tint is darkened for light themes so the title stays readable.
		expect(tabTitleColor({ ...none, border: '#F5F5F5' }, '#F5F5F5').light).not.toBe('#F5F5F5');
		// The note's own text color wins.
		expect(tabTitleColor({ ...none, text: '#8E44AD', textDark: '#AA73C2', textStrength: 80, background: '#2C3E50' }, '#2C3E50'))
			.toEqual({ light: '#8E44AD', dark: '#AA73C2', strength: 80 });
	});

	it('colors background-only and border-only tab titles, and nothing when tabs are off', () => {
		for (const [mode, path, accent] of [['background', 'B/note.md', '#3498DB'], ['border', 'B/note.md', '#3498DB']] as const) {
			const { workspace, header, leaf } = singleTab(path);
			const app = { workspace: { containerEl: workspace, iterateAllLeaves: (callback: (item: WorkspaceLeaf) => unknown) => callback(leaf) } } as unknown as App;
			new TabManager(app, () => settings(mode)).reconcile();
			expect(header.classList.contains('ft-tab-has-text')).toBe(true);
			expect(header.style.getPropertyValue('--ft-tab-text')).toBe(adjustForContrast(accent, '#FFFFFF'));
			expect(header.style.getPropertyValue('--ft-tab-text-dark')).toBe(adjustForContrast(accent, '#1E1E1E'));
		}
		const hidden = settings('both');
		hidden.appearanceRules.B = { ...hidden.appearanceRules.B, tabs: false };
		for (const current of [settings('off'), hidden]) {
			const { workspace, header, leaf } = singleTab('B/note.md');
			const app = { workspace: { containerEl: workspace, iterateAllLeaves: (callback: (item: WorkspaceLeaf) => unknown) => callback(leaf) } } as unknown as App;
			new TabManager(app, () => current).reconcile();
			expect(header.classList.contains('ft-tab-has-text')).toBe(false);
			expect(header.style.getPropertyValue('--ft-tab-text')).toBe('');
		}
	});

	it('retains cascaded tab backgrounds inside shaded direct subfolders', () => {
		const current = settings('background');
		current.appearanceRules.B.descendants = { enabled: true, style: 'box', thickness: 'thin', shading: true };
		expect(tabAccents('B/Subfolder/note.md', current)).toEqual({ text: null, textDark: null, textStrength: null, background: '#3498DB', backgroundStrength: null, border: null, borderStrength: null });
	});

	it('maps leaves to their tab headers and cleans up', () => {
		const workspace = document.createElement('div');
		const tabs = document.createElement('div');
		tabs.className = 'workspace-tabs';
		const headerContainer = document.createElement('div');
		const firstHeader = document.createElement('div');
		firstHeader.className = 'workspace-tab-header';
		const secondHeader = document.createElement('div');
		secondHeader.className = 'workspace-tab-header';
		headerContainer.append(firstHeader, secondHeader);
		const firstLeafElement = document.createElement('div');
		firstLeafElement.className = 'workspace-leaf';
		const firstContent = document.createElement('div');
		firstLeafElement.append(firstContent);
		const secondLeafElement = document.createElement('div');
		secondLeafElement.className = 'workspace-leaf';
		const secondContent = document.createElement('div');
		secondLeafElement.append(secondContent);
		tabs.append(headerContainer, firstLeafElement, secondLeafElement);
		workspace.append(tabs);
		document.body.append(workspace);
		const leaves = [createLeaf(firstContent, 'A/note.md'), createLeaf(secondContent, 'B/note.md')];
		const app = {
			workspace: {
				containerEl: workspace,
				iterateAllLeaves: (callback: (leaf: WorkspaceLeaf) => unknown) => leaves.forEach(callback),
			},
		} as unknown as App;
		const manager = new TabManager(app, () => settings('border'));
		manager.reconcile();
		expect(firstHeader.classList.contains('ft-tab-has-text')).toBe(true);
		expect(firstHeader.classList.contains('ft-tab-border')).toBe(false);
		expect(firstHeader.style.getPropertyValue('--ft-tab-text')).toBe('#12856E');
		expect(firstHeader.style.getPropertyValue('--ft-tab-text-dark')).toBe('#16A085');
		// No text rule: the title takes the border color.
		expect(secondHeader.classList.contains('ft-tab-has-text')).toBe(true);
		expect(secondHeader.style.getPropertyValue('--ft-tab-text')).toBe(adjustForContrast('#3498DB', '#FFFFFF'));
		expect(secondHeader.classList.contains('ft-tab-border')).toBe(true);
		expect(secondHeader.style.getPropertyValue('--ft-tab-border')).toBe('#3498DB');
		manager.stop();
		expect(firstHeader.classList.contains('ft-tab-has-text')).toBe(false);
		expect(firstHeader.style.getPropertyValue('--ft-tab-text')).toBe('');
		expect(secondHeader.classList.contains('ft-tab-border')).toBe(false);
		expect(secondHeader.style.getPropertyValue('--ft-tab-border')).toBe('');
		workspace.remove();
	});

	it('follows a tab to its own header after the tab is dragged to a new position', () => {
		const workspace = document.createElement('div');
		const tabs = document.createElement('div');
		tabs.className = 'workspace-tabs';
		const headers = [0, 1, 2].map(() => { const header = document.createElement('div'); header.className = 'workspace-tab-header'; return header; });
		const contents = [0, 1, 2].map(() => document.createElement('div'));
		const leafElements = contents.map((content) => { const element = document.createElement('div'); element.className = 'workspace-leaf'; element.append(content); return element; });
		// The first tab was dragged to the end: headers are reordered, leaf containers are not.
		tabs.append(headers[1], headers[2], headers[0], ...leafElements);
		workspace.append(tabs);
		const paths = ['A/note.md', 'Other/one.md', 'Other/two.md'];
		const leaves = paths.map((path, index) => Object.assign(createLeaf(contents[index], path), { tabHeaderEl: headers[index] }));
		const app = {
			workspace: { containerEl: workspace, iterateAllLeaves: (callback: (leaf: WorkspaceLeaf) => unknown) => leaves.forEach(callback) },
		} as unknown as App;
		new TabManager(app, () => settings('border')).reconcile();
		expect(headers.map((header) => header.classList.contains('ft-tab-has-text'))).toEqual([true, false, false]);
		expect([...tabs.querySelectorAll('.workspace-tab-header')].map((header) => header.classList.contains('ft-tab-has-text'))).toEqual([false, false, true]);
	});

	it('applies background and border together in both mode', () => {
		const workspace = document.createElement('div');
		const tabs = document.createElement('div');
		tabs.className = 'workspace-tabs';
		const header = document.createElement('div');
		header.className = 'workspace-tab-header';
		const leafElement = document.createElement('div');
		leafElement.className = 'workspace-leaf';
		const content = document.createElement('div');
		leafElement.append(content);
		tabs.append(header, leafElement);
		workspace.append(tabs);
		const leaf = createLeaf(content, 'B/note.md');
		const app = { workspace: { containerEl: workspace, iterateAllLeaves: (callback: (item: WorkspaceLeaf) => unknown) => callback(leaf) } } as unknown as App;
		const manager = new TabManager(app, () => settings('both'));
		manager.reconcile();
		expect(header.classList.contains('ft-tab-background')).toBe(true);
		expect(header.classList.contains('ft-tab-border')).toBe(true);
		expect(header.style.getPropertyValue('--ft-tab-background')).toBe('#3498DB');
		expect(header.style.getPropertyValue('--ft-tab-border')).toBe('#3498DB');
		// A border borrowed from the background keeps the stylesheet's strong default.
		expect(header.style.getPropertyValue('--ft-tab-border-strength')).toBe('');
		manager.stop();
		workspace.remove();
	});

	it('uses background only for background mode while still applying title text', () => {
		const workspace = document.createElement('div');
		const tabs = document.createElement('div');
		tabs.className = 'workspace-tabs';
		const header = document.createElement('div');
		header.className = 'workspace-tab-header';
		const leafElement = document.createElement('div');
		leafElement.className = 'workspace-leaf';
		const content = document.createElement('div');
		leafElement.append(content);
		tabs.append(header, leafElement);
		workspace.append(tabs);
		const leaf = createLeaf(content, 'C/note.md');
		const app = { workspace: { containerEl: workspace, iterateAllLeaves: (callback: (item: WorkspaceLeaf) => unknown) => callback(leaf) } } as unknown as App;
		const manager = new TabManager(app, () => settings('background'));
		manager.reconcile();
		expect(header.classList.contains('ft-tab-has-text')).toBe(true);
		expect(header.classList.contains('ft-tab-background')).toBe(true);
		expect(header.style.getPropertyValue('--ft-tab-text')).toBe('#8E44AD');
		expect(header.style.getPropertyValue('--ft-tab-background')).toBe('#2C3E50');
	});

	it('performs no class or style writes when tab state is unchanged', () => {
		const { workspace, leaf } = singleTab('C/note.md');
		const app = {
			workspace: {
				containerEl: workspace,
				iterateAllLeaves: (callback: (item: WorkspaceLeaf) => unknown) => callback(leaf),
			},
		} as unknown as App;
		const manager = new TabManager(app, () => settings('background'));
		manager.reconcile();
		const writes = watchDomWrites();
		manager.reconcile();
		expect(writes.addClass).not.toHaveBeenCalled();
		expect(writes.removeClass).not.toHaveBeenCalled();
		expect(writes.setStyle).not.toHaveBeenCalled();
		expect(writes.removeStyle).not.toHaveBeenCalled();
		restoreDomWriteSpies(writes);
		manager.stop();
	});

	it('switches only the background treatment while preserving tab text', () => {
		const { workspace, header, leaf } = singleTab('C/note.md');
		let currentSettings = settings('background');
		const app = {
			workspace: {
				containerEl: workspace,
				iterateAllLeaves: (callback: (item: WorkspaceLeaf) => unknown) => callback(leaf),
			},
		} as unknown as App;
		const manager = new TabManager(app, () => currentSettings);
		manager.reconcile();
		currentSettings = settings('border');
		const writes = watchDomWrites();
		manager.reconcile();
		expect(writes.addClass).toHaveBeenCalledTimes(1);
		expect(writes.addClass).toHaveBeenCalledWith('ft-tab-border');
		expect(writes.removeClass).toHaveBeenCalledTimes(1);
		expect(writes.removeClass).toHaveBeenCalledWith('ft-tab-background');
		expect(writes.setStyle).toHaveBeenCalledTimes(1);
		expect(writes.setStyle).toHaveBeenCalledWith('--ft-tab-border', '#2C3E50');
		expect(writes.removeStyle).toHaveBeenCalledTimes(1);
		expect(writes.removeStyle).toHaveBeenCalledWith('--ft-tab-background');
		expect(header.style.getPropertyValue('--ft-tab-text')).toBe('#8E44AD');
		restoreDomWriteSpies(writes);
		manager.stop();
	});

	it('cleans connected headers when styling is switched off', () => {
		const { workspace, header, leaf } = singleTab('C/note.md');
		let currentSettings = settings('background');
		const app = {
			workspace: {
				containerEl: workspace,
				iterateAllLeaves: (callback: (item: WorkspaceLeaf) => unknown) => callback(leaf),
			},
		} as unknown as App;
		const manager = new TabManager(app, () => currentSettings);
		manager.reconcile();
		currentSettings = settings('off');
		manager.reconcile();
		expect(header.classList.contains('ft-tab-has-text')).toBe(false);
		expect(header.classList.contains('ft-tab-background')).toBe(false);
		expect(header.style.getPropertyValue('--ft-tab-text')).toBe('');
		expect(header.style.getPropertyValue('--ft-tab-background')).toBe('');
	});

	it('styles newly reported tabs and clears headers no longer backed by a leaf', () => {
		const { workspace, header, leaf } = singleTab('C/note.md');
		let leaves: WorkspaceLeaf[] = [];
		const app = {
			workspace: {
				containerEl: workspace,
				iterateAllLeaves: (callback: (item: WorkspaceLeaf) => unknown) => leaves.forEach(callback),
			},
		} as unknown as App;
		const manager = new TabManager(app, () => settings('background'));
		manager.reconcile();
		expect(header.classList.contains('ft-tab-background')).toBe(false);
		leaves = [leaf];
		manager.reconcile();
		expect(header.classList.contains('ft-tab-background')).toBe(true);
		leaves = [];
		manager.reconcile();
		expect(header.classList.contains('ft-tab-background')).toBe(false);
		expect(header.style.getPropertyValue('--ft-tab-background')).toBe('');
	});
});


it('cleans styled popout headers on mode off, leaf removal and stop', () => {
	const popout = document.implementation.createHTMLDocument('Generated popout');
	const tabs = popout.createElement('div'); tabs.className = 'workspace-tabs';
	const header = popout.createElement('div'); header.className = 'workspace-tab-header';
	const leafElement = popout.createElement('div'); leafElement.className = 'workspace-leaf';
	const content = popout.createElement('div'); leafElement.append(content); tabs.append(header, leafElement); popout.body.append(tabs);
	const root = document.createElement('div'); let leaves = [createLeaf(content, 'A/note.md')]; let current = settings('background');
	const app = { workspace: { containerEl: root, iterateAllLeaves: (visit: (leaf: WorkspaceLeaf) => void) => leaves.forEach(visit) } } as unknown as App;
	const manager = new TabManager(app, () => current);
	const empty = () => { expect([...header.classList].filter(value => value.startsWith('ft-'))).toEqual([]); expect(header.style.length).toBe(0); };
	manager.reconcile(); expect(header.classList.contains('ft-tab-has-text')).toBe(true);
	current = settings('off'); manager.reconcile(); empty();
	current = settings('background'); manager.reconcile(); leaves = []; manager.reconcile(); empty();
	leaves = [createLeaf(content, 'A/note.md')]; manager.reconcile(); manager.stop(); empty();
});
