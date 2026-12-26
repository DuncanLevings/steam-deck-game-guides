# Phase note: 05-great-clock-sector-two (Stage 4, 2026-12-26)

Evidence: `stages.md` ST-06; `missables.md` M15; S002 L930-991 (walkthrough), L2294-2306 (gold bolts 2-3), L2887-2899 (Temporal Pacifism, What Goes Up), skill list (Orvus' Son, Custodian of Time); IGN 033-036; S004 (Temporal Pacifism, What Goes Up, Orvus' Son); Lua `GREAT_CLOCK_B/main.lua` L2553-2566 (Temporal Pacifism: a Teratrope kill watch between `SKILL_PT_VOL_START` and `SKILL_PT_VOL_END`), L2472-2481 (bypass warp per puzzle); `collectibles.txt` (GCB02_CHAMBER GB 2; five bucket-of-win puzzle segments); `enemy.csv` (HBS 30 HP); Fandom WB005 (sonic waves, slam shockwave); text bank (room names Quantum Annex 1-3 and Paradox Substation 1-3, skill-point descriptions, "Bypass puzzle? ... may prevent you from earning certain skill points", time-pad hints).

## Steps
- `05-great-clock-sector-two-sigmund`: IGN 033 and S002 L934-948. Gold bolt at the wall by the hanging steps (IGN 033 right of the wall; S002 L2294 right side of the building). Puzzle 1 and 2 solutions: both sources give the same logic but name opposite pad colours, so the step says "first pad / second pad".
- `05-great-clock-sector-two-puzzles`: subconscious IGN 034, S002 L952-958 (Time Bomb R1, one at a time, three repairs, three Qwark waves, slam = jump + ■ ■). Puzzles 3-5 IGN 035 and S002 L962-970 agree in logic. What Goes Up: S004 (crates right after the staff, knock out supports under a second-row crate) and S002 L2899 (bomb a stack, hit the bottom row). Orvus' Son cumulative (text bank "Timebomb 250 projectiles"; S002; S004).
- `05-great-clock-sector-two-scrambler`: IGN 036, S002 L974-982 (Teratropes at two thirds and one third). Junior Caretaker on the kill (IGN 036, data §3).

## Conflict: which room is Temporal Pacifism
- The in-game description says Quantum Annex 3; S002 takes it as the puzzle right after the Mnemonic Station; S004 says the room is actually "Paradox Substation 2". The text bank has both name sets, so the game names its rooms on screen. The Lua kill watch sits in GREAT_CLOCK_B; volume positions were not decoded, so the room can't be pinned from data.
- Settled for play by covering every candidate: the step tells the player to harm no Teratrope in any of the three puzzle rooms after the station. No `verify` needed: the instruction is correct whichever room it is, and the done condition is the pop-up.
- Bypass is not offered as the method: the game's own text warns bypassing may block skill points, although S002 used it on a return.

## Route items (for the coordinator)
- **Orvus' Son (`sp-orvus-son`) can't finish in this phase**: 250 Time Bomb catches across the game. The step starts it and keeps the planned mapping, but the checklist item would be ticked early. Suggest moving its coverage to the skill-point sweep (27) or to wherever Ratchet's Time Bomb farm is placed (S002 suggests the first mech in Axiom City once Ratchet has the Time Bomb).

## Gaps
- None that change what the player does.

## To-confirm
- None added in this phase.
