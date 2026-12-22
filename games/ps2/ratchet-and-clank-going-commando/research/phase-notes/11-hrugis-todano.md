# Phase notes: 11-hrugis-todano

Research pass 2026-12-22, from the library only.

## Evidence used
- Hrugis fights, race 11,000, no-miss bolt: S004 L2734-2760, L4097-4100; F02 #20 (65 rings); data.md P2-2 (no-miss course spawns the bolt, code). Space challenge names from coverage.json.
- Todano route: S004 L2763-2885; bolts F02 #23, #25 and S004 L4102-4126; boost F03 #8, S004 L4547-4551; skill points S004 L4395-4419, F01; data.md P2-3 (Try to Sleep = 16 Sheepinator hits on Todano squirrels); Hoverbomb 120,000 data.md T1, F04.
- Puzzle answers: S004 L4660-4664 (Electrolyzer), L4728-4750 (Infiltrator). Single source; every plan says "solve it by sight" if the board differs.

## Decisions
- Tour order: You're My Hero + bolt 1 on the first tour (no splash weapons, quit-and-load retry from the landing autosave), rockets after (S004 L4406-4412 advises against doing both at once).
- Try to Sleep right after the Sheepinator, with "fly away and back" to respawn squirrels (resolves the L2884 / L4416 conflict both ways).
- **Unsafe Travels moved to phase 13** (Todano revisit), to keep this phase near its 90m budget; a revisit also starts a fresh tour.
- Hoverbomb Gun: recommended, not required; ifSkipped points to Challenge Mode, where every vendor sells it. Run 2 must catch it if skipped (reported to the coordinator).
- est raised 80m → 90m.

## verify
- `11-hrugis-todano-rockets`: RA wording "during the tour"; whether rockets destroyed after the tour count. Tried: R-A01, S004, F01. Fallback written into the step (do them during the next tour on the phase 13 visit).
