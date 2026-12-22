# Phase notes: first Trial Maps (T29, T24, T17, T36, T37, T38, T35, T4, T3, T1)

Evidence: [stages-t01-t19.md](../stages-t01-t19.md), [stages-t20-t38.md](../stages-t20-t38.md), S002 to S005 raw text, the ROM boards and S003's movement chart. None of these plans has been played by us.

**How moves were checked.** Every printed move was laid on the ROM board from the unit's start tile, or from the Factory or Airport that builds it, and its cheapest path was compared with the unit's movement. Terrain names for some tile codes are inferred: `0x21` as woods, `0x142` to `0x147` as plasma, `0x148` to `0x14b` as beach, `0x19a` as temporary port, `0x22` as beach. The source routes fit those readings. Enemy units in the way can't be checked.

- **T29:** S003's 429 line, days 1 to 11. One slip: day 5 sends the Recon 3 west, 1 south, which is off the map. 2 west, 1 south puts it on the HQ, and its later moves then fit exactly. The step says "back to your HQ". Day 8 puts the Rockets exactly 5 from the enemy HQ.
- **T24:** S003 fits on every move. The first Infantry's day 5 tile is the mountain beside the HQ, the only land tile next to it.
- **T17:** day 1 is S003 and fits. Days 2 to 5 combine S003's HQ capture with the target order of S002 and S005, written by target.
- **T36:** S003 fits on every move. Our research note says day 7 has no margin, but day 7 still gives Speed 95.
- **T37:** S003's Infantry route fits (rivers cost Infantry 2). The one-Infantry plan is from S004 and S005. S005's "center factory" is the island Factory north-west of the middle.
- **T38:** S003 fits on every move. The money works out to exactly 20,000 on day 8, at 1,000 per property.
- **T35:** S003, S004 and S005 agree, and the moves fit.
- **T4:** S003 fits except the Infantry. Its day 5 move (1 east, 1 north) leaves it one tile short of the HQ on day 7. 2 east, 1 north fits all later moves, so the step uses that. The last Tank's day 7 move (3 east) is the tile west of the HQ, so that attack is written by target.
- **T3:** S003 fits on every move. The day 6 fallback is from S005.
- **T1:** S003 fits on every move. The slow way is S005 and S004, written by area.

**Our own additions, not from a source:** the T4 fallback day, waiting a day on T35 and T38, parking the Bomber on an empty Factory on T38 as part of the landing, and joining the second Infantry on T24.

**Scores** come from `score.mjs`. On maps with no starting units, Technique depends on what the enemy builds, so the steps give examples by enemy count.

**Verify flags:** none.

**Unknown:** how often the enemy follows S003's scripts on T29, T4, T38 and T1. Each step says what to do when it doesn't.
