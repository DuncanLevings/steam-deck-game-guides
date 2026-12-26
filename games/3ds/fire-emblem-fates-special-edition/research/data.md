# Game data

Read from the owner's own files. Tools and dumps are private in `source-notes/` (git-ignored).

## Builds

| ID | File | Identity | Result |
|---|---|---|---|
| DAT-01 | Fire Emblem Fates - Special Edition (USA), `.3ds` in a `.zip` | CTR-P-BFZE, program ID 0004000000179800; 2,147,483,648 bytes; MD5 fb6df8bd470ff5d5eb4eb7adf9219258; SHA-256 a89be7a4cb6a471bcfeac4feca55eeec68937d90d7fed18b1cf967399363f449 | Not encrypted. Fully readable |
| DAT-02 | release_121.zip, Abyssal Bloodline 1.2.1 | 4,780,884 bytes; MD5 2dfaf6976c6e55d6811227e498c088c8; SHA-256 2adb794b4d4fb63acabd1fcafb8df846aa8c3d3518ff7102446759bab0d2ab99; dated 2024-11-11 | Replaces game files only; no program code is changed |
| DAT-03 | Fire Emblem Fates - Birthright (USA) (DLC).cia | 567,792,768 bytes; SHA-256 7d96f41c4cb225cff486543e3d70279ce7c2eaffbc8d41f54c28cedef1441845; title 0004008C00179400, 62 contents; supplied by the owner 2026-12-25 | Not encrypted. Holds all 18 DLC maps and both Anna gifts. The Birthright label is right: the Special Edition's own code asks for add-on ID 0x1794 in every place and never for its own 0x1798 |

## What was decoded, and how it was checked

| ID | Data | Check | Result |
|---|---|---|---|
| DAT-10 | Enemy placement, stats and levels, main chapters | Wiki Lunatic tables | 1,793 of 1,865 rows match, all rows on 60 of 75 maps. 34 of the misses are Revelation Chapter 21, which the wiki lists as ranges |
| DAT-11 | Paralogue enemies and how they scale | Wiki tables, latest figures | 356 of 359 rows match |
| DAT-12 | Event scripts | Decoder run on every function | Cartridge 5,034, mod 5,111, DLC 1,351 functions, no faults |
| DAT-13 | Shops, forging, castle buildings, castle recruits, visit/battle/path bonuses, arena | Read with known record layouts | Shop stock and castle recruits spot-checked |
| DAT-14 | DLC file against the cartridge | File compare of the three campaigns inside it | 412 of 413 files are identical; one Revelation Chapter 13 text file differs |
| DAT-15 | Character growths, bases and cap modifiers | Serenes Forest tables | 255 of 266 rows match. The other 11 are temporary or hero versions of the same character, or rows the site lays out differently; not compared one by one |

## Reading rules

- **DAT-20** Stats = person + class base + class growth per level, rounded. Promoted generic enemies count 19 extra levels. Every stat stops at the class cap plus the unit's own modifier. Read from the unit-creation code and confirmed by DAT-10.
- **DAT-21** Paralogue enemies gain (progress - reference) levels. Progress belongs to the last main chapter cleared: Ch 7 = 6, 8 = 7, 9 = 8, 10 = 9, 11 = 11, 12 = 12, 13 = 14, 14 = 15, 15 = 17, 16 = 18, 17 = 20, then +2 a chapter to 40 at Ch 27. The reference is 10 for most unpromoted enemies and 15 or 16 for promoted ones. Past level 20 they promote. **Early paralogues are easier.**
- **DAT-22** In the map data x grows east and y grows south.
- **DAT-23** A bonus table of 80 visit rewards, 80 battle rewards and 8 path bonuses exists. Visits and battles need other players (`systems.md`).
- **DAT-24** Enemy orders: an enemy with only the "act every turn" setting and no movement order holds its place and strikes what comes into reach. Only one with a movement order hunts from turn 1. Found by the Revelation reader, checked against the data and the wiki's notes on 2026-12-25.
- **DAT-26** In the original, four maps switch off saving and returning to the castle on their preparation screen: the Endgame of all three campaigns and Revelation Chapter 17. So Chapter 27 with the Endgame, and Revelation 16 with 17, are played in one go: a loss in the second costs both. The mod removes this lock on all four. Read from the map scripts; the wiki says the same for the Endgames.
- **DAT-27** DLC map Vanguard Dawn: survive 15 turns on Lunatic, 12 below it. The goal text in the file always says 12. The script and the wiki's third difficulty tab agree on 15, so there is no conflict.
- **DAT-25** Scheduled enemy reinforcements appear at the end of the enemy phase and cannot act until the next one. Read from the phase code; the mod author and the Lunatic playthrough (S016) say the same. Enemies placed directly by an area or village script come at once and act in the enemy phase that follows; some area scripts only set a switch, and those enemies come at the end of the enemy phase (Revelation 21, 24 and 25). The map notes say which.
- **DAT-28** Blocking reinforcements: only waves with a certain mark can be blocked, mostly those from forts and stairs. For them the game checks the tile where the enemy appears, and cancels that enemy if one of your units stands there. Unmarked waves take the nearest free tile instead. Read from the placement code (5278dc, 39e8dc); it explains why S016 says blocking works on some maps only. Exact tiles: `stages-blocking.md`. The wiki's advice to fill the neighbouring tiles is wrong for marked waves.
- **DAT-29** Experience on DLC maps: in Conquest your own army gains none on Ghostly Gold, Museum Melee, Before Awakening, Vanguard Dawn, Anna on the Run, Ballistician Blitz and Witches' Trial. Boo Camp is the only one that gives any. The ten fixed-team maps give none on any route. Read from the map scripts and the experience check (527d98); the wiki says the same of Boo Camp.
