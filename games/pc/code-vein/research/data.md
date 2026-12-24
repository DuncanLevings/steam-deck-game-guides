# Game data

Status: **readable; Blood Codes validated.** Read 2026-12-23 from the owner's Steam install, build 5008417, with all three DLCs. This is the build the owner plays.

## Files

Unreal Engine pak files, version 4, not encrypted. The checksum is the SHA-1 of each pak's index, stored in its footer. The paks themselves weren't hashed. The `_0_P` paks are patches and override the base files.

| Pak | Bytes | Files | Index SHA-1 |
|---|---|---|---|
| pakchunk0 | 13143669496 | 132463 | 25c6cedd8c611935fb58f3d0da24b7d789607704 |
| pakchunk0_0_P | 1605702075 | 17021 | 7a8523b80bfa2fa482934497f0f158b954f4c0d8 |
| pakchunk1 | 14544396974 | 67864 | 569f70299b273e179509aa2673bca49f6e8d69a7 |
| pakchunk1_0_P | 1980319771 | 6193 | dbe0a6000b25f1ae0252e538b7b6c4fb47a86826 |
| pakchunk3 | 285788930 | 1327 | df3f86a646b3cf3787e2f2e3745ebc1672b4cbf4 |
| pakchunk3_0_P | 50464611 | 55 | 44946e843e56010699f3e5216ff43f864facb7eb |
| pakchunk4 | 368372874 | 1098 | db29cb825d607bb18b8fcfaf41c115539c77038f |
| pakchunk4_0_P | 75568850 | 34 | 19ea95fc7b6af27925694a2a5d4a6b635e32166b |
| pakchunk5 | 204806466 | 997 | 651d5b612bb071301689e84f378a163885808e02 |
| pakchunk5_0_P | 4558119 | 29 | c5b48be992fea6d2a1a52ee67fb1d83eb66ab7e7 |

## Tools

Private, in `source-notes/tools/`; decoded output is in `source-notes/data/`. Run in this order from the tools folder:

1. `pak-index.mjs <paks folder> ../data`: lists the paks.
2. `locres.mjs ../data/en.json`: English text.
3. `tables.mjs`: every data table.
4. `extract.mjs`: Blood Codes, gifts, weapons, veils, items and placed pickups.
5. `enemies.mjs`: enemy scaling and drops.
6. `bosses.mjs`, `depths.mjs`, `coverage.mjs`: enemy stats, depths and Mistles, the checklist.
7. `vest.mjs`: vestige audit. `find.mjs`, `peek.mjs`, `ls.mjs`: inspection.

## Decoded

| Table | Rows | Check |
|---|---|---|
| Data tables (shops, trades, levels, upgrades, trials, depths) | 293 tables | All read to the exact end of their data. Values not compared with a written source yet |
| Player Blood Codes | 42 (34 base, 8 DLC) | 6 codes against S008: all 36 stat ranks, 6 weight limits and 6 gift counts match |
| Gifts on player codes | 253 | Counts checked as above. One learning cost (36,000) matches S010 |
| Weapons and Blood Veils | 191 records, colour variants included | One weapon's base damage agrees with S009 |
| Enemy scaling | 28 areas, 7 rows each | First row confirmed by the Haze rewards in S011 (difficulty.md) |
| Enemy stats | 571 enemies: health, Haze, mastery, defences | Haze confirmed as above. Health not checked in play |
| Depths | 18 maps: name, boss picture, rewards | Rewards match S013's sets |
| Mistles | 51 outside the depths | Matches S012 |
| Enemy drop tables | 296 enemy files with item weights | Not checked yet |
| Placed pickups and chests | 688 in 36 maps | Vestige parts match the areas S010 and S011 name. 2 have no readable item |

Notes:

- **Stat order** in the data: Strength, Dexterity, Mind, Willpower, Vitality, Fortitude.
- **Ichor** is stored at half the displayed number. Fighter stores 8 with 10 more to gain; S008 shows 16, rising to 36. The same rule fits all six codes checked.
- **Levels**: 300 rows holding only a Haze cost, no stat points. Stats come from the Blood Code and veil.
- **New Game Plus** removes a listed set of items: key items and the vestiges and vestige parts. This agrees with S002.
- **Internal file names mislead.** The gift file called StrikeRiser is Adrenaline in game. Always use the resolved English name.
- **Exclusive gifts** (can't be mastered for other codes): 21, including Blade Dance, Final Journey and Shadow Leap.

## Not decoded yet

- The full story-flag conditions; only the flag names are readable
- Position to direction: coordinates don't say how to reach something
- Achievements: not in the paks by name. Taken from Steam instead (S019)
