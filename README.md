<!-- template:start -->
# Obsidian plugin template

Start every plugin here. It follows `~/Projects/obsidian-plugin-standard.md` (layers enforced by lint), has
agent instructions (`AGENTS.md`, `CLAUDE.md`) and the docs layout (`docs/intent.md`, `naming.md`, `features/`,
`plans/`), general Obsidian reference in `docs/obsidian/`, and one example feature, **word count**, that crosses every layer with tests.

## Start a new plugin

```bash
rsync -a --exclude node_modules --exclude .git --exclude main.js \
  ~/Projects/Obsidian/obsidian-plugin-template/ ~/Projects/<where>/obsidian-<id>/
cd ~/Projects/<where>/obsidian-<id>
node init-plugin.mjs <id> "<Plugin Name>" "<One-line description.>"
npm install && npm run build && npm run lint && npm test
git init && git add -A && git commit -m "Start from the plugin template"
```

`init-plugin.mjs` replaces the placeholders (`template-plugin`, `Template Plugin`, `TemplatePlugin`,
`TemplateSettings`, `TemplateSettingTab`, the description), removes this section, then deletes itself.

Then:

1. Write `docs/intent.md`: why, and the first decisions. Set `isDesktopOnly` and `minAppVersion` in `manifest.json`.
2. Build the first feature (with a plan in `docs/plans/` if it spans several commits).
3. Remove the example: `src/core/word-count.ts`, `src/vault/word-count.ts`, `src/ui/word-count-modal.ts`,
   `tests/word-count.test.ts`, `docs/features/word-count.md`, its command, ribbon icon, setting, CSS rule, and its rows
   in `docs/README.md` and `docs/naming.md`.
4. The licence is GPL-3.0-or-later (`LICENSE`, `package.json`). Change both if a plugin needs another.
<!-- template:end -->
# Template Plugin

Template plugin description.

## Features

- **Show word count**: the active note's word count, from the command palette or the ribbon.

## Settings

- **Skip front matter**: leave a note's properties out of its word count.

## Install

Until it is in **Community plugins**: copy `main.js`, `manifest.json` and `styles.css` from the latest release to
`<Vault>/.obsidian/plugins/template-plugin/`, then enable it in **Settings → Community plugins**.

## Privacy

No network access, no telemetry. It reads and writes only inside the vault.

## Development

See `AGENTS.md`. `npm install`, then `npm run dev` to rebuild on change; `npm run build`, `npm run lint`, `npm test`.

## Licence

GPL-3.0-or-later. See `LICENSE`.
