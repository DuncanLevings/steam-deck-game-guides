# Phase notes: 18-treehouse-2

Research pass 2026-12-24, from the library only.

## Evidence used
- Challenge 3 `("\(.:...:.)/")`: 10 start, finish "1(?)", ASCII course, no solution (S002 B5836-5958).
- Challenge 4 `\m/>_<\m/`: 11 (or 10) start, 3 finish in 3 houses of 1; S002's numbered solution (B5923-5954), written on the PS2 port. Its numbering is inconsistent (bots 2-5 told to swing, then "bridge where bot 2 detonated"; a bridging bot is said to enter a house), so the plan gives the outline in order (top-floor detonate, rope swings, right-end detonate -> house 1, lower-floor bridges right to left -> house 2, pad-turned bot detonates at the rightmost bridge spot -> house 3) rather than a bot-by-bot script.
- Fifth name `<'U(:;;:::::::;;)~` with a placeholder description: TX 1078-1087 (stages §B12).

## Decisions
- Fifth-challenge check is an info step: note name, goal, prize; win it if playable. If it exists, a coverage item must be added (report to the coordinator; not done here).

## Verify
- `18-treehouse-2-challenge-3`: no solution; goal count uncertain; TV order. Tried: S002, S001, S003, R-A01. Next: read the TV goal; relay for a video if stuck.
- `18-treehouse-2-challenge-4`: PS2-sourced outline, 10 vs 11 bots. Tried: S002 only source. Next: count bots on the PSP.
- `18-treehouse-2-fifth-check`: fifth challenge playable? Tried: text bank (names only), S002 (four). Next: the TV menu.
