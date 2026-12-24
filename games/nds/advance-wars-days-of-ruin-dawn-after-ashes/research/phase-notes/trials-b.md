# Trial Maps without a day limit (group trials-b)

Everything rests on map data, movement costs and the scoring rules. No walkthrough exists. Gaps were tested by blocking tiles and searching for any vehicle path (`source-notes/tools/tmp-trials-b/block.mjs`); routes come from `path.mjs` there. How the computer builds and moves is unknown on all 14 maps. Incomes assume that HQ, Factories, Airports and Ports pay like cities, and that temporary bases pay nothing.

- **T10:** vehicles enter the basin only through (9,4), (10,11) and (15,10). Unknown: whether the first army's living units count when its HQ falls.
- **T13:** Gunboat to the temporary port (12,2), Infantry walks onto (14,2). Artillery on (3,6) covers both bridges' near ends. Unknown: whether a temporary port owned by the enemy allows unloading.
- **T1:** all vehicles pass (4,8) to (4,10). Income 7,000 against 18,000, so the wall may not hold.
- **T11:** vehicles cross x=11 at y=2 to 4 only. Tasha's Bomber is at 180% attack.
- **T7:** the map tiles give army 1 both HQs and army 2 none, so only a rout wins. What the loss of one HQ does is unknown. Ring road closes at (8,1) and (6,13).
- **T2:** six Rockets on enclosed cities. The march stops (4,11), (9,11), (11,9), (13,7), (16,6), (18,4), (21,3) are outside range 3 to 5 of all six. No safe path for foot soldiers or Bikes exists on that route, so they rely on the Rockets being dead or on fog.
- **T14:** the Hard record has a null start-unit pointer, and the loader (arm9 20a8b2c) then loads nothing. File `dispos/t14` (Infantry in a Gunboat at 12,17) fits the map but isn't referenced. With no Factory either, the map may be unplayable.
- **T8:** no gap to hold, 3,000 a day at the start. Weakest economy.
- **T3:** 14 units against 17, no production: Technique at most 125, total at most 275. **S isn't possible by the decoded rules.** After the day 1 moves, no enemy can hit any unit (`t3.mjs`).
- **T9:** vehicles come over (8,8)/(9,8) or through x=10, y=12 to 14. Road (9,11) is within 2 of both exits.
- **T12:** no land route between bases. The HQ strip needs a guard brought by Gunboat.
- **T5:** vehicles reach the north-east only through (17,2). Four Factories touch the enemy HQ. The march in part 2 has targets only.
- **T4:** bridges (10,6) and (13,6) are the only ground links. City (12,7) is 3 and 2 tiles away. Tasha's planes are the main doubt.
- **T6:** vehicles enter through (10,3) and (10,8). Four Com Towers are reachable by day 5. Income 25,000 against 7,000.
