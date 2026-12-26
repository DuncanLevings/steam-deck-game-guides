# Phase notes — 25-biggoron-and-figurines-part-1

Research pass 2026-12-25 (batch 21–27), library, decomp and a small calculation.

## Evidence

- Biggoron (decomp `bigGoron.c`): takes the Small Shield only after the game-clear flag; the Mirror Shield is ready after 36000 frames (about 10 minutes) counted while not in the summit area and not paused. Re-buy Small Shield 40 Rupees at Stockwell (DATA-009). Summit route: S002 w-veil-falls, S003.
- Carlov's shop route: S002 r-figurines, S003 carlov-figurines (Mama's Cafe pot, shrink, west archway, cabin pot, south into the tree). Hold R adds ten (S003). Duplicate refunds 5 Rupees (decomp `figurineDevice.c`).
- Draw formula (decomp `figurineDevice.c`, DATA notes in data.md; hidden floor in systems.md): shown chance = floor(100 × (pool − owned) / pool), minimum 1; at the draw it is raised to 15/12/9/6 for owned < 50/80/110/else; one shell buys the base chance.
- Expected cost, calculated from that formula with a pool of 136 and one shell per draw: 0→100 about 181, 100→126 about 175, 126→136 about 164, total about 521 (95th percentile about 630, from the earlier simulation recorded in route-plan.md). Reborn floors 45/36/27/18 give about 362; DE best-of-three (assuming the vanilla floors stay) about 240.
- Checkpoints from the shown one-shell chance: owning 100 shows 26%; 126 shows 7%.
- Mode variants: Reborn floors and shell cap (mods.md, reborn.diff); DE best-of-three, shells worth 5×, Stockwell 300 shells (mods.md, DE notes).

## Decisions

- The figurine grind is split over 25–27 at 100 and 126 owned, with done conditions read off Carlov's shown chance so the player needn't count the gallery.
- Vanilla Biggoron steps are `when="!mod:reborn"`; Reborn does the trade in 22.
- The 136 figurine ids and the Medal are mapped to the final grind step in 27 (the step that guarantees each is owned).

## Coverage mapping

item-mirror-shield -> 25-biggoron-and-figurines-part-1-mirror-shield

## To confirm

None.
