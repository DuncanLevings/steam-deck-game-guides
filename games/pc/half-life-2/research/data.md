# Game data

Half-Life 2, Steam build 19307283, read 2026-12-24 with `source-notes/tools/` (git-ignored). Nothing is encrypted: `.vpk` archives, `.bsp` entity text (with Valve's `.lmp` patches where present) and `resource/*_english.txt`.

Hashes: `hl2/bin/server.dll` SHA-256 `99f01211…c986b`, `episodic/bin/server.dll` `5d7f1ab3…71ad3ee`, `hl2/cfg/skill.cfg` `7bfee54b…97799`.

- DATA-01 Achievements: 69 in the game's text and in Steam's list for app 220: 33 Half-Life 2, 13 Episode One, 23 Episode Two
- DATA-02 Lambda caches: 45 achievement events in the maps. A cache counts when you touch or use one of its items, or enter its trigger (`links-hl2.txt` has positions)
- DATA-03 Web caches: 9 (ep2_outland_01a 1, 03 4, 04 4). Each counts when its web breaks
- DATA-04 Radar caches: 5 (ep2_outland_09 van, shack, rocket launcher; ep2_outland_10 cave, hanging)
- DATA-05 Antlion grubs: 340 placed (01a 93, 02 8, 03 143, 04 96). **The achievement wants 333** (`server.dll`, S011, S013, S017, S018, S027). Seven grubs are placed twice where maps join: 2 at 01a/02 (same position), 5 at 02/03 (13 to 23 units apart after one shift, rechecked 2026-12-25). 340 - 7 = 333, so plan on needing every one
- DATA-06 Commentary points: 282 Half-Life 2, 125 Episode One, 156 Episode Two, 14 Lost Coast. Commentary mode switches achievements off (`server.dll` text), so it needs its own pass
- DATA-07 Cheats switch achievements off for the session (`server.dll` text)
- DATA-08 Ravenholm gravity-gun achievement: tracking starts when d1_town_01 loads and ends at a trigger in d1_town_05
- DATA-09 OSHA Violation counts six named soldiers in d2_coast_04. Targetted Advertising needs one named soldier in d2_coast_05
- DATA-10 What Cat? can be earned in d1_trainstation_05 and again in d3_c17_01
- DATA-11 Gnome Alone: named in `server.dll`, no map event. How it unlocks is open
- DATA-12 `d2_coast_02.bsp` is an empty file and no map leads to it
- DATA-13 Keyboard: F6 quicksave, F9 quickload
- DATA-14 Deck layout (`steam_input/hl2/controller_gyro_neptune.vdf`): the upper right back button is gravity gun swap on foot, **fire** in vehicles and cancel in menus. That is R4, see `device-compat.md`. No quicksave is bound
- DATA-15 Loose toilets for Flushed: 1 in d2_prison_02, 15 in d2_prison_03, 1 each in d3_c17_05, 08 and 09
- DATA-16 Placed enemies on Lost Coast: soldiers, elites, gunships, a dropship. No achievements there

## Checks

- DATA-01 against Steam's public list: 69 of 69
- DATA-06 counted twice by different scripts, same totals
- DATA-02: all 45 matched one to one with the numbered lists in S014 and S015
- DATA-03: 9 of 9 found in S013. S027 lists only 8
- DATA-04: 5 of 5 found in S013
- DATA-05: running totals in S013 match the map counts at every exit
