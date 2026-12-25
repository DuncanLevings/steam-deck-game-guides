# Game data

Portal Reloaded, Steam build 11430826, read 2026-12-24 with `source-notes/tools/` (git-ignored). Map entities, map surfaces, scripts and menu files read without a key.

- DATA-01 Maps and chambers, from the chamber signs placed in each map:

| Menu name | Map | Chambers |
|---|---|---|
| 01 Human Storage Vault | sp_a1_pr_map_001 | intro |
| 02 Time Travel | 002 | 1 |
| 03 Cubes and Buttons | 003 | 2, 3, 4, 5 |
| 04 Portals | 004 | 6, 7, 8 |
| 05 Time Portals | 005 | 9, 10 |
| 06 Timing Tests | 006 | 11, 12 |
| 07 Lasers | 007 | 13, 14, 15 |
| 08 Aerial Faithplates | 008 | 16, 17, 18 |
| 09 Lightbridges | 009 | 19, 20 |
| 10 Turrets | 010 | 21, 22 |
| 11 Excursion Funnels | 011 | 23, 24 |
| 12 Finale | 012 | 25 and both endings |

- DATA-02 Menu (`scripts/extras.txt`): New Game, Continue Playing, Split Screen Co-Op and Map Selection with all 12 maps. **Continue Playing runs `load autosave`**, so it only ever opens the newest autosave. Map Selection starts a map at its beginning
- DATA-03 Autosaves: one slot, overwritten on entering each chamber and on leaving it. The finale map adds more (`endgame.md`). The intro has none, so starting a new game by accident doesn't cost the save
- DATA-04 Default gamepad controls (`cfg/config.cfg`): right trigger blue portal, left trigger orange, **right bumper time portal**, X use, A jump, B crouch, right stick click portal ghosting. **No gamepad button for quicksave, quickload or zoom.** Keyboard: F6 quicksave, F7 quickload, mouse wheel zoom, G ghosting, middle mouse time portal
- DATA-05 No achievements, no commentary points, no challenge mode
- DATA-06 Two eras: the future is the same room, 20 years on, built elsewhere in the map and turned half round
- DATA-07 Time travel rules (`scripts/vscripts`): see `systems.md`
- DATA-08 If a chamber is finished in the wrong era, a line says so and the game asks the player to go to the other one first
- DATA-09 Endings: triggers, timers and autosaves of map 012, summarised in `endgame.md`
- DATA-10 ATLAS, the first robot, stands in the future side of the room **before chamber 9** (map 005). The web guide's "chapter 5" is the menu's "05 - Time Portals", not test chamber 5
- DATA-11 Eight other companion cubes, sights only: vault ride (A) and tube ride (B) in the intro, the lift after chamber 2 (C), chamber 10 in the future (D), the stairs between 13 and 14 (E), the first faith plate between 17 and 18 (F), chamber 20 above the entry in both eras (G), chamber 25 in the future (H). Only F was made out on video; the others are placed by the map, with viewing spots from sight lines
