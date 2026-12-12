import { Modal, Notice, type App } from 'obsidian';
import type { TemplateSettings } from '../settings.ts';
import { activeNoteWordCount, type WordCount } from '../vault/word-count.ts';

/** Shows one note's word count. */
export class WordCountModal extends Modal {
	private readonly count: WordCount;

	constructor(app: App, count: WordCount) {
		super(app);
		this.count = count;
	}

	onOpen() {
		this.setTitle('Word count');
		this.contentEl.createDiv({ cls: 'template-plugin-word-count', text: `${this.count.words} words` });
		this.contentEl.createDiv({ text: this.count.path });
	}

	onClose() {
		this.contentEl.empty();
	}
}

/** Counts the active note's words and shows them: the ribbon and the command both call this. */
export async function showWordCount(app: App, settings: TemplateSettings): Promise<void> {
	const count = await activeNoteWordCount(app, settings);
	if (!count) {
		new Notice('Open a note to count its words.');
		return;
	}
	new WordCountModal(app, count).open();
}
