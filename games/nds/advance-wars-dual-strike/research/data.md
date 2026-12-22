# Game data

Read 2026-12-22. **The game's own data is readable and is this pack's primary evidence.**

## Files

| Item | Value |
|---|---|
| ROM | Owner-supplied, `source-notes/rom/awds-us.nds` (git-ignored). USA and Australia release, code `AWRE`, maker `01`, revision 0 |
| ROM checksums | SHA-1 `5a8d22d41caa2c0ff41fb4a2b885a6be607e22d9`, MD5 `6119b65d4f854953a5b85bc692166476`, CRC-32 `4d9a91e3` |
| Sturm patch | `AWDS_Sturm_1.11.91.ups`, downloaded from the author's GitHub at the owner's request |
| Patch check | The patch's stored input, patch and output CRC-32 values all match. Patched ROM CRC-32 `39c17032` |

## Tools

In `source-notes/tools/`: `nds-list` and `nds-extract` (files), `arm9` (code and overlays), `ups-apply` (patch with CRC checks), `maps` (map records), `decode` (deployments), `check-units` and `check-chart` (comparisons with S004). In Git Bash, set `MSYS_NO_PATHCONV=1` before `nds-extract`.

The map, unit and text tables are in overlay 0, loaded at `0x22ad560`. The code is not compressed.

## Decoded tables

| Id | Table | Where | Check |
|---|---|---|---|
| D01 | 26 units: price, move, ammo, vision, range, fuel | `0x22f5028`, 108 bytes each | 120 of 121 stats on the S004 unit pages agree. The one difference is Missiles fuel: ROM 50, page 60. Placed Missiles also carry 50 |
| D02 | Damage chart, main weapon and machine gun | same records, offsets 32 and 64, 32 targets each | `check-chart` against S004: 597 of 598 cells agree, 384 of them above zero. The one difference is Bomber on Medium Tank: ROM 95, page 105. **Not checked:** the main weapons of the Stealth, Fighter, Submarine and Cruiser, whose pages miss a row. Two target columns, Piperunner and Bomber, could not be told apart by the check |
| D03 | 255 maps: name, size, tiles, second front, fog, day limits, enemy COs | `0x22dbddc`, 160 bytes each | 28 campaign missions, 44 War Room maps and 36 Survival records. The day limit for Duo Falls, 16, matches S004 |
| D04 | Starting forces: position, type, HP, ammo, fuel | pointers at offsets 56 and 60 of D03 | 3,875 units, none with an invalid type or position. Each unit type has one ammo and fuel pair, apart from a few deliberately low ones |

| D05 | Scoring and rank code | `0x20e9a98` Speed, `0x20e9980` Power, `0x20e981c` Technique, `0x20e5400` rank, `0x20ea240` total | Read as code, see Scoring below. S004's War Room pairs (1 loss at 10 units, 2 at 19, 3 at 28, 4 at 37) fit the 10% rule. Hard limits agree with S006 on Jake's Trial, The Ocean Blue, Fog Rolls In, Lash's Test, Pincer Strike, Surrounded! and For the Future!. S006 is off for Max Attacks (8, ROM 10), Tag Battle (20, ROM 19) and its unsure "23?" for Spiral Garden (ROM 22); War Room limits agree with S004 except Lost Basin (ROM 40, page 41), The Ring (35, 36) and Watery Downs (34, 35) |
| D06 | Hachi's shop: 96 items with price and unlock check | `0x216cb4c`, 28 bytes each | Prices agree with S002, which leaves out Von Bolt (5,000), his colours (300) and Gridlock Glen (500) |
| D07 | History medal goals: counter and three targets | `0x215d6c4`, 48 bytes each | Text of the 100 goals at `0x230dff8`. All 100 agree with S009 (`check-medals`). S009 uses other names for the Black Obelisks (2, 5, 10) and Black Crystals (10, 20, 50) |
| D08 | 27 COs: attack, defence, move, range, luck, capture, price, vision for normal, CO Power and Super CO Power | `0x2153700` + 544 per CO, 128 per state | Max, Sami and Jake read as S004 describes them. Terrain and weather bonuses are separate tables, not decoded |

