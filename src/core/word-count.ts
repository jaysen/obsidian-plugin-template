/** Counting words in a note's text. Pure: tested in tests/word-count.test.ts. */

const FRONTMATTER = /^---\r?\n[\s\S]*?\r?\n---[ \t]*(?:\r?\n|$)/;

/** The text without its front matter, if it starts with one. */
export function stripFrontmatter(text: string): string {
	return text.replace(FRONTMATTER, '');
}

/** Words in `text`: runs of letters, digits, apostrophes or hyphens. */
export function countWords(text: string): number {
	return text.match(/[\p{L}\p{N}'’-]+/gu)?.filter((w) => /[\p{L}\p{N}]/u.test(w)).length ?? 0;
}

/** Words in a note, with or without its front matter. */
export function noteWordCount(text: string, skipFrontmatter: boolean): number {
	return countWords(skipFrontmatter ? stripFrontmatter(text) : text);
}
