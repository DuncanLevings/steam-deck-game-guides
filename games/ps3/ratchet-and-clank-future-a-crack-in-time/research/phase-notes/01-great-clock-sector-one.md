# Phase note: 01-great-clock-sector-one (Stage 4, 2026-12-26)

Evidence: `stages.md` ST-01; `missables.md` M3; `confirm-code.md` §6 (Outta Time limit); S002 L704-741 (walkthrough), L2905-2909 (Outta Time); IGN 004-006; S004 Outta Time entry; Lua `GREAT_CLOCK_A/main.lua` L1114-1128 (timer between `SKILL_PT_VOL_START` and `SKILL_PT_VOL_END`); text bank (mission names, skill-point description "Get through the entire level in 300 seconds").

## Steps
- `01-great-clock-sector-one-escape`: route S002 L718-724, IGN 004; calibration IGN 005 (L1 for up and down) and S002 L726 (right stick until green). Two sources differ on whether L1 is needed; the step tells the player to follow the prompt.
- `01-great-clock-sector-one-caretaker`: route IGN 006 and S002 L732-741 agree step for step. Gold bolt seen from the Jasindu room is the GC1 return bolt (ST-27, phase 24). Rude Awakening at the end (IGN 006; text bank; `facts.md` C1). Outta Time: 300 s (CSV XAmount, IGN 160, S002, S004); Lua timer starts at a start volume and the start time is a level variable set to 0 on load, so a reload after the start volume would make the check fail: hence "don't quit, Restart or load". Deaths keep the level running (checkpoint respawn, no reload).
- Retry: no in-session retry. S004 says a return through the Clock teleporter works; `missables.md` M3 could not confirm the timer re-arms on a return. Fallback named generically as the skill-point sweep (27) and Challenge Mode.

## Decisions
- Phase est cut from 30m to 20m (two short steps, 17m of step budget).
- The route is in `:::plan` (scripted route through a timed challenge, owner rule 2026-12-17); the rules (300 s, no reload, skip crates) stay visible.

## Gaps
- Where exactly the timer's start volume sits is not mapped (no positions decoded). The step plays safe by asking for speed from the first moment.
- Whether a GC1 return re-arms the Outta Time timer: open in `missables.md` M3, owned by phase 24/27 (not flagged here; the first-visit attempt is fully described).

## To-confirm
- None added in this phase.
