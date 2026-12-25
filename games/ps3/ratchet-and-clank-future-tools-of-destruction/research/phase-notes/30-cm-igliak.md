# Phase notes: 30-cm-igliak

Stage 4, 2026-12-24.

## Evidence used
- City route: S001 L3357-3445, S002 L4590-4700 (bridge and spawn tower, Gravity Ramp vendor, glass dome with walker and two Cragmites, pressure pad and red forcefield, arched building with walker and pod, elevator, Decryptor, spaceport; Gyro-cycle course and Robo-Wing tunnel; teleporter back).
- Walkers as a weapon-XP spot: S001 L4481-4485 (repeating Igliak). City enemies reload on a revisit: `meridian city/scripts/main.lua` loads `a1_enemy` unconditionally.
- CM Decryptor layouts harder: `is_in_replay()` branches (`difficulty.md`), W04 L105. Gyro-cycle lost in CM and re-bought: S002 L4889-4908.

## Decisions
- Timing folded into the city step as numbered moments (it happens during the same play); the decision sits with the spaceport vendor step.
- Meridian's spawned weights are well under Reepor's, so the caves stay the default; the walkers are only used if the timing says so.

## Verify
- None.
