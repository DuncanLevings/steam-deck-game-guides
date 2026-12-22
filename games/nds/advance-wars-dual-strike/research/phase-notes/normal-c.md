# Phase notes: normal-c (n20 to n28)

Sources: S008 = yoyoyoshi, S007 = Brian Sulpher, S005 = LP, S004 = WWN, S006 = Hard guide (principles only). Board = `board.mjs`, copies of the move, zone and map scripts in `source-notes/tools/tmp-normal-c/`. "Reach" below = movement and damage run on the Normal record.

No source states a finish day with a score for any of these missions, so every S step carries a verify.

## n20 Muck Amok! (239)
- S008 4440-4755, S007 2875-2910, S005 U21. Oozium math from `dmg`: with Max, Neotank + Medium Tank + Stealth do at least 101 to a healthy Oozium.
- Board: the HQ yard is open from the south along the east edge, so no seam has to break. Allied Rockets can only move about 2 tiles on sand and are treated as expendable.
- Changed: S008 and S007 use Rockets on Oozium (base 15) and Grimm or Javier (shop, after mission 22). Dropped both. Towers called optional.

## n21 Healing Touch (240)
- S008 4760-5086, S007 2911-2943. Day 1 order rebuilt and checked move by move: 6 kills west, 4 kills east.
- Open: HP of a crystal.

## n22 Crystal Calamity (241)
- S008 5215-5527, S007 2944-2984, S006 L1763-1775 (fortress shelling).
- Silo tiles from the board: west and south 5, east 3, island 1. The island silo's beach is south of it. Infantry timings counted on the board. Fortress doors read from the board (north 9,7; south-west 7,15; east 13,14).
- Sasha and Javier left out (shop, after this mission).

## n23 Dark Ambition (242)
- S008 5570-5898, S007 2985-3028, S005 U24.
- Board against S008: the enemy owns **no base** (S008 says 8), there are 4 Minicannons (S008: 3), Orange Star has 1 Mech, and no silo can be fired on day 2. Text follows the board.

## n24 Pincer Strike (243)
- S008 5935-6258, S007 3029-3096, S005 U25, S004 c24 (three-day capture).
- Zone check: on day 1 only the two Medium Tanks are in reach, and two moves make the whole army safe. Followed the wait-for-rain plan (S005, S007, S004 alternative) over S008's day 1 breakout.
- Three-day capture: only works with Sami's forest skill (rank 6), so it's an optional step. Skills aren't modelled in the checker.

## n25 Ring of Fire (244 and 254)
- S008 6270-6593, S007 3097-3170, S005 U26 (Grit + Sensei, day 11 of 18).
- Main enemy CO is Koal (data byte 14, S007, S005), not Kindle (S008). Day 1 shots and Send moves checked. The road inside the ring lets APC + Mech start the airport capture on day 3.
- Data: Speed limit 20, loss after 18.

## n26 Surrounded! (245)
- S008 6600-6977, S007 3171-3218 (9 days), S005 U27.
- Board: the pipes put both northern towers on the northern side and both southern ones on the southern side. North-east tower has no guard, so the northern base takes it early. Day 1 positions from the zone check.

## n27 For the Future! (246)
- S008 6985-7451, S007 3219-3283, S005 U28 (day 6 win, weak Power).
- Conflict over who should finish: S008 Orange Star, S007 Eagle's Bomber. Chose Green Earth and gave it the big day too (own plan, in verify). S007's gauge trick is reduced to "attack less when the gauge is nearly full".

## n28 Means to an End (247)
- S008 7457-7893, S007 3284-3342, S005 U29 and U30 (endings).
- Conflict: Artillery on weak points and Oozium (S008 yes; S007 and S005 no). Data gives Artillery 5 and Rockets 15 against Oozium, so ranged units are left out; the weak points stay in verify.
- The third slot keeps the battle before the winning move for p01-shop-one-ending.

## Still unknown
Finish days and scores; crystal and Obelisk hits; day the rain starts (24) and the seams break (23); whether the partner's losses count (28).
