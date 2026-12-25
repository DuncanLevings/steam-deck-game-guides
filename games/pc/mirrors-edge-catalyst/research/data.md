# Game data

Source S010: the owner's Steam install, app 1233570, build 10351434, read 2026-12-24. Read only; nothing decoded is committed. Tools and tables are in `source-notes/tools` and `source-notes/data`.

## How it reads

- Frostbite archives, LZ4 blocks, no key. `fb.mjs` unpacks, `ebx.mjs` parses objects, `base.mjs` loads progression, rewards, challenges, achievements and English text
- The `Patch` folder wins over `Data`. 502 patched objects need a base plus a change file

| Check | Result |
|---|---|
| Patched objects rebuilt | 502 of 502, right size and parse |
| Objects parsed | 20,410 of 20,410 |
| Text IDs | The hash is solved, so names come from the game's own English text |
| gridLeak positions | Two separate tables agree, 324 of 324 |
| Documents, recordings and bags by district | Equal S005's lists in every district |
| Achievement codes | 49, same as Steam |

## Decoded

- **Difficulty:** one entry, every modifier 1. There is no choice
- **Dash star times** (seconds, 1/2/3 stars):

| Dash | 1 | 2 | 3 |
|---|---|---|---|
| Birdman's Route | 56 | 48 | 40 |
| High Roller Avenue | 60 | 52 | 45 |
| Feature Creep | 44 | 38 | 34 |
| Backstreet Bluff | 62 | 52 | 44 |
| Concrete Canyon | 46 | 38 | 32.5 |
| A Handy Shortcut | 64 | 58 | 46 |
| Nomad's Run | 42 | 34 | 19 |
| Donkey in an Oven | 33 | 29 | 24 |
| The AllCom Shuffle | 44 | 41 | 14 |
| Take Me to the gridNode | 51 | 43.5 | 23.5 |
| Consumer Mayhem | 58 | 51 | 37.5 |
| Quite a View | 80 | 47.5 | 36 |
| Heading Home | 220 | 190 | 129 |
| Rezoning Dash | 28 | 25 | 21.5 |
| Under Construction | 26.5 | 23 | 21 |
| Out in the Open | 33.5 | 30 | 28.5 |
| Old Tunnels | 57 | 45 | 40.5 |
| Noah's Run | 95 | 74 | 64.5 |
| Don't Fall Down | 118 | 86 | 57 |
| Too Close to the Sun | 68 | 59 | 55 |
| Caleb's Run | 46 | 38 | 35 |
| The Scenic Route | 142 | 106 | 96 |

- **Delivery time limits** (seconds). The value feeds a field whose hash is `Duration`
  - Fragile: The Vial 71, Memento 56, Tree of Life 150, She Loves Me 52, A Particular Taste 116, Von Oben 96, The Spice Must Flow 58, Contraband Tunes 102, Slice of Lime 71, Heart of a Fighter 114, Aurorian Cuisine 148, The Lie 148
  - Covert: Stay Out of Sight 56, Run Just Run 46, You Can Run 61, Cameras and Drones 72, Dogen's Latest Thing 34, An Impatient Man 33, You Know the Drill 58, Don't Get Dogen Angry 41, Pronto 118, Game Over Runner 131, The Greylands 155, The Associate's Side Deal 109
  - Diversions: a time for the first target, then a time per later target (`tools/j6.mjs`). Which value goes with which target isn't traced
  - Dead drops: one pickup and 5 possible drop points, picked at random, each with its own limit. 23 to 250 s
- **metaGrid runs:** one countdown per run; the data shows 30 s, but the videos show 25, 45, 25 and 33 s from the first datapoint and no time added. The guide uses the videos
- **XP:** main mission 750, side mission 500, small side mission 250, gridNode 500, metaGrid 250, covert, fragile and diversion 250 each, billboard 150, intervention 100, dead drop 100, Dash 25/50/75 by stars, recording 25, gridLeak 10
- **Achievement rules:** see `systems.md` → Achievements with a hidden rule
- **Positions:** gridLeaks, placed recordings, documents, bags, 22 Dash routes, 32 delivery and diversion starts, 8 interventions, 18 dead drops, 11 of the 12 billboards (Charter Hill is missing), all 251 electronic parts, the 6 city hubs, 9 fast-travel nodes. District locator maps can be drawn from these
- **Unlock order:** 6,682 links, all resolved (`stages.md`)

## Not decoded

- XP needed per upgrade point. It isn't in a data table. EA's old progression page, as quoted by a search result, says 1,000. That page is now a 404
- The conditions that open 17 city jobs in Downtown and Rezoning. Their links point at each other. The other jobs' conditions are in `stages.md`
- Dash unlock conditions. The data has no unlock flag on any Dash