## Scoring (from the code)

Each part is 0 to 100, whole numbers, rounded down. **S is 280 or more, A 250, B 200, C below that.**

- **Speed:** 100 if the day count is no higher than the map's day limit. After that it falls in a straight line and reaches 0 at four times the limit.
- **Power:** 1,000 × the player's kill counter ÷ the number of enemy units, at most 100. A counter of a tenth of the enemy's units gives 100. The counter (player record + 30) is probably the most units destroyed in one day; the code that raises it was not found.
- **Technique:** in the Campaign, 120 minus the percentage of units lost, at most 100. **In every other mode, including the War Room, 110 minus that percentage.** So full marks allow losses up to 20% in the Campaign and 10% elsewhere. Units of all armies on the player's side count, on the same front. The total (`0x20ea240`) runs Speed, Power and Technique **once**, and Power and Technique read only the front selected by `0x27c0284`. So in a DS Battle only one front seems to count, probably the main one. Which index is set at that moment wasn't traced (TC-11).
- **Bonus points:** added for destroyed map features, worth 30, 20, 10, 5 and 40 each by type. They count toward shop points, not the rank. Hard Campaign doubles the total.
- Versus scores are halved.

## CO experience (from the code)

Award code `0x20e9c24`, multiplier `0x20e9bec`, rank `0x20e5450`.

- 1,000 EXP per rank. **The cap is 100,000 EXP, rank 100.** Skills stop at rank 9 and the costume comes at rank 10 (S004), so ranks 11 to 100 give nothing except progress on one medal.
- War Room multipliers, in the order S005 (update 12) lists them: one CO without skills 2.5, one CO with skills 2.0, two COs without skills 1.5, two COs with skills 1.0.
- **Each CO gets the full award; it isn't split.** So two COs without skills earn 3.0 in total for a map, the most of the four. S005's Muck Amok clear gave every CO 982, just under that mission's 990-point maximum.
- Campaign: 1.0 for each CO, or 2.0 for a CO without a partner, except in Normal missions 2 to 9, which always use 1.0.
- Hard Campaign doubles the score first, so it doubles EXP too. The game's own text says Hard Combat gives double points and Brutal Combat triple.

## Terrain (Stage 4)

- **Tile to terrain:** table in `/bmap/003`, read by `tools/terr.mjs`. The low 5 bits are the terrain, the rest the owner.
- **Defence stars** (`0x22f4ccc`, 24-byte records): plain 1, forest 2, properties 3, HQ 4, mountain 4, reef 1.
- **Movement costs** (`0x22f4718`, 9 classes of 32): four tables, for normal, Prairie Dog, Pathfinder and both skills. They aren't weather tables. Lash's own table is at `0x22f4b98`.
- **Special codes:** 17 silo (21 on Missile Plains), 18 used silo, 20 lab (only on the three lab missions), 22 Com Tower.
- **Shop unlocks:** colours need the commander, and Rachel, Max and Colin also a story flag. Versus maps are always on sale. War Room maps need the War Room to be open.
- **CO rows 23 and 24** are Javier and Grimm. The name list in `co.mjs` has them the other way round.

## Saves and repeats (from the code)

- **Profile:** points, EXP, ranks and all History counters sit in one block at `0x2290718`, saved separately from battles. Loading a battle (`0x2017f08`, `0x2018484`) doesn't restore any of them.
- **Slots:** each campaign slot has its own battle save and header. After a campaign win you choose where to save. `0x2019484` writes the profile and deletes the battle save of **that slot only**. War Room has a single battle save, deleted after the win.
- **Earlier points are taken back.** `0x2103d18` runs in the award step. It writes the best score so far into every slot that holds a battle save of the same playthrough, difficulty and mission. If the battle just won came from such a save, `0x20ea240` passes that score on and `0x20e9c24` and `0x20d6580` subtract it from the new EXP and points. A save from before the mission has no such mark, so it pays in full.
- **Rank counters** (`0x20ea724`, Campaign and War Room) add one per win with no such check.
- **Campaign clears** (`0x20d63b0`): winning the last mission marks every slot of the same playthrough and difficulty, and a marked slot doesn't count again. A new game starts unmarked.
- D07's counter numbers fit this block: counter n is the word at `0x2290718` + 892 + 4n (clears 3 and 4, S to C 5 to 8, combined rank 16).

