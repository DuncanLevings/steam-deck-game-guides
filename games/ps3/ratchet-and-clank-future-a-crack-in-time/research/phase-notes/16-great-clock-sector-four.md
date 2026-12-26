# Phase note: 16-great-clock-sector-four (Stage 4, 2026-12-26)

Research pass: `stages.md` ST-17, `missables.md` M15; CT LEVEL_GREAT_CLOCK_D (start GB 1, middle GB 2 incl. the subconscious bonus; Time Keeper main.lua:1596; Braniac gcd_puzzles_main.lua:198); Lua `gcd_puzzles_main.lua` 193-203 (`is_skillpoint_time_fast_enough()` on entering the puzzle-2 victory volume; threshold not in script); `acit_tables.txt` BRANIAC X 40; text bank (skill text "Complete the last time puzzle room in 40 seconds or less", Bypass warning); IGN 106-109; S002 L1838-1884, L2333-2337, L2893; S004 Braniac entry.

## Steps
- `16-great-clock-sector-four-iota`: GB1 IGN 107 + S002 L2333 (taking it returns you to the first platform, IGN). Puzzle 1 and 2 plans follow IGN 107/109's recording logic, written by role; puzzle rewards 3,000 / 4,000 per S002. Mnemonic test IGN 108.
- `16-great-clock-sector-four-orvus`: Fastoon IGN 109 + S002 L2337; Time Keeper IGN 109, CT.

## Gaps
- Brainiac timing basis and the pad colours (below).

## To-confirm
- **Brainiac timing** (`16-...-iota`): **resolved 2026-12-26** (final to-confirm pass). GREAT_CLOCK_D `puzzles/gcd_puzzles_main.lua`: the only check is on entering `VOL_GCD_PUZZLE02_VICTORY` (`is_skillpoint_time_fast_enough`, then award if not done); no other puzzle checks it. Executable: binding 0x28e1d8 → 0x21c8c8 → 0x29ce78 takes player 0's controlled object (class 402, Clank in a time puzzle) and passes only if 0 < t ≤ limit, t being the recorder float (Clank + 0x20f0, recorder + 0xf5340) and the limit `SkillPoints[43].XAmount` at CFG + 0x1a610 (= 40, skillpoint.csv BRANIAC). t is written each frame while a recording slot runs (0x1d9638-0x1d96c8, slot elapsed time), cleared to 0 when a recording starts (0x1d9bd8 from the time-pad code 0x38d18c → 0x1d8d0c), left at its last value when a recording stops, and set to -1 at recorder init (0x1d85fc) and on the puzzle-reset command (0x20f820 → 0x1da23c). Recordings stop at 60 s (constant 0xc7acbc; 3,599-frame cap; warning below 5 s left). So the final recording must be ≤ 40 s, i.e. 20 s or more left on its 60 s clock, matching S002; room time does not matter. Pad colours: the plans name recordings A/B/C by what they do, so the colour disagreement between IGN and S002 no longer affects the step. Step text updated, verify removed.
