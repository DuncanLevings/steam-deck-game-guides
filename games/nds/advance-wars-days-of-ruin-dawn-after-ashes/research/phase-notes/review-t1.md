# Review t1: T1 to T14, n09, n11, n12, n16

Openings replayed with `source-notes/tools/tmp-review-t1/plan.mjs` (funds, captures, builds, moves) and `norm.mjs` (Normal boards).

## Fixed

- **T1:** the only Infantry for the day 4 block was still capturing. A third Infantry is built on day 3. One unit doesn't close a three-tile opening: the text says so. First Tank and Recon days corrected.
- **T3:** Seaplane fuel is not certain (the unit file stores 99), damage to Missiles 60 to 70%. Normal-slot option added.
- **T5:** enemy Tank at the gap on day 4, not 5. The junction to block is (10,6), not the turn at (10,2). Fuel claim.
- **T6:** four routes lead to the enemy base, not one. Enemy War Tank damage is about 45%.
- **T7:** an enemy Infantry wins on day 6, not 7. The plan had no reserve and no tank before day 6: reserve Infantry on day 2, War Tank on day 4, Brenner aboard on day 5, all affordable. Tank arrival days.
- **T8, T9:** enemy Tanks reach the new cities on day 4.
- **T10:** both HQs are 4 Tank days away, not 5.
- **T12:** landing on day 4, stated clearly.
- **T13:** a lost and replaced Gunboat with Infantry costs 7 more enemies, not 4. Tanks at the bridges on day 4.
- **T14:** Forsythe can board at an HQ too. "No other way to get the rank" removed.
- **n16:** the Tank stood next to an Infantry without an attack. Two Infantry were missing from the enemy list.

## Checked with care

- **T3, no S:** read again in the code (arm9 20a1f88). Technique = 125 × enemies destroyed ÷ (deployed + lost), part above 100 halved. The no-factory bonus is own minus enemy units, 0 here. 17 ÷ 14 gives 125, so 275 at most. Out of reach on the Hard map.
- **T14:** start-unit pointer is null in the record. `dispos/t14` holds a loaded Gunboat but nothing refers to it. The text says plainly that there may be no unit.

## Doubtful

- An S on the Normal map in the same slot (T3: Tatter River, T14: Cat Island) should count, because the better score is kept. Read in the code only, untested. Not in to-confirm.md yet.
- All plans after the opening are unplayed. T1, T4, T6 and T8 face two to three times the income.
- T13: unloading at an enemy temporary port is unproven.
- The four detours rest on TC-H02.
