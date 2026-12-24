# Phase notes: 41-final-levels

Stage 4, 2026-12-24, from the pack's source library only.

## Evidence used
- Health caps and XP: data.md §6. Ratchet hero XP only in arenas: rates.md §4. Stealth bonus up to +30%: rates.md §3 (TX 589-598, W02 L91).
- RA entries need a save after each max: R-A01 descriptions.

## Decisions
- Final check lists the menus; excluded items named (Hardcore Mode, four Size Matters skins, Prior Heroics).

## Gaps
- Where hero level is shown isn't sourced; the step uses the HUD's full health number.

## Farm rework, 2026-12-24 (game code)
- Titan step: 5 last wins (23,800 XP, 66,000 bolts, 30 min) then Battle Royale restarts for the remaining 135,100 hero XP at a budget of 4,500 per 7-minute run (38,600/h) ⇒ 210 min; est 240m. RYNO 5m (k² makes it a few runs). Health 30m: Clank's top-up at the lab spawner with a 10-minute re-budget; Clank may be about 95,000 short of the full-rate sources (rates.md §4). Phase est 285m, over the 90-minute phase guideline: splitting it needs new phases in game.json, outside this task's scope (flagged).
- Gaps: whether Restart Challenge keeps XP (verify in 40); Clank's real total; the drone XP value.
