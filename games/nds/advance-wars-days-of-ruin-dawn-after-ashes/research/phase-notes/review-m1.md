# Review m1: phases c01 to c15

Day 1 orders (and scripted later days) replayed with `source-notes/tools/tmp-review-m1/s.mjs`: reach, occupancy, range, damage with zones, funds, enemy replies. All moves and routes held. Score numbers match `score.mjs`.

## Fixed
- C2: Infantry and Recon hits on the front Tank go up to about 14%, not under 10%.
- C3: Medium Tank damage was given for full health, but it has 7 HP. Recon hit is 9 to 16%. One Recon starts on the southern bridges, not far east.
- C4: told units to step back after attacking, which is impossible. The enemy Tank reaches the whole wall, not only its eastern end.
- C6: Infantry do 30% to an Anti-Tank, they don't destroy it.
- C7, C8: a Medium Tank on the HQ can survive two Artillery shots and a Tank. C7: Missiles may not kill an aircraft in the commander's zone.
- C8: same impossible step back after attacking. The HQ can also be reached north of the meteor.
- C9: the two B Copters on the home island were missing from the prep list.
- C10: the Anti-Air on day 2 can't be paid for (5,000 of 7,000). Moved to day 3, and the new Infantry leaves the Factory and captures a city.
- C11, C15: 60% attacks on a War Tank standing on the HQ (4 stars) don't add up to a kill in two.
- C12: a Battleship (75%) or a Bomber (95%) doesn't sink a Lander alone.
- C13: the middle island has four cities, not three.
- C14: the Duster for Isabella costs 13,000 plus 6,500, not 6,500.
- C15: the Rockets stand on cities, so a Bomber does 87%, not a kill. The HQ Artillery reach the road above the bridge, not the bridge.

## Still doubtful
- C4 (Anti-Air and Tank) and C12 (Cruiser and Gunboat) start on one tile in the data. The game must shift one of them, so check the start tile.
- Whether temporary ports and airports pay income (C11). The plan works either way.
- Whether Davis's vision is shared on day 1 of C14 and Greyfield's in C13.
- All plans after the exact days rest on guesses about the computer. No S is known on C5, C6 and C8.

## Second pass: clear-weather costs in rain (c14, n11)
- C14: day 1 replayed with the corrected `world.mjs`. The Cruiser and Submarine spend 4 of 6, the kill holds, and the enemy threats are as written. No move failed.
- C14 later days (empty roads): west Factory to the open ground below the HQ takes a Tank or Bike 5 days, from the east Factory 4 to 5. Infantry need 7. This fits the day 12 to 21 window.
- C14 climb to the HQ: from the west (6,4) Infantry and Mechs 3 days, from the east city (14,4) Infantry 2 and Mechs 3. Text corrected: Infantry pay 2 per mountain, Mechs 1, Bikes can't climb, and rain makes nothing cheaper.
- N11: days 1 to 7 replayed on the Normal board (`tmp-review-m1/sn.mjs`, clear costs). Every move, landing tile, build and boarding is legal and affordable. The map starts with no units, so enemy reach can't be computed.
- N11 fixed: a B Copter does only 85% to a T Copter. With Penny aboard it kills in one attack. She is affordable on day 6 (6,500 in hand), so the step tells the player to board her.
- `tmp-trials-c/world.mjs` (Normal boards) still uses the old weather tables.
