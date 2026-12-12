# Naming

## Frozen at first release

| Thing | Name |
|---|---|
| Repo | `<owner>/obsidian-template-plugin` |
| Plugin `id` / name | `template-plugin` / Template Plugin |
| View types | none |
| Command ids | `show-word-count` |
| `data.json` keys | `skipFrontmatter` |

## Vocabulary

| Word | Means |
|---|---|
| word | A run of letters, digits, apostrophes or hyphens holding a letter or digit |
| word count | The words in a note, with or without its front matter |
| front matter | The properties block at the top of a note, between `---` lines |

## Code layout

Laid out by [plugin-standard.md](plugin-standard.md): `main.ts → commands/ → ui/ → vault/ →
core/ + settings.ts`, each importing only from layers below it, enforced by lint. A file in
`vault/` is named after its pair in `core/`. Each feature file in [features/](features/) names
its modules. Tests are in `tests/<module>.test.ts`.

| Folder or file | Holds |
|---|---|
| `src/main.ts` | Lifecycle: settings, settings tab, ribbon, commands |
| `src/settings.ts` | `data.json`: its schema, defaults, `normalizeSettings()` |
| `src/commands/index.ts` | `registerCommands()`: every palette command |
| `src/ui/` | Modals, the settings tab, the parts they draw; `word-count-modal.ts`, `settings-tab.ts` |
| `src/vault/` | The Obsidian side, drawing nothing; `word-count.ts`, the active note's count |
| `src/core/` | Pure logic, unit-tested; `word-count.ts`, counting words in text |

With several features, each gets the same subfolder in `src/core/` and `src/vault/`, and a row
here.
