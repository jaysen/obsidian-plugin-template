# Intent

## Why

What the plugin is for and who it's for, in a paragraph. What it deliberately doesn't do.

Use case: the few things a user does with it, in their words.

## Decisions

- **Mobile and desktop.** No Node or Electron APIs, so `isDesktopOnly` is `false`. Change this
  first if the plugin needs the file system or a CLI, and keep those imports in one `vault/` module.
- **Offline, inside the vault.** No network and nothing written outside the vault.

## Open questions

None yet.

## Later

Nothing yet.
