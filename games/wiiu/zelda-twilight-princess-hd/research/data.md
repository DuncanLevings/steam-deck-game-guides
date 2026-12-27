# Game data — Twilight Princess HD (Wii U, USA, v81)

Stage 2 starts here (`docs/agents/research-and-sourcing.md` → Game data first). Nothing from the dump is committed: not the file, decompressed contents, decoded tables or in-game text. Decoded tables live in `research/source-notes/decoded/` (git-ignored); decoders in `source-notes/tools/`. Pass date: 2026-12-26.

## DATA-001: Owner dump identity

Read in place from the owner's D: drive with the read-only ZArchive reader; nothing was extracted except decoded tables. Values come from the archive's own files.

| Field | Value |
| --- | --- |
| Container | ZArchive (`.wua`), footer magic `169f52d6`, version `61bf3a01`, zstd blocks of 64 KiB |
| `.wua` size | 4,559,783,561 bytes |
| `.wua` SHA-256 | `3ce4ee2d48d0ec01a27acb073a9e80ba3d654bc88af52255e2478d7b659e882e` (computed by the main session, `decoded/wua.sha256`) |
| Titles inside | `000500001019e500_v81` (base content, 4,488 files; code and meta already at v81) and `0005000e1019e500_v81` (update title, 30 files: code and meta only) |
| `meta.xml` (base) | product code `WUP-P-AZAE`, title ID `000500001019E500`, title version 81, region `00000002` (USA), group `000019E5`, OS `000500101000400A`, GamePad use 1, network use 1, account save size 0x40000 |
| `meta.xml` (update) | product code `WUP-U-AZAE`, title version 81, same region and group |
| `app.xml` | title version `0051` (= 81), SDK 21213; app type `80000000` (base), `0800001B` (update, title ID `0005000E1019E500`) |
| `code/Zelda.rpx` | 8,650,240 bytes; SHA-256 `28922198517578c9261ac0b0b04a586252033d3bbcf7980b79e37638775b12a9`, identical in both titles |
| Files | 4,518 files: 2,000 `.arc`, 1,729 `.gz`, 290 `.dat`, 231 `.aw`, 128 `.ast`, 66 `.jpc`; 435 stage/room `.arc` in 80 stage folders |
| Message languages | `res/Msg*`: US English, US French, US Spanish, UK English, French, German, Italian, Spanish, Japanese |

- **The dump is the latest update (v81) of the USA edition**, matching the edition the owner plays. No other build was decoded, so nothing here is provisional on build grounds.
- `content/DebugSaves/` (QASaves, CSSaves) ships on the disc; not used.

## Tools (private, `research/source-notes/tools/`)

| Tool | Does |
| --- | --- |
| `wua.mjs` | ZArchive reader (list, cat, info) |
| `szs.mjs` | Yaz0 decompression (used by `rarc.mjs`) |
| `rarc.mjs` | JSystem RARC archive reader (Yaz0 or plain) |
| `dzx.mjs` | DZS/DZR chunk table and 32-byte record reader |
| `scan_stages.mjs` | every chunk record (ACTR/TRES/SCOB/TGOB and layers 0–e) in every stage and room → `decoded/all-actors.json` (30,483 records) |
| `extract_items.mjs` | classifies item-bearing records (chests, item actors, heart pieces, Poes, golden bugs, Ooccoo, keys, Tears of Light) → `decoded/item-locations.json` (1,016 unique) |
| `validate_tpr.mjs`, `validate_pass2.mjs` | check every Twilight Princess Randomizer vanilla ARC location against HD files → `decoded/validation-tpr.json` |
| `build_collectibles.mjs` | joins HD records with randomizer location names → `decoded/collectibles.json` |
| `bmg.mjs` | BMG message decoder → `decoded/messages-us.txt` (15,560 US English messages; private) |
| `rpx.mjs`, `find_li.mjs`, `find_tbl.mjs`, `dis.mjs` | RPX section loader, immediate/table search, small PowerPC disassembler |

