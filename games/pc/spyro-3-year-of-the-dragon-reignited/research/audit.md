# Data audit — Spyro: Year of the Dragon (Reignited)

Run 2026-12-22, after the last edit to the steps, with `source-notes/tools/audit3.mjs` (private). It compares the numbers in the steps, handbook and level cards with data.md, stages.md and each other: Moneybags prices, egg gates, speedway and powerup seconds, challenge and object counts, eggs and gems per level, totals per world.

**557 checks, 0 failed.** The expected prices, gates and counts are listed in the script, taken from data.md, stages.md and methods.md.

- **Does the audit work?** Four wrong numbers were planted in a copy, and all four were found. This was done twice.
- **Not covered**: places, directions, tactics and achievement conditions.

## Fact-check

Three separate readers compared the steps and the handbook with the source notes. They raised 39 points. Most were applied; those the game's own text or files contradict were not (the 2 minutes in the skate contest, the blue goal in cat hockey).

## Rules and pages

- `rules.mjs`: areas, `at`, done conditions, boss layers, title lengths, boss names in open topics, banned save advice. Nothing found.
- Pages, at 1280 × 800 and 1280 × 712 with the largest text: 217 steps and 37 threat and plan layers opened, nothing cut off. The 13 topics, the level list, four level cards and the progress page were checked at 1280 × 800.
- Nobody has played the guide yet.
