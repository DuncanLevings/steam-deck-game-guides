# Game data

Read 2026-12-22. **The patched ROM is readable and is this pack's primary evidence.**

## Files

| Item | Value |
|---|---|
| Base ROM | Owner-supplied US release, code `AWRE`, CRC-32 `4d9a91e3`, as in the [base pack](../../advance-wars-dual-strike/research/data.md) |
| Patched ROM | `source-notes/rom/awds-plus-1.10.8.nds`, git-ignored |
| Patch | Dual Strike+ 1.10.8 by EgalLau37 (S003) |

The game keeps maps, forces, CO values, unit tables and movement costs in separate files, so most tables were read from named files. Tools are in `source-notes/tools/`.

## Decoded tables

| Id | Table | Tool | Check |
|---|---|---|---|
| P01 | 26 units and damage chart | `unitdelta.mjs` | The table in the code equals the `unit_plus` file |
| P02 | COs: attack, defence, move, range, luck, price, stars per state | `pco.mjs`, `ptext.mjs` | Values agree with the game's own CO descriptions |
| P03 | Tag percentages | `ptag.mjs` | The hack's AW3 table gives the original's known pairs |
| P04 | 332 map records: size, tiles, limits, COs, forces | `maps.mjs`, `cmpmaps.mjs`, `dispdiff.mjs` | Every record decodes. 26 Campaign missions match the original unit for unit |
| P05 | Movement by weather | `board.mjs` | File `movecost/plus/normal` |
| P06 | 68 shop items, prices and conditions | `pshop.mjs` | Order and item text agree |
| P07 | 136 medal counters, 408 goals | `pmedals.mjs` | First 43 equal the original's |
| P08 | Scoring, EXP, ranks, saving | `dump.mjs`, `samecode.mjs` | Read as code; parts proven byte-identical to the original |

**Default balance:** the Gamestyle settings start at 0, and 0 selects the Plus files. A new save therefore plays the values listed here.

## Scoring (from the code)

- **Speed, Power, Technique:** the original's formulas. Built units of one type count to 30 at most in Technique.
- **Mode byte:** 0 Campaign, 1 War Room, 2 Versus, 3 Survival. Only Survival halves its parts.
- **Versus is scored in full** against the map's own limit, 300 at best. So an S is possible on the AW1, AW2 and Lau maps. The score shows only with the setup option for it (S003). It gives no EXP or points.
- **Flak Attack and Lash Out have a Hard limit of 0.** Speed is then always 0, so the Hard setup can't pass 200. On Normal their limits are 13 and 7. Their Hard and Normal forces have equal numbers.
- Rank thresholds, improvement-only awards and the S to C counters are byte-identical to the original.

## CO experience

- Campaign: ×1 each. A CO without a partner gets ×3, except in Normal missions 1 to 8. The code numbers maps from 1, which also corrects the base pack's "2 to 9".
- War Room: ×2.5, ×3, ×1.5 and ×1. By the original's order these are one CO without skills, one with, two without, two with. TC-P04 checks it.
- Versus: 0.

## Play medals

Routine `0x2395974` runs with the results. It adds one for each commander, both of a pair, in every human-controlled army. It skips Survival only. **It has no check on battle length.** Four human armies with pairs would count eight plays at once. Whether a surrender reaches this code isn't proven (TC-P02).

## Shop conditions

| Item | Price | Condition |
|---|---|---|
| Hard Campaign, Sound Room, Gallery, most COs | varies | Campaign cleared |
| Sasha, Grimm, Javier, Oozium | 600 / 1,000 | Mission 22 cleared |
| Von Bolt | 5,000 | Hard Campaign cleared |
| Sturm, Black Hole Inventions, Versus: Campaign, AW1, AW2, DoR | 3,000 to 5,000 | Hard Campaign cleared with an average of 280 |
| Versus: Survival | 3,000 | 24 or more maps in each Champion Course |
| Commanding Soldiers, Clone COs | 2,500 / 5,000 | Campaign cleared |
| Developer Secret Content | 65,535 | Both campaigns average 300, 43 War Room records of 290, 36 maps in each Champion Course, two more values above 0 (probably Combat) |

A campaign average is the total of the 28 mission scores divided by 28.

## Survival

| Course | Pool | S | A | B |
|---|---|---|---|---|
| Money, Basic | 500,000 | 50,000 left | 25,000 | 10,000 |
| Turn, Basic | 99 | 25 left | 15 | 5 |
| Time, Basic | 25:00 | 9:00 left | 6:00 | 3:00 |
| Champion | 9,999,999 / 999 / 99:59 (S003) | 40 maps | 30 | 20 |

## Not decoded

