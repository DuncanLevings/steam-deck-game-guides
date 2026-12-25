# Game data — The Minish Cap (GBA, USA)

Stage 2 starts here (`docs/agents/research-and-sourcing.md` → Game data first). Nothing from the dump is committed: not the ROM, decoded tables, decomp captures or in-game text. Decoders live in `source-notes/tools/`, their output in `source-notes/decoded/` (both git-ignored). Source IDs D01–D02 are described in `source-notes/manifest-data.md`.

## Owner dump and decomp match (2026-12-25)

DATA-001. The owner's No-Intro dump, read from a working copy extracted outside the repo (`D:\Steam Deck Game Files\GBA\Games\Zelda - The Minish Cap\`). Values below come from the file itself.

| Field | Value |
| --- | --- |
| Container | `Legend of Zelda, The - The Minish Cap (USA).zip` (owner-supplied) |
| ROM size | 16,777,216 bytes (16 MiB) |
| SHA-1 | `b4bd50e4131b027c334547b4524e2dbbd4227130` |
| Header | title `GBAZELDA MC`, game code `BZME`, revision 0 |
| Decomp | zeldaret/tmc [D01], commit `beaf1ade` (2026-11-22). Its `tmc.sha1` lists exactly this SHA-1 for the USA target `tmc.gba`, so every USA symbol address in the decomp is an address in this file |

- **The decomp matches the owner's build byte for byte.** All addresses in this file are ROM offsets (GBA address minus `0x08000000`).
- The Minish Cap Randomizer [D02] is built for the **EU** ROM. Its location table still works as an independent key of vanilla contents: area-room-chest addresses are resolved through each region's own area table, and its hex offsets were translated EU→USA with the decomp's per-asset region offsets (`assets/assets.json`), then checked byte by byte (DATA-003).

## Tools (private, `research/source-notes/tools/`)

| Tool | Does |
| --- | --- |
| `lib.mjs` | ROM loader, pointer helper, item enum from the decomp, area/room labels, EU→USA offset mapper |
| `scan_rooms.mjs` | reads every entity list and tile-entity list named in the decomp's map data straight from the ROM; checks ROM bytes against the decomp's assembly text; writes `rooms-raw.json`, `item-locations.json` |
| `validate_rando.mjs` | checks every vanilla location in the randomizer's `default.logic` against the ROM; writes `validation-rando.json` |
| `fusions.mjs` | kinstone fusion tables, fusion chests, fuser lists and fuser names; writes `fusions.json`, `fusers.json` |
| `figurines.mjs` | figurine availability table; writes `figurines.json` |
| `shops.mjs` | item price table, shop stock placed in rooms, Business Scrub offers, Goron merchant prices; writes `shops.json` |
| `enemies.mjs` | enemy base health per form, contact damage to Link; writes `enemies.json` |
| `droptables.mjs` | random-drop weight tables; writes `droptables.json` |

Run any of them with Node from `source-notes/tools/` (the ROM path defaults to the working copy; override with `TMC_ROM`).

## DATA-002: Room data layout and the raw scan

- `gAreaTable` (`0x0D50FC`) → per-area room list → per-room property list. Property 0/1 are entity lists, 2 is the enemy list, 3 is the tile-entity list (chests, signs, bombable walls); later properties are state-change lists, exits and binary extras [D01 `data/map/entity_headers.s`, `src/room.c`].
- Entity records are 16 bytes (kind, pool, subtype, paramA, paramB u32, x, y, paramC u32). A **ground item** is object subtype 0: paramA = item, low byte of paramB = sub-value, paramC high half = save flag. A **chest** is tile entity type 2 (small) or 3 (big): byte 1 = flag, byte 2 = item, byte 3 = sub-value [D01 `src/playerItemUtils.c` `OpenSmallChest`].
- `scan_rooms.mjs` read 2,442 lists (6,252 records) at the decomp's USA addresses, including binary lists that parse cleanly as entity lists.
- **Validation:** 3,198 of 3,198 `object_raw` and `tile_entity` lines in the decomp's assembly (USA branch) match the ROM bytes exactly. Sample: every such line in the two map-data files.
- Placed items found: 402 records, 392 unique by room and flag (some rooms repeat an object across story states). Small and big chests: 89 kinstone chests, 36 shell chests, 15 small keys, 31 rupee chests, plus the big-chest items. Ground items: 41 Pieces of Heart, 1 Heart Container (in an unused room), 14 kinstones, 135 rupee pickups, 1 small key.

## DATA-003: Validation against the randomizer's vanilla table

