# Game data — The Wind Waker HD (Wii U, USA)

Stage 2 starts here (`docs/agents/research-and-sourcing.md` → Game data first). Nothing from the dump is committed: not the file, its decompressed contents, decoded tables or in-game text.

## Owner dump (received 2026-12-24)

DATA-001. A Cemu Wii U Archive (`.wua`), kept on the owner's D: drive (`D:\Steam Deck Game Files\WiiU\`). Read in place with a small read-only ZArchive reader; nothing was extracted to disk except decoded tables in the private library. The values below come from the archive's own files, not the filename.

| Field | Value |
| --- | --- |
| Container | ZArchive (`.wua`), footer magic `169f52d6`, version `61bf3a01`, zstd blocks of 64 KiB |
| `.wua` size | 1,489,764,491 bytes |
| `.wua` SHA-256 | `0796c3e7c0f8de1444a84f7a34c24b984f48bca1ddf08655a890035247aac72c` |
| Titles inside | one: `0005000010143500_v0` (base game only; no update or DLC title) |
| `meta.xml` | product code `WUP-P-BCZE`, title ID `0005000010143500`, title version 0, region `00000002` (USA) |
| `app.xml` | title version `0000`, SDK 20911, OS `000500101000400A` |
| `code/cking.rpx` | 6,994,496 bytes; SHA-256 `c4f0ab300542e0bfc462696850534e71db2ad02288a7eb55e5a4cd4062f16153`; MD5 `878a20df7efd4684996268ab115f0a9f` |
| Files | 1,045 entries; 545 stage files in `content/Common/Stage/` plus 368 files inside the `Pack/*.pack` archives |

- **The dump is the USA base game, version 0, with no update.** The TWWHD Randomizer supports only this USA edition, and its vanilla tables match this build (DATA-004, DATA-005) [D04 README].
- Languages on the disc: US English, US French, US Spanish (`permanent_2d_Us*.pack`).

## Tools (private, `research/source-notes/tools/`)

| Tool | Does |
| --- | --- |
| `wua.mjs` | reads the ZArchive footer, offset records, name table and file tree; lists and reads files (Node's built-in zstd) |
| `szs.mjs` | Yaz0 decompression, SARC listing, and the embedded-file group (index group 11) of Wii U BFRES files |
| `resolve.mjs` | follows randomizer-style paths (`content/...pack@SARC@x.szs@YAZ0@SARC@x.bfres@BFRES@room.dzr`); parses DZS/DZR chunk tables and 32-byte actor records |
| `rpx.mjs` | loads `cking.rpx` sections (zlib-compressed RPL sections) and maps virtual addresses to bytes |
| `validate_rando.mjs`, `validate_rpx.mjs` | check every randomizer vanilla location against the dump; write `decoded/validation-rando.json` |
| `salvage.mjs`, `dungeon_chests.mjs`, `figures.mjs` | sunken treasure per sea square; dungeon chest rooms; gallery pedestals |
| `find_trip.mjs`, `bc.mjs` | search code for capacity constants and decode the branch around them (DATA-006) |
| `scan_stages.mjs` | scans every stage and room for chests and item actors in every layer; writes `decoded/item-locations.json` and `decoded/actor-names.json` |

## DATA-002: File layout

- Stage files are `content/Common/Stage/<stage>_Stage.szs` and `<stage>_Room<n>.szs`; the Great Sea rooms and a few others sit inside `content/Common/Pack/*.pack` (uncompressed SARC archives of `.szs`).
- Each `.szs` is Yaz0-compressed SARC holding one `Stage.bfres` or `Room<n>.bfres`. **HD embeds the GameCube-style layout files inside the BFRES** as embedded files: `stage.dzs`, `event_list.dat` and `baseLight.bin` in stages; `room.dzr` and `room.dzb` (collision) in rooms.
- DZS/DZR are the GameCube format in big-endian: a chunk count, then 12-byte chunk headers (tag, count, offset). Chests are `TRES`/`TRE0`–`TREb` and actors `ACTR`/`ACT0`–`ACTb` (32-byte records: 8-byte name, params, position, three rotations, enemy number); scaled objects `SCOB` are 36 bytes. Layers `0`–`b` are the story-state variants of a room.
- A chest's item is the high byte of its z-rotation; item actors keep the item in params (masks per actor name as the randomizer's patcher uses them) [D03 WriteLocations.cpp].

