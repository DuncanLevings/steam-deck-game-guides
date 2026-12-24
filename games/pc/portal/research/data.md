# Game data

Readable without a key. Steam build 19017868, patch version 1745010 (2026-12-24), the build the owner has. Tools in `source-notes/tools/` (Node), run with no arguments unless noted.

- `portal_pak_dir.vpk`: SHA-256 `11ac8d93…e48b9`, 3,524 files. The loose `.bns` files under `portal/scripts` are empty; the real ones are in the VPK
- `bin/server.dll`: SHA-256 `6e0df352…a6162`
- `maps/*.bsp`: the entity text is uncompressed in all of them

| Table | Tool | Check |
|---|---|---|
| DATA-01 Medal targets | read-game.mjs | All 18 golds match S001 |
| DATA-02 Cameras by map | lib.mjs `ents` | 46 in the story maps, of which 33 count (the rest come before the gun or sit on walls that take no portals). The 33, by chamber, agree in S003 and S004 and never exceed the map's total |
| DATA-03 Radios | radios.mjs | 26 rows, the same split per chamber as S003 and S004 |
| DATA-04 Commentary points | commentary.mjs | 68 in 18 maps. Raw count, no second source |
| DATA-05 Advanced map changes | advdiff.mjs | Compared object lists. Position changes aren't covered |
| DATA-06 Deck controls | `steam_input/action_manifest_portal.vdf` | See device-compat.md |

## DATA-01 Medals (bronze / silver / gold)

| Chamber | Map | Portals | Steps | Seconds |
|---|---|---|---|---|
| 13 | testchmb_a_08 | 9 / 5 / 4 | 30 / 20 / 10 | 40 / 30 / 19 |
| 14 | testchmb_a_09 | 6 / 4 / 2 | 55 / 20 / 10 | 50 / 20 / 10 |
| 15 | testchmb_a_10 | 23 / 21 / 14 | 75 / 65 / 55 | 105 / 85 / 54 |
| 16 | testchmb_a_11 | 9 / 4 / 2 | 70 / 55 / 40 | 70 / 60 / 52 |
| 17 | testchmb_a_13 | 4 / 3 / 2 | 215 / 175 / 150 | 140 / 105 / 87 |
| 18 | testchmb_a_14 | 30 / 25 / 16 | 150 / 120 / 85 | 130 / 120 / 73 |

## DATA-05 What the advanced maps change

| Chamber | Difference in objects |
|---|---|
| 13 | One cube instead of two; one more area that takes no portals; a deadly zone |
| 14 | Two doors and two timers fewer; more portal blockers |
| 15 | One more fizzler; the scaffolds run at speed 80 instead of 30 |
| 16 | Same object counts. S001 describes the turrets as caged |
| 17 | A ball instead of the cube; two doors fewer |
| 18 | One pellet launcher instead of two; two more doors |

## Conflicts

- Chamber 18 least portals: the files set gold at 16. S004 lists 13 beside its gold, which may be its own result. Use 16
- S001 gives other bronze or silver times for chambers 15 and 17. Use the files

## Not decoded

- Whether achievements and medals still count with mods in `portal/custom`
- Commentary mode is settled: the game's own text (`GAMEUI_COMMENTARY_GOD`) says achievements are not awarded
- Which fields turn the camera count and radio count on

## DATA-07 Bonus map unlocks

`bonus.mjs` lists the map outputs. `testchmb_a_08`, `09`, `10`, `11`, `13` and `14` each unlock the challenges for their own chamber. `escape_02` unlocks the advanced chambers and the challenges at the ending.

## DATA-08 Quality of Life Mod files

Read 2026-12-24 from `qol_v2_1_full.7z` (MD5 matches GameBanana).

- Story maps replaced: only `testchmb_a_15` (chamber 19). Its three cameras are in the same places. Radio 23 comes from `server.dll`, so it's unaffected
- Adds `stillalive_1` to `stillalive_14`. The lift in comes after door `d2_tc15_2` (-380, 1395, 694). The lift back arrives at (2064, -328), next to the old chamber
- `challenges.bns`: the 18 original targets are unchanged. Still Alive golds are in the steps of phases 22 and 22b
- 13 names contain capitals and must be lowercase on Linux
- Turrets: chamber 6 has 6, 8 has 2, 9 has 3, 12 has 5, 13 has 7, 14 has 2
