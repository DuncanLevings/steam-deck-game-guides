# Phase notes — 20-eldin-poes-and-malo-mart

Research pass 2026-12-26 (batch 16–22), library and game data only.

- Route: S001 poe-soul-collection-and-malo-mart (donations, hot springwater barrel, magnet cave, C, Sad Link, U, Eldin Poes, Rupee spots), S004 stamps and poes pages, ST-130, ST-132, SY-150, RT-001, RT-021, RT-030, RC-10.
- Top-up grind (RT-030) as a labelled budget; sources from S001's Rupee list. Donations can be paid in parts (S001), so the done condition accepts either.
- Kakariko Gorge Lantern Cavern (D_SB02 room 0): data holds the Heart Piece lantern chest, stamp O (first chest), 50 Rupees (second chest) and the Poe (any hour). Turn sequences from S001/S050/S004 (GameCube frame) flipped. **verify** kept: open gap from the gate (coverage C-04).
- Magnet cave = "Eldin Stockcave" D_SB04 room 10 (lantern chest = Piece of Heart stamp, lowest chest = PoH 11).
- Grottos C and Sad Link: S001 (south of the Bridge of Eldin: C north of the big pool, Sad Link by the great arch) and S004 (C north of Kakariko; Sad Link by the bridge's south end; Bombfish pool) agree on the field; grotto-layer mapping not decoded (gate gap), landmark wording used with wolf senses.
- Poe sides from data: graveyard grave Poe and Death Mountain trail Poe flipped from S001 (right→left, west→east); gorge ledge Poe north-east of the bridge in Hero Mode.
- Night only (RC-06): Kakariko bomb shop and watchtower, both graveyard, Death Mountain trail, Kakariko Gorge field Poe. Count after this phase: 16.
- The 200 shop donation is deferred to phase 22 per the approved plan.

## Coverage mapping

poh-19 -> 20-eldin-poes-and-malo-mart-hot-springwater
stamp-piece-of-heart -> 20-eldin-poes-and-malo-mart-magnet-cave
poh-11 -> 20-eldin-poes-and-malo-mart-magnet-cave
stamp-letter-c -> 20-eldin-poes-and-malo-mart-stamp-c
stamp-sad-link -> 20-eldin-poes-and-malo-mart-sad-link
stamp-letter-u -> 20-eldin-poes-and-malo-mart-stamp-u
poh-08 -> 20-eldin-poes-and-malo-mart-gorge-cavern
poe-19 -> 20-eldin-poes-and-malo-mart-gorge-cavern
stamp-letter-o -> 20-eldin-poes-and-malo-mart-gorge-cavern
poe-20 -> 20-eldin-poes-and-malo-mart-gorge-poe
poe-16 -> 20-eldin-poes-and-malo-mart-kakariko-poes
poe-17 -> 20-eldin-poes-and-malo-mart-kakariko-poes
poe-14 -> 20-eldin-poes-and-malo-mart-graveyard-poes
poe-15 -> 20-eldin-poes-and-malo-mart-graveyard-poes
poe-18 -> 20-eldin-poes-and-malo-mart-death-mountain-poe

## To confirm

- **Kakariko Gorge Lantern Cavern turns** (step 20-eldin-poes-and-malo-mart-gorge-cavern)
  - Question: does the flipped turn sequence (Poe: left, left, right, right; Piece of Heart: left, left, right, left) lead to each target in Hero Mode, and what counts as a turn?
  - Tried: S001, S004 and S050 sequences (GameCube frame, flipped); game data (all three items in D_SB02 room 0, no path); R04 paste request (no paste for this page).
  - Untried: a Wii-orientation walkthrough; room geometry from the cave's collision data.
  - Blocked: Zelda Dungeon, StrategyWiki and GameFAQs walkthroughs (403).
