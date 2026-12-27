# Data audit — Twilight Princess HD

2026-12-26 (Stage 5, part 1). `source-notes/tools/audit.mjs` checks `coverage.json`, the phases and the handbook against the generated databases and the decoded USA v81 dump (`data.md` → DATA-004 to DATA-007). Re-run after edits, from the pack root (Node only; the tools are private, under `research/source-notes/tools/`):

1. `node research/source-notes/tools/gen_databases.mjs` (writes `data/*.json` and the private crosswalk `decoded/db-crosswalk.json`)
2. `node research/source-notes/tools/link_steps.mjs` (adds missing `db:` links to steps; idempotent)
3. `node research/source-notes/tools/audit.mjs` (exit code 1 on any finding)

## Databases

| Database | Entries | Built from | Entry ids |
|---|---|---|---|
| `pieces-of-heart` | 45 Pieces of Heart, 8 Heart Containers | 38 placed heart records and Zant's placed container (`collectibles.json`), 7 scripted rewards and 7 boss drops (DATA-005) | coverage number (`piece-of-heart-07`), boss (`heart-container-fyrus`) |
| `poe-souls` | 60 | 56 Imp Poes + 4 Arbiter's Grounds Poes, matched by stage and soul flag; night-only from bit 0 of each Imp Poe's z-rotation (RC-06: 30 night, 26 any hour) | coverage number (`poe-soul-23`) |
| `golden-bugs` | 24 | wild placements by stage, room, species and sex (DATA-006) | species and sex (`golden-mantis-female`) |
| `stamps` | 50 | 46 stamp chests by HD item id (DATA-003, DATA-007) + 4 scripted rewards (Agitha, Malo Mart, Gengle, Twili Midna) | coverage id (`stamp-letter-k`) |
| `dungeon-chests` | 177 (nine dungeons and their mini-boss stages) | every `tbox*` record in `D_MN*` stages; place names from the randomizer's labels with east/west and left/right swapped for Hero Mode (DATA-004) | stage, room and chest number (`chest-dmn07-r11-23`) |

- Names, areas and spots come from `coverage.json` (our own wording); "What the game data shows" gives the stage and room. No game text is used.
- **Crosswalk** (decoded record → coverage id) is a hand table in `gen_databases.mjs`, from the randomizer labels, RC-01/RC-02 and the phase notes. Where the label didn't decide it, room actors did: the two heart chests in grotto stage `D_SB06` room 1 are the Stalfos grotto (layer 0, `E_sf`) = poh-13 and the Deku Baba grotto under the Sacred Grove boulder (layer 2, `E_db`) = poh-31; Goron Mines room 6 holds the Beamos (`Obj_bm`) = poh-22; Temple of Time room 3 holds the Gohma (`E_gm`) = poh-40. The two Poes of the north-field grotto (poe-27/28) are taken in one step; their pairing is arbitrary.
- **Dungeon chest routes:** chests holding a heart piece or stamp link the coverage step. Other chests link the step whose text names the contents (bold for keys, maps, compasses and items; "chest" plus the amount for Rupees and ammo): 88 link one step, 62 list two to four as "One of", 20 Rupee/ammo chests are "open it as you pass", and 7 Small Keys in the Palace of Twilight (and none elsewhere) say the route takes every key in order.
- **Left out of `dungeon-chests` (3 records):** a Green Rupee chest in Goron Mines room 3 (layer 7) and a Blue Rupee chest in room 13 (layer 5), story-layer records with no randomizer location; and the layer-13 copy of the Palace of Twilight west-wing Compass chest (the routed one is in layer 14). None is routed or counted.
- The City in the Sky Baba tower ledge chest holds 20 arrows in HD (data.md C-01); its entry says so.

Re-run at the Stage 5 final pass (2026-12-26) after its edits: same checks and counts, 0 findings.

## Counts

| Check | Checked | Findings |
|---|---|---|
| Counts: data = expected = coverage (45 PoH, 8 HC, 60 Poes, 24 bugs, 50 stamps) | 5 | 0 |
| Decoded records map to exactly one coverage item (hearts, Poes, bugs, stamp chests) | 4 groups | 0 |
| Each item has exactly one step, which lists it in `collects=` | 187 | 0 |
| No step claims an item that coverage puts in another step | 187 | 0 |
| Step's phase can reach the stage and room the data puts the item in | 169 | 0 (after 2 table fixes, below) |
| Night-only Poes routed where the step, its area band or the phase intro says night | 30 | 0 |
| Running counts in steps ("you should now have 27 Poe Souls", 24 bugs, 47 stamps, trade at 20) | 7 | 0 |
| Agitha stamp after 12+ bugs; Twili Midna last; Gengle after 60 Poes | 3 | 0 |
| Handbook 08, 10, 12 figures (45 + 8 hearts; 30/26 night split; Poes per route band 29/8/4/8/6/2/3; 19 dungeon stamps) | 11 | 0 |
| Dungeon chests with a heart piece or stamp link the coverage step | 35 | 0 |
| Key item, Big Key, Map and Compass chests link at least one step | 32 | 0 |
| Handbook 17 dungeon table: Pieces of Heart, Poes and stamps inside each dungeon | 9 | 1 fixed |
| Rupee amounts that dungeon steps promise from a chest exist in that dungeon | 10 | 0 |

## Fixes made (data wins)

- `handbook/17-dungeons.md`, dungeon table, Temple of Time row: said 3 Pieces of Heart and 3 Poes. The temple's stage holds 2 of each; the third of each is at the Owl Statues outside (`F_SP117` room 2, poh-32 and poe-54, routed in phase 32). The row now splits inside from nearby.
- `coverage.json` poe-12: named "Land strip beside the water"; the data record is the Zora's Domain waterfall Poe and the step takes it on the path behind the waterfall. Renamed "Path behind the big waterfall".
- Audit table only (no content change): the Golden Ladybugs south of Castle Town (`F_SP122` room 16) are routed in phase 16, and stamp U is in Goron Mines' outdoor room 7, routed in phase 20 with the Clawshot. Both are right; the audit's place table was widened.

## Links added

- 134 `db:` links in steps: 44 Pieces of Heart (every step that takes one, both two-piece steps in text order; the gorge cavern step names it only in a heading), 8 Heart Containers, all 50 stamps, 22 Poe Souls (steps that take one Poe, plus "Poe Soul N" mentions), 10 Golden Bugs (bold "male/female Golden X" mentions).
- One line each in handbook 08 (Hearts), 10 (Counting what's left), 11 (The 24 bugs), 12 (Where they are) and 17 (Keys, Map and Compass).

## For the owner

Nothing in this pass changes the route, a step order or a missable. Open points, none of which a step depends on:

- Steps taking two or more Poes or a bug pair don't link each one inline; every database card links back to its step.
- Most dungeon Rupee and ammo chests link "One of" several steps, because the steps name contents but not rooms.
