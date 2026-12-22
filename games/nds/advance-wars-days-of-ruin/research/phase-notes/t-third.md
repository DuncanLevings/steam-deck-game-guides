# Phase notes: Trial Maps 18 to 28

Phases: t18, t19, t20, t21, t22, t23, t24, t25, t26 (two parts), t27, t28. Evidence: [stages-t01-t19.md](../stages-t01-t19.md), [stages-t20-t38.md](../stages-t20-t38.md), S003 4040-4869, S004 3600-4086, S005 p01, and the decoded boards. None of these plans has been played by us.

## How moves were checked

Every printed move was walked on the decoded board with movement costs from S003 lines 381-438, from the building tile on maps without units. A scratch script did this (`board.mjs` stops with an error on maps that have no starting units, after printing the grid). Terrain classes that `data.md` doesn't name were inferred: `2a` and its neighbours are sea, one-tile-wide water is sea too (S005 sails it on T20), `92 93 f2 f3 10 50 112 113 b6` are beaches, on T19 `22` is beach. If an inference is wrong, a drop tile could be wrong.

## Per map

- **T18:** S003's route fits on every move. The board shows water on three sides of the enemy HQ, with one bridge, where the Rig stops.
- **T19:** two armies only. The ROM's CO bytes 3 and 2 are unused: there are units for armies 1 and 2 and `raw8` gives two armies. Scored with 26 enemies against 16. The step uses S005's eastern-edge plan, because S003's needs exact enemy moves and flies the Bomber through a Missiles unit's starting reach on day 2. The Bomber, T Copter and landing tiles are ours, traced from the start tiles; S005 names none.
- **T20:** S005's plan, with tiles worked out from the board. Gunboat 1: 7, 7 and 4 moves to the beach on day 5, matching S005's day and its Speed of 130. S003's rout isn't used (needs one exact enemy build). S004's remark about the shore is wrong for the HQ side: the beach is 2 tiles west of the HQ.
- **T21:** S003 fits. "Central Factory" is the forward one in the middle land, "eastern" the one east of the HQ.
- **T22:** S003 fits once the T Copters are numbered. Its closing "surround the Factory" is written by target. Blue is army 2, Yellow army 3.
- **T23:** S003 and S004 fit. The third Recon's day 8 move is by target (the two disagree).
- **T24:** S003 fits. The HQ's only land entrance is the mountain to its west.
- **T25:** S004's plan fits. Its day 4 "west Bike 1N 4W" is the Airport Bike.
- **T26:** S003 to day 9 fits with three corrections. Day 7: Rig 1 north, 4 east (printed as south, which costs 8). Day 8: the last three cities need moves of 2, 2 and 3 tiles. Day 9: "7W 1N" leaves the map, so the Gunboat goes 5 north, 2 east. The sea road from there to the beach is 20 tiles, which gives day 12, the source's own earliest landing. Days 10 on are ours, from the board and both outlines.
- **T27:** four separate armies, all against all: S003 and S004 describe Tabitha attacking Penny. Scored with 27 enemies (2, 3, 4) against 7. Days 1 and 2 fit; the northern Mech's day 2 step is ours, so that it can reach Will's HQ on day 3. From day 3 the text is by target.
- **T28:** S003 fits. Two meteors break on the fast win; the board has 15. The four extra meteors for medal runs follow S004's slow route. Not known: whether broken meteors still count if the map is then lost.

## Verify flags

- `t26-bounty-river-2-middle`: enemy behaviour in the top sea after day 9.

## Open

- Which plasma tiles vanish with which meteor isn't decoded. T28 relies on S003's route having worked.
- S003 says rivals destroying each other lowers Technique on T27. The formula in DR-04 doesn't include that; the step mentions only joins.
