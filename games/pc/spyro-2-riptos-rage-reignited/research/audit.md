# Data audit — Spyro 2: Ripto's Rage! (Reignited)

Run 2026-12-22, after the last edit to the steps, with `source-notes/tools/audit.mjs` (private). It compares the numbers in the finished steps, handbook and level cards with the decoded tables in data.md. Prices, gates, powerups and speedway seconds are read from data.md. Challenge and object counts are listed in the script itself, taken from data.md and methods.md.

| Group | Checks | Failed |
|---|---|---|
| Steps found (129) | 1 | 0 |
| Moneybags prices | 38 | 0 |
| Gates | 31 | 0 |
| Powerups: enemies and seconds | 103 | 0 |
| Speedways: targets, seconds, records | 28 | 0 |
| Challenge and object counts | 46 | 0 |
| Orbs, talismans, gems and totals per world | 79 | 0 |
| **Total** | **326** | **0** |

- **Does the audit work?** Seven wrong numbers were planted in a copy, and all seven were found. An earlier version missed two, so its number matching was made stricter.
- **Not covered**: places, directions, tactics and achievement conditions. Two readers compared those with the source notes on 2026-12-22. Nobody has played the guide yet.
- `source-notes/tools/rules.mjs` checks areas, `at`, done conditions, boss layers, title lengths, boss names in the open handbook topics, and banned save advice: nothing found.

## Final review, 2026-12-22

Every step and topic was read again. Fixed: the Canyon Speedway time step now names the run that counts up, like the other three; the second boss's behavior moved out of the visible text; the last reward is hidden in the handbook; one step was typed as a grind and isn't one. The text after "Before" in every area now reads as a sentence (40 areas).

Page check: an earlier pass counted folded steps as open. It was redone on what is visible: 129 steps and 80 threat and plan layers, nothing cut off.
