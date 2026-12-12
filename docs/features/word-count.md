# Word count

The example feature: it shows how one action crosses every layer. Replace it with the plugin's
first real feature.

## What it does

**Show word count** (command, ribbon) counts the words in the active note and shows the count
and the note's path in a modal. With no Markdown note active, a notice says to open one.

A **word** is a run of letters, digits, apostrophes or hyphens that holds at least one letter or
digit, in any script: `don't` and `well-known` are one word each, a lone `-` is none.

**Skip front matter** (setting, on by default) leaves the properties block out of the count.
Only a block at the very start of the note counts as front matter.

## Later

- Count the selection when there is one.
- Show the count in the status bar (desktop only).

## Code

Pure: `src/core/word-count.ts` (`countWords()`, `stripFrontmatter()`, `noteWordCount()`). Vault:
`src/vault/word-count.ts` (`activeNoteWordCount()`). UI: `src/ui/word-count-modal.ts`
(`showWordCount()`, the action the command and the ribbon share). Setting:
`skipFrontmatter` in `src/settings.ts`, shown by `src/ui/settings-tab.ts`.
