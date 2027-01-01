# Audit

2027-01-01, after the final pass on open questions.

## Compared with the decoded game (version 1.1.1)

- **Recipes:** 110 lines in the steps and the handbook name a craftable thing with its materials. All match the game's tables. The script lists four more lines to look at; each names several things in one line, and each was read by hand.
- **Field bosses:** all 90 entries match the game's list in place and level. One was wrong before this pass (Dualith at the World Tree lake, 55 instead of 75) and is fixed.
- **Lists:** Pals (288), field bosses (90) and pickups are generated from the decoded data.
- **Ground:** the terrain at every base site was measured and agrees with the ore positions.

Run again with `node research/source-notes/tools/audit.mjs`.

## Coverage

541 items have a step, 16 repeat missions are excluded with a reason. Pack check: 0 errors, 0 warnings.

## Not independently checked

- Nothing has been played. Boss plans, times and levels reached are estimates.
- Nothing was run on a Deck, and no mod was tried.
- No second reviewer read the guide.
- Research notes per phase are in state.md and the topic files, not in separate phase notes.
