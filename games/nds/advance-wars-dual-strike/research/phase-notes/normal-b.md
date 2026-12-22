# Phase notes: normal-b (n11 to n19)

Boards: records 248, 233+252, 234, 249, 235, 236, 250, 237+253, 238. Checks made with `tools/tmp-normal-b/` (`b.mjs` moves and damage, `v.mjs` tiles, sight and distances). Only day 1 (and fixed later tiles) can be checked; later orders are written by target.

**Board labels:** `board.mjs` prints terrain 22 as "Lab", but it's a Com Tower (three in M13, S005 Update-2014). Terrain 20 is the real lab. Minicannons are terrain 21.

| Phase | Evidence | Board check, conflicts, open points |
|---|---|---|
| n11 | S008 L2296-2495, S007 mission 11, S005 Update-2011 | S008 says one Artillery sinks the western Black Boat. It does about 55%, so both western Artillery fire. The enemy's land route is the bridge at x=8, y=8 to 10. The lab is (10,1). Open: finish day. |
| n12 | S008 L2500-2695, S007 mission 12, S005 Update-2013 | S008's day 1 (Infantry and Anti-Air, 9,000) can't be paid: six properties give 6,000. Used S005's Infantry and APC. S007's Jake and Max doesn't fit: S005 says Rachel is forced on the main front. S008 counts six silos on the island; the board has four there and two outside. Open: whether losses above count for Technique (S005 no; the ROM reading in data.md says all armies). |
| n13 | S008 L2736-2985, S007 mission 13, S005 Update-2014 | Map city = (17,1). S008's Koal warning is really Kindle, she's the CO here. S007 takes the city with the north army, S005 with the south; used the south. |
| n14 | S007 mission 14, S005 Update-2015, S006 L1145-1200 | Seams (10,10), (1,11), (3,13), (2,14). Copter does 25 base to a seam, 37 with Sensei: three hits. Open: win terms besides a rout, finish day (limit is 10). |
| n15 | S004 c15 | All day 1 moves and shots fit the board, and so does the runner's path to the HQ at (8,15). 16,000 on day 3 only works with Sasha's extra income. S005 also won by the HQ, perfect score. |
| n16 | S004 c16, S008 L3380-3503, S005 Update-2017 | S004's Missiles tile (2 east, 1 north) is taken by the APC. Used 2 west, which covers the Bomber's day 1 reach. S004's day 3 Medium Tank move ends on a pipe, so days 3 to 6 are by target. |
| n17 | S008 L3587-3793, S005 Update-2018, S007 mission 17 | First seam is ours: (10,16), in Artillery reach on day 1. S008 opens the left seams. Open: finish day (S008: day 18). |
| n18 | S008 L3805-4068, S005 Update-2019, S007 mission 18 | Rockets reach (3,9) on day 1 and hit the Cruiser at (5,12) on day 2; Artillery reaches (6,9) on day 2. Ours. The delete-a-Carrier trick is left out: not known if it costs Technique. |
| n19 | S008 L4075-4433, S007 mission 19, S005 Update-2020 | Two Oozium on the Normal board: (11,9) and (23,4). |

**Handbook conflict:** `08-black-hole-devices.md` says Rockets and Artillery do best against Oozium. The ROM chart says Megatank 45, Neotank 35, Bomber 35, Medium Tank, Mech, Anti-Air and Stealth 30, Rockets 15, Artillery 5. n19 follows the chart.
