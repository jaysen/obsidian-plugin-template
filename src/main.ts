import { Plugin } from 'obsidian';
import { normalizeSettings, type TemplateSettings } from './settings.ts';
import { TemplateSettingTab } from './ui/settings-tab.ts';
import { showWordCount } from './ui/word-count-modal.ts';
import { registerCommands } from './commands/index.ts';

/** Lifecycle only: settings, settings tab, ribbon, commands, events. */
export default class TemplatePlugin extends Plugin {
	/** The current settings, always normalized. */
	settings!: TemplateSettings;

	async onload() {
		this.settings = normalizeSettings(await this.loadData());
		this.addSettingTab(new TemplateSettingTab(this.app, this));
		this.addRibbonIcon('file-text', 'Show word count', () => void showWordCount(this.app, this.settings));
		registerCommands(this);
	}

	async saveSettings() {
		await this.saveData(this.settings);
	}
}