Rebuild in Git Bash from `source-notes/tools/` with `MSYS_NO_PATHCONV=1`: `node scan_stages.mjs && node extract_items.mjs && node validate_tpr.mjs && node validate_pass2.mjs && node build_collectibles.mjs && node bmg.mjs` (about a minute).

## DATA-002: File layout and formats

- **HD keeps the GameCube/Wii resource layout.** `content/res/Stage/<stage>/STG_00.arc` (stage) and `R<nn>_00.arc` (rooms) are **Yaz0-compressed RARC** archives. Each room holds `dzr/room.dzr` (placement), `kcl/room.kcl` (collision), `bmde/*.bmd` models, `evt/event_list.dat`. The stage holds `dzs/stage.dzs` plus one `dzs/room<n>.dzs` per room: these are the **field-map files** (map icons; `FILI`, `MPAT`, map-icon `TRES` records in a different format) [D01 `d_stage.cpp` fieldMapLoader].
- `*.pack.gz` beside each arc are gzip-wrapped `TMPK` containers: the HD textures and models. Not needed for item data; not decoded.
- DZS/DZR are the GameCube chunk format (big-endian): chunk count, then 12-byte headers (tag, count, offset). Placement records are 32 bytes (name, params, position, three rotations, enemy number); `SCOB`/`SCO0`… are 36. Story-state layers are `ACT0`–`ACTe`, `TRE0`–`TREe`, `SCO0`–`SCOe` [D01 layerActorLoader]. **Every HD actor name but one (`_partic`) is in the decomp's object-name table** [D01 `d_stage.cpp` OBJNAME, 916 names] → `decoded/objname-decomp.json`.
- **Chest item = high byte of the z-rotation; chest number = params bits 6–11** [D01 `d_a_tbox.h`]. Free items (`item`) and heart pieces (`htPiece`/`htCase`): item = params low byte, save bit = params bits 8–15 [D01 `d_a_obj_item.h`, `d_a_obj_life_container.h`]. Poes (`E_hp`): soul switch = params bits 8–15; the four Arbiter's Grounds Poes (`E_po`) the same field [D01 `d_a_e_hp.cpp`, `d_a_e_po.cpp`]. Golden bugs (`I_Ari`, `kab_o` and the other ten insect actors): sex = params bit 4; params bits 8–11 = 15 marks the wild placement [D01 `d_a_obj_ari.cpp`, `d_a_obj_kabuto.cpp`].
- **Validated:** 265 randomizer offsets land exactly on the chest or item byte of the record named in DATA-004, so the HD room files are byte-identical to the GameCube layout in most rooms.

## DATA-003: Item IDs, including the HD stamps

