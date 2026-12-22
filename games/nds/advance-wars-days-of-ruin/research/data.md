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
| D07 | Terrain grids | `/map/*.map`: width, height, then 16-bit tiles | Sizes read. **Tile meanings not decoded yet** |

## Not decoded yet

- **Rank formula and thresholds.** The day limit is known; how Speed, Power and Technique add up is in code, not a table.
- CO ids to names, beyond those that can be read from the text.
- Terrain tiles, property owners and starting funds.
- Which counters the medals read, and the unlock conditions for COs, music and colours.
- The exact meaning of a map's links. They look like "clearing this map opens these", which needs a written source or a code check.
