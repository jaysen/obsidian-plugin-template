import type TemplatePlugin from '../main.ts';
import { showWordCount } from '../ui/word-count-modal.ts';

/**
 * Every palette command. Each calls an action, or opens a view or modal.
 * Ids are frozen once released: keep them in step with docs/naming.md.
 */
export function registerCommands(plugin: TemplatePlugin): void {
	plugin.addCommand({
		id: 'show-word-count',
		name: 'Show word count',
		callback: () => void showWordCount(plugin.app, plugin.settings),
	});
}
