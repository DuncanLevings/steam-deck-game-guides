# Game data — Dome Keeper

Decoded 2026-12-30 [D1]. Private tools and output: `source-notes/tools/` and `source-notes/data/` (not committed).

## Build

- Owner's Steam install, Windows, build 26045717. Version string in the scripts: 5.0.8.25. Godot 4.3.1, archive not encrypted.
- SHA-256 `domekeeper.pck`: 43a1a940f5ef6c736ca98723e729ce7a491d291c7e07c584f5d8cd30b214824d
- The Deck may run the Linux build. Check that it is also 5.0.8.25.

## Readable

| What | Tool | Result |
|---|---|---|
| Archive listing and extraction | `tools/pck.mjs` | 12,617 entries; 4,255 data, script and scene files extracted |
| Compiled scripts | `tools/gdc.mjs` | 872 of 872 decoded, each to its exact last byte |
| Balance tables (`upgrades`, `properties`, `assignments`, `unlocks`, all YAML) | plain text | 538 upgrade entries, 25 assignments |
| English text | plain CSV | complete |

Regenerate: `node pck.mjs <pck> extract data/pck <regex>`, then `node gdc.mjs data/pck data/gd`. `tools/coverage.mjs` (run from the pack folder) rebuilds `coverage.json` and keeps filled-in steps.

## Checks

- D-01: the scripts trigger 47 distinct achievements. Steam's store API also gives 47.
- D-02: thresholds agree with the written guides that were updated for v5 [S11, S17]: 40 reflections, 25-resource bundle, 200 shield, 20 resources carried.
- D-03: seasonal dates and suit conditions agree with the wiki and a suit guide [S5, S15], except where missables.md says otherwise.

## Also decoded 2026-12-30

- Map templates (binary resources) with `tools/res.mjs`: 14 of 14, giving map size, resource density, switches, gadgets and cores.
- Cave rules (binary scenes) with `tools/caves.mjs`: colour, first layer and depth range for 16 caves.
- Upgrade trees with English names with `tools/upg.mjs`: 538 of 538 entries.

## Not decoded

- The rest of the scenes, such as which resource each cave asks for. The game shows it on screen.
- The `data/` databases are generated in Stage 4.