## DATA-003: Item IDs

- Item names and IDs come from the randomizer's item table [D02 item_data.yaml], which follows the game's own item numbering. Checked by decoding: every chest the randomizer names decodes to the item it lists, apart from the cases in DATA-004.
- HD item numbering: Triforce Chart 1 = `0xFE`, 2 = `0xFC`, 3 = `0xFA`; Treasure Charts fill `0xC2`–`0xFD` in a non-sequential order; the four second-tier upgrades (Deluxe Picto Box `0x26`, 5000-Rupee wallet `0xAC`, 99-bomb bag `0xAE`, 99-arrow quiver `0xB0`) have their own IDs, one above the first-tier ones.

## DATA-004: Validation against the randomizer's vanilla table: 275 of 300 file-backed locations match, the 25 others explained

The TWWHD Randomizer's `location_data.yaml` [D01] lists 355 vanilla item locations with their files and byte offsets in this exact USA build. Every one was checked against the dump:

| Location type | Checked | Matches | Notes |
| --- | --- | --- | --- |
| Chest (stage/room data) | 169 | 164 | 4 are chests the randomizer adds (Mother Isle Fire and Ice Arrows, Jabun's Nayru's Pearl, the Dragon Roost Cavern mini-boss Grappling Hook, the Hyrule Castle Master Sword): offsets beyond the vanilla file, as expected. 1 real difference: see below |
| Scaled actors (`SCOB`, sunken treasure and Blue Chu Jelly spots) | 57 | 51 | the 6 others are sunken-treasure entries (Gale Isle, Crescent Moon, Mother & Child, Windfall, Southern Triangle, Outset) whose offsets land on a different salvage actor on that square than the chart point; DATA-007 reads the chart points directly |
| Actors (pots, stone heads, Deku Leaf) | 15 | 5 | the 10 others are pots and stone heads that drop through the drop table (params low bits), salvage points and the Deku Leaf actor: vanilla contents can't be read from the actor field the randomizer writes |
| RPX (NPC rewards, mail, shops, Great Fairies) | 59 | 55 | the 4 others are second-tier upgrades (Lenzo's Deluxe Picto Box, Great Fairy 99-arrow quiver, 99-bomb bag and 5000 wallet), listed by the randomizer as the progressive item: the dump holds the exact tier's ID |
| Event, boss, custom-symbol, no-file | 55 | — | not stored as a single byte; not file-checked |

- **Real difference:** Bird's Peak Rock's cave chest (`TF_03`) holds **Triforce Chart 2** (`0xFC`) in the dump; the randomizer's table says Triforce Chart 3 and lists Triforce Chart 3 twice and Chart 2 never. The dump is authoritative: one of the randomizer's two "Triforce Chart 3" entries is Chart 2.
- **Heart pieces in the randomizer's table: 43 Pieces of Heart and 6 Heart Containers.** The 44th is Crescent Moon Island's Treasure Chart 11 salvage: the dump's chart salvage point there holds a Piece of Heart (DATA-007), while the randomizer's Crescent Moon entry points at a different salvage actor and calls it a Silver Rupee. **44 Pieces of Heart in HD**, as all three walkthroughs say.
- Treasure and Triforce charts in the table: 58 locations.

## DATA-005: Raw scan of every stage and room

`scan_stages.mjs` walked all 913 stage/room files: 457 chest or item-actor records, 452 unique after merging the same object in different layers (`decoded/item-locations.json`). Counts are of placed objects only; NPC rewards, mail, minigames, sunken treasure and boss drops are not placed this way.

- Placed Pieces of Heart: 16 (chests and freestanding). Joy Pendants placed: 22; Golden Feathers 9; Skull Necklaces 4; Knight's Crests 2; Small Keys 14; Big Keys 6; Dungeon Maps 9; Compasses 9.
- Charts, shards and statues placed in chests: 54. Triforce items in chests (stage file → the randomizer's location name [D01]): Shard 6 (`Cave09` room 20 → Savage Labyrinth floor 30), Shard 4 (`PShip` → Ghost Ship chest), Triforce Chart 1 (`ShipD` → Islet of Steel interior), Shard 7 (`TF_01` → Stone Watcher Island cave), Shard 8 (`TF_02` → Overlook Island cave), Triforce Chart 2 (`TF_03` → Bird's Peak Rock cave), Shard 2 (`TF_04` → Private Oasis Cabana labyrinth, upper floor). **HD places five shards directly and keeps three charts** — the chests confirm shards 2, 4, 6, 7 and 8 are found as shards; the other three come from charts and salvage.
- All five Tingle Statues are chest items (Dragon, Forbidden, Goddess, Earth, Wind).

## DATA-006: Settled from the code (systems conflicts)

- **Wallet capacities are 500 / 1,000 / 5,000.** Three separate routines in `cking.rpx` (at `0x022125B4`, `0x02214C48`, `0x0259C4C8`) read the wallet-size byte of the save (offset 50), pick 500 for size 0, 1,000 for size 1 and 5,000 for size 2, and clamp the Rupee count (save offset 36) to it. This settles the first upgrade as **1,000** (Zelda Wiki and Zelda Central agree; Prima's 2,000 is wrong for HD) and shows the HD starting wallet holds 500.
- **Battle Squid (Sploosh Kaboom) prizes:** first prize Piece of Heart, second prize **Treasure Chart 7** (item `0xCC`), under-20-shots prize Treasure Chart 23 (`0xF1`): the RPX bytes at the randomizer's offsets (DATA-004). Settles Chart 7 vs 17 as Chart 7.
- **Blue Chu Jelly spots:** the randomizer lists 23 Blue Chu Chu locations [D01]. They aren't single-byte items, so this is the table's count, not a file check.
- **Upgrade tiers:** bomb bag and quiver go to 99 at the second tier (item names `0xAE`, `0xB0` [D02]); the Great Fairies give the tiers at the offsets checked in DATA-004.

## DATA-007: Sunken treasure — all 46 Treasure Charts

`salvage.mjs` read every salvage actor (`Salvage`, `Salvag2`, `SwSlvg`, scaled-object records) in the 49 Great Sea rooms (`decoded/salvage.json`). Salvage actors whose params' top nibble is 0 are the chart treasure points: exactly one per square, 49 in all (46 Treasure Charts plus the three Triforce Chart squares), and the item ID sits in params bits 4–11, the same field the randomizer writes.

- **45 of the 46 charts match the walkthroughs' HD contents exactly** (square and item): 12 Pieces of Heart (TC 2, 4, 5, 11, 15, 20, 23, 30, 31, 33, 38, 46), the six special charts (TC 13, 19, 21, 26, 32, 41), Orange Rupees at the HD charts TC 42–44, Silver Rupees everywhere else, including TC 45.
- **TC 18 (Windfall, D2) is a Green Rupee (1 Rupee) in the dump**, not the Purple Rupee (50) Prima and Zelda Central give for HD. The dump wins; it changes nothing in the route.
- **The three Triforce Chart treasures:** Greatfish Isle (B4) Triforce Shard 1, Stone Watcher Island (C5) Shard 3, Cliff Plateau Isles (G6) Shard 5 — matching CV-025. With the five chest shards (DATA-005) that is all eight.
- Other salvage types on the same squares (top nibble 2–6) are the light-ring rupee points, warship and Big Octo treasure and the golden warship: e.g. Rock Spire's warship ring holds a Piece of Heart (PoH 26) and Needle Rock's golden warship drops Triforce Chart 3.

## DATA-008: Dungeon chest rooms, Lenzo's chests and sea platforms (stage conflicts)

Chests stored in a dungeon's `stage.dzs` carry their room number in the low 6 bits of the x-rotation; their height tells upper from lower floors.

| Dungeon | Chest | Room | Height | Settles |
| --- | --- | --- | --- | --- |
| Dragon Roost Cavern (`M_NewD2`) | TC 11 | 11 | 350 (lower floor) | C-24 for S002/S004 |
| | TC 39 | 6 | 3,590 (upper floor) | |
| | Dragon Tingle Statue | 15 | 300 | |
| Forbidden Woods (`kindan`) | TC 1 | 1 | 4,843 (high) | C-23 for S002/S004 |
| | TC 15 | 14 | 674 (basement) | |
| | Forbidden Tingle Statue | 14 | 409 (same room as TC 15) | |
| Earth Temple (`M_Dai`) | TC 20 | 11 | −1,800 | C-22 for S002/S004 |
| | TC 12 | 19 | −5,500 (deepest) | |
| | Earth Tingle Statue | 9 | −1,400 | |

- **Lenzo's house:** left chest Treasure Chart 29, right chest **Purple Rupee**; the Joy Pendant is the Forest Firefly reward (RPX) [D01, file-checked in DATA-004]. Settles C-08 for S001.
- **Sea platforms** (lookout platforms, file-checked `tkrAOs`/`tkrAOc`/`takara` actors in DATA-004): Seven-Star Isles has three reward platforms (centre Red Rupee, north Golden Feather, south TC 16); Southern Fairy Island two (north-west TC 40, south-east Skull Necklace); Star Belt's platform chest holds TC 44; Horseshoe's north-west platform TC 43. Settles C-14.
- Kreeb's lighthouse reward (Piece of Heart), the Withered Trees piece and Sam's decorating piece are present in the RPX (DATA-004); their trigger conditions are in code and stay with the walkthroughs (C-02: route the Fire Arrow method, which satisfies both readings).

## DATA-009: Nintendo Gallery — 134 figurines

The seven gallery rooms (`figureA`–`figureG`, `Room0`) hold 24, 27, 14, 18, 19, 18 and 14 `Figure` pedestal actors: **134 figurines**, the GameCube total. Settles the HD count (CV-040). The subjects per room come from the walkthroughs; which pedestal is which subject was not decoded.

## Not decoded (and why)

- **Figurine subjects per pedestal, Picto Box subjects, shop prices, auction lots, minigame thresholds, enemy damage and Hero Mode multipliers**: in code or event data; not decoded in this pass. Facts come from the systems research (`systems.md`, `difficulty.md`) with sources.
- **Message text**: not read (in-game text is never committed anyway).

## Sources

- D01 — TWWHD Randomizer, `logic/data/location_data.yaml` (SuperDude88, main branch, pushed 2026-12-19). https://github.com/SuperDude88/TWWHD-Randomizer — capture `source-notes/cap/twwhd-rando/`.
- D02 — same repo, `logic/data/item_data.yaml`.
- D03 — same repo, `command/WriteLocations.cpp` (actor field layout per actor name).
- D04 — same repo, `README.md` (USA-only support; decrypted game layout).

## DATA-010: Nintendo Gallery rooms by figurine id

The `Figure` actors' parameter byte in `figureA_Room0` to `figureG_Room0` gives each pedestal's figurine id (decoded in the phase 30 pass; counts match DATA-009). The figurine description messages run in the same id order, which names each room's subjects.

| Room | Figurine ids | Count | Subjects |
|---|---|---|---|
| A | 41–64 | 24 | Great Sea people and travellers; the last pedestal is the Link and King of Red Lions statue |
| B | 14–40 | 27 | Windfall Island |
| C | 0–13 | 14 | Outset Island |
| D | 116–133 | 18 | bosses and the fortress |
| E | 97–115 | 19 | monsters |
| F | 65–82 | 18 | Dragon Roost Island |
| G | 83–96 | 14 | Forest Haven |

Used by phases 30–33 and `coverage.json` gallery-room-a to g.
