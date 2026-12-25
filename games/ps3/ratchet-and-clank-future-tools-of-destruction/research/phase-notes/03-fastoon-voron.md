# Phase note: 03-fastoon-voron (2026-12-24)

Evidence: S001/S002 Fastoon and Voron sections, W07 (space skill points), S003/Hazzardous note recommending a ship revisit for Wrench Ninja 3, Stratus City `freefall.lua`.

## Decisions
- Fastoon: parts 1-5, the Clank mine, repair; no collectibles. Planet select opens after the repair.
- Wrench Ninja 3 done here (Kortog revisit) with a save on landing; Swingshot used on the gel wall; tri-pad bridge raised (allowed now).
- Voron is one boss step with all four collectibles; target and container order from S001/S002; barrel rolls first.

## verify (in steps)
- Wrench Ninja start point: settled in Stage 5. Stratus City gameplay.dat volume section 0x7740 (0x90-byte records: 3x4 matrix, centre at +0x30): `A0_ninja_start_vol` (volume 81) is centred at (177.6, -1.1, -61.3), half-size about 9 x 2 x 14; `RatchetShip` (moby 340, shown only after the level has been left once, main.lua) stands at (177.9, 0.9, -66), inside it, under the skydive start (volume 42 at the same x/z). The ship lands where the check starts. verify removed.
- Space battle replay: settled in Stage 5 (T-SPACE). Every planet's galactic-map instances include `gmap_sci`, `gmap_scii`, `gmap_sciii` beside the planets (`mobys.json`, class 1082), the space levels are unlocked with the same `unlock_level` as planets, and the blast-off screen shows their gold bolt counts (S001 L4655-4663). verify removed.
