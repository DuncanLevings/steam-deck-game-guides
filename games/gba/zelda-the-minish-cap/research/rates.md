# Rates — The Minish Cap (USA)

Data = S057 code reading; budgets are planning figures, not promises.

## Figurines and shells
- RT-001 Expected tries at one shell each, with the hidden floor (SY-040), computed from the code: **about 500 shells** for figures 1–130 drawn with all 130 in the pool, **plus about 100** for the last six (pool 136). Without the floor it would be about 740 + 360. S052 quotes about 690 for all 136 using the shown odds.
- RT-002 Drawing earlier (smaller pool) costs more. Budget **700–900 shells** total if drawing in batches along the route.
- RT-003 Shell supply: Stockwell 30 per 200 rupees → 700 shells ≈ 24 purchases ≈ 4,700 rupees. Fixed gifts reduce that: fusion chests (about 1,200+ shells from K012, 018, 033, 052, 061, 067, 068, 073, 075, 076) and Cucco levels 1–6 (120 shells). Planning view: fusion rewards alone should cover the collection; buying is the fallback. Verify chest amounts against data (S050 and S051 say 200 per chest).
- RT-004 Time budget at the machine: 15–20 s per draw (assumption) → 2–3 hours for ~500 draws.

## Rupees
- RT-010 Cucco game: 10 per white, 50 per golden returned on a win (data). All ten first-clear payouts total 820 rupees (S054).
- RT-011 A spot left of Link's door yields a red rupee (20) with the Mitts each visit (S050, single). Data check tried (reconcile.md R10b): digging goes through a tile-interaction table, and no fixed per-spot reward was found in the Mole Mitts code within budget. Open; the route must not depend on it. About 20 rupees per 10–15 s (assumption) → a slow floor of ~5,000/hour.
- RT-012 Borlov's chest game and Simon's simulation: gambling/minigames with no sourced rate.
- RT-013 Golden enemies give large one-time prizes; fusion chests give 200 (several). Budget: rupees are not a grind if fusion rewards are collected; otherwise 15–30 min per 3,000.

## Kinstones for fusions
- RT-020 Requirement: about 17 of each green shape, 16 square (S055 route totals: GP 17, G< 17, G[ 16, B6 8, BL 9, RE 8, R> 7, R3 9 = 91 non-gold, non-tutorial stones). S050: first 22 need 5 square, 5 slant, 7 triangle.
- RT-021 Drop mechanics (data): needs the bag; max 4 stone drops at once; a green drop is one of three shapes about evenly (1 in 64 gives nothing); blue one of two evenly; red one of three (1 in 64 nothing). Which colour drops is set by weighted tables per enemy, area and object. Example enemy table: green 10 of 100, blue 3, red 2. Decode per-area tables for farm spots.
- RT-022 White Picolyte sharply raises stone drops (S052, S055). Farm by cutting grass, planting bombs first (S055); Trilby Highlands and outside Syrup's hut are the route's spots.
- RT-023 Budget 30–60 min of total grass-cutting across the game for greens (assumption).
- RT-024 Fickle fusers: **decoded** (reconcile.md R09b). Offer chance per room entry is 100%, 60%, 50% or 30% by fuser (`decoded/fusers.json` `stability`). Expected room re-entries to see an offer: 1, 1.7, 2 or 3.3.

## Anju's Cucco game
- RT-030 Levels (cuccos / seconds), data and S054 agree exactly: 1: 2/25; 2: 3/25; 3: 4/30; 4: 5/45; 5: 5/50; 6: 5/45; 7: 6/50; 8: 7/60; 9: 2/55; 10: 3/55.
- RT-031 First-win prizes (data): shells 10, 10, 20, 20, 30, 30; three kinstones (levels 7–9); Piece of Heart (10). Level advances only on a win. 15–25 minutes for all ten (budget).
