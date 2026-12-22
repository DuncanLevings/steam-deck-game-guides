# War Room group C: maps 2, 6, 10, 11, 14, 16, 18

No source has a guide for these maps on Dual Strike. **All seven plans are ours, from the game data, and unplayed.** Each S-rank step carries one `verify`.

## Evidence used for every map
- Board, properties and income: `board.mjs` records 139, 143, 147, 148, 151, 153, 155. Limits and enemy COs: `data/maps.json`. CO effects and prices: `data/cos.json`, `data/units.json`.
- Ranks: `research/data.md` → Scoring. War Room Technique is 110 minus the share lost, so 30% lost still gives 80. Speed loses 100 / (3 × limit) a day.
- Single battle save, deleted by a win: `research/data.md` → Saves. Units fielded are shown under Intel → Status: `raw/S001-nintendo-manual-us.txt` L238-244.
- Star charge and tag rules: `raw/S016` section 3, `notes/systems.md` section 1.
- Ideas only: `games/switch/advance-wars-1-2-re-boot-camp/research/warroom.md` section 5 (Bounty River: Grit and Battleships; Rivers Four: northern enemy first; Terra Maw: northern port, not used).

## What was checked
- Scripts in `source-notes/tools/tmp-warroom-c/`: `opening.mjs` replays every written build and move of days 1 to 3 (and the transport legs after that) and checks money, free bases, move cost, drops and capture days. `path.mjs` gives travel days. No error left. Openings are paid at full price, without Sale Price.
- The checks ignore enemy units. Enemy arrival days are the shortest possible travel times, not observed play.
- The ring idea (fill the four tiles around the HQ, which also stops the bases there from building) follows from the building rule and each board's HQ neighbours. How the computer reacts is unknown.

## Per map
- **Moji Island:** Sami. Forward base (20,6), bridges (8,18) and (9,18). HQ (13,11).
- **Land's End:** Sensei then Sami. Airports (5,5) and (22,17). HQ (26,5) has a base on all four sides.
- **Mial's Hope:** Jess. Airport (22,17), bases (23,19) and (29,17). HQ (34,23).
- **Bounty River:** Grit. Port (13,12) is 42 sea tiles from the enemy beach; the home ports are 84. Beaches (24,4) and (24,6). HQ (26,4).
- **Dire Range:** Sensei then Sami. Airports (18,11), (8,9), (18,22); block at (24,21); pass (34,5) to (34,11). HQ (34,3).
- **Terra Maw:** Eagle then Sami. Base (8,3), airport (17,5). No land link between the two sides. HQ (24,19).
- **Rivers Four:** Max. Bridges (9,3) and (18,14). HQs (22,2) and (22,14).

## Open
- Day marks after day 3, enemy unit counts and so the kills needed: estimates.
- Whether Sonja's properties become yours when her HQ falls: written as "if".
- Whether the CO picked first starts a tag battle: assumed.
