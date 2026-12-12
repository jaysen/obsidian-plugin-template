import { PluginSettingTab, type SettingDefinitionItem } from 'obsidian';
import type { TemplateSettings } from '../settings.ts';

type Key = keyof TemplateSettings;

/**
 * The plugin's tab in **Settings**, declared so Obsidian's settings search finds it.
 * `PluginSettingTab` reads and saves `plugin.settings` by key.
 */
export class TemplateSettingTab extends PluginSettingTab {
	getSettingDefinitions(): SettingDefinitionItem<Key>[] {
		return [
			{
				name: 'Skip front matter',
				desc: 'Leave a note\'s properties out of its word count.',
				control: { type: 'toggle', key: 'skipFrontmatter' },
			},
		];
	}
}
