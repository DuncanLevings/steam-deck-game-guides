# Phase notes: Trial Maps 2, 5, 6, 8 to 13 and 16

Evidence: [stages-t01-t19.md](../stages-t01-t19.md), [maps-data.md](../maps-data.md), S003 (lines 2859-3990), S004 (3084-3573), S005 p03 and p05. None of these routes has been played by us.

**How moves were checked.** Every printed route was laid on the decoded board with a pathfinder: start tile, landing tile, order of moves, own-unit clashes, and the cheapest path against the unit's movement using S003's terrain costs. Tile classes other than properties were read from the board's shapes (roads, T-junctions, bridges, plasma), so costs over tiles we haven't named are assumed. On maps without starting units, routes start from the Factory, Airport or Port that builds the unit.

- **T2:** all moves fit. On day 5 the Recon and Lin's Bike end on Gage's two Factories, which blocks building. S003 doesn't say this is the reason.
- **T10:** all moves fit. The Recon's 8 west is only possible from the western Factory (19,8).
- **T5:** all moves fit.
- **T8:** all moves fit once the plasma is gone. The Artillery in the woods at (4,5) reaches the meteor at (5,4). Day 4 and 5 moves only work in the printed order.
- **T9:** S003's six days fit the board as one connected script. Days 1 to 3 are printed as moves; days 4 to 6 are by target, because they need several lucky kills.
- **T16:** all printed moves fit. Day 5's Medium Tank move (3 east) ends on a meteor tile (9,4), so it only works after the enemy has broken it; the step says "if it moved back into its arm". Bomber money: about 22,000 by day 6, assuming 1,000 per property from day 1, minus Lin's boarding.
- **T6:** all moves fit. The day 1 Recon must come from the south-eastern Factory; S003 says either, but 6 east from the other ends in the sea. S004 calls a boat rush unreliable, so a slow plan is included, with our own day marks.
- **T11:** all moves fit. Rain is in the map data (weather flag), which explains the fog.
- **T12:** the plan is Dragon_Fogel's Mech march (S005) with S003's path. S003's Gunboat is left out: its day 6 move (6 west, 1 south) is 9 tiles by river for a unit that moves 7.
- **T13:** Tabitha and Penny are both enemies (S003 and S004 fight both), so scores use armies 2 and 3. S003's directions for the first Tank fights point at tiles nobody can stand on, so attacks are by target. Days 1 and 2 are printed as moves, later days by target.

**Our own additions, not from a source:** fallback plans' day marks, "load if" conditions, and the score arithmetic for enemy counts (from DR-01 and DR-04, assuming units the enemy builds count).

**Verify flags:** none.

**Unknown:** starting funds (the build orders fit an income of 1,000 per property), and what the enemy builds on a retry.
