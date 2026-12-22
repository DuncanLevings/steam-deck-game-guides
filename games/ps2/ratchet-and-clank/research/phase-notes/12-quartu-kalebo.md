# Phase notes: 12-quartu-kalebo

Research pass 2026-12-21. Sources: stages.md §18-20; data.md T4 (Heavy Traffic idx 25, Magician idx 26); S002 raw L2801-3058 (Quartu 1, Kalebo III, Quartu 2), L2932-2940 (trick scoring), L3709-3728, L3949-3982 (Magician respawn tips); S003 raw L1789-1840 (coolant swim, Giant Clank: punches beat missiles), L1915-1975 (race tips, rail with switches); S004 extract L74-78 (test rooms: Bomb Glove, Walloper, Pyrocitor); S001 extract GB-QUA-2, GB-KAL-1/2, Magician L1237-1255; R-A01 L1611 (Kaboomy Vacuumy).

## Decisions
- Quartu visit 1: Bolt Grabber swim first (S002, S003 both), then Giant Clank. S002 says the swim is a Hydro-Pack course (owned since Hoven). Giant Clank: S003 punches > missiles inside the arena; S002 missiles for copters. Help ladder used.
- "The Iron Giant" (scientist's infobot on Quartu) = the Kalebo III infobot won from the Ultra-Mech fight.
- Kalebo order follows S002: vendor lobby → elevator → grind rail (Map-o-Matic, GB-KAL-1, GB-KAL-2 via pod) → taxi back → test rooms → race. S003 does the race first; either works.
- GB-KAL-1: three small switches (S002: one on the main line, two on a side rail on the right; S003: one right, one left on the right rail ascent, then one after the weaving section). Kept to "three switches, wrench them as you pass, then the right-hand rail that was blocked". Exact sequence goes in `:::plan`.
- Heavy Traffic: code checks start box to end box without a rail-collision recovery (T4). Weapons on mines are allowed by the code (only collision matters); S003 clears mines with the Pyrocitor. Whether the rail can be ridden again after the Map-o-Matic is not stated anywhere → `verify`.
- Kaboomy Vacuumy: rule from R-A01 L1611; first test chamber holds Bomb Glove testers (S004). Method (suck one tester, fire it at another) is inference → `verify`.
- Race: tips from S002 (missiles at the leader, three arches open the shortcut, avoid the second ramp) and S003 (turbo pads, upper path after the TNT barrier, save turbo for the lap-2 shortcut). Help ladder.
- Magician: owner-approved deliberate respawn loop. Two reader methods in S002 (L3961-3982): crash after a trick jump to respawn, and the wrong-way reset that sends you back to the start; S001 alternates two big-jump tricks. Code: total ≥ 4,500 checked live; finishing not needed (T4). Repeated tricks score less [1,7]. Three different flips on one jump = 325 (S002 L2932-2940).
- Quartu visit 2: Hologuise wave-and-kill routine, kill guards near red alarm buttons first [2,3,4]; Glove of Doom trick (S002 reader). GB-QUA-2 hook above the computer in the final room [1,2,3,7]. ra-robot-factory needs both Quartu bolts → on the phase 14 vault step.
- Metal Detector spots mentioned by S003: Quartu landing area, end of the Kalebo rail.

## Gaps / verify
- 12-quartu-kalebo-heavy-traffic: rail replay.
- 12-quartu-kalebo-kaboomy-vacuumy: method.
