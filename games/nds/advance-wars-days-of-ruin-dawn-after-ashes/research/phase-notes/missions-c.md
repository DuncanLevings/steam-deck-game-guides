# Phase notes: missions C16 to C22

Day-1 moves were run on a live board model (`source-notes/tools/tmp-missions-c/sim.mjs`: reach, order, expected damage, zones, enemy reach afterwards). Later days are orders by target. CO starting units come from byte 7 of the unit record.

- **C16**: win test in the script is an army 2 unit stopping on the Radar at the west edge. Brenner starts in the Medium Tank, Gage in the blue Artillery, Waylon in a north-eastern B Copter. Unknown: damage of each unit to a meteor, whether snow takes 1 movement on top. Moves fit with 1 less.
- **C17**: Will on day 3 follows the original's sources; the mission script is identical. Unknown: where the enemy goes after day 1.
- **C18**: rout planned, enemy HQ is on an island. Day 1 kill of one Bike checked. South-first plan follows V01.
- **C19**: weak spot of the gun taken from the original's gun (same object, guards placed the same way). Missiles and gun guards hold position in V01. Rockets reach the nearest Missiles on day 2 and fire on day 3.
- **C20**: opening buys a T Copter on day 1, then Duster and B Copter. V01 bought a Duster first. V01 won on day 13 without knowing which condition ended it.
- **C21**: the script needs the CO unit on the blue Com Tower from day 2 on. Neither allied army owns a Factory. V01's captions suggest blue production; the ROM shows none.
- **C22**: six silos can be fired on day 1. Checked with a blast of 2 tiles, minimum 1 HP. Unknown: whether the enemy's two northern silos hit on its first turn. No S known. The objective text has no Lazurian loss rule.
