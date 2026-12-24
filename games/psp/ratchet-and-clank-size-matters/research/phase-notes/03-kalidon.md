# Phase note: 03-kalidon (2026-12-24)

Evidence: stages.md §B3; S001 L488-606, L1931-1948, L2740-2762; S002 B1847-2154 (route, races, grind lock, elevator skill point B2025-2030, sphere bolt and exit directions B2075-2090, Mungo phases); S003 C156-172, C418-434, C733-752; S004 K187-218; data.md §4-§6 (Agents of Doom 25,000, Scorcher 20,000, Lock-On 5,000, Wide Barrel 15,000), §5 (Grind Boots price 0), §8 (health table), §9 (skill points).

## Decisions
- Weapons step at the landing vendor holds both weapon ids; anything unaffordable is bought at the pre-boss vendor (S001 L581 buys Agents there).
- Mods step is `recommended` with `ifSkipped` pointing to the story cleanup (skeleton: weapons before mods).
- Races: one step per race (each has its own coverage id); Be A Cool Skyboarder on Learner's Permit (K209-218; C431-434). Race bolt prize amounts left out (S002 numbers are PS2-port, not decoded; handbook 09 labels them).
- Super Lombax on the round lift (S002); S003's idea that sphere bombs count is not used.
- Kalidon Explorer placed on the sphere step (third bolt) rather than the Mungo step: same phase, ticks when it happens.
- Ratchet the Fly (max health 10) as a check after the boss; the exact XP for 10 health isn't listed in data.md (only levels 1, 10, 25, caps), so the step uses the HUD number.
- est 70m (steps sum 73m).

## verify
1. `03-kalidon-grind-boots`: where the Grind Boots are given. Tried: S001-S004, data.md §5 (item 22, price 0), stages.md §C/§F. S002 B2008-2012 only says Ratchet grinds on his Grind Boots in the first lock. Check the item list after that lock.
