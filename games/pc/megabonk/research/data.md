# Game data — Megabonk

Decoded 2026-12-30 [D1]. Private tools and output: `source-notes/tools/` and `source-notes/data/` (not committed).

## Build

- Owner's Steam install, Windows depot, build 21750826. The game's own version string is 1.0.69. Unity 2023.2.22f1, IL2CPP, metadata version 29, not encrypted.
- SHA-256: `GameAssembly.dll` 4350a7ae25ba7aec35677c213fdceabbb638676bb00ab59131d7d9c37b6e3d9e; `global-metadata.dat` 17b506a77616b943b414b9a42d35e3acbdaf71eec5dc6c470fc4da338010d550
- The Deck may run the Linux depot. Check that it is also 1.0.69.

## Readable

| What | Tool | Result |
|---|---|---|
| Class and field definitions, code listing | Cpp2IL (already in the install's MelonLoader folder), formats `dll_empty`, `diffable-cs`, `isil` | complete, no errors |
| Data objects in every asset file | `tools/unitydump` (reads each object with the build's own field layout) | 5,020 of 5,023 read to the exact byte |
| English text | `tools/unitydump`, localization bundles | 1,129 strings in 51 tables |

To regenerate: run Cpp2IL for the three formats, `dotnet build -c Release` in `tools/unitydump`, then `unitydump <Megabonk_Data> <dll folder> <output>`. `tools/summary.mjs` prints the scope tables; `tools/coverage.mjs` rebuilds `coverage.json` and keeps filled-in steps.

## Scope counts

- D-01: 264 quests, 251 enabled: 139 outside the Skins group, 112 skin quests.
- D-02: 21 characters (2 free), 30 weapons, 23 enabled tomes, 87 items (84 in the random pool; the other 3 are Golden Ring and two quest keys, to be checked), 22 hats, 133 skins (21 default), 8 shop upgrades.
- D-03: 3 playable maps: Forest and Desert with three stages each, Graveyard with one. Two more map entries (Dungeon, Hell) are disabled.
- D-04: 55 challenges, all enabled: Forest 25, Desert 19, Graveyard 11.

## Checks

- Steam's public page gives 139 achievements, the number of enabled non-skin quests. The 26 entries that could be read from it match the decoded names and targets.
- Every data object must end exactly at its stored size, or it is rejected.

## Not decoded

- 3 objects: the map mesh generator and two Final Swarm Silver UI elements. Decode the Silver multiplier when `rates.md` needs it.
- The owner's save (encrypted). Not attempted.
- Item, weapon and proc formulas are in code, not tables. Read them from the code listing in Stage 2.