- Item numbering follows the decomp's `dItemNo` enum [D01 `include/d/d_item_data.h`] → `decoded/item-ids-decomp.json`. Checked by decoding: every exact-offset chest in DATA-004 holds the item the randomizer's vanilla table lists.
- **HD puts the 50 Miiverse stamps in item slots that are unused on GameCube** (`NOENTRY_*` in the decomp). The item-get message for item *n* is message *n* + 101 in `zel_00.bmg` (A = 19 → message 120, B = 20, C = 21, D = 59, and so on); 50 such messages name a stamp. Stamp item IDs: letters A–Z = 19, 20, 21, 59, 60, 77, 78, 82, 87, 133–143, 146–151; Rupee 152, Treasure Chest 153, Piece of Heart 154, Heart Container 155; Link faces 168–172 (Happy, Angry, Sad, Surprised, Wolf Link); Midna 173–175, 182 (Happy, Angry, Sad, Surprised); Ooccoo 183; Zelda 184–187; Zant 188; Agitha 189; Malo Mart 190; Cucco 191; Fairy 216; Twili Midna 217.
- **Colossal Wallet = item 76** (the decomp's unused `COPY_ROD_2` slot); its get message says it holds 9,999 Rupees. Item 76 is in no chest or item actor in the dump, Cave of Shadows included (DATA-007): it is a scripted reward. Big Wallet = 53 (1,000), Giant Wallet = 54 (2,000), per their get messages and DATA-006.

## DATA-004: Validation against the Twilight Princess Randomizer's vanilla table

The randomizer [D02] lists 598 checks. Its GameCube metadata gives stage index, room and byte offsets for ARC-type checks; its check files give the vanilla item. Stage index *i* = the *i*-th stage folder in the dump in sorted order, skipping HD's `D_SB11` (79 stages; the order matches every Poe, bug and chest check below). Results per check:

| Check type | Checks | Exact offset, same item | Same item, offset shifted in HD | HD stamp replaces item | Not file-checkable | Differs |
| --- | --- | --- | --- | --- | --- | --- |
| Chest | 256 | 207 | 19 | 29 | — | 1 |
| Other ARC (freestanding items, heart pieces, rupees, keys, NPC gifts) | 140 | 53 | 29 | — | 57 (49 NPC/shop/event, 8 rupees inside boulders or boxes) | 1 |
| Poe | 60 | 55 same stage and flag | 4 AG Poes match on the `E_po` field; Jovani's flag differs (below) | | | |
| Golden bugs (DZX) | 24 | 24 by stage, species and sex | | | | |

- **Shifted offsets:** some rooms (Snowpeak Ruins rooms 4 and 8, City in the Sky room 11, Temple of Time room 0, Kakariko, the Graveyard, Lake Hylia, Ordon Village) gained or lost records in HD, so the randomizer's GameCube offsets land 0x1C–0x20 bytes off; the item is still present in the same room.
- **HD stamps replace 29 GameCube chests.** Every one held rupees (or 50 slingshot seeds) on GameCube. List with stamp IDs in `decoded/collectibles.json` → `stampChests`. Examples: Forest Temple East Water Cave chest (A), Snowpeak Ruins wooden beam central chest (B), Kakariko Gorge owl statue chest (E), Lakebed central spire chest (K), Outside South Castle Town fountain and tightrope chests (V, Surprised Zelda).
- **Hyrule Castle treasure room (D_MN09 room 8):** at the exact offsets, the second big chest holds the Happy Zelda stamp (GameCube: 50 seeds) and the second small chest holds seeds (GameCube: Green Rupee). Read from the record bytes; treat as an HD change.
- **Real difference, C-01:** City in the Sky Baba Tower narrow ledge chest (D_MN07 room 11) holds **20 arrows** in HD; the randomizer's GameCube table says Red Rupee. The three chests in that room keep their order (Piece of Heart, Yellow Rupee, then this one) with every offset 0x1C lower in HD, so this is the same chest. Low stakes; the dump wins for HD.
- **Jovani's Poe** (R_SP160 room 5, layer 1): HD soul flag 0x1F, randomizer flag 0x1E. Same Poe, same place; flag noted only.
- Double Clawshot: the randomizer lists "progressive clawshot"; HD's chest holds item 71 (second Clawshot), counted as exact.

## DATA-005: Raw scan of every stage, room and layer

`scan_stages.mjs` read all 435 stage and room archives (30,483 records); `extract_items.mjs` merged records repeated across layers into 1,016 unique item-bearing placements (`decoded/item-locations.json`, with stage, room file, layers, position, params and byte offset).

- **Chests:** 306 unique (tboxA0 small, tboxB0/B1 big, tboxW0, tboxJ0, tboxEL1). 46 hold stamps (DATA-007). Of the rest, 34 are layered chests in grottos, Lake Hylia (Flight by Fowl), Faron Woods, Zora's Domain, Bulblin Camp and Ordon interiors that the randomizer handles as DZX checks (no offsets), plus 3 in the Cave of Shadows.
- **Pieces of Heart placed:** 38 (33 chests, 5 freestanding `htPiece`). With the 7 rewards that aren't placed records (Goron Springwater Rush, Talo's sharpshooting, the roasted boar, Charlo's donation, Plumm's fruit balloons, goat herding, snowboard racing) [D02] that is **45 Pieces of Heart**, the GameCube total. **Heart Containers:** 8 [D02]: 7 boss drops spawned at runtime plus Zant's, which is a placed `htCase` record (item 34) in `D_MN08A` room 10, layer 1.
- **Small keys in chests:** Lakebed 3, Goron Mines 3, Forest Temple 3 (+1 `itemKey` actor), Temple of Time 3, City in the Sky 1, Palace of Twilight 7, Hyrule Castle 2 (+1 `itemKey`, +1 `Obj_key`), Arbiter's Grounds 5, Snowpeak Ruins 4; Faron's Coro gate key is item 238 in the Faron Mist cave chest (F_SP108 room 14); Bulblin Camp has one `itemKey`. Big keys: one boss-key chest in each dungeon except Goron Mines (key shards from the three Gorons, an event) and Snowpeak Ruins (bedroom key, item 246, chest in room 11). Maps 8 and compasses 10 in chests (Palace of Twilight has two compass records in different layers).
- **Key items in chests:** Clawshot (D_MN01B), Hero's Bow (D_MN04 room 11), Dominion Rod (D_MN06B), second Clawshot (D_MN07B), Spinner (D_MN10B); Ordon Pumpkin (item 244, Snowpeak room 5) and Goat Cheese (245, D_MN11B); Iron Boots (R_SP01 room 0), Wooden Sword (R_SP01 room 4), Link's savings (237, R_SP01 room 7).
- **Ooccoo (`Tks`):** 7 placements: Lakebed room 3, Goron Mines room 14, Forest Temple room 1, Temple of Time room 0, Arbiter's Grounds room 10, Snowpeak Ruins room 2, and Sacred Grove room 1 (layers 2 and 4). City in the Sky has no `Tks` record (she is met there differently; not decoded).
- **Tears of Light (`Drop`):** 39 placed records in `TRES`; the Twilight vessel counts come from the walkthroughs.

