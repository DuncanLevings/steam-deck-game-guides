# Data audit — The Legend of Zelda: The Minish Cap

2026-12-26 (Stage 4 data pass). `source-notes/tools/audit.mjs` checks coverage, phases and handbook against the generated databases, which come from the decoded USA ROM tables (`data.md` → DATA-004, DATA-006, DATA-007). Re-run after edits, from the pack root (Node; no Python needed):

1. `node research/source-notes/tools/gen_databases.mjs` (writes `data/*.json`; exits non-zero and lists problems if anything fails to match)
2. `node research/source-notes/tools/link_steps.mjs` (adds missing `db:` links to steps; idempotent)
3. `node research/source-notes/tools/audit.mjs`

Shared helpers: `pack_index.mjs`. Decoded inputs: `decoded/item-locations.json`, `fusions.json`, `fusers.json`, `figurines.json`.

## Databases

| Database | Entries | Built from | Entry ids |
|---|---|---|---|
| `pieces-of-heart` | 44 Pieces of Heart, 6 Heart Containers | 41 placed pieces from the room scan (room and save flag), 3 scripted pieces (bell, Cucco game, Simulation), 5 boss containers and Librari's script; names and spots are ours from `coverage.json` | coverage id (`poh-<decomp room>-f<flag>`, `hc-<place>`) |
| `kinstone-fusions` | 100 | per-fusion piece shape, world-event type, chest contents and room (DATA-006); partners from the fuser lists; shared pool of 18; reward text ours | game fusion id (`fusion-022`) |
| `figurines` | 136 | availability table at `0x0FC3E4` (DATA-007) with the decomp's rule code (`figurineDevice.c`): story tiers, fusion rules, special cases and flags resolved through `flagDebug.c` | figurine number (`figurine-042`) |

- Shape names are the ones the steps use (red jagged = W, red triangle-wedge = V, red long-tooth = E, blue squarish = L, blue S-curve = S, green triangle-wedge = C, green square-tooth = G, green slant = P), checked against every fusion step.
- Figurine flag rules decoded: figurine 24 needs a visit to the Crenel Hermit's cave, 45 the first entry into the Goron Cave (set by the cave's room script), 130 Big Blue Chuchu beaten (or the credits), 22 the dusty rug in the town square (USA-only rule). Fusion rules: 10 → fusion 044, 37 → 048, 66 → 051; 36, 67, 111–113 need one of a set of fusions. The credits don't add the fusion-gated ones.
- Figurine entries are gated at phase 25 (the route draws after the credits). Enemies were not built: health is validated, but per-sword damage isn't decoded, so health doesn't convert to hits, and contact damage is provisional.

## Counts

| Check | Checked | Findings |
|---|---|---|
| Coverage items have a step that exists | 364 | 0 |
| Coverage steps list the item in `collects=` (both directions) | 371 + 371 | 0 |
| Counts: data = expected = coverage (44, 6, 100, 136) | 4 | 0 |
| Every PoH/HC/fusion/figurine coverage item has an entry | 286 | 0 |
| Entry `firstSeen` = phase of its first route step | 150 | 0 |
| 41 placed + 3 scripted Pieces of Heart, each matched to one coverage id | 1 | 0 |
| Fusions by colour: gold 9, red 24, blue 18, green 49 | 4 | 0 |
| Shared-pool fusions named as such exactly for the 18 in the data | 100 | 0 |
| Fusion partner in coverage matches a fuser name in the data | 73 | 0 |
| Golden-enemy and beanstalk results agree with our names | 100 | 0 |
| Fusion chest contents agree with our reward text | 25 | 0 |
| Kinstone shapes named in fusion steps are the shapes the data gives those fusions | 53 steps (54 mentions) | 4 fixed |
| Heart pieces behind a fusion come after that fusion's step | 9 | 0 |
| Figurine pool conditions are met by the route before phase 25 | 136 | 0 |
| 130 figurines before the credits, 6 after | 1 | 0 |
| Steps collecting one Piece of Heart / a Heart Container link the entry | 44 / 6 | 0 |
| Steps collecting fusions link every fusion | 53 | 0 |
| Every `db:` link resolves | 188 | 0 |

## Fixes made

- Four shape names didn't use the guide's own terms: "green triangle" (phase 14 Mountain Minish, phase 16 Dampé and Gina twice) and "red triangle" (phase 14 Melari). The data gives green C and red V, so they now read **green triangle-wedge** and **red triangle-wedge**, as everywhere else.

## Links added

- 182 `db:` links in steps: 44 Piece of Heart and 6 Heart Container links on the first bold mention, a "Fusion cards" line on each of the 53 fusion steps (129 fusion links), and a figurine-list line on the three draw steps (25, 26, 27).
- One line each in handbook 05 (hearts), 10 (fusions), 11 (figurines) and 16 (checklist, all three lists).

## Other Stage 4 polish in this pass

- Step budgets: required and recommended steps now fit every phase's `est`, and no phase is over 90m. Trimmed step budgets in 00, 02, 04, 15, 18, 19 and 23; phases 15 and 18 raised to 90m (route total 1,985 minutes). Phase 19 (117m of steps) was trimmed to 90m instead of split: the validator requires every step id to start with its phase id, so moving steps into a new phase would mean renaming them.
- Phase 19 four-switch room: settled from S001 and S003 (three Links in the three gaps), not left to inference.
