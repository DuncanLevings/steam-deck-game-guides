# Route skeleton

Stage 3, approved by the owner 2026-12-25. Times are planning budgets, not measurements (rates.md).

| Block | Phases | Time |
|---|---|---|
| Setup | 1 | 0h25m |
| Chambers 00 to 19, three cakes and the ending | 8 | 5h43m |
| Two advanced chambers | 1 | 0h50m |
| Four bonus chambers | 1 | 1h06m |
| **Everything** | 11 | 8h04m |

Check: 32 of 32 coverage items placed, once each. Nothing excluded. Longest phase 66 min.

## Routing choices

- **One game** from 00 to 19 covers all three achievements. The New Game list is never used between 11 and 18, because it resets the cakes
- **Cakes:** each gets its own step before its deadline, with a quicksave. Both others must be found before 18 loads
- **Advanced and bonus chambers come last:** three of them need a cake, all six return to the main menu, and none counts for an achievement
- **Long chambers** (07, 09, 11, 14, 15, 16, 18, 19, both advanced, bonus 03) are split into steps that end at a safe state, with portals and cubes listed
- **Shorter filmed route first** where a video and a written route differ, with the other as the fallback (09, 19, bonus 03)

## Flags to carry (from gate.md)

A step gets `verify` only where a wrong guess could stop the player or cost a cake:

- Setup: sleep and R4, captions under Proton
- 10: where the first portal lands
- Cake 2: the patch behind the stairs. Cake 3: the deadline
- 09 Advanced: the changed order. Bonus 03: the saved shot

The small gaps in 00 to 07, 09, 18, 19, bonus 02 and bonus 04 are handled by the step's own fallback. Recheck each while writing.

## Phases

| Phase | Title | Min | Coverage |
|---|---|---|---|
| 00-setup | Setup | 25 | – |
| 01-chambers-00-05 | Chambers 00 to 05: blue portals and pellets | 49 | chamber-00, chamber-01, chamber-02, chamber-03, chamber-04, chamber-05 |
| 02-chambers-06-08 | Chambers 06 to 08: flux fields | 33 | chamber-06, chamber-07, chamber-08 |
| 03-chambers-09-10 | Chambers 09 and 10: the full portal gun | 28 | ach-intentionally-out-of-reach, chamber-09, chamber-10 |
| 04-chambers-11-12 | Chambers 11 and 12: the first cake | 43 | chamber-11, cake-1, chamber-12 |
| 05-chambers-13-14 | Chambers 13 and 14: the second cake | 56 | chamber-13, chamber-14, cake-2 |
| 06-chambers-15-16 | Chambers 15 and 16: cubes in the way | 46 | chamber-15, chamber-16 |
| 07-chambers-17-18 | Chambers 17 and 18: the last cake | 56 | chamber-17, chamber-18, cake-3, ach-aperture-diet |
| 08-chamber-19 | Chamber 19 and the ending | 32 | chamber-19, ach-full-time-employee |
| 09-advanced-chambers | Chambers 09 and 15 Advanced | 50 | chamber-09-advanced, chamber-15-advanced |
| 10-bonus-chambers | Bonus chambers 01 to 04 | 66 | bonus-01, bonus-02, bonus-03, bonus-04 |

## Handbook

- 01-basics: Basics
- 02-energy-pellets: Energy pellets
- 03-one-portal-gun: The blue-only gun
- 04-portals-and-pellets: Moving portals under a pellet
- 05-cube-holders: Cubes in holders
- 06-flinging: Flinging
- 07-fizzlers: Fizzlers
- 08-flux-fields: Flux fields
- 09-parking-a-pellet: Parking a pellet
- 10-timing: Timing
- 11-knocking-a-pellet: Knocking a pellet aside
- 12-cakes-and-extras: Cakes and extra chambers
