# Game data

Read from the owner's own files on 2026-12-25. Tools and dumps are private in `source-notes/` (git-ignored). None of the files were encrypted.

## Builds

| ID | File | Identity | Result |
|---|---|---|---|
| DAT-01 | Fire Emblem Echoes - Shadows of Valentia (USA), `.3ds` in a `.zip` | CTR-P-AJJE, program ID 00040000001B4000; 2,147,483,648 bytes; SHA-256 f3dd319e8aae2393a6c8e964570d21a0fb4aaeef6d54454354f0689615397d5d. Zip: 1,569,301,901 bytes, SHA-256 2d0a23149cf853a85726d208904c8e0d65fdf915c3e903ba32b3cd3e0033060b | Fully readable |
| DAT-02 | Update 1.1, `.cia` | 3,130,304 bytes; SHA-256 d42a26940f7837db99b378a89f95e1ac77712d9c544b3e2e23401082229eb977; title 0004000E001B4000. The header gives version 1024, the file name says v1056 | 28 replacement files, layered over DAT-01 in every dump |
| DAT-03 | Paid DLC, `.cia` | 427,089,728 bytes; SHA-256 e9e20dfc7b008b25bf023ea20789bfc27ea0cba491550bfa87f1aa7a942b6bea; title 0004008C001B4000, 34 contents | Fully readable |
| DAT-04 | Echoes Lunatic Mode Hack 1.5.1, `151.7z` | 296,935 bytes; MD5 7da1aebc3dd579f4475e10c01e8dc5c7; SHA-256 2e89427dfe486adb9a77b7058a919cd2d13d07c395ca1234e80fdc8b3edc8671 | 173 replacement game files, no program code. Shares no file with DAT-02 |

## What was decoded, and how it was checked

| ID | Data | Check | Result |
|---|---|---|---|
| DAT-10 | Enemy placement, levels and stats on Hard | Wiki Hard tables | 797 of 843 enemies match exactly (769 of 809 before the last pages were added). The rest are monsters summoned during battle, wiki tabs with the wrong label, and a few values one point apart |
| DAT-11 | Character base stats, growths and caps | Serenes Forest | 151 rows match, none differ |
| DAT-12 | Class base stats | Serenes Forest | All 49 base-game classes match. The ten DLC classes come from DAT-03 and are listed separately |
| DAT-13 | Weapons, magic, shields and rings | Serenes Forest | 153 of 156 rows match. Three rusted or cursed items differ only in how the site lays them out |
| DAT-14 | Accolades | The unlock checks in the program, against Serenes Forest | All 32 rules agree |
| DAT-15 | Event scripts, sub-quests, dungeon pickups, roaming groups | Decoder ran on every file | No faults. Spot checks only |
| DAT-16 | DLC maps, items and classes | Decoder ran on every file | No faults. Not compared row by row with a second source |

## Reading rules

- **DAT-20** Hard enemies: level = the placed level (or the person's own level when that is 0) plus a Hard bonus. Stats = personal base, or class base where the person has none, plus growth x (level - own level) / 100, rounded. Personal growths replace class growths when set. Caps are 52 HP and 40 for the rest, unless the person has its own. Confirmed by DAT-10.
- **DAT-21** Each placed enemy is marked for Normal, Hard or both. The guide uses the Hard set only.
- **DAT-22** Class growths belong to enemies. Your own units grow by their personal growths plus small class modifiers.
- **DAT-23** The Blitzkrieg accolade compares one saved total with 500 at the ending. Only one place in the program adds to that total: the end of a battle, which adds that battle's turn count. All three ways a battle can end go through it, so a retreat counts too (that the three are win, loss and retreat is inferred). The total stops at 9,999. The addition has no exception for map type, so DLC battles count as well; Fire Emblem WoD (S011) reports the same from play. World-map moves are counted elsewhere.
- **DAT-24** Accolades are stored for all save files together, so a second, faster file can earn the ones the main file misses.
- **DAT-25** A held item is dropped for certain only when the enemy's drop mark is set. Other drops are chances set per person.
