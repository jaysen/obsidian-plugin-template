# Obsidian reference

How to write an Obsidian plugin in general, from `obsidianmd/obsidian-sample-plugin`. It isn't about
this plugin: that's in the rest of `docs/`. Read only the file the task needs.

| File | Holds |
|---|---|
| [api-patterns.md](api-patterns.md) | Commands, events, modals, views, status bar, and which layer each goes in |
| [mobile.md](mobile.md) | Making a plugin work on mobile, and `isDesktopOnly` |
| [release.md](release.md) | Manifest fields, versions, GitHub releases, submitting to **Community plugins**, funding |
| [troubleshooting.md](troubleshooting.md) | Plugin doesn't load, commands missing, settings not saved |

## Links

- API docs: https://docs.obsidian.md
- Type definitions: `node_modules/obsidian/obsidian.d.ts` (TSDoc on every member; `@since` gives the version)
- Developer policies: https://docs.obsidian.md/Developer+policies
- Plugin guidelines: https://docs.obsidian.md/Plugins/Releasing/Plugin+guidelines
- Style guide (UI copy): https://help.obsidian.md/style-guide
- Manifest checks: https://github.com/obsidianmd/obsidian-releases/blob/master/.github/workflows/validate-plugin-entry.yml
- Lint rules: https://github.com/obsidianmd/eslint-plugin
- Sample plugin: https://github.com/obsidianmd/obsidian-sample-plugin
