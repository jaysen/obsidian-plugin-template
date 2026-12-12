# Obsidian plugin standard

Dec 12, 2026 · Jaysen Naidoo · v1

How my Obsidian plugins lay out `src/`. It takes the best of three plugins: wikitrails (lint-enforced pure folder), publictxt-remotes (actions outside the UI), and publictxt-facets (state changes as pure functions, thin commands).

A project's CLAUDE.md imports this file and lists only where it differs from it. It is copied into each plugin from the template; the original is `~/Projects/obsidian-plugin-standard.md`.

## Layout

```text
src/
  main.ts       lifecycle: settings, views, ribbon, registerCommands; small view helpers (openView, findView)
  settings.ts   settings types, defaults, normalizeSettings(). Pure
  commands/     index.ts: registerCommands(). One addCommand per command, each calling an action
  ui/           views, modals, settings tab, and the parts they draw
  vault/        Obsidian API without DOM: reads, indexes, writes, opens files
  core/         pure logic: no Obsidian or Node at runtime, unit-tested
  util/         only genuinely generic helpers; most projects need none
```

With one domain, `core/` and `vault/` are flat. With several, give each domain a subfolder in both, using the same name: `core/fork/`, `vault/fork/`.

## Layers

Each layer imports only from layers below it:

```text
main.ts → commands/ → ui/ → vault/ → core/ + settings.ts
```

- **Nothing imports `commands/`** except `main.ts`.
- **`ui/` never imports `commands/`.** A button and a palette command call the same action, which lives below both.
- **`commands/` may import `ui/`** to open a view or a modal, and nothing more.
- **`vault/` never imports `ui/` or `commands/`.**
- **`core/` and `settings.ts` import only `core/`**, and `obsidian` as `import type`.
- `main.ts` may import anything.

## What goes where

### core/

- Pure functions over plain data. They take cache data (`CachedMetadata`, list items, positions) as arguments and return plain values.
- `import type` from `obsidian` is fine. A runtime import is not, and neither is Node.
- Everything here is unit-tested with the project's runner.
- **State changes are actions too, and they live here.** For example, `browse-state.ts` holds every change to the browse state, and `walk-position.ts` works out where the walk is. The view only applies the result.
- Pure helpers used by only one command still go here, not in `commands/`.

### vault/

- Code that uses the Obsidian API but draws nothing: reading notes and the metadata cache, keeping an index in step with vault events, writing or creating notes, opening a file in a leaf.
- **Actions that touch Obsidian live here,** for example `newTrail(app)`, `startFork(app, …)` and `openTrailNote(app, path)`.
- Name each file after its pair in `core/` when it has one: `core/fork.ts` and `vault/fork.ts`.
- Other outside I/O the plugin does, such as git through Node in remotes, goes in `vault/` as its own subfolder (`vault/remote/`). That's the only place Node imports are allowed.

### ui/

- `ItemView`s, `Modal`s, `PluginSettingTab`, and one file per part they draw.
- The UI draws, listens and calls actions from `vault/` or `core/`. It holds view state but doesn't compute it.
- Finding or revealing the plugin's own view (for example `sidebar-leaf.ts`) is UI plumbing and stays here.

### commands/

- `index.ts` exports `registerCommands(plugin)`. Commands are never registered inline in `main.ts`.
- Each command is a single `addCommand` whose callback calls an action, or opens a view or modal. `checkCallback` logic stays short. If it grows, move it to `core/`.
- Command IDs are stable once released. They're listed in `docs/naming.md`.

### main.ts

- Lifecycle only: load settings, register views and the settings tab, call `registerCommands`, register events.
- It may hold `openView()` / `findView()` so that commands reach the view through the plugin.

## Lint

The boundaries are enforced with `@typescript-eslint/no-restricted-imports` in `eslint.config.mts`. Keep the folder globs disjoint: a later config block replaces an earlier one's rule for the same files.

```ts
const below = (layer: string, why: string) => ({ group: [`**/${layer}`, `**/${layer}/**`], message: why });

const NO_COMMANDS = below('commands', 'Nothing imports commands/. Put the action in vault/ or core/.');
const NO_UI = below('ui', 'Only commands/ and main.ts import ui/. Move this code to vault/ or core/.');
const NO_VAULT = below('vault', 'core/ is pure. Pass the data in as an argument.');

// …inside defineConfig(…), after obsidianmd.configs.recommended:
{
	files: ['src/core/**/*.ts', 'src/settings.ts'],
	rules: {
		'@typescript-eslint/no-restricted-imports': ['error', {
			paths: [{ name: 'obsidian', allowTypeImports: true, message: 'core/ is pure. Use `import type`, or move this code to vault/.' }],
			patterns: [NO_COMMANDS, NO_UI, NO_VAULT],
		}],
	},
},
{
	files: ['src/vault/**/*.ts'],
	rules: { '@typescript-eslint/no-restricted-imports': ['error', { patterns: [NO_COMMANDS, NO_UI] }] },
},
{
	files: ['src/ui/**/*.ts'],
	rules: { '@typescript-eslint/no-restricted-imports': ['error', { patterns: [NO_COMMANDS] }] },
},
```

Tests and their fixtures run in Node, so they turn `obsidianmd/no-nodejs-modules` off. Where the test files live is the project's choice.

## Docs

- `docs/naming.md` holds the code layout table (folder or file, then what it holds) and the command IDs. AGENTS.md and CLAUDE.md point to it rather than repeat it.
- The project's CLAUDE.md starts with `@docs/plugin-standard.md`, then lists any differences with the reason for each.

## Moving a plugin to the standard

- Use one branch: `refactor/plugin-standard`.
- Move files only. No behaviour changes in the same commits. Use `git mv`, so history follows the files.
- Suggested commit order: the `core/` moves, then `vault/`, then `ui/` and `commands/`, then the lint rules, then the docs. Build, lint and tests pass after each commit.
- To place a file, look at its runtime imports. A file with no `obsidian` or Node import, and nothing from `vault/` or `ui/`, goes in `core/`. A file that uses `obsidian` but no DOM, `Modal` or `ItemView` goes in `vault/`. A file that draws goes in `ui/`. When a file mixes them, split it.
- Finish by checking in the test vault that the plugin loads and its commands appear.

