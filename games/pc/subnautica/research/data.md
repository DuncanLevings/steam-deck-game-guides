# Game data

Status: core tables and world placement decoded 2026-12-31. Scripts are in `source-notes/tools/`, output in `source-notes/data/` (both git-ignored).

- **Build:** Steam 83031 (`StreamingAssets/SNUnmanagedData/plastic_status.ignore`), Steam build ID 20241558, built 2025-10-03. Unity 2019.4.36f1, Mono, no key, no type trees.
- **Assembly-CSharp.dll:** SHA-256 `3d4d4ee8153d9adefc8a63e516822755716d03dd17bf52b87ecdc39206d62bbd`. 21,383 methods as IL, 239 enums, field layouts for 6,358 types.
- **resources.assets:** SHA-256 `8311c963b6f0a15be35a17ba7aac65c2dd1db39f46cf75380c6744a8f4bdacb1`.

## What was read

| Table | Source | Result |
|---|---|---|
| Names and text | `LanguageFiles/English.json` | 3,817 strings |
| Recipes | `TechData` in resources.assets | 463 items, 245 recipes |
| Scans, databank, log, unlocks | `PDAData` in the main scene bundle | 268 scan entries, 323 databank entries, 179 log lines, 126 pickup unlocks |
| Story goals and achievements | goal tables in the main scene bundle | 58 item, 58 biome, 32 location, 33 compound goals; 57 goal rewards, all 17 achievements mapped |
| Loot and fragment odds | `EntityDistributions` | per biome and slot type |
| World placement | `CellsCache`, `BatchObjectsCache`, `prefabs.db` | 419,846 objects, no decode errors |
| Contents of placed sites | prefab bundles | 53 data boxes, 76 log or terminal goals, 28 laser-cut doors, 14 tablet slots |

## Validation

- Every MonoBehaviour table was read to its last byte (0 left over).
- All six lifepods that send a signal sit 1.5 to 5.8 m from the coordinates in the separate goal table.
- Compared with the written walkthroughs (`stages.md`): lifepods and Degasi bases agree within about 15 m, large wrecks within about 60 m; data boxes, eight purple tablets, five Cuddlefish eggs, rocket parts and the 14 hatchable eggs all agree.
- One miss found and fixed by that comparison: a data box placed without a spawner (Stillsuit, Bulb Zone wreck).

## Facts

| ID | Fact | Evidence |
|---|---|---|
| DATA-1 | 17 Steam achievements | Steam's public achievement percentages for app 264710 |
| DATA-2 | Achievements are blocked after console use or with Creative-type options on | `GameAchievements::Unlock`, `GameModeUtils::AllowsAchievements` |
| DATA-3 | Positions, contents and doors of every lifepod, wreck and Degasi base; tablet slots; leviathans; cuddlefish eggs | `locations.md` |
| DATA-4 | 294 of 323 databank entries can be obtained in the original game | `databank.md`, `tools/final-databank.cjs` |
| DATA-5 | 29 cannot: nothing placed, spawned or triggered grants them. Most are titled corrupted, removed or old. One looks real but is not obtainable: Vehicle Upgrade Console (also claimed by WS10) | `tools/reach.cjs` follows every placed object, loot row, placeholder and random spawner |
| DATA-6 | 5 cuddlefish eggs, 25 Reapers, 3 adult and 3 juvenile Ghosts, 3 Sea Dragons are placed in the world. Void Ghosts are spawned by code and not in this count | `tools/places.cjs` |
| DATA-7 | The Sunbeam gun fires 2,370 s after its last radio message is played (countdown shown: 2,400 s) | `CompoundGoalData` PrecursorGunAimCheck; `StoryGoalCustomEventHandler::get_endTime` |
| DATA-8 | The Aurora's explosion time is a random 2.3 to 4 times 1,200 s | `CrashedShipExploder::SetExplodeTime` |
| DATA-9 | Fragments are random per save within biome slots; `source-notes/data/loot.txt` has the odds | `EntityDistributions` |
| DATA-10 | Sunbeam messages: 2,400 s, 600 s, 2,400 s and 2,400 s apart, each counted from playing the one before | `StoryGoalCustomEventHandler` in the main scene |
| DATA-11 | Five data boxes also grant a databank entry: Alien Containment, Reinforced Dive Suit, Repulsion Cannon, Creature Decoy, Water Filtration Suit | `BlueprintHandTarget` goals |
