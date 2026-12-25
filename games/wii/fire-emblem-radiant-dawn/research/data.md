# Game data: Fire Emblem: Radiant Dawn (US)

2026-12-24. The game's data is readable. Core tables, placements, scripts and text are decoded from the owner's disc image.

## Files

| Id | File | Identity | Build match |
|---|---|---|---|
| D01 | Owner's `Fire Emblem - Radiant Dawn (USA) (Rev 1).rvz` (private copy in `source-notes/rom/`) | RFEE01, disc header revision 1; 2,775,760,420 bytes; RVZ SHA-1 7c5c6885cde083b329ff073b0bc71591de4b2cb4 | US Rev 1. The RVZ records the original disc's hashes (CRC32 ce7e4abc, SHA-1 1b75077919326bbd4396fb59961b17da599eea07), which match GameTDB's version 1 entry. Those are recorded values: the full disc was not rebuilt and hashed |
| D02 | `main.dol` from D01 | 3,900,960 bytes, SHA-1 d1b8deabfec5a96bf38945665ffe203867612c1c | Same disc |

The partition header and title metadata both say revision 0; only the outer disc header says 1.

## Tools (private, `source-notes/tools/`)

- `rvzwii.cjs`: Wii RVZ reader. `extract.cjs`, `unpack.cjs`: file extraction and decompression.
- `bin.cjs`: labelled tables. `fe10.cjs`: characters, classes, items, skills, supports, chapters, text. `dispos.cjs`: placements. `cmb.cjs`: event script decompiler.
- `validate.cjs`, `validate2.cjs`, `hardcheck.cjs`: the checks below. `grab.cjs`, `text.cjs`: source capture. `check.ts`: validates this pack only.

## Decoded and checked

| ID | Table | Check | Result |
|---|---|---|---|
| DAT-01 | Character growths and bases (461 records) | S005 | 73/73 and 73/73 |
| DAT-02 | Class growths (171 records) | S005 | 125 match, 2 differ (Thief Mag: disc 15, S005 10; Skrimir's Lion Lck: disc 20, S005 40), 22 rows use other names and are unchecked |
| DAT-03 | Class stat caps | S005 | 127 match, 0 differ, 22 unchecked (names) |
| DAT-04 | Weapons (296 item records) | S005 | Beorc weapons: 121 match. 1 differs (Bronze Dagger crit: disc 5, S005 none). 3 tail weapons differ only because S005 leaves weight blank. 2 names unmatched. Laguz weapons unchecked: the captured table's columns are shifted |
| DAT-05 | Skill capacity costs (142 skill records) | S005 | 63 match, 2 differ (Corrosion: disc 10, S005 15; Glare: disc 0, S005 30) |
| DAT-06 | Unit placements, 10,211 entries | Structure | No overruns; all but one entry type have a known unit and class (one story-only Tibarn pair) |
| DAT-07 | Which file is which difficulty | S006 enemy tabs | `_n` = Easy, `_h` = Normal. Most listed enemies match in every compared chapter; the misses are mostly class-name differences |
| DAT-08 | Hard enemies | S006 Normal and Hard tabs | No Hard placement file exists: Hard reuses `_h`. S006 lists 1,991 of 2,088 paired enemies at 2 levels higher, 65 the same (mostly bosses), 31 at +1, 1 at +3. The rule in the game's code is not located |
| DAT-09 | Event scripts, 3,627 events | Decompile without faults | 3,624 clean, 3 with faults (not yet looked into) |
| DAT-10 | Bonus EXP per chapter | Read from scripts, some values compared by eye with S005 | The compared values agree. Hard pays half. Not checked by script |

## Added after the scope answers

| ID | Table | Check | Result |
|---|---|---|---|
| DAT-11 | Promotion gains | S005 | 9 match, 0 differ, 10 rows unmatched by name |
| DAT-12 | Shops and bargains, one file per difficulty | None | Decoded; stock differs between Normal and Hard |
| DAT-13 | Forge cards: 12 cards with weights | None | Decoded. The meaning of each bonus byte is not confirmed |
| DAT-14 | Supports: 45 named bond pairs; buddy pairs use speed types 0 to 4 | None | Decoded |
| DAT-15 | Base conversations: titles and participants | None | Decoded |

## Readable, not checked or not decoded in detail

- Epilogue conditions and chapter table: read, not checked.
- Hidden items: the scripts call a treasure function in most chapters; positions are not extracted.
- Map terrain: not looked at.

**Naming trap.** The disc's internal labels don't match the US menu: internal Normal (`_n`) is US Easy, internal Hard (`_h`) is US Normal, and internal Maniac (`_m`) is US Hard.

**Script decoder corrected 2026-12-24.** Comparisons were shown shifted by one and calls to local functions were dropped. After the fix all 3,627 script events decode without a fault, and every script and digest was regenerated. No reward, recruit or flag condition changed; the affected numbers were boundaries (46 and 40 defeats, 3-3 turn limit, second run = run 2 or later).
