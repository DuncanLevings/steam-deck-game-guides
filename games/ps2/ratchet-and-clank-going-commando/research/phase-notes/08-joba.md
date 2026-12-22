# Phase notes: 08-joba

## Evidence used
- Route (Dynamo bridge boost, ladder turret, panel door, cliff path, turret, Dynamo lift, turret room, rail, Levitator 20,000, arena ledge): S004 L2534-2603. Spiderbot 15,000, Plasma Coil 150,000, Levitator 20,000 (data T1).
- Bolts: S004 L4081-4094; F02 #21-22 (floor switch). Boosts: S004 L4533-4545; F03 #6-7.
- Races: S004 L2663-2687 (path, blue target bridges, doors, jump, slippery road, east shortcut boost; third match no attackers). Decomp `L04_00412308-g8.c`: the Joba time skill point fires for any Joba race finished at ≤ 8820 ticks (2:27.0); Barlow 7800 (2:10).
- Massacre: S004 L4381-4393, L3910-3914; F01 (enemy fire counts; enemy behind a door must be let in). Decomp us2 `L11_00399764-cc-g8.c`: counts live Tribesmen, class 0xCF6 and Saur Beasts across the level; a separate per-load bird counter (12) awards Bye Bye Birdies.

## Decisions
- Whole first visit is the wrench-only run (fresh enemies, single load), with races inside it. Birds are moved to phase 09 (after the arena), so no weapon is fired outside the arena during the run; what clears the wrench flag was not found in the decomp.
- Charge Boots (ra-out-for-a-run) mapped to the races step with verify.

## Gaps (verify)
- Races open before the arena (S004 only describes them after it).
- Charge Boots source: S004 L2676 names the race prize "Gravity Boots" (arena gives those); RA unlock rate (53.85%) sits between Infiltrator and Todano coordinates, consistent with the races.

## Settled from the game's code (2026-12-22, data pass 3; details in data.md §5 P2-5)
- `08-joba-races`: Charge Boots (item 54) come from the first Amateur Circuit win (`L04_00419918-g8.c:247-248`). Course order from the game's table: Amateur, Intermediate, Joba Circuit, Assault, Expert; shortcuts from course 3, attackers in 4-5 (flags). The step had Expert third; corrected, and `08-joba-race-time` now picks the Joba Circuit. First-win prizes 4,000 / 5,000 / 6,000 / 8,000. S004 L2676's "Gravity Boots" was a slip. `verify` removed.
- `08-joba-track-path` narrowed: the race list opens Amateur from the start (flag 0x10000000), but nothing read shows whether the track is reachable before the arena (the race controller's own gating wasn't traced).
