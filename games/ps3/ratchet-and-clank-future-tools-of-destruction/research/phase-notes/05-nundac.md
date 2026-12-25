# Phase note: 05-nundac (2026-12-24)

Evidence: S001/S002 Nundac sections, S003 and W07 (Alphabet City, Knock You Down to Size, Dancin' with the Stars), Apogee `checkpoints.lua` and `instances.lua` (cannon triggers compare last-entry times A<B<C<D<E<F; skill point awarded on Zeta; Hyper Strike must be the first hit; dance pod exists), soul value 4,000 here.

## Decisions
- Cannon order step carries the gold bolt and both combat skill points so nothing sends the player back to an earlier asteroid.
- Leviathans counted per asteroid (8); souls kept beyond the 3 traded.
- Station step kept short: no collectibles inside, and it cannot be re-entered.

## verify (in steps)
- Settled in Stage 5: `Skill_Dance_Pod` is pod 0 in gameplay.dat section 0x7900 (entries {list offset, count}; list words = moby index in the low 16 bits; pod 2 `A1_pod_All_Leviathans` decodes to exactly the 8 Leviathans, confirming the format). The dance pod holds 76 enemies on all six asteroids (swarmers, centipedes, Leviathans), so any five dancing at once count. verify removed.
