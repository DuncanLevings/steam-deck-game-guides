# Game data: Fire Emblem: Path of Radiance (US)

2026-12-24. The game's data is readable. Core tables, unit placements and event scripts are decoded from the owner's disc image.

## Files

| Id | File | Identity | Build match |
|---|---|---|---|
| D01 | Owner's `Fire Emblem - Path of Radiance (USA).rvz` (from the owner's zip; private copy in `source-notes/rom/`) | GFEE01, disc revision 0; RVZ SHA-1 15abbb3b381acdaa9d4f67b3012b8fc0fccde4dd | US release. The header carries an NKit v1 marker, so padding was changed. It hasn't been checked against a known-good full-disc hash |
| D02 | `main.dol` from D01 | 2,776,512 bytes, SHA-1 9d00d7d407750b82cb1cfccc56f8aa8a89cc8851 | Same disc |

## Tools (private, `source-notes/tools/`)

- `rvz.cjs`: random-access RVZ reader. `unpack.cjs`: decompresses and splits the data archives.
- `bin.cjs`: labelled table archives. `fe9.cjs`: text, characters, classes, items. `dispos.cjs`: unit placements.
- `cmb.cjs`: event script decompiler. `digest.cjs`, `stages.cjs`: per-map summaries.
- `validate.cjs`, `diffcheck.cjs`: the checks below. `grab.cjs`, `text.cjs`: source capture and reading.

## Decoded and checked

| ID | Table | Check | Result |
|---|---|---|---|
| DAT-01 | Character growths | S004 growth table | 46/46 matched rows; Sothe's 2 Blossom rows are not base rows |
| DAT-02 | Class growths | S004 | 60/60 matched rows; 21 rows use other names and are unchecked |
| DAT-03 | Class stat caps | S004 | 33/33 matched rows; 22 rows use other names and are unchecked |
| DAT-04 | Unit placements, 31 battle maps, 3 sets each | Structure, and S005 enemy counts | Every entry has a valid unit and class. Difficult's starting counts match in Ch 1, 3 and 4 (10, 15, 22) |
| DAT-05 | Difficulty of each set | Menu text, file dates, S005 counts | `_h` = Difficult, `_n` = Normal, `_m` = Easy (see below) |

| DAT-06 | Character bases | S004 | 46/48. Sephiran is story-only. **Rhys differs**: the disc gives HP 20, Mag 8, Skl 7, Spd 4, Lck 6, Def 0, Res 12; S004 gives 22, 10, 8, 5, 8, 0, 14 at level 4. Check his joining level before publishing his row |
| DAT-11 | Joining levels, character record byte 6 | S004 | 47/48 (Sephiran, story-only, differs). Placement levels are not reliable for characters |
| DAT-07 | Weapons (might, hit, crit, weight, uses) | S004 | 90/90 matched rows |
| DAT-08 | Shop stock, Difficult file | Not independently checked: S004's shop page has images only | Single source, the game's own file |
| DAT-09 | Event scripts, 31 battle maps | S004 item locations, checked by script | 172 of 179 listed items found on the right map; the other 7 are base or chapter-end gifts. 2,075 map events and 107 shared events decompile without faults. Turn events, tiles, talks and drops are readable; meanings of a few functions are inferred. Combined and/or conditions were losing their first half until a fix on 2026-12-24; all scripts were regenerated |
| DAT-10 | Jill and Shiharam talk (Ch 20) | Script against S005 | She stays only with an A support with **Mist or Lethe**. S005 names Mist only; no real conflict. An earlier draft of this file said Lethe only: a decompiler fault, since fixed |

Read but not used: support table (thresholds come from S004), chapter table.

**DAT-05.** The US menu offers Easy, Normal and Difficult. The `_m` files are dated April to July 2005, have the same unit count as `_n` on every map, and are mostly identical to them. S005's Maniac counts for Ch 1, 3 and 4 (13, 19, 28) appear in none of the three sets. Trap: the menu text IDs are shifted, so "Difficult" is stored under the ID `FM_MANIAC`.

## Not decoded

- Map terrain, forging prices, Bonus EXP values and the support table. Written sources cover them.
