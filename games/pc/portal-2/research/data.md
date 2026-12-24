# Game data

Portal 2 build 27196539, read 2026-12-24 with `source-notes/tools/` (git-ignored). Nothing is encrypted: `pak01_dir.vpk` in `portal2`, `portal2_dlc1` and `portal2_dlc2`, and plain entity text in the `.bsp` maps.

- DATA-01 Achievements: `portal2_dlc2/resource/portal2_english.txt` names 50, 29 single-player and 21 co-op. Steam shows 51: the extra one is Talent Show (co-op)
- DATA-02 Challenge mode: `portal2_dlc1/challenge_maplist.txt`, 51 single-player and 48 co-op maps. No medals or par values
- DATA-03 Commentary: 59 single-player points in 41 maps. The 82 counted earlier included co-op. The game's own text says you can't save in commentary mode
- DATA-04 Story: 9 chapters plus credits, 62 maps
- DATA-05 Deck layout: `steam_input/controller_gyro_neptune.vdf` puts Use on the upper right back button (R4), which clashes with the guide button
- DATA-06 Radios: the Relaxation Vault (sp_a1_intro1), the den in chamber 03 (sp_a2_dual_lasers) and the rubbish in chamber 06 (sp_a2_trust_fling). Only the last one counts for Final Transmission

## Achievement triggers

Every single-player achievement except Drop Box and Pturretdactyl is a named entity in a map. Those two have none, so they can fire wherever the action happens (S001 and S006 agree).

| Achievement | Map | Fires when |
|---|---|---|
| Wake Up Call | sp_a1_intro1 | Leaving the container |
| You Monster | sp_a1_wakeup | GLaDOS wakes |
| Undiscouraged | sp_a2_laser_intro | Past the first laser test |
| Preservation of Mass | sp_a2_pit_flings | A cube touches the area behind the exit door |
| Final Transmission | sp_a2_trust_fling | 3 s after the radio reaches the den |
| Overclocker | sp_a2_ricochet | **70 s timer**, starts on entering the room, not on loading. The finish trigger past the exit opens only once the chamber is solved. When the timer runs out both are removed until the map reloads |
| Bridge Over Troubling Water | sp_a2_bridge_intro | Leaving chamber 11 |
| SaBOTour | sp_a2_bts1 | Entering the opened wall |
| Good Listener | sp_a2_bts1 | Entering the pre-solved chamber |
| No Hard Feelings | sp_a2_bts4 | Picking up the turret on the second line |
| Scanned Alone | sp_a2_bts4 | Standing in the scanner |
| Stalemate Associate | sp_a2_core | Pressing the button |
| Door Prize, 1 to 3 | sp_a3_03 | Pressing each intercom |
| Door Prize, 4 to 6 | sp_a3_transition01 | Pressing each intercom |
| Vertically Unchallenged | sp_a3_bomb_flings | Story |
| Schrodinger's Catch | sp_a3_crazy_box | Picking up the cube. A trigger below its case **removes the achievement** for that load |
| Ship Overboard | sp_a3_transition01 | Walking out to the dock. No need to look at the ring |
| Tater Tote | sp_a3_transition01 | Picking up GLaDOS |
| Portrait of a Lady | sp_a3_speed_ramp | Looking at the portrait for 1 s, up close |
| Stranger Than Friction | sp_a3_speed_flings | Story |
| White Out | sp_a3_portal_intro | Story |
| You Made Your Point | sp_a4_intro | **45 s** after entering the first test. Pressing the button there cancels it |
| Dual Pit Experiment | sp_a4_intro | 8 s after the second button press |
| Tunnel of Funnel | sp_a4_speed_tb_catch | Leaving chamber 15 |
| Smash TV | ten chapter 8 maps | One flag per monitor, below |
| The Part Where He Kills You | sp_a4_finale1 | Escaping the crusher |
| Pit Boss | sp_a4_finale1 | Going back when Wheatley asks, then jumping into the pit. The pit trigger is off until you go back |
| Lunacy | sp_a4_finale4 | 46 s into the ending |

## Smash TV flags

| Flag | Chamber | Map |
|---|---|---|
| 1 | 01 | sp_a4_tb_intro |
| 2 | 02 | sp_a4_tb_trust_drop |
| 3 | 03 | sp_a4_tb_wall_button |
| 4 | 04 | sp_a4_tb_polarity |
| 5, 6 | 05, two monitors | sp_a4_tb_catch |
| 7 | 06 | sp_a4_stop_the_box |
| 8 | 11 | sp_a4_laser_catapult |
| 9 | 12 | sp_a4_laser_platform |
| 10 | 15 | sp_a4_speed_tb_catch |
| 11 | 16 | sp_a4_jump_polarity |

The monitor in the very first test (sp_a4_intro) and the one in Morton's Fork have no flag.

## Checks against guides

- S005 says there are five vitrified doors. The maps have six, and S001 agrees with the maps
- S005 says to look at the life ring for Ship Overboard. The map only needs you to walk there
- The Steam leaderboards list the same 51 single-player maps as DATA-02

## Controls and menus

- Keyboard: F6 quicksave, F7 quickload (cfg/config_default.cfg)
- Deck layout: R4 is Use while playing and Cancel in menus. It has no quicksave button. D-pad is co-op only
- **Play Single Player** holds Continue, New Game, Load Game, Challenge Mode and Developer Commentary (portal2_dlc1 resource/ui/basemodui/singleplayer.res)
- Commentary mode can't save (UI text)

## Dens 4 and 7

- Den 4, sp_a2_bridge_intro: Wheatley's cameo is at (656, -968, 79). The first bridge runs along y = -768 and ends at x = 303, so the den is behind that wall, slightly right. The way in is not in the entities
- Den 7, sp_a2_pull_the_rug: opening high in the wall near the bridge emitter. The way in is on the S001 chamber page. Leaving it clears your portals and shuts it

## Monitors

- The break trigger accepts players and physics objects (spawnflags 1 and 8), but only above a speed set by a check in front of it. Same setup in all chapter 8 maps read
- Chamber 15 (sp_a4_speed_tb_catch): monitor at (-640, 1016, 192). Opposite it, above the entrance door, is a portal panel at y = 1728, z 192 to 352. The floor between them takes portals
