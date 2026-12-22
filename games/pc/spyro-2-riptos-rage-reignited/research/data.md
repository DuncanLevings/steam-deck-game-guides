# Game data

Status: **readable, and validated for level contents, prices and gates.** Read 2026-12-22 from the owner's Steam install, build 3849171. Pak checksums and the storage rules are in ../../spyro-the-dragon-reignited/research/data.md. Source ID: D001.

## Tools

Private, in source-notes/tools/, copied from the first game's pack; `ue.mjs` reads the pak listings from that pack's source-notes/data/. New here: `sum.mjs` (contents per level), `gates.mjs` (prices and gates), `gates2.mjs` (powerups and challenges), `ach.mjs` (achievement and skill point trackers), `roster.mjs` (placed objects). Output is in source-notes/data/.

## Contents per level

Gems, orbs and talismans are in stages.md. Totals: 8400 placed gems, 64 orbs, 14 talismans.

- **Gem values here**: red 1, green 2, purple 5, yellow 10, magenta 25. Purple is worth 25 in the first game; using that value made Zephyr look 140 too high. With 5, all 21 levels with placed gems give exactly 400.
- **Speedways** have no placed gems. S105 gives 400 each, so 8400 + 4 x 400 = 10000, which is exactly what the last Dragon Shores door checks for.
- **Validation**: S105 lists every level at 400 gems. Its orb count matches in all levels on the level pages, and its 14 talisman names match the game's name table. The game's orb name table also has 64 entries.

## Moneybags

Decoded prices; S105's list is identical in all 12.

| Where | For | Gems |
|---|---|---|
| Glimmer | Bridge | 100 |
| Summer Forest | Swim underwater | 500 |
| Summer Forest | Wall to Aquaria Towers | 400 |
| Aquaria Towers | Submarine | 100 |
| Autumn Plains | Climb | 500 |
| Autumn Plains | Zephyr portal | 400 |
| Autumn Plains | Way to Shady Oasis | 400 |
| Autumn Plains | Icy Speedway portal | 100 |
| Crystal Glacier | Bridge | 200 |
| Magma Cone | Elevator | 200 |
| Winter Tundra | Headbash | 1000 |
| Winter Tundra | Canyon Speedway portal | 200 |
| | **Total** | **4100** |

## Gates

| Gate | Needs |
|---|---|
| Ocean Speedway portal, Summer Forest | 3 orbs |
| Crush's Dungeon | 6 talismans |
| Professor's door, Autumn Plains | 8 orbs |
| Gulp's Overlook | 14 talismans (game text) |
| Cloud Temples portal | 15 orbs |
| Second Professor portal, Winter Tundra | 25 orbs |
| Ripto's Arena | 40 orbs |
| Dragon Shores park | 8000 gems, 55 orbs |
| Permanent superflame door | 10000 gems, 64 orbs |

The game's text also mentions a whirlwind that needs 6 orbs. No such check was found in the level maps.

## Powerups

Enemies to defeat before it switches on, and how long it lasts. Durations are in each gate's own settings; "15 (default)" comes from the shared blueprint. Supercharge has no real timer (its value is 0.5).

| Level | Powerup | Enemies | Seconds |
|---|---|---|---|
| Glimmer (both) | Superfly | 10 | 22 |
| Idol Springs | Supercharge | 8 | - |
| Colossus (both) | Spring jump | 11 | - |
| Sunny Beach | Superflame | 11 | 24 |
| Aquaria Towers | Superflame | 14 | 40 |
| Crystal Glacier | Superfly | 15 | 40 |
| Skelos Badlands (both) | Invincibility | 16 | 15 (default) |
| Zephyr | Superflame | 2 | 30 |
| Breeze Harbor | Spring jump | 14 | - |
| Scorch | Superflame | 20 | 30 |
| Fracture Hills | Supercharge | 14 | - |
| Magma Cone | Superfly | 2 | 60 |
| Shady Oasis | Invincibility | 18 | 60 |
| Mystic Marsh (three) | Spring jump | 20 | - |
| Cloud Temples (both) | Freeze breath | 21 | 32 |
| Metropolis | Superfly and superflame | 1 | 60 |
| Robotica Farms | Supercharge | 15 | - |

S105 says 16 enemies for Aquaria Towers; the data says 14. The data wins.

## Challenges

- **Speedways**: 8 of each of 4 targets. Every run starts at 30 seconds. Seconds added per target: Ocean arches 2, boats 3, cars 2, rings 1; Icy gates 2, serpents 3, skaters 2, snowmobiles 3; Metro arches 2, pigeons 2, bungee jumpers 3, walruses 1; Canyon rings 1, vultures 2, rams 1, bikers 3.
- **Second run mode**: each speedway holds a second run that adds no time and counts up from 0. Record time is 70 s in Ocean and Canyon, and 75 s in Icy and Metro. These equal the four "Under 1:10 / 1:15" skill points.
- **Orb challenges**: Follow Hunter 20 rings; Icy parasail 50 rings; Metro 12 loot bags; Canyon 25 targets; manta 9 then 17 rings; hockey 5 goals in 120 s, then first to 5; crystals 10 then 15; lava lizards 8 then 8; bones 8; trolley 50 gears; mines 8; monkeys 6; flags 3; hippos 8; lava monsters 12; draclets 18; spark plugs 4; saucers 3 then 5; Ox 5 hits; crow bugs 4; seahorses 6; statues 10; turtle boxes 7.
- **Skill point objects**: Hurricos 8 small windmills; Aquaria 12 seaweed; Scorch 13 trees placed, of which 7 are in the coconut tracker; Skelos cacti: the tracker names only the skinny kind (7 placed), not the flat kind (5); Skelos catbats 12 placed.
- **Achievement objects**: Hurricos 8 robots; Aquaria 10 robot sharks; Winter Tundra 6 headbash rocks; Mystic Marsh 8 monkeys; Cloud Temples 4 stone sheep; Robotica 9 Robo Bees; Zephyr 10 parrots; Fracture Hills 10 Earthshapers; Icy 4 hang gliders and 4 snowmobiles; Ocean 8 spectators; Glimmer 6 lamps.

- **Dragon Shores**: 10 tokens placed, and a token counter with a goal of 10. The maps hold 4 coaster and 4 shooting gallery missions; which of them pay a token isn't stored there.
- **What the trackers watch** (names in their scripts, not their logic): Conservationist 1 and 2, any fodder killed; Using Your Head and Monkeying Around, charge damage; Spitball, spit damage; Buggin' Out, speedway charge damage on the bikers; Bug Control, the superfly powerup's state.

## Not decoded

- Script logic of achievements and skill points: only placed objects and counts were read. Methods come from written sources.
- Turning positions into directions.
