import type { App } from 'obsidian';
import type { TemplateSettings } from '../settings.ts';
import { noteWordCount } from '../core/word-count.ts';

/** A note's word count, and which note it is. */
export interface WordCount {
	path: string;
	words: number;
}

/** The active note's word count, or `null` when no Markdown note is active. */
export async function activeNoteWordCount(app: App, settings: TemplateSettings): Promise<WordCount | null> {
	const file = app.workspace.getActiveFile();
	if (!file || file.extension !== 'md') return null;
	const text = await app.vault.cachedRead(file);
	return { path: file.path, words: noteWordCount(text, settings.skipFrontmatter) };
}