- Andy's Time, Hard: the record names a force file that isn't in the ROM (TC-P05).
- Which skills each enemy CO uses, and at which rank the Super Force Ranks open.
- Combat unit values and maps. S003 gives the changes without numbers.
- Two movement files whose terrain or weather isn't identified (`kA`, `kB`).
- Which War Room maps are open on a new save. S003 says many are, and none is sold.

## Starting ammo and fuel

The forces files still hold the original's shot counts (9 for a Tank). The loader at `0x2019c54` lowers ammo and fuel to the unit table's maximum (`0x2019e9c` to `0x2019eb4`), so a starting Tank shows 6 shots.

## Teams

Bytes 122 to 125 of a map record hold the team of armies 1 to 4. The two-ally campaign missions confirm it (Verdant Hills: 0, 0, 3). AW1 31 puts Eagle on the player's team, AW1 33 puts armies 2 and 3 there. War Room 19 and 46 and Lau 2 put every army on its own team. Eight AW2 campaign maps with three or four armies start with separate teams (0, 1, 3).

## Win conditions of the Versus campaign maps

A map record's script pointer sits at +140 of the record before it (checked against the campaign: Victory or Death, Lightning Strikes, Omens and Signs and Ring of Fire share their script with their second front only that way). Among the AW1 and AW2 Versus maps only five have a script. All others, AW1 included, use the normal rules: capture the HQ (or lab), or destroy every unit. No map has a survival, "hold the cities" or "reach the HQ" goal.

- **Four factory maps:** the check reads one seam tile (`0x239d9d0`) and then runs command `43` with the enemy's army number, the same command the campaign uses to defeat an army (Muck Amok 3, Crystal Calamity 4). So breaking that seam wins. Seams: Liberation (12,1) on Normal and (14,1) on Hard; Factory Blues (8,1); The Hunt's End (17,1); Great Sea Battle (36,4).
- **The Final Front:** the check (`0x239da48`) passes when no object of type 5 is left, then defeats army 4. By its place on the map that is the Death Ray. The type number itself isn't proven.

## Factory output on the four factory maps

`tools/factory.mjs`. Each day up to three units appear at the three openings (`0x239de84`). The table row is the day, and it repeats after 32 days. Hard has its own table. An opening with a unit on it gives nothing (`0x239e064`). Units cost the enemy nothing.

### b08 Liberation (army 2, openings 4-6,6), Normal

- Day 1: none, Mech, none
- Day 3: none, Recon, none
- Day 4: none, Artillery, none
- Day 5: none, Missiles, Mech
- Day 6: none, Anti-Air, none
- Day 7: none, Tank, none
- Day 9: none, Rockets, none
- Day 10: none, none, Anti-Air
- Day 11: none, none, Recon
- Day 12: Artillery, Mech, none
- Day 13: none, none, Anti-Air
- Day 14: none, Artillery, Medium Tank
- Day 16: none, none, Neotank
- Day 18: Mech, none, Tank
- Day 19: none, none, Anti-Air
- Day 20: Artillery, none, none
- Day 21: none, Mech, Tank
- Day 23: APC, Anti-Air, none
- Day 24: none, none, Artillery

### b08 Liberation (army 2, openings 4-6,6), Hard

- Day 1: Recon, Battle Copter, none
- Day 2: none, Anti-Air, Mech
- Day 4: Bomber, Medium Tank, Artillery
- Day 5: Infantry, none, Mech
- Day 6: none, Fighter, none
- Day 7: APC, none, Tank
- Day 8: Neotank, Rockets, Neotank
- Day 10: none, Transport Copter, Infantry
- Day 11: Missiles, Recon, none
- Day 12: Battle Copter, Battle Copter, Battle Copter
- Day 13: Tank, none, Anti-Air
- Day 14: none, Artillery, Medium Tank
- Day 16: Infantry, none, Neotank
- Day 17: Tank, Tank, Tank
- Day 18: none, Infantry, none
- Day 19: Bomber, none, Anti-Air
- Day 20: Artillery, Infantry, none
- Day 21: Medium Tank, none, Tank
- Day 22: none, Fighter, none
- Day 23: none, Anti-Air, Mech
- Day 24: Infantry, Medium Tank, Artillery

### b16 Factory Blues (army 3, openings 7-9,6), Normal

- Day 1: none, Mech, none
- Day 2: Recon, Recon, Recon
- Day 4: none, Tank, Artillery
- Day 5: Mech, Anti-Air, Medium Tank
- Day 7: none, none, Infantry
- Day 8: Neotank, Rockets, Infantry
- Day 10: none, Medium Tank, none
- Day 11: Anti-Air, none, Mech
- Day 12: Artillery, Mech, none
- Day 13: none, none, Missiles
- Day 14: Rockets, Artillery, none
- Day 15: none, Medium Tank, none
- Day 16: Infantry, none, Missiles
- Day 17: none, Tank, none
- Day 18: Mech, Infantry, Tank
- Day 20: Neotank, Medium Tank, Neotank
- Day 22: none, none, Mech
- Day 23: Tank, Anti-Air, none
- Day 24: Infantry, Medium Tank, Artillery

