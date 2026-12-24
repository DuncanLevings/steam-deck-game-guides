# Phase notes — 32-old-lady-and-three-day-games

Research pass 2026-12-24 (batch D), from the library. One web lookup (decomp `z_en_fu.c`).

- Sword bug: MI-040, MOD-006 (S108 1.1 notes; trigger from S300 search summaries, single source). Info step at the start; owl save before every Honey & Darling visit.
- Honey & Darling: S060 0x1811 (6 a.m. to 10 p.m.), 0x2852-0x287C (Day 1 Bombchu Gallery, Day 2 Basket Bomb, Final Day Target Shooting; Bomb Bag and bow checked; fall off the platform = out), 0x2871 (10 Rupees). 60-second timer and shop-supplied ammunition from the N64 decomp `z_en_fu.c` (Interface_StartTimer 60; minigame ammo counts set to 30); 3DS assumed the same. Tips: S001 woodfall aftermath. Final Day early closing from S053 (N64, single) kept as a caution only.
- Deku Playground: S001 north-clock-town (6:00-23:30, 10 Rupees, records 1'15"00, 1'15"00, 1'16"00, platform movement per day, Fishing Hole Pass per win), S060 0x27E6 (collect all rupees, falling ends it), 0x517B-0x517E. Hover tip: S005.
- Lottery: S060 0x2B5C-0x2B67, 0x181C (10 Rupees, three numbers, tickets 6:00-17:59, draw 18:00-23:00, ticket valid that night), 0x51C9-0x51CB (losing ticket records the winning numbers); CV-041.
- Old lady: S001 north-clock-town (00:00 Night 1, slash the thief; arrows blow up the bag), ST-022, SY-121.
- Bags: SY-134, S001 west-clock-town (Big Bomb Bag 90 after saving her), S060 0x15FE-0x1600 (Goron Village scrub, Goron form: Big bag plus 200).
- Money: bank withdrawals allowed, 4-rupee fee at some hours (S060 0x0468-0x0477). Phase starts with an empty wallet, so withdraw about 400.
- Coverage: mask-blast, upg-big-bomb-bag, upg-biggest-bomb-bag, nb-bomb-business; Day 1 and Day 2 game steps linked to hp/nb honey-darling and deku-playground (all three days are needed); lottery recording steps linked to nb-lottery.
- Verify: none in this phase (the lottery repeat is flagged on the win steps in 35 and 36).