## Combat (from the game's help text)

Six maps. You get 20,000 to spend on units before the first and never earn more, so the units must last. You lose if you run out of units or time, or lose your HQ. You win by destroying the enemy or taking its HQ.

## Normal and Hard (proven)

One flag picks the map, the deployment and the day limit of a mission. Offsets 24, 48 and 56 of D03 are Normal; 26, 52 and 60 are Hard. If a mission has no Hard map it uses the Normal one. Missions with their own Hard map: Jake's Trial, Max Attacks, Neverending War, Fog Rolls In.

Offsets 28 and 30 hold a limit on only four missions: Verdant Hills 15, Ring of Fire 18, Surrounded! 24 and Means to an End 24. They are probably the day the mission is lost; the code was not read. Reclaim the Skies (30) and Crystal Calamity (50) also carry a value at 36 and 40 whose meaning is unknown.

The second records of Victory or Death!, Lightning Strikes, Omens and Signs and Ring of Fire hold the other front, with their own units.

## Survival pools and ranks (from the code)

Pools at `0x2168d04`, rank function `0x20ead98`. Ranks go by what is **left** when the course is cleared; Champion courses go by maps cleared.

| Course | Pool | S | A | B |
|---|---|---|---|---|
| Money | 500,000 | 50,000 left | 25,000 | 10,000 |
| Turn | 99 | 25 left | 15 | 5 |
| Time | 25:00 (90,000 ticks at 60 a second) | 9:00 left | 6:00 | 3:00 |
| Champion | 600,000, 120 turns or 30:00 | 20 maps | 15 | 10 |

S010 and S012 give the same 500,000, 600,000 and 120. No saved source gives the Turn or Time pools, or any rank threshold.

## Shop unlock checks

- Most COs and their Black Hole versions, Hard Campaign: after the Campaign (flag 33). Von Bolt: after the Hard Campaign (flag 34).
- Sasha, Grimm, Javier and Oozium: flag 36, which S004 ties to Crystal Calamity, mission 22. Not confirmed in code.
- 96 items. Jake is the only CO with no colour for sale.

## Map notes

- S004 has guides for 28 of the 44 War Room maps, so at least 16 need another source or our own plan.
- Three Survival records are named only "Survival 34" to "Survival 36" and look unused.

## Sturm patch 1.11.91 against the original

Compared with `sturm-tables`, `sturm-files` and `sturm-diff`.

| Part | Result |
|---|---|
| Units, damage chart, rank thresholds, Survival pools, day limits | Identical |
| COs | Renumbered; no stat change found |
| Maps and starting armies | 381 of 394 entries identical, counting one whose file name differs only in letter case |
| The New Black, Normal | One Infantry starts with 9 fuel instead of 10. No effect on play |
| Crystal Calamity, Ring of Fire, Money map Bad Pangaea, Time map Cape Splinter | Three to 14 tiles use another tile number. They look like installation body tiles; the effect wasn't checked |
| Ridge Island | Two tiles differ. Effect unknown |
| Four Acres | **Probably a different layout**: 26×26 in the original, 24×12 in the file the patch names. Not confirmed in the game |
| Money map Cold Shoulder | The empty player army entry was removed. You start without units there anyway |
| One Versus map, three unused records | Changed or emptied. Out of scope |
| Medal goals | The first 43 are unchanged. The unit goals are reordered and set to 25, 50 and 100 |
| Technique rule | **Not located** in the patched code |

## Not decoded

- Terrain defence and movement tables. S002 and S007 disagree on mountains (5 or 4 stars).
- The code that raises the Power counter. S006, S007 and S008 all describe it as the best single day.
- The CO gauge. S016 has a tested description.
- Combat maps and time limits. S014 gives 15 minutes for map 3 and 20 for map 5.
