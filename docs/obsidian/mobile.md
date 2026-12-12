# Mobile

`isDesktopOnly` in `manifest.json` says whether the plugin loads on iOS and Android. It is
decided in `docs/intent.md`.

## Keeping a plugin mobile-safe

- No Node or Electron: no `fs`, `path`, `child_process`, `electron`. The lint rule
  `obsidianmd/no-nodejs-modules` catches them; allow one only in the single `vault/` module that
  needs it, and set `isDesktopOnly: true`.
- No status bar on mobile: `addStatusBarItem()` shows nothing there.
- `Platform.isMobile`, `Platform.isDesktopApp` (from `obsidian`) for the few places behaviour
  differs.
- Memory and storage are tighter: no large in-memory indexes; build them lazily and drop them
  when done.
- Touch: no hover-only controls; give targets room.
- Lookbehind in regular expressions fails on older iOS: avoid `(?<=…)` and `(?<!…)`.

## Testing

Where feasible, test on iOS and Android: put the plugin's three files in the vault's plugin
folder and sync it to the device. The **Mobile emulation** toggle in desktop dev tools
(`app.emulateMobile(true)` in the console) catches most layout problems.