### b16 Factory Blues (army 3, openings 7-9,6), Hard

- Day 1: Tank, Medium Tank, none
- Day 2: none, Neotank, Anti-Air
- Day 4: none, Transport Copter, none
- Day 5: none, Anti-Air, Medium Tank
- Day 6: Recon, Artillery, none
- Day 7: none, none, Tank
- Day 8: Neotank, Rockets, Missiles
- Day 10: none, Infantry, none
- Day 11: Anti-Air, Tank, Battle Copter
- Day 12: Artillery, Artillery, Artillery
- Day 14: Rockets, Artillery, Bomber
- Day 15: none, Medium Tank, Fighter
- Day 17: Neotank, Neotank, Neotank
- Day 18: none, Recon, none
- Day 20: Battle Copter, Infantry, Battle Copter
- Day 21: Medium Tank, Mech, Fighter
- Day 23: Tank, Anti-Air, none
- Day 24: Infantry, Medium Tank, Artillery

### b24 The Hunt's End (army 3, openings 24-26,6), Normal

- Day 1: Battleship, Transport Copter, Infantry
- Day 3: Battle Copter, Battle Copter, Transport Copter
- Day 4: none, none, Artillery
- Day 5: none, none, Medium Tank
- Day 8: Battle Copter, Battle Copter, Transport Copter
- Day 9: Submarine, none, none
- Day 10: none, none, Neotank
- Day 11: none, Battleship, Mech
- Day 13: none, none, Anti-Air
- Day 14: Battleship, Cruiser, Medium Tank
- Day 16: none, none, Neotank
- Day 18: Cruiser, none, Tank
- Day 19: none, none, Anti-Air
- Day 21: none, Submarine, Tank
- Day 22: Battleship, none, Mech
- Day 23: none, Submarine, none
- Day 24: none, Battleship, Artillery

### b24 The Hunt's End (army 3, openings 24-26,6), Hard

- Day 1: Battleship, Transport Copter, none
- Day 2: none, none, Neotank
- Day 3: none, none, Transport Copter
- Day 4: Battleship, Submarine, Artillery
- Day 6: Battle Copter, Battle Copter, Battle Copter
- Day 7: none, none, Tank
- Day 8: Cruiser, none, none
- Day 9: none, none, Bomber
- Day 11: Battle Copter, Battleship, Fighter
- Day 13: Battle Copter, Battle Copter, Missiles
- Day 15: Battleship, none, Battle Copter
- Day 16: none, none, Neotank
- Day 18: Cruiser, Battleship, Tank
- Day 19: none, none, Anti-Air
- Day 20: none, none, Fighter
- Day 21: none, Submarine, none
- Day 22: Battleship, none, none
- Day 23: none, none, Missiles
- Day 24: none, Battleship, Rockets

### b32 Great Sea Battle (army 4, openings 31-33,6), Normal

- Day 1: Transport Copter, Infantry, none
- Day 2: Battle Copter, Battle Copter, Battle Copter
- Day 3: none, Medium Tank, none
- Day 4: Artillery, none, Artillery
- Day 6: Battle Copter, Transport Copter, Battle Copter
- Day 7: none, Neotank, none
- Day 9: none, Anti-Air, none
- Day 11: Fighter, Battle Copter, Bomber
- Day 13: Bomber, none, Bomber
- Day 16: Neotank, none, Neotank
- Day 17: Missiles, none, Rockets
- Day 20: Battle Copter, Fighter, Battle Copter
- Day 23: Anti-Air, Anti-Air, Anti-Air

### b32 Great Sea Battle (army 4, openings 31-33,6), Hard

- Day 1: Bomber, none, Bomber
- Day 2: Transport Copter, Mech, Transport Copter
- Day 4: Artillery, Tank, Artillery
- Day 6: Battle Copter, Rockets, Battle Copter
- Day 7: Anti-Air, Neotank, Anti-Air
- Day 9: none, Fighter, none
- Day 11: Fighter, Battle Copter, Bomber
- Day 13: Bomber, Fighter, Bomber
- Day 16: Neotank, none, Neotank
- Day 17: Rockets, Missiles, Rockets
- Day 20: none, Fighter, none
- Day 21: Battle Copter, none, Battle Copter
- Day 23: Anti-Air, Anti-Air, Anti-Air
- Day 24: Medium Tank, Medium Tank, Medium Tank
