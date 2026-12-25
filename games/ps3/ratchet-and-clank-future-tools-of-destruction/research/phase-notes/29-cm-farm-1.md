# Phase notes: 29-cm-farm-1

Stage 4, 2026-12-24, from the pack's source library and decoded data only.

## Evidence used
- Farm level choice: `level.csv` spawned weights (CRAGMITE bolts 8,599.4 / XP 146.3 / Raritanium 1,719.9 per point; RETURN 11,973.7 / 179.8 / 2,394.7; MERIDIAN 5,073.6 / 40.5 / 253.7), `stages.md` §B.
- Cave loop after Reepor is finished: level Lua `cragmite ruins/scripts/main.lua` (mission scripts load only before their flags; `c_backarea_elevator` activated and `c5_dialog_war_stories` loaded once TRAVERSAL_DONE), `c5_second_arena.lua` (`if true`, always runs: Cragmites, then `c5d_mature_crag`), `c3_first_arena.lua` (runs unless at its checkpoint; two spawners), `c1_traversal.lua` (spawn-ins and `c2` spawners in a `while true` loop; `c4` gauntlet only before TRAVERSAL_DONE). Walkthrough support: Cragmites up the elevator behind the ship on a return visit (S002 L4578-4583, S003 L408-415). Pods release about 10 then stop (S001 L3319-3325).
- Weapon XP thresholds per level: `weapon.csv` (tod_tables.txt L25-219); the group figures sum to `endgame.md`'s 1,201,895. XP per hit from the weapon doing the damage, stops at 5 until the Omega (S002 L425-428, S004 L148-156).
- Multiplier rules: S002 L4941-4954, S004 L1504-1514.

## Decisions
- Session targets are weapon levels (8 / 9 / 10 except RYNO + 50 M bolts / RYNO 10 + 999 health): visible in the weapon menu, so done conditions are checkable without XP numbers. Minutes per session = XP from the table ÷ measured rate (bolts too for 33), the SAC pattern.
- Measuring weapon from the 40,260 group (equal level costs 7,500/9,000/10,800/12,960 across all five), excluding the Tornado Launcher (tilt).
- Stub note said "measured in 30-cm-farm-1": stale; measurement is here.
- Phase title changed from "CM: farm 1 (measure)" to the middle-dot mode style (writing-style: no abbreviations in titles). Same for 30-35.

## Verify
- 29-cm-farm-1-measure: how far back through the caves the path stays open on a revisit, pod counts in CM, and whether a quicker reset than flying away and back exists. Tried: level Lua (above), S001, S002, S003, W08. Next: on device.
