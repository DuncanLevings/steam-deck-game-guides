# Phase notes: missions 23 to 30

Day 1 moves were checked with `tools/tmp-missions-d/plan.mjs` (moves together, then what each enemy can hit) and `opts.mjs` (attacks open on day 1). Later days are targets, not tested moves.

Unit records in the decoded starting files hold two more bytes that these phases use (inferred from the pattern on several maps, not from code):
- byte 7 = 1: a commander rides this unit at the start.
- byte 9 = 6: a guard that holds its place (HQ and Talon Gun guards, most Missiles and Rockets). The text says "usually".
- first byte 0b: the unit is cargo of the transport on or named for its tile.

- **C23**: V01's outline (sky first, front in the middle, HQ capture). The two-tile pass comes from the terrain. Unknown: what the enemy builds.
- **C24**: day 1 Gunboat kills and the blocked eastern Factory come from the map. V01 won by rout, S 321. Unknown: whether the Factory on the road builds something that stops the block.
- **C25**: V01 A 238, day 41. The gap between the two bombed areas and the late HQ capture come from the map. Not played. Unknown: whether the Com Tower can be captured under the bombs with one unit.
- **C26**: V01 B 228 by rout. The north beach landing (Lander six days from the southern Port, War Tanks to the Rockets the next day) is derived from the map and not played. Cargo of the three Landers from the unit records.
- **C27**: V01 S, about day 30. The day 1 strike list is derived from starting positions. Only targets next to a unit of ours at the start, or lit by the Flare, are used. Unknown: the Flare's exact range here.
- **C28**: V01 about 340 on day 16, by rout. Day 1 list derived from the map.
- **C29**: V01 346. Landing moves for day 1 and 2 derived from the map. HQ doors are the meteors in the plasma walls. Unknown: hits needed for a Talon Gun (V01 says about three).
- **C30**: V01 not an S. Unknown: damage to a laser cannon per unit type, laser and mortar days, whether living enemies count when The Nest falls (the score numbers assume they don't).