The randomizer's `default.logic` [D02] lists 533 item locations with vanilla contents (plus 33 logic helpers).

| Result | Count | Notes |
| --- | --- | --- |
| Byte match in the USA ROM | 396 | 178 of 190 area-room-chest entries; the rest are translated hex offsets and two-byte code operands |
| Event-defined (`Define` addresses) | 65 | boss heart containers, shop counters, scrub trades and similar: not stored at a single file offset |
| Mismatch | 72 | mostly EU→USA translation misses in code regions (NPC gifts) where the region offset is ambiguous between assets; not individually reconciled except the heart, bottle and fusion-chest cases below |

- **Map and compass are swapped in the randomizer's labels for three dungeons.** The ROM's big chests give the Dungeon Map (item `0x50`, whose item-get text names the map) in Deepwood Shrine's 1F west big chest, Cave of Flames' minish lava room and the Fortress of Winds 2F main room, and the Compass (`0x51`) in Deepwood B1 switch room, Cave of Flames' compass room and the Fortress Eyegore room. The randomizer labels each pair the other way. The ROM wins.
- Two Mount Crenel water-cave chests are listed in the opposite order (their index in the USA list differs from EU), and the randomizer collapses the three gold Cloud Tops shapes (`0x65`–`0x67`) and three gold swamp shapes (`0x6A`–`0x6C`) into one item each.

## DATA-004: Pieces of Heart — 44, Heart Containers — 6, max 20 hearts

