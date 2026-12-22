# Game data

Read 2026-12-21. **The game's own data is readable and is this pack's primary evidence.**

## File

| Item | Value |
|---|---|
| Source | Owner-supplied ROM, kept in `source-notes/rom/` (git-ignored) |
| Build | North America, game code `YW2E`, maker `01`, revision 0 |
| SHA-1 | `d7ac135e1144729839881dae29a1184c88ed6b2c` |
| MD5 | `b92cd828815becba6eda4c715c433ab0` |

This is the file the owner plays. It is also the likely base for The Dawn After Ashes; that hack's docs don't state a base hash, so check it when that pack starts.

## Tools

Small Node scripts in `source-notes/tools/`, run from `source-notes/`: `nds-list` (file system), `nds-extract` (LZ10), `mess-dump` (text banks), `arm` (code and overlays), `tbl` and `xref` (table search), `decode` (writes `decoded/data.json`), `make-stages` (writes [maps-data.md](maps-data.md)).

In Git Bash, set `MSYS_NO_PATHCONV=1` before `nds-extract`, or its path pattern gets rewritten.

## Decoded tables

| Id | Table | Where | Check |
|---|---|---|---|
| D01 | 26 units: cost, move, ammo, vision, range, fuel | overlay 0, RAM `0x21b5c6c`, 112 bytes each | `check-units.mjs`: ammo and fuel match on 701 deployed units across 25 of 26 types (the Seaplane is never pre-deployed). Two scripted exceptions: C2's Tank has no ammo, C19's War Tank has no ammo and 10 fuel. Ten pre-deployed Trial Maps store 100/100, read as full. 11 prices and 10 move values in S002 agree, and so do its Artillery, Rockets, Missiles, Battleship and Anti-Tank ranges |
| D02 | Damage chart, primary and secondary weapons, 26 × 26 | same records, offsets 24 and 56 | 7 matchups quoted by LP Archive (S002) all agree, such as Bomber on War Tank 75 and Submarine on Cruiser 20. Unarmed units are all zero |
| D03 | 26 chapters and 38 Trial Maps: name, day limit, fog, COs, links | overlay 0, RAM `0x21b30e0`, 80 bytes each | Day limits match Wars World News' published 100-point limits on 6 of 6 maps seen in search extracts (C1 to C4, T1, T22). Names match on T1, T22, T29 and T34 |
| D04 | Starting forces, including HP, ammo and fuel | `/dispos/` | C2 matches StrategyWiki exactly, including the 80% HP Recon and the Tank with no ammo |
| D05 | Scripted waves | `/dispos/cmpNN_MM` | C6, C24 and C25 not yet checked against a walkthrough |
| D06 | Win and loss conditions, war room tips, medal goals, CO text, music list | `/mess/e_mess_*` | US English bank. The `u_` bank is the European English text |
| D07 | Map grids: properties by owner, silos | `/map/*.map`: width, height, then 16-bit tiles | Written to [properties.md](properties.md). Neutral properties are tiles `0x1c1` to `0x1c4`; each army has a block of five from `0x1c5` (HQ, Factory, City, Airport, Port). Com Towers start at `0x1b9`, Radars at `0x1d9`, silos are `0x180`. Checks: no map gives an army two HQs; T9 and T32 have the radar the walkthroughs name; C23 has two enemy Com Towers and six silos, as S004 describes. Other terrain tiles are not named |

## Not decoded yet

- Power and Technique in code. The formulas come from S003.
- **Allied armies count as yours in Technique** (units and losses), settled 2026-12-21. S003 defines it by "allied" units. C7 13/(12+1), C11 14/14 and C18 19/18 give 112, 112 and 115, which fits S003's maximums (399, 406, 365). C18 with five losses gives 101, S002's score.
- **C4 and C11 score as if there were four more enemies** (S003, no reason known). Both fit the published scores.
- **C12 doesn't fit exactly:** the rule gives 100 with no losses, S002 got 108. The step says "about 100, can be higher".
- Terrain other than properties and silos, and starting funds.
- What each medal counter counts (see TC-05).

## Settled by comparison with S003 and S004

- **Damage chart:** 258 of 260 cells in S003 match D02. The two misses are both B Copter rows (Artillery 64 against 65, Rig 65 against 70), so the ROM is used.
- **Day limits:** 59 of 64 match S003. The rest are S003 slips (C7, C8, C14, C21, C24). C7's 8 days is confirmed by S002's result screen and S004.
- **Medal goals:** the code table in overlay 0 holds the same goals as the ROM text, with play time stored in frames. S004's list differs from the game on many goals; don't use it.
- **CO ids:** see [systems.md](systems.md) SY-02.
- **Map links:** clearing a map opens the maps it links to (SY-09).
- **Weather flags:** bit 0 of the map flags is fog, `0x1000000` snow (C15), `0x2000000` rain (T11). C8, T22 and T37 have fog although S003 doesn't list it.