## DATA-006: Settled from the code and the game's own text

- **Wallet capacities are 500 / 1,000 / 2,000, plus 9,999 for a fourth size.** `Zelda.rpx` 0x02AA55BC reads the wallet-size byte of the player status block (offset 0x1B; 0x19 in the GameCube struct), returns 0 for size ≥ 4, else the u16 table at 0x1009F6EC = 500, 1,000, 2,000, 9,999. Its collection-screen caller (0x029B483C) compares the result with 500, 1,000 and 2,000 and picks message 409–412 (Wallet, Big Wallet, Giant Wallet, Colossal Wallet), the same structure as the decomp's `d_menu_collect.cpp` with GameCube's 300/600/1,000 [D01 `d_save.cpp` getRupeeMax]. The Big and Giant Wallet get messages state 1,000 and 2,000; the Colossal Wallet's states 9,999. **HD raises every wallet tier over GameCube (300/600/1,000).**
- **Quivers:** big quiver 60 arrows, giant quiver 100 (their get messages; GameCube constants 30/60/100 [D01 `d_save.h`]). Unchanged from GameCube.
- **Bomb bags:** the giant bomb bag message says it doubles capacity, as on GameCube (decomp base 30 bombs, 15 water bombs, 10 bomblings, ×2 with the giant bag [D01 `d_save.cpp`]). The HD base values were not found in code (see Not decoded).
- **Poe Souls:** 60 placed Poes (56 `E_hp` + 4 `E_po` in Arbiter's Grounds), all matched to the randomizer's 60 Poe checks (DATA-004). The game has separate "collected 20" and "collected 60" Poe messages, and Jovani's lines ask for 60; the decomp gives the rewards at 20 and 60 [D01 `d_a_npc_pouya.cpp`]. **HD keeps 60 Poes and the 20/60 thresholds.**
- **Golden bugs:** 24 wild placements (12 species × male and female), all on the randomizer's stages: Faron/Eldin/Lanayru fields (F_SP121: beetles room 6, phasmids and grasshoppers room 0, pill bugs room 3, mantises room 13, stag beetles room 10), Outside Castle Town (F_SP122: butterflies room 8, ladybugs room 16), Kakariko Graveyard (male ant), Kakariko house R_SP109 room 6 (female ant), Sacred Grove (snails), Gerudo Desert (dayflies), Upper Zora's River (female dragonfly), Zora's Domain (male dragonfly). Positions and layers in `collectibles.json` → `goldenBugs`.
- **Hero Mode:** the game's own mode description says damage taken is doubled and hearts don't drop. The multiplier code itself was not located (see Not decoded).
- **amiibo:** the message bank has the Wolf Link amiibo (Cave of Shadows, heart storage), a "Link and Zelda amiibo, ten uses a day" rule and a once-per-visit rule for the Cave of Shadows. Out of scope (no amiibo); recorded so the exclusion reason is backed by the data.

## DATA-007: HD additions in stage data

- **Stamp chests: 46** in stage files (23 stages: every dungeon, five Cave of Ordeals rooms, grottos D_SB05–D_SB09, the three lantern caves, Lake Hylia, the fields, Sacred Grove, Gerudo Desert). 29 replace GameCube rupee chests (DATA-004); 17 are chests with no randomizer location (Cave of Ordeals rooms 9, 19, 29, 39 and 49; 10 in the grotto stages D_SB05–D_SB09, each in its own layer; Lake Hylia 2, layers 0–3). The other four stamps: **Agitha** (her get message says it is a gift), **Malo Mart** (its message says it is bought), **Rupee** (152) and **Twili Midna** (217): not in any placed record; their source is a gap for the systems research.
- **Cave of Shadows (`D_SB11`, 50 rooms):** HD-only stage, absent from the randomizer's stage list. Its three chests hold a Silver Rupee (room 14), Red Rupee (room 25) and Purple Rupee (room 34). Excluded from 100% (amiibo only).
- The Colossal Wallet (DATA-003) is the only fourth wallet tier in the data.

## Not decoded (and why)

- **Contents of rupee boulders, boxes and the Kakariko bell** (8 randomizer checks): stored in object params with their own encodings; not needed for the route.
- **NPC, shop and event rewards** (49 randomizer checks: Malo Mart, Goron shops, Jovani, STAR, Iza, Plumm, Talo, goat herding, Coro, Ralis, etc.): offsets point into event or message data the randomizer patches; not file-checked here. Item identities come from the randomizer table [D02] and the walkthroughs.
- **Shop prices, Hero Mode damage code, HD bomb-bag base values, Trill's shop**: searched `Zelda.rpx` for immediate clusters (30/15/10 for bombs; none matched the GameCube init) and found no symbol-free anchor for Hero Mode within budget. Next action: find callers of the save's Hero Mode flag from the file-select code (message 324/330 users), and the shop actors' price fields (`TGSPITM` params) against the walkthroughs' prices. **Hero Mode decoded at the final pass (2026-12-26):** Hero flag = save byte 0x1014551F; damage ×2 in 0x02905130 (called from the HD `damageMagnification` 0x0201A064 and enemy direct-damage paths); hearts (items 0 and 31) suppressed in table drops (0x02AD0D54, 0x02AD0E84), dig spots (0x02700EC4) and placed heart items (0x0274DA98). Shop prices and the bomb-bag base remain undecoded (no step depends on them).
- **Field-map `room<n>.dzs` map-icon `TRES`** (different record format) and the `TMPK` texture packs: not needed.
- **Which grotto entrance selects which grotto layer**: needs the scene-exit (`SCLS`) tables of the fields; next action if a step needs grotto-specific contents.

## Conflicts

- **C-01 (DATA-004):** City in the Sky Baba Tower narrow ledge chest — HD dump 20 arrows; randomizer GameCube table Red Rupee. Dump wins for HD. Settled: dump wins (reconcile.md).

## Sources

- D01 — zeldaret/tp decompilation (GameCube/Wii), commit `36575911` (2026-12-20). Clone in `source-notes/decomp/tp/`.
- D02 — Twilight Princess Randomizer web generator (zsrtp/Randomizer-Web-Generator), commit `2025e1ff` (2026-04-24): `Generator/Assets/CheckMetadata/Gamecube/**` (offsets), `Generator/World/Checks/**` (vanilla items), `Generator/Assets/Items.cs`, `Generator/Assets/Rooms.cs`. Clone in `source-notes/decomp/tpr-web/`.
- D00 — the owner's dump (DATA-001).
