# Phase notes: 13-dreks-fleet

Research pass 2026-12-21. Sources: stages.md §21; data.md T4 (Sneaky idx 27, Careful Cruise idx 28); skill-points-decomp.md; S002 raw L3059-3135, L3730-3741, L3984-3990; S003 raw L1977-2053; S004 extract L80-81 (2 missiles per turret, 1:20 limit); S001 L1263-1285 (Sneaky incl. wall robots in half-built-robot rooms; Careful Cruise retry), extract-S001 GB-DRF-1/2; S007 F01 #28 (sentries don't respawn after the mission).

## Decisions
- Order follows S003: Hologuise route (Sneaky) first, then the tanker. Either order works (S002 swims first); doing Sneaky first keeps the missable item early and fresh.
- **Sneaky** condition from code: a rolling scan finds no live Sentry-bot (class 44) or robot dog (class 1382) anywhere outside one exempt box. So every guard robot and dog counts, wherever it is; S003 got the award at the end of the Light Cruiser (before the Flagship). Step tells the player to keep killing every guard and dog (incl. the gold bolt 2 detour rooms) until it pops. S002's "don't kill these guards" advice is contrary to Sneaky and is not used. Alarm: retreat to the previous room (S003).
- Missable: S007 "sentries don't respawn after the mission"; the guide treats the window as closing when the Veldin infobot mission completes. Fallback: Challenge Mode replays the fleet. `missable=` set with that deadline.
- Space turret fight: missiles, 2 per turret (S004), shoot small ships for more missiles and to stop their fire (S002, S003); restart on death (S002).
- GB-DRF-2: after the upside-down laser corridor, back through the laser room to the right-hand door [1,2,3]; Glove of Doom from the corner (S002), Devastator on the next guard; lasers to jump (S003).
- Tanker: rings → door → surface → button starts 1:20 [2,4, S001]. GB-DRF-1: after the second set of three rings turn back, right, bolt at the surface; a button there restarts the timer [1,2,3]. Careful Cruise: start box to end box with no swim-hurt (no timer in the check, T4); S001 says retry on damage. Same run is attempted; separate step for a clean retry.
- Metal Detector spots per S003: flagship arrival, tanker end (CodeBot room).

## Gaps / verify
- None new. Sneaky's exact fail condition (alarm vs leaving) is not in the code notes; the guide's deadline is the conservative one.
