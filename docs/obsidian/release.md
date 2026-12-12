# Release

## `manifest.json`

| Field | Rule |
|---|---|
| `id` | Lower-case words joined by hyphens, without "obsidian". Never changes after release. Matches the plugin's folder name |
| `name` | Shown in **Community plugins**. Without "Obsidian"; not ending in "Plugin" |
| `version` | SemVer `x.y.z` |
| `minAppVersion` | The oldest Obsidian whose API the plugin uses. Check `@since` in `obsidian.d.ts` |
| `description` | Short, ending with a full stop. Says what it does, not "This plugin…" |
| `author` | Required |
| `isDesktopOnly` | `true` if it uses Node or Electron |
| `authorUrl`, `fundingUrl` | Optional |

The canonical checks: `validate-plugin-entry.yml` in `obsidianmd/obsidian-releases`.

`fundingUrl` is one link, or a map of name to link:

```json
"fundingUrl": { "Buy Me a Coffee": "https://buymeacoffee.com/…", "GitHub Sponsor": "https://github.com/sponsors/…" }
```

## A release

1. Set `minAppVersion` in `manifest.json` if it changed.
2. `npm version patch|minor|major`: bumps `package.json` and `manifest.json`, adds the version to
   `versions.json` (plugin version → minimum app version), commits and tags (no leading `v`, from
   `.npmrc`).
3. `git push && git push --tags`. The release workflow builds and makes a **draft** release with
   `main.js`, `manifest.json`, `styles.css` attached, with build provenance.
4. Write the notes, publish the draft.

`manifest.json` must be in the repo root too: Obsidian reads the latest version from it.

## Submitting to Community plugins

Once, after the first release:

1. Check the plugin guidelines and developer policies (links in [README.md](README.md)); the
   `obsidianmd` lint rules cover many of them.
2. The repo's `README.md` says what the plugin does, how to use it, and any network use or
   external service.
3. Open a pull request on `obsidianmd/obsidian-releases` adding an entry to
   `community-plugins.json` (`id`, `name`, `author`, `description`, `repo`), matching the manifest.
4. Answer the review; later releases need no new PR.

## Keeping the API current

`npm update obsidian` (and `npm run build` to check), then raise `minAppVersion` only if you use
what's new.
