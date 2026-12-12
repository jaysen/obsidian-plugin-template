# API patterns

The calls the sample plugin shows, and where each goes under the plugin standard
([plugin-standard.md](../plugin-standard.md): `main.ts → commands/ → ui/ → vault/ → core/`). Anything registered through `this.register*`,
`addCommand`, `addRibbonIcon`, `addStatusBarItem` or `registerView` is removed when the plugin
unloads; anything else must be cleaned up in `onunload()`.

## Commands (`commands/index.ts`)

Ids are frozen once released (`docs/naming.md`). Names in sentence case, without the plugin name:
Obsidian adds it.

```ts
// Always available.
plugin.addCommand({
	id: 'do-thing',
	name: 'Do the thing',
	callback: () => void doThing(plugin.app),
});

// Only in an editor; gets the editor and the view.
plugin.addCommand({
	id: 'replace-selection',
	name: 'Replace selection',
	editorCallback: (editor: Editor, ctx: MarkdownView | MarkdownFileInfo) => {
		editor.replaceSelection(transform(editor.getSelection())); // transform() in core/
	},
});

// Shown only when it can run: `checking` asks "could you?", without running.
plugin.addCommand({
	id: 'open-thing',
	name: 'Open the thing',
	checkCallback: (checking: boolean) => {
		const view = plugin.app.workspace.getActiveViewOfType(MarkdownView);
		if (!view) return false;
		if (!checking) new ThingModal(plugin.app).open();
		return true;
	},
});
```

Keep `checkCallback` short; a longer test goes in `core/`. Don't set default hotkeys: users set them.

## Ribbon and status bar (`main.ts`)

```ts
this.addRibbonIcon('dice', 'Do the thing', () => void doThing(this.app)); // a Lucide icon name
const status = this.addStatusBarItem(); // desktop only: there is no status bar on mobile
status.setText('Ready');
```

The ribbon calls the same action as the command.

## Events (`main.ts`, or a `vault/` class given the plugin)

```ts
this.registerEvent(this.app.vault.on('modify', (file) => { /* … */ }));
this.registerEvent(this.app.metadataCache.on('changed', (file, data, cache) => { /* … */ }));
this.registerEvent(this.app.workspace.on('file-open', (file) => { /* … */ }));
this.registerDomEvent(activeDocument, 'click', (evt: MouseEvent) => { /* … */ });
this.registerInterval(window.setInterval(() => { /* … */ }, 5 * 60 * 1000));
```

- Wait for `this.app.workspace.onLayoutReady(() => …)` before scanning the vault: during startup the
  metadata cache is still loading, and `create` fires for every file.
- Debounce work on file events (`debounce` from `obsidian`).
- Use `activeDocument` / `activeWindow`, not `document` / `window`, so pop-out windows work.

## Notices and modals (`ui/`)

```ts
new Notice('Saved.'); // short; sentence case

class ThingModal extends Modal {
	onOpen() {
		this.setTitle('Thing');
		this.contentEl.createEl('p', { text: '…' });
		new Setting(this.contentEl).addButton((b) => b.setButtonText('Done').setCta().onClick(() => this.close()));
	}
	onClose() {
		this.contentEl.empty();
	}
}
```

Build DOM with `createEl` / `createDiv`, never `innerHTML` (lint enforces it). Style with classes
prefixed by the plugin id, in `styles.css`, not inline styles.

## Views (`ui/`, registered in `main.ts`)

```ts
export const VIEW_TYPE_THING = 'plugin-id-thing'; // frozen: docs/naming.md

export class ThingView extends ItemView {
	getViewType() { return VIEW_TYPE_THING; }
	getDisplayText() { return 'Thing'; }
	getIcon() { return 'dice'; }
	async onOpen() { this.contentEl.empty(); /* draw */ }
	async onClose() { /* clean up anything not registered */ }
}

// main.ts
this.registerView(VIEW_TYPE_THING, (leaf) => new ThingView(leaf, this));

async openView() {
	const { workspace } = this.app;
	let leaf = workspace.getLeavesOfType(VIEW_TYPE_THING)[0];
	if (!leaf) {
		leaf = workspace.getRightLeaf(false) ?? workspace.getLeaf(true);
		await leaf.setViewState({ type: VIEW_TYPE_THING, active: true });
	}
	await workspace.revealLeaf(leaf);
}
```

Don't keep a reference to the view in the plugin: find it with `getLeavesOfType()`. Don't detach
leaves in `onunload()`.

## Settings (`settings.ts`, `ui/settings-tab.ts`)

```ts
// main.ts
this.settings = normalizeSettings(await this.loadData());
await this.saveData(this.settings);
```

`settings.ts` gives defaults and validates whatever `loadData()` returns (old versions, hand
edits). The tab returns `getSettingDefinitions()` (Obsidian 1.13+, so settings search finds it);
`PluginSettingTab` reads and saves `plugin.settings` by key. `display()` is only for supporting
older Obsidian.

## Files (`vault/`)

- Read: `app.vault.cachedRead(file)` to show, `app.vault.read(file)` before writing back.
- Change a note: `app.vault.process(file, (text) => newText)`, atomic. Front matter:
  `app.fileManager.processFrontMatter(file, (fm) => { … })`.
- Paths from the user: `normalizePath()`. Find files with `app.vault.getFileByPath()`, not by
  scanning `getFiles()`.
- Links and tags: `app.metadataCache.getFileCache(file)`, not parsing the Markdown.
- Rename or move: `app.fileManager.renameFile()`, which updates links.
- Never use Node `fs`; the vault adapter only when the `Vault` API can't do it.
