# Style Manager Enhanced

[日本語](README.md) | English

A fork of [Style Manager](https://github.com/emarpiee/obsidian-style-manager) 0.6.0 by [emarpiee](https://github.com/emarpiee) with a Japanese interface. See the [original README](docs/upstream/README.md) for all features.

> [!WARNING]
> Do not enable this plugin together with the original Style Manager or [Style Settings](https://github.com/mgmeyers/obsidian-style-settings). While the original Style Manager is enabled, this plugin stays paused.

## Differences from the original

- Japanese screens, dialogs, notices and command names.
- Japanese names, descriptions and options for the style settings of the Minimal theme (Minimal, Minimal Cards, Minimal Advanced Settings) and PDF++.
- Display language: follow Obsidian, Japanese or English.
- Import of settings and presets from the original, after confirmation. The original file is only read.
- Pauses and warns when the original is enabled.

The storage format, values, defaults, CSS classes and command IDs are unchanged.

## Install

Add `cozy51/obsidian-style-manager-enhanced` in [BRAT](https://github.com/TfTHacker/obsidian42-brat), or copy `main.js`, `manifest.json` and `styles.css` from a [release](https://github.com/cozy51/obsidian-style-manager-enhanced/releases) to `<Vault>/.obsidian/plugins/style-manager-enhanced/`.

## Move from the original

1. Back up your vault.
2. Disable the original, but do not uninstall it yet: that deletes its settings file.
3. Enable Style Manager Enhanced and select **Import**.

You can import later under **Preferences → Import settings**. Hotkeys are not imported: with Obsidian closed, replace `"style-manager:` with `"style-manager-enhanced:` in `.obsidian/hotkeys.json`.

## Versions

| Style Manager Enhanced | Style Manager | Minimal theme | PDF++ | Obsidian |
|---|---|---|---|---|
| 1.0.0 | 0.6.0 | 9.1.4 | 0.40.31 | 1.10.0 or later |

Tested with Obsidian 1.16.2 on Linux. Windows, macOS and mobile are untested.

## License

[GPL-3.0](LICENSE.md). Style Manager © 2026 emarpiee, based on Style Settings © 2023 mgmeyers. Modified by cozy51 in December 2026: Japanese interface, language selection, settings import and conflict handling.
