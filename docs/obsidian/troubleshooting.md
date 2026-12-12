# Troubleshooting

- **The plugin doesn't load**: `main.js` and `manifest.json` must be at the top of
  `<Vault>/.obsidian/plugins/<plugin-id>/`, and the folder name must equal `id`. Run
  `npm run build` (or `npm run dev`) if `main.js` is missing. Errors are in the developer console
  (Ctrl+Shift+I, Cmd+Option+I on macOS).
- **Changes don't show**: reload the plugin (toggle it in **Settings → Community plugins**, or
  reload the app). The Hot Reload community plugin does it on each build.
- **A command is missing**: `addCommand` must run in `onload()`, and ids must be unique. A
  `checkCallback` returning `false` hides it in that context.
- **Settings aren't saved**: `await` `loadData()` and `saveData()`; redraw the settings UI after
  changing a value from code (`tab.update()` for a declared tab).
- **Something leaks after disabling**: anything not registered through `this.register*` must be
  removed in `onunload()`. Disable and re-enable to check.
- **Works on desktop, not on mobile**: look for Node or Electron APIs and check `isDesktopOnly`
  ([mobile.md](mobile.md)).
- **Lint fails on a sample name**: `MyPlugin`, `SampleSettingTab` and the like must be renamed
  (`obsidianmd/sample-names`).
