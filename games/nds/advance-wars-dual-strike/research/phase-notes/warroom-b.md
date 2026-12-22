# Phase notes: warroom-b

Sources: `raw/S004-wwn/S004-warroom-aw3-wr3-NN-*.md`, matched by name. Boards: `board.mjs` records 154, 156, 158, 161, 166 to 173, 176 to 178 (upper screens 182, 183). Opening moves with coordinates were run through `tools/tmp-warroom-b/sim.mjs` (start, landing tile, movement cost, enemies ignored). Later days are written by target. Limits are from the game data; the site gives 41 / 36 / 35 for Lost Basin / The Ring / Watery Downs, the data 40 / 35 / 34.

| Phase | Source page | Board check, changes, open points |
|---|---|---|
| w17 | wr3-26, whole D2D and closing text | Sonja east, Sami west. Jess chosen from the page. Kill count is our estimate |
| w19 | wr3-28, whole page | Sami variant (3 Stealths, Victory March) instead of 6 Stealths. Day 5 Lander move is 5 east, not "all the way" (road behind the beach). Day marks of part 2 are ours; the page only gives Grit's fall on day 21 to 25. Landing beach (5..7,34) from the board |
| w21 | wr3-17, first strategy, Max line | Day 6: the page sends a second Recon to a tile already taken; written as "next to it" |
| w24 | wr3-20, 9-day strategy | All moves fit |
| w29 | wr3-35, whole page | Jess chosen. No ground route from the south to Drake's HQ (path tool), so he is taken by air |
| w30 | wr3-36, D1 to D6 and closing text | Day 2 Recon move is 4 east, not 5: (8,0) is the enemy base. Seams (2,5), (11,3), (16,5) and the order Lash then Koal are ours: `verify` |
| w31 | wr3-23, fast strategy; general one as fallback | All moves fit |
| w32 | wr3-24, fast strategy | Page never says when the APC loads; day 3 fits by distance |
| w33 | wr3-25, whole page | Day 4 "1E 6S" only fits the west boat. South-west base to Jess's HQ runs along the beach and through seam (11,18): path tool |
| w34 | wr3-32, first strategy | All moves fit |
| w35 | wr3-33, whole page | Tile owners swap the data order: Sonja west (player 3), Lash north-east. Route to Lash from the path tool |
| w36 | wr3-34, first strategy, Andy line | Day 3 east Recon is 3N 1E onto the free base, not 4N 1E: only this fits its day 4 move and the page's Kanbei line |
| w39 | wr3-39, whole page | Page ends with "enemy HQs" on day 6 and never mentions taking Kindle's: `verify` |
| w40 | wr3-40, whole page | Moves fit. Lower screen only has to be won |
| w41 | wr3-41, whole page | Moves fit. Days 9 to 11 of the captor's walk checked on the board |

- Terrain type 22, "Lab" in `board.mjs`, is a **Com Tower**: the pages call the same tiles towers (Megalopolis, Colin line; Pipeline, "three comm. towers").
- Technique in w36: the page scores 300 with 2 losses out of 19, slightly over 10%.
- Not settled: whether a reload re-rolls the enemy's choices (w21 page says some days are fixed the day before).
