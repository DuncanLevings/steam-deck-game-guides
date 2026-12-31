# Game data — Stardew Valley

Decoded 2026-12-30 [D1]. Private tools and output: `source-notes/tools/` and `source-notes/data/` (not committed).

## Build

- Owner's Steam install, Windows depot, Steam build 16826371. `Stardew Valley.dll` file version 1.6.15.24356 (game 1.6.15, build 24356). No mods installed.
- SHA-256: `Stardew Valley.dll` 7f1e5b8e58d2758b78570ba771bbeb03d33522f62188bf6c32edf0cf626deaee; `StardewValley.GameData.dll` 9c03497c2d2ac24c94e2f25b3c2fc39ecde1bc97341e514c5f9fdcc1e759cb81
- The Deck install must be the same version. Recheck everything if 1.7 releases.

## Readable

| What | Tool | Result |
|---|---|---|
| `Content/Data`, `Strings`, `Characters/Dialogue`, `Characters/schedules` (`.xnb`, English) | `tools/xnbdump` (loads them with the game's own MonoGame library) | 271 files, 0 failures |
| `Stardew Valley.dll` | `tools/ildump` (.NET metadata reader, writes readable IL per type) | 17,741 methods in 955 types |

To regenerate: build each tool with `dotnet build`, then run `xnbdump <Content folder> <data folder>` and `ildump <dll> <data/il>`.

## Not decoded

- `Content/Maps` (tile maps): chest, forage and walnut positions stored in maps rather than code. Decode when a step needs an exact tile.
- `Content/Minigames` and sprites: not needed for facts.

## Checks

- Achievements: 39 in the table plus 10 awarded only from code gives 49, the number in Steam's public list for the game.
- Per-table checks with sample sizes: `source-notes/readers/cov-checks.md`, `stg-checks.md` and `sys-checks.md` (private), summarised in audit.md when the review pass runs.
