# normal-a: Normal missions 3 to 10

Tools: `board.mjs`, `source-notes/tools/tmp-normal-a/plan.mjs` (checks a list of moves), `tmp-normal-a/txt.mjs` (searches the game's text).

## Settled from the game data
- **CO choice.** Map header offset 64 (`camp.mjs`, field COs), third byte = your CO id, `1c` = free pick, checked against missions 1, 2, 3 and 6. Mission 4 is Rachel (`15`), 7 is Sasha (`16`), 5 and 8 one free pick, 9 and 10 two free picks. S008's "fixed" COs for 4, 5, 7 and 8 are wrong. Mission 12 reads Rachel plus one free pick. Text still covers both cases.
- **Mission 9 upper front** is always played by the computer in this mission, powers don't work there, sent units don't return, copters can't be sent, Bombers are good against cannons (game text ov0 `77a83` to `78924`). Handbook 05 says Extras decides who plays it; the game text introduces that switch in mission 12, as **Auto CO** under **Intel** (`7b592`).
- **Black Bomb**: 3 tiles (ov0 `564e0`). **Mission 10**: Lander sunk = lost (ov0 `79a5b`). Lab map is in a city (`79ced`); it's (9,1).

## Per phase
- **n03**: S004 c03, S005 2003, S007 L2329-2375, S008 L1205-1310. Mech on (10,1) and APC on (10,2) plug both bridges; Artillery on (11,1). Copter tiles are 13 or more from the bomb. HQ by day 6, not 5: the Mech lands on day 4 and needs two captures. Unknown: bomb target.
- **n04**: S004 c04, S005 2004, S007 L2377-2396, S008 L1312-1400. All day 1 moves and damage checked. Missiles on the copter, because Anti-Airs can't reach it. Bomber is out of the Missiles' range.
- **n05**: S004 c05, S005 2005, S007 L2398-2432, S008 L1400-1520. Medium Tank reaches (8,1), so a Tank on (7,1) baits it; Artillery on (6,1) and (5,1). Second Artillery on day 3 is ours (S007 and S008 differ).
- **n06**: S005 2006, S007 L2434-2460, S008 L1530-1672. Day 1 moves checked. The copter must hit the Battleship, or it can sink the Cruiser (95 against 76 to 83). South-west landing at (10,10) and (10,11) is ours.
- **n07**: S005 2007, S007 L2462-2495, S008 L1690-1815. Infantry first, then copter and Recon: destroys the Artillery at (6,8) on any roll. After day 2 general advice only.
- **n08**: S004 c08 L15-149, S005 2008, S007 L2497-2524, S008 L1825-1965. Days 1 to 5 checked, moves and money. Day 6 on dropped as fixed orders: S004 sends two units to (1,10). Infantry for the airport is ours.
- **n09**: S004 c09, S005 2009, S007 L2527-2565, S008 L1980-2122, S006 L700-746. Day 1 checked. Neotank (13,5) to (16,5) costs 5. Crystal at (21,6).
- **n10**: S005 2010, S007 L2568-2586, S008 L2125-2290. Recon reaches (9,1) on day 1. Lander must go to (4,5) to load. S008 has it sail on day 1, which the board rules out with the APC aboard. A Tank goes along because S005's lone Mech took until day 8.
