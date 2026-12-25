# Data audit — The Legend of Zelda: The Wind Waker HD

2026-12-25 (Stage 5). `source-notes/tools/audit.py` checks the coverage list, phases and handbook against the generated databases, which come from the USA v0 dump (`data.md` → DATA-004 to DATA-010). Re-run after edits, from the pack root:

1. `node research/source-notes/tools/dungeon_rooms.mjs` (run from `research/source-notes/`; reads the dump, writes `decoded/dungeon-chest-rooms.json`). Only needed again if the dump changes.
2. `py -3 -I research/source-notes/tools/gen_databases.py` (writes `data/*.json`)
3. `py -3 -I research/source-notes/tools/link_steps.py` (adds missing `db:` links to steps; idempotent)
4. `py -3 -I research/source-notes/tools/audit.py`

## Databases

| Database | Entries | Built from | Entry ids |
|---|---|---|---|
| `pieces-of-heart` | 44 Pieces of Heart, 6 Heart Containers | randomizer vanilla table checked against the dump (DATA-004), chart points (DATA-007) | randomizer location key (`windfall-island-linda-and-anton`); chart pieces `<island>-sunken-treasure` |
| `treasure-charts` | 46 | chart sources (DATA-004), treasure at each square's chart point (DATA-007), squares from `coverage.json` | chart number (`tc-07`) |
| `dungeon-chests` | 72 (Forsaken Fortress, five main dungeons, Ganon's Tower maze chest) | `TRES` records in each dungeon's `stage.dzs`, room from the x-rotation (DATA-008), names matched by file offset to the randomizer table | stage plus byte offset (`chest-m-newd2-1e00`) |
| `figurines` | 134 | pedestal ids per gallery room (DATA-010); subject names from the figurine messages, which run in id order (message 14301 + id) | figurine id (`figurine-041`) |

Every entry links its route step. Charts link their get and salvage steps, and chart hearts cross-link between the two databases. `firstSeen` is the phase of the step that first gets the thing, or that photographs the subject.

- **Figurine steps:** each subject links the first step whose title photographs it by name (Tetra, Knuckle, the Helmaroc King, Puppet Ganon, the masked Wizzrobe, the Big Octo), else the Legendary Pictographs step, else the gallery-phase step that names it: 116 link a step that collects their room, 18 an earlier photo step. The six pirates (Gonzo, Senza, Nudge, Zuko, Niko, Mako) link Tetra's photo step, since her picture gives the whole crew (handbook 09). The two Darknut and two Wizzrobe figurines are told apart by the habitat in their figurine text.
- **Dungeon chests with several matching steps** (Small Keys and Joy Pendants named in more than one step of the same dungeon) list each matching step as "One of". The 8 chests holding only Rupees are marked "not a route stop".
- **Left out of `dungeon-chests` (5 records):** three empty placeholder chests (item byte 255) in the Forbidden Woods, Earth Temple and Wind Temple stage files, in the same rooms as the mini-boss chests that hold the Boomerang, Mirror Shield and Hookshot; the Tower of the Gods stage file's copy of the Hero's Bow chest (the routed one is in the mini-boss stage); and a Yellow Rupee chest in Dragon Roost Cavern room 2 that the randomizer has commented out as unconfirmed. None of these is routed or counted for 100%.

## Counts

| Check | Checked | Findings |
|---|---|---|
| Coverage step links exist | 363 | 0 |
| Collectible counts: data = expected = coverage (44 PoH, 6 HC, 46 TC, 5 Tingle Statues, 8 shards, 134 figurines) | 6 | 0 |
| Treasure Chart salvage steps come after the get step | 46 | 0 |
| Treasure Chart get and salvage steps name the chart | 92 | 0 |
| Treasure named in the salvage step matches the chart point in the data | 46 | 0 |
| "Treasure Chart N … raise X" claims anywhere in phases and handbook | 25 | 0 |
| Handbook 07 special-chart sources (Treasure Charts 13, 19, 21, 26, 32, 41) | 6 | 0 |
| Handbook 07 treasure table (12 hearts, 6 special charts, 3 Orange, 24 Silver, 1 Green) | 5 | 0 |
| Pieces of Heart: chart pieces sit on a heart chart point; every heart step names the piece | 44 | 0 |
| Handbook 12 heart-piece sources add up to the data split | 4 | 1 fixed |
| Tingle Statue steps name the statue and its dungeon | 5 | 0 |
| Triforce Shard places match the data | 8 | 0 |
| Treasure Chart get steps are at the place the data puts the chart | 46 | 0 |
| Handbook 14 dungeon checklist: charts and Knight's Crests per dungeon | 5 | 0 |

## Fixes made

- `handbook/12-great-fairies-and-upgrades.md`, heart-piece sources table: the row "Chests on islands, in caves, submarines and on platforms" counts 12, but the data has 11 chests; the 12th is the Headstone Island piece, which lies in the open. The row now says so.

## Links added

- 124 `db:` links in steps: the first bold mention of each Treasure Chart in its get and salvage steps, each Piece of Heart in steps that collect exactly one non-chart piece, and both Tingle Statues bombed in phase 14 (the other three statue steps name the statue without bold markup in a single line, so they were left alone).
- One line each in handbook 07 (Treasure Charts), 09 (figurines), 12 (Pieces of Heart) and 14 (dungeon chests, twice: keys section and Tingle Statues).

## For the owner

Nothing in this pass changes the route, a step order or a missable deadline. Open points, none of which a step depends on:

- The chart point at Windfall (Treasure Chart 18) holds a Green Rupee, already stated in handbook 07 (DATA-007).
- Heart Container entries and the Treasure Chart 2 and 42 rewards are event or boss rewards the randomizer doesn't file-check (DATA-004); their entries rest on the randomizer table and the walkthroughs.
