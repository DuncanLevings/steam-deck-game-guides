# Reconciliation log (Stage 2, 2026-12-25)

Open questions from the research batches, settled against the decomp (zeldaret/tmc, byte-identical to the owner's USA rev 0 dump, DATA-001) first, then the captured walkthroughs. One line per question: answer, evidence, file updated. Decomp paths are under `source-notes/decomp/tmc/`.

| ID | Question | Answer | Evidence | Updated |
|---|---|---|---|---|
| R01 | Random-partner fusions: 18 or 19 | 18. Pool ids 24, 45, 53, 54, 55, 57, 60, 68, 70, 71, 78, 80, 83, 85, 86, 88, 95, 96; K020 (game id 59) is fixed to a Mountain Minish | `src/common.c` `SharedFusions`, `GetRandomSharedFusion`; `decoded/fusers.json` | coverage.md |
| R02 | Gregal: fusion lost if he dies; Light Arrows deadline | No fusion lost (his list is two random slots; shared fusions can come from any of 61 fusers). He stays rescuable until `WARP_EVENT_END`, set on entering the Wind Tribe tower after all five cloud fusions; Arrows come only after that, on first talk. Route keeps the earlier deadline (first Cloud Tops ride) as a margin | `src/roomInit.c` WindTribeTower_Entrance / Floor2; `src/object/cloud.c`; `data/scripts/cloudTops/script_GregalSick.inc`, `script_GregalHealthy.inc` | missables.md MI-001, open Q1 |
| R03 | Uncollected boss Heart Container persists | Yes: it reappears whenever the boss-defeated flag is set until its own pickup flag is set; full size only | `src/object/heartContainer.c` | missables.md open Q3 |
| R04 | Where a reload puts Link | Where he last crossed into a new named location: dungeon entrance, or the edge of the current overworld region. Frozen after the ending flag | `src/gameUtils.c` `UpdatePlayerRoomStatus`, `sub_08053144` | systems.md SY-120, stages.md gap |
| R05 | Picolyte duration | 900 frames = 15 s of controlled play (paused during text, menus, cutscenes). S052's 30 s is wrong | `src/playerItem/playerItemBottle.c`; `src/interrupts.c` `HandlePlayerLife`, `PlayerUpdate` | systems.md SY-100 |
| R06 | C-02 Pegasus Boots trigger | Rem's sleep scene needs flag `DASHBOOTS`: set by entering Castor Wilds, or by talking to the disguised woman in Percy's house | `src/roomInit.c` CastorWilds_Main; `data/scripts/hyruleTown/script_Rem.inc`; `westernWood/script_MoblinLadyDisguised.inc` | stages.md C-02 |
| R07 | C-03 garden-fountain partner | Random: the east fountain (Piece of Heart) is shared fusion 24; the west fountain (fairy fountain) is shared fusion 53. Klaus only has a random slot | `src/gameData.c` `gWorldEvents` (type 5, entity 132 / 128); `decoded/fusions.json` | stages.md C-03, coverage.md K022 |
| R08 | C-04 bomb bag sources | Belari's story bag plus three upgrades (Stockwell 600, USA only and shown after Wallet and Boomerang are bought; Mt. Crenel Great Fairy; fusion 10 chest). Each raises one size; the third gives 99 | `src/itemUtils.c`; `src/roomInit.c` StockwellShop; `src/npc/stockwell.c` | stages.md C-04 |
| R09 | C-05 Palace of Winds | Contents per room confirmed from the ROM (4 keys, Big Key, Map, Compass, Cape, 200 Rupees, 5 Kinstone chests, Piece of Heart). Room order not decoded: take from S001 | `decoded/item-locations.json` | stages.md C-05 |
| R09b | Fickle fuser rate (RT-024) | Per-fuser offer chance 100 / 60 / 50 / 30%, rolled when the character is created (room entry) | `src/common.c` `GetFusionToOffer`; `decoded/fusers.json` | rates.md RT-024, systems.md SY-013 |
| R10 | 100-shell frozen chest and 50-Rupee gift missable | Frozen chest is in the town Minish caves (entered from two town Minish holes), not the library: not missable. The bookshelf gift exists only during the Flippers quest; a separate 50-Rupee pickup is in the Flippers room. Neither counts toward 100% | `src/data/transitions.c` HyruleTownMinishCaves exits; `src/roomInit.c` LibraryBookshelf; `decoded/item-locations.json` | missables.md MI-003, MI-004 |
| R10b | Red-Rupee dig spot by Link's house (RT-011) | **Open.** No fixed per-spot reward found in the Mole Mitts code; digging goes through the tile-interaction table, not traced. Untried: the dig tile-interaction table, a second written source, play test. Not a collectible; the route won't rely on it | `src/item/itemMoleMitts.c` | rates.md RT-011 |
| R11 | Charm effects and duration; Great Fairy answers | Nayru: damage taken ÷4; Farore: taken ÷2 and dealt ×1.5; Din: dealt ×2; minimum 1 unit taken. 3600 frames = 60 s of controlled play. Great Fairy: Royal Valley No, No, Yes, No, No; Crenel wall third option; Minish Woods agree twice | `src/collision.c` `CalculateDamage`; `src/interrupts.c`; message choice tree in the USA text table (bank 5, messages 0x7B–0x8F) with `data/scripts/*/script_GreatFairy*.inc` | systems.md SY-081, coverage.md |
| R12 | Other single-source items | Bottle healing amounts confirmed (fairy 4, milk 5, blue 10, red 20 hearts); figurine floor holds for this dump; phonograph 28 / 52 tracks confirmed; golden enemies give 100 Rupees (one Tektite form 200); Blade Brother brother 0 is Swiftblade I (Castor Wilds grave); the three dojo fusions open Scarblade (Castor Wilds), Greatblade (North Field), Splitblade (Veil Falls); global progress 9 = Four Sword placed, so the late Forest Minish and Biggoron fusions open with the Four Sword | `playerItemBottle.c`; `src/npc/phonograph.c`; `src/enemy/*Golden.c`; `include/flags.h`; `src/gameData.c`; `src/gameUtils.c` `UpdateGlobalProgress` | systems.md, coverage.md, data.md |

## Still open

- RT-011 dig spot (above). Not step-level.
- C-05 Palace of Winds room order: settle from S001 when that phase is researched.
- Whether Dark Hyrule Castle can be re-entered after the credits (no collectible inside).
- CV-203 reported glitched figurine that can block the Carlov Medal: not traced in the draw code.
- Library: whether any NPC gift other than MI-004 is lost at closure (no placed item inside).
- DATA-010 per-sword damage inputs and boss health (not in this pass's list).
- Device, patch and mod items (device-compat.md, mods.md) were not in scope here.
