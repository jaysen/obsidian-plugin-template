# Template Plugin: Obsidian plugin

TypeScript, bundled by esbuild to `main.js` (entry `src/main.ts`). npm only.
Docs: start at `docs/README.md`; read only the feature file the task touches.
Obsidian API, mobile, release and troubleshooting: `docs/obsidian/` (general, not about this plugin).

## Commands

`npm install`, `npm run dev` (watch), `npm run build` (typecheck + bundle), `npm test`, `npm run lint`
(`eslint-plugin-obsidianmd` and the layer rules). Node 22.18+ (tests are TypeScript run by Node).
Build, lint and tests pass before every commit.

**Audit**: all dependencies are dev-only (`obsidian` is external); `npm audit --omit=dev` must stay clean.
Fix dev-tooling findings by normal upgrades, never `overrides` or `npm audit fix --force`.

## Code

- Layout and layers: `~/Projects/obsidian-plugin-standard.md`; this project's code layout table is in `docs/naming.md`.
  `main.ts → commands/ → ui/ → vault/ → core/ + settings.ts`, enforced by lint. Don't loosen a lint rule to fit code:
  move the code.
- `strict` TypeScript, `async/await`. Imports end in `.ts`. Keep `main.ts` to lifecycle; commands in `src/commands/index.ts`.
- Pure logic in `src/core/` (`src/core/<feature>/` once there are several), tested in `tests/<module>.test.ts` with
  `node --test`; its Obsidian side in `src/vault/`, named after its pair in `core/`.
- A ribbon button and a command call the same action; it lives below both.
- `settings.ts` is all of `data.json`: types, defaults, `normalizeSettings()`. Pure. The settings tab is `ui/settings-tab.ts`,
  declared with `getSettingDefinitions()`.
- Split files over ~300 lines. No runtime dependencies; keep the bundle small.
- Clean up everything with `this.register*` helpers (events, DOM, intervals); keep load/unload idempotent and startup light.
- Debounce expensive work on file events; batch disk access. Read from `app.metadataCache` rather than parsing Markdown.
- CSS classes are prefixed with the plugin id. Use Obsidian's CSS variables, not fixed colours.

## Docs

`docs/obsidian/` is general reference, the same in every plugin: change it only to correct it. The rest of `docs/`
is about this plugin:

Docs say what is, in the present tense; git has the history. Use the words in `docs/naming.md`, **bold** for UI labels,
backticks for code, relative links. Update the doc in the same commit as the code it describes.

- **`docs/intent.md`**: why the plugin exists and the decisions that shape it. Each decision is a **bold lead**, then its
  reason. Add one when a choice rules others out or would surprise a reader; rewrite it when it changes. Numbered
  **Open questions**; **Later** for what's wanted but not planned.
- **`docs/naming.md`**: the names.
  - **Frozen at first release**: plugin id, view types, command ids, `data.json` keys. Add each as it's made; never
    rename one once released.
  - **Vocabulary**: one word per idea, the same in code, UI and docs. A new idea gets a row; don't coin a synonym.
  - **Code layout**: each folder and file and what it holds. Change it with the commit that adds or moves one.
- **`docs/features/<feature>.md`**: what a feature does: the reference. One file per feature, named with a vocabulary
  word, written as it behaves now. Follow-ups go under `## Later`. It ends with `## Code`, naming its modules by layer
  (Pure, Vault, UI). Add a row for it in `docs/README.md`.
- **`docs/plans/<topic>.md`**: work agreed and not built. Write one before work that spans several commits or changes a
  decision, and agree it before building; not for a fix or a small change. Shape:

  ```text
  # Plan: <topic>

  <What, in a line.> Not built. Agreed <YYYY-MM-DD>; built in the stages below, a commit each.

  ## Why
  ## Decisions      (bold lead, then the reason; what was rejected and why)
  ## Stages         (### 1. <name>: files and functions it touches; build, lint, tests pass after each)
  ## Later
  ```

  Update the status line as stages land. Once built, the plan goes: what it does moves into its feature file, lasting
  decisions into `intent.md`, new words and ids into `naming.md`, the rest of **Later** into the feature's **Later**;
  delete the plan in the same commit and drop its row from `docs/README.md`.

## Git

- One branch per piece of work: `feat/<name>`, `fix/<name>`, `refactor/<name>`, `docs/<name>`.
- Commit subjects in sentence case, saying what changed for the user: `Word count: skip front matter`.
- Moves and behaviour changes in separate commits; `git mv` so history follows the files.

## Release

- Steps, manifest fields and submitting to **Community plugins**: `docs/obsidian/release.md`.
- `manifest.json`: `id` never changes after release; keep `minAppVersion` accurate; SemVer `version`, mirrored in
  `versions.json` (`npm version patch|minor|major` does both).
- GitHub release tag equals `version`, no leading `v`; attach `main.js`, `manifest.json`, `styles.css`.
- Never commit `node_modules/` or `main.js`.
- Manual test: copy `main.js`, `manifest.json`, `styles.css` to `<Vault>/.obsidian/plugins/template-plugin/`, reload,
  enable.

## Privacy and policy

Follows Obsidian's Developer Policies and Plugin Guidelines. No network, no telemetry, no remote code. Write only inside
the vault. Don't collect vault contents or personal data. Document any external service in `README.md`, and make it
opt-in.

## UI copy

Sentence case. Short, action-oriented. **Bold** for literal UI labels; "select", not "click";
**Settings → Community plugins** for navigation.