- **41 Pieces of Heart are placed in room data** (DATA-002), each in a unique room with its own flag. **3 more are created by code or scripts:** the Hyrule Town bell (the bell manager spawns a falling Piece of Heart, item `0x63`, flag `0xD0`, table at `0x123FB0` entry 1), the Cucco minigame level 10 prize (reward table in `cuccoMinigame.c`; randomizer offset matches the ROM) and the Town simulation chest (randomizer offset matches).
- **The randomizer lists exactly 44 Pieces of Heart**: 35 match by offset; the other 8 placed ones were paired by room and offset distance (each within 0x60 bytes of its translated offset): South Field tree fusion → `TreeInteriors_HeartPiece`, North Field → `Caves_HeartPieceHallway`, Castle Garden right fountain fusion → `GardenFountains_East`, Western Woods tree fusion → `TreeInteriors_WesternWoodsHeartPiece`, Castor Wilds near-waterfall cave → `CastorCaves_HeartPiece`, Veil Falls waterfall fusion → `VeilFallsCaves_HeartPiece`, and the two Veil Falls lower pieces → `VeilFalls_Main` flags `0xA1` and `0xAB`. No placed piece is left unclaimed and no randomizer piece is left unmatched.
- Where the 41 placed pieces sit (decomp room names): 4 Blade Brother dojos (Grayblade, Swiftblade's dojo room, Grimblade, Waveblade), 3 in Lake Hylia's main room, 2 in Minish Woods, 2 in Veil Falls, 3 beanstalk tops (Mt Crenel, Lake Hylia, Eastern Hills), 4 minish caves (outside Link's house, south-east water, ruins, Minish Woods south-west), 2 Hyrule Town minish spots (minish path, fountain cave), the Inn's minish room, the Figurine House (music house), the Minish Village side house, Royal Valley grave, Castor Wilds cave, Castle Garden east fountain, Lon Lon minish path and Lon Lon cape cave, Crenel fairy cave, Crenel water cave, Crenel dig cave, Veil Falls dig cave, Veil Falls cave, two tree interiors, North Field hallway cave, and one each in Deepwood Shrine (blue portal room, map room), Cave of Flames (west cart room), Fortress of Winds and Palace of Winds (cloud jumps).
- **Heart Containers: 6.** Five boss rooms place a Heart Container object (object `0x47`): Deepwood Shrine, Cave of Flames, Fortress of Winds (Mazaal), Temple of Droplets (Big Octo), Palace of Winds (Gyorg). The sixth is Librari's gift after his fusion (script `LibrariLater` gives item `0x62`). A seventh Heart Container object sits in `TreeInteriors_UnusedHeartContainer`, a room the game doesn't use.
- **Hearts:** a new file starts at 24 health units (3 hearts; 8 units per heart, the HUD shows quarters) and the cap is 160 (20 hearts) [D01 `fileselect.c`, `script.c`]. 3 + 44/4 + 6 = 20, so a full collection reaches the cap exactly.

## DATA-005: Bottles, wallets, quivers, bomb bags

- **Capacities** (`0x0FD590` in the ROM, matching the decomp): wallet 100 / 300 / 500 / 999 Rupees; bomb bag 10 / 30 / 50 / 99; quiver 30 / 50 / 70 / 99. Shells cap at 999.
- **Bottles: 4.** Goron cave fusion big chest (item `BOTTLE4`, placed), Eastern Hills fusion chest (fusion `0x16`, chest item `BOTTLE3`, DATA-006), the Lake Hylia dog (after Stockwell's dog food bottle) and the Trilby Highlands Business Scrub (offer 5: `BOTTLE1` for 20 Rupees, DATA-009). The randomizer agrees on these four.
- **Wallets: 3** (Stockwell's shop for 80, Lon Lon puddle fusion big chest, Minish Woods Great Fairy). **Quivers: 3** (shop 600, Ruins beanstalk big chest, Royal Valley Great Fairy). **Bomb bags: 4** (shop 600, Minish Woods bomb minish, Ruins near-Fortress fusion chest `0x0A`, Mt Crenel Great Fairy). Shop and fusion entries are decoded (DATA-006, DATA-009); the Great Fairy and bomb minish gifts are in the decomp's scripts (`GreatFairyRupees`, `GreatFairyArrows`, `GreatFairyBombs`, `BombMinish`).

## DATA-006: Kinstone fusions — 100

- Tables, all at the decomp's USA addresses: per-fusion data `gKinstoneWorldEvents` (`0x0C9CBC`, 118 × 8 bytes), world events `gWorldEvents` (`0x0FE320`, 93 × 20 bytes), fusion chests (`0x0FEAC8`, indexed by world event), fuser lists (`0x001DCC`), fuser names (`0x00232E`, `0x002342`, text ids resolved through the decomp's USA text dump) and the shared-fusion pool (`0x0CA11C`) [D01 `include/kinstone.h`, `src/common.c`, `src/kinstone.c`].
- **Fusion ids run 1–100** (the game checks `id - 1 < 100` everywhere). By the shape the fuser holds:

| Colour | Shapes and counts | Total |
| --- | --- | --- |
| Gold | Cloud Tops 5 (shapes A 1, B 2, C 2), Castor Wilds statues 3, Veil Falls source 1 | 9 |
| Red | W 9, V 7, E 8 | 24 |
| Blue | L 9, S 9 | 18 |
| Green | C 17, G 16, P 16 | 49 |

- **Who offers them:** 9 gold fusions are fixed objects (Cloud Tops, the three Castor Wilds statues, the Veil Falls source). 73 sit in named fusers' ordered lists. **18 are a shared random pool** (ids 24, 45, 53, 54, 55, 57, 60, 68, 70, 71, 78, 80, 83, 85, 86, 88, 95, 96) that any of 61 fusers whose list holds a "random" slot can offer. A fuser only offers fusions once global progress reaches its first byte, and each time you talk it offers with a per-fuser probability (its second byte, a percentage).
- **What a fusion does**, by world-event type (counts of fusions): 25 make a **chest** appear (contents decoded: 15 kinstones, 4 × 200 Rupees, 4 × 200 shells, a bomb bag, a bottle); 9 release a **golden enemy**; 5 grow a **beanstalk**; 5 bring **Gorons** to the Goron cave; 3 are offered by Grayblade (game id 12), Waveblade (21) and Grimblade (29) and open Scarblade's dojo in Castor Wilds, Greatblade's in North Hyrule Field and Splitblade's at Veil Falls (world-event type 25; the decomp's Japanese demo table names the skills each room teaches: fast spin, long spin, fast split; agrees with S050–S052); the rest open caves, waterways, lilypad rails or trigger single NPC events. Per-fusion room, chest item and fuser list: `decoded/fusions.json`.
- **Validation:** (1) the randomizer's per-shape fusion totals [D02 `REDWTOTAL`=9, `REDVTOTAL`=7, `REDETOTAL`=8, `BLUELTOTAL`=9, `BLUESTOTAL`=9, `GREENCTOTAL`=17, gold Cloud Tops 5, gold swamp 3] match the decoded counts exactly; (2) the multiset of the 25 fusion-chest items matches the randomizer's 25 fusion chests exactly (e.g. Eastern Hills bottle, Ruins bomb bag, South Field 200 shells); (3) the shared pool bytes in the ROM equal the decomp's `SharedFusions` array.
- When every fusion is done, random kinstone drops stop (DATA-011).

## DATA-007: Figurines — 136, Carlov's draw

- **136 figurines.** The availability table (`0x0FC3E4`, 8 bytes per figurine) gives each figurine a condition [D01 `src/object/figurineDevice.c`, `src/fileselect.c`]:

| Becomes available | Figurines |
| --- | --- |
| From the start | 48 |
| After Cave of Flames (`LV2_CLEAR`) | 3 |
| After progress flag `SOUGEN_08_TORITSUKI` | 9 |
| After Fortress of Winds (`LV3_CLEAR`) | 25 |
| After Temple of Droplets (`LV4_CLEAR`) | 12 |
| After flag `OUBO_KAKERA` | 5 |
| After flag `LV5_31_CAP_0` | 6 |
| After Palace of Winds (`LV5_CLEAR`) | 10 |
| After a specific kinstone fusion (fusion 44 Postman, 48 Dampé, 51 Goron) | 3 |
| Special rules (any of a set of fusions, or a flag plus progress; one USA-only rule) | 6 |
| A specific story flag | 2 |
| One figurine: a flag, or after the credits | 1 |
| Only after the credits | 6 (ids 131–136) |

- **130 before the credits, 6 after.** The progress tiers are read in order: credits seen → 9, Palace of Winds clear → 7, … The dialogue changes at 130 owned ("final series") and 136.
- **Draw odds.** Base chance (%) = 100 × (available − owned) ÷ available, at least 1 until you own every available figurine. Each extra shell inserted adds 1 percentage point, up to 100%; the first shell is the minimum bet. At the draw the chance is raised to a floor of 15% (owned < 50), 12% (< 80), 9% (< 110) or 6% (≥ 110). A roll of 0–99 below the chance gives a figurine you don't own (searching upward from a random index); otherwise a duplicate. Shells are spent either way; a duplicate refunds 5 Rupees.
- **Completion reward:** owning all 136 gives the **Carlov Medal** (`ITEM_QST_CARLOV_MEDAL`) and sets `FIGURE_ALLCOMP`; random shell drops stop afterwards (DATA-011). The Figurine House also holds a placed Piece of Heart (DATA-004).
- **Validation:** the decoder found the table by its first five entries at exactly the decomp's address; the count 136 matches the code's hard limits (`figurineIndex > 136`, the 136 and 130 message branches). The 130/6 split comes from tier 9 being reachable only after the credits.

## DATA-008: Sword techniques — 11 (8 Tiger Scrolls + 3 spin upgrades)

Blade Brother tables at `0x111618` (equipped item for the demonstration) and `0x111623` (brother → scroll index, then the scroll item list), byte-matched to the decomp [D01 `src/npc/bladeBrothers.c`]. Which brother is where comes from the room scan (NPC `0x30`, paramA = brother).

| Brother (room) | Teaches | Requirement checked before teaching |
| --- | --- | --- |
| Brother 1, decomp room `HouseInteriors4_Swiftblade` (Hyrule Town) | Spin Attack, then Rock Breaker, Dash Attack, Down Thrust, in that order | none / White Sword (`ITEM_GREEN_SWORD`) / Pegasus Boots / Roc's Cape |
| Grayblade | Roll Attack | none |
| Grimblade | Sword Beam | flag `DOUKUTU_05_EVENT` |
| Waveblade | Peril Beam | at least 10 hearts (max health ≥ 80 units) |
| Brother 0, decomp room `Dojos_Swiftblade`: Swiftblade I, in his grave in Castor Wilds (decomp flag `HIKYOU_00_BOSEKI` opens it) | Great Spin | Spin, Roll, Dash, Rock Breaker, Sword Beam, Down Thrust and Peril Beam all learned |
| Scarblade | Fast Spin | none |
| Splitblade | Fast Split | none |
| Greatblade | Long Spin | Great Spin learned |

- No Rupee cost appears in the code. Some dojos open through fusions (DATA-006). Grayblade, Grimblade, Waveblade, Scarblade, Splitblade and Greatblade each have a decomp room of that name.

## DATA-009: Shops and prices

- **Item price table** (`0x0FD964`, 8 bytes per item) — selected: Boomerang 300, Small Shield 40, empty bottle 100, Wallet 80, Bomb Bag 600, Large Quiver 600, 30 shells 200, 10 bombs 30, 30 bombs 80, 10 arrows 20, 30 arrows 50, Wake-Up Mushroom 60; bakery Brioche 20, Croissant 30, Pie 40, Cake 60; picolyte bottles 200, red potion 150, blue potion 60.
- **Stock placed in rooms** (shop-item objects): Stockwell's shop lists (Shield, 10/30 bombs, 30 shells, Wallet, Large Quiver, 10/30 arrows, Boomerang, Bomb Bag, dog food bottle) and the Bakery's four items. The randomizer's names agree: its shop counter slots are "80" (Wallet), "600" (quiver) and "extra 600" (bomb bag).
- **Business Scrub offers** (`0x0CC954`, 9 × 12 bytes): Bow (trade), 30 arrows 30, 10 bombs 30, Grip Ring 40, a kinstone 100, empty bottle 20, a flag-gated trade, a green-P kinstone 100, a kinstone 200 (USA; EU charges 100).
- **Goron merchant** (`0x111BA0`): in the USA build red pieces cost 300, blue 200, green 50 at every restock (EU raises prices with each restock).
- Validation: each table was located at the decomp's address or by its exact decomp byte pattern; the scrub table's first records match field for field.

## DATA-010: Enemy health and contact damage

- `gEnemyDefinitions` (`0x0D2C58`, 102 enemies, 16-byte records; multi-form enemies point to sub-tables). **Health agrees with the decomp's C tables in 211 of 211 compared values** (the 2 "disagreements" are forms beyond the decoder's eight-form read limit). Examples: Octorok 2, Chuchu 4, Keese 2, Like Like 20, Gibdo 20, Rupee Like 16, Ball-and-chain soldier 16, Darknut forms 12/12/20/26, golden Octorok/Tektite/Rope 64, Gyorg female 24 / male 12. Units are sword hits scaled by weapon damage (below).
- Bosses and many mechanical enemies carry 255 in the table: their real health is set by their own code, not decoded here.
- **Contact damage to Link** (provisional): `gCollisionMtx` (`0x0B7B74`, 173 × 34 × 12 bytes) indexed by the sender's hit type × 34 + receiver's hurt type; Link's normal hurt type is 0. Byte 3 is what Link loses (8 units = 1 heart). Most enemies deal 2 (¼ heart); Eyegore, falling boulders and a Vaati eye deal 4 (½ heart); some use special handlers (Like Like, Wallmaster and similar). Nayru's charm quarters damage taken, Farore's halves it (minimum 1) [D01 `CalculateDamage`]. To confirm while playing: one Octorok hit should cost a quarter heart.
- **Link's weapons:** sword slash damage = `swordDamage × 2 + 4`, jump/down-thrust variant `swordDamage × 2 + 8`, where `swordDamage` is a 2-bit player-state field [D01 `playerItemSword.c`]; Farore's charm multiplies Link's item damage by 1.5 and Din's by 2. Where `swordDamage` is set per sword wasn't found (see below).

## DATA-011: Random drops

- Five tables, all found byte for byte in the ROM: enemy drop tables (`0x00137C`, 18), area tables (`0x0015BC`, 19), object tables (`0x00181C`, 8), a health-need pair (`0x00191C`, 8) and modifiers (`0x001A1C`, 3) [D01 `src/droptables.c`, `src/itemUtils.c` `CreateRandomItemDrop`].
- **How a drop is picked:** the enemy's (or object's) weights + the area's weights + the active picolyte's modifier are summed per slot (nothing, 1/5/20 Rupees, heart, fairy, bombs, arrows, shells, red/blue/green kinstone, beetle). Then: +5 heart weight at 1 heart or less, +3 bombs when out of bombs, +3 arrows when out of arrows, +1 five-Rupee when at 10 Rupees or less. Negative totals are clamped to 0 and one slot is drawn by weight.
- Bombs only drop once you have a bomb bag, arrows once you have the bow, shells once you have the Earth Element, kinstones once you have the kinstone bag. **Shell drops stop after the Carlov Medal; kinstone drops stop after all 100 fusions.**

## Not decoded, and why

- **NPC gifts and minigame prizes as a complete list.** They live in scripts and C code, not one table. The randomizer's 533 locations are the working list; 65 of its event-defined entries and the 72 offset-translation mismatches (DATA-003) are not individually byte-checked. Heart pieces, containers, bottles, wallets, quivers, bomb bags and fusion chests were reconciled by hand.
- **Dig spots and underwater spots** are tile- and RNG-based; only the ones the randomizer lists are known, not file-checked.
- **Boss health** (255 placeholders in the definition table; set in each boss's code).
- **Per-sword `swordDamage` values** (set in assembly through a bitfield; not located within budget). The formula is known; the per-sword inputs need a second look or a written source.
- **Fusion effects beyond chests**: event types are decoded, but which cave, NPC or rail each opens is described only by room; the walkthroughs supply the in-game description.
- **Text**: the decomp's USA text dump was used only to resolve fuser names and confirm the map/compass item ids. No text was copied.
