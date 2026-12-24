# Phase notes: 21-cm1-dayni

Research pass 2026-12-24, from the library only.

## Evidence used
- Dayni flow: S001 L909-966 (vendor by the ship, first building beds, field, red launch plant, silo, ledge, cutter barn, Luna). Luna: S001 L940-966, S002 B5709-5739. Dayni CM attack x14-17 (difficulty.md). Night rams, no growth at night: S001 L911-914.
- Multiplier: data.md CM-1/CM-2 (two non-damage reset paths unread). Static Barrier hit: S003 C565-568 vs the damage-function call (difficulty.md Open; gate G-7).
- Crates: Dayni total 8,000 at x1 story, x2 in CM = 16,000 (data.md CM-3); multiplier on crates not read (data.md §11; G-2).
- Loops: S002 B5963-6005 (Dayni ship crates + Metalis teleporter crates; Dayni path to the flower beds + Metalis + full Technomite City; Dayni-only fly-away-and-back keeping x12); R-A01 L1462-1466 (Metalis crate area + Dayni landing crates with Box Breaker). Metalis teleporter activation: stages §B4, S002 B5966-5967.
- Planning rate 1,250,000/h: skeleton.md farm arithmetic, rates.md §4.
- Titan Sniper Mine 500,000: data.md §4.

## Decisions
- Measured loop = crate loop (Dayni ship crates -> Metalis secret area -> back), with the full loop as the fallback if crates aren't multiplied or flights reset the multiplier. Wording matches phase 22 (already written): "crate loop" / "full loop".
- The rate measurement is a time budget, not `verify`; the player writes bolts per loop, minutes per loop and bolts per hour in the step's note. Phases 22-37 re-budget from it (22-26 already use the 1,250,000/h planning rate and a bolts-based done condition).
- Bolt Juggler: ticked here even if x12 showed earlier in the run.
- The RA comment's arena-restart multiplier trick is not routed (reads as a bug; see 16's note).

## Verify
- `21-cm1-dayni-bolt-juggler`: Static Barrier hit and the multiplier (G-7). Tried: data.md CM-2, S003 C565-568. Next: the in-play test in the step.
- `21-cm1-dayni-measure`: multiplier on crate bolts (G-2) and multiplier surviving a flight. Tried: data.md §11 (4 getter call sites, multiplication not read), CM-2 (two unread reset paths), S002's loops (PS2). Next: the first-loop checks in the step.
