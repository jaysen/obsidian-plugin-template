import { test } from 'node:test';
import assert from 'node:assert/strict';
import { countWords, noteWordCount, stripFrontmatter } from '../src/core/word-count.ts';
import { DEFAULT_SETTINGS, normalizeSettings } from '../src/settings.ts';

test('countWords: letters and digits, apostrophes and hyphens inside a word', () => {
	assert.equal(countWords(''), 0);
	assert.equal(countWords('  \n\t '), 0);
	assert.equal(countWords('one two  three'), 3);
	assert.equal(countWords("don't well-known 42"), 3);
	assert.equal(countWords('# Heading - with a dash'), 4);
	assert.equal(countWords('naïve café 日本'), 3);
});

test('stripFrontmatter: only a block at the very start', () => {
	assert.equal(stripFrontmatter('---\ntags: [a]\n---\nbody'), 'body');
	assert.equal(stripFrontmatter('---\r\na: 1\r\n---\r\nbody'), 'body');
	assert.equal(stripFrontmatter('---\na: 1\n---'), '');
	assert.equal(stripFrontmatter('body\n---\na: 1\n---\n'), 'body\n---\na: 1\n---\n');
	assert.equal(stripFrontmatter('no front matter'), 'no front matter');
});

test('noteWordCount: front matter skipped or counted', () => {
	const note = '---\ntitle: My note\n---\nOne two three.';
	assert.equal(noteWordCount(note, true), 3);
	assert.equal(noteWordCount(note, false), 6);
});

test('normalizeSettings: defaults for missing or wrong values', () => {
	assert.deepEqual(normalizeSettings(null), DEFAULT_SETTINGS);
	assert.deepEqual(normalizeSettings({ skipFrontmatter: 'yes' }), DEFAULT_SETTINGS);
	assert.deepEqual(normalizeSettings({ skipFrontmatter: false, old: 1 }), { skipFrontmatter: false });
});
