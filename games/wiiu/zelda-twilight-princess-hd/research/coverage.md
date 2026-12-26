# 100% coverage

Stage 2, 2026-12-26 (systems agent). Claim IDs are permanent. Sources in `source-notes/manifest-systems.md`. Machine-readable list: `../coverage.json` (238 items, `steps` empty until routing). Counts to be validated against the decoded dump.

## What 100% means here

- No achievements on the Wii U release (intake).
- Everything collectible offline without amiibo: 20 hearts, 60 Poe Souls, 24 Golden Bugs, 50 stamps, 7 Hidden Skills, 4 bottles, all wallet/quiver/bomb bag upgrades, the Fish Journal, both lures, all 64 Rollgoal boards, gear, Cave of Ordeals floor 50, all letters.
- **Excluded with reason:** Cave of Shadows and the Colossal Wallet (amiibo only).
- Hylian Shield, Hawkeye, Magic Armor and Horse Call are gear, not scored by the game; they are listed because the route needs them.
- Source grades: **3** two or more independent sources agree; **2** two sources, partial; **1** single; **open** unresolved.

## Checklists

| ID | Group | Count | Method and segment (see the sources for each location) | Sources | Grade |
|---|---|---|---|---|---|
| CV-001 | Pieces of Heart | 45 | ids `poh-01`..`poh-45` follow the S050 numbered list | S050 heart-pieces; S051 heart-pieces | 3 (same 45 spots, different numbering) Settled: 45 = 38 placed records + 7 event rewards; every `poh-nn` name matched to a data location (poh-13 is the Eldin Field Stalfos grotto above the Spinner track) [D00 DATA-005; reconcile.md RC-01]. |
| CV-002 | Boss Heart Containers | 8 | dungeon bosses | S050; S051 | 3 Settled: 8 = 7 boss drops spawned at runtime + Zant's placed container [D00 DATA-005]. |
| CV-003 | Poe Souls | 60 | S050 numbered list, ids `poe-01`..`poe-60` follow it | S050 poe-souls; S051 poe-souls; S055 poes | 3 Settled: 60 (56 field/dungeon + 4 Arbiter's Grounds) [D00 DATA-006]. Night-only flags per Poe: reconcile.md RC-06. |
| CV-004 | Golden Bugs | 24 | 12 species x 2 | S050; S051; S055 | 3 Settled: 24 [D00 DATA-006]. |
| CV-005 | Miiverse stamps | 50 | per table below | S050 miiverse-stamps; S052 | 3 names, 2-3 locations Settled: 50 = 46 stamp chests + 4 scripted rewards; every place below matches the data [D00 DATA-007; reconcile.md RC-02]. |
| CV-006 | Hidden Skills | 7 | stone and wolf pairs (SY-012) | S050; S051; S055 | 3 |
| CV-007 | Bottles | 4 | SY-055 | S050; S051; S055 | 3 |
| CV-008 | Upgrades | 8 | wallets 2, quivers 2, bags 3 + Giant | S050; S051 | 3 Settled: wallets 500/1,000/2,000 (Colossal 9,999 excluded), quivers 60/100, Giant Bomb Bag doubles [D00 DATA-006]. |
| CV-009 | Fish Journal | 6 | SY-111 | S050; S055 | 2 (S055 is GameCube/Wii) |
| CV-010 | Lures | 2 | Frog (Rollgoal 8), Sinking (SY-113) | S050; S055 | 2 |
| CV-011 | Rollgoal all boards | 1 | SY-120 | S050 | 1 Settled: Rollgoal exists in HD [D00; reconcile.md RC-08]. |
| CV-012 | Key items and gear | 19 | story, shops, donation chain | S050; S051 | 3 |
| CV-013 | Cave of Ordeals floor 50 | 1 | SY-130 | S050; S051 | 3 |
| CV-014 | Postman letters | unknown | one item `letters-all`; count and triggers from the dump | S050 walkthrough (partial) | open Settled: 16 letters; `coverage.json` now lists them as `letter-01`..`letter-16` by sender. Triggers not decoded [D00 letter table; reconcile.md RC-04]. Settled: only Ooccoo's two are missable (missables.md MI-002) [R02A]; the Zelda Wiki Letter page has no list of letters or triggers [R03A], so the other 14 triggers and the "Jr." sender stay open. |
| CV-015 | amiibo items | 2 | excluded | S053; S050 | 3 |

## Segment buckets (first time each thing is possible)

| ID | Segment | What opens |
|---|---|---|
| CV-020 | Ordon and before Forest Temple | rod, bottle (Sera, Coro), goat herding later with Epona, Ending Blow |
| CV-021 | Forest Temple | PoH 4-5; stamps A, N; boomerang |
| CV-022 | Kakariko, Death Mountain, Goron Mines | early bugs, PoH 6-8, 21-22; stamps H, U; Iron Boots, bow |
| CV-023 | Lake Hylia, Zora's Domain, Lakebed Temple | Clawshot; stamps K, Y; bomb bags 2-3; PoH 27-28 |
| CV-024 | Master Sword onwards | Poe Souls, Malo Mart donation, Magic Armor, Howling Stone follow-ups |
| CV-025 | Gerudo Desert, Arbiter's Grounds | Spinner; PoH 33-35; stamps D, R, Surprised and Sad Midna; four dungeon Poes |
| CV-026 | Snowpeak Mountain and Ruins | Ball and Chain; PoH 13-15, 37-38; stamps B, Q |
| CV-027 | Temple of Time | Dominion Rod; stamps L, T; PoH 39-40 |
| CV-028 | Hidden Village, City in the Sky | restored rod: PoH 3, 12, 32, 41; Great Spin; Double Clawshots: PoH 9, 42-43; stamps G, Z, Ooccoo |
| CV-029 | Palace of Twilight | PoH 44-45; stamps Zant, Angry Midna |
| CV-030 | Pre-finale cleanup | Cave of Ordeals, remaining Poes and bugs, Twili Midna stamp |
| CV-031 | Hyrule Castle | stamps Happy Zelda, Sad Zelda (no return assumed, EG-022) |

## Stamps (chest replacements)

Stamp, then location in HD Normal layout [S050 table, S052 detail]. Cave of Ordeals: floors 10, 20, 30, 40, 49 give Surprised Link, Angry Zelda, Happy Midna, Heart Container, Fairy. Settled: the Fairy stamp chest is on floor 50, not 49 (Cave of Ordeals room 49 = floor 50); the other four are chests on floors 10/20/30/40 [D00; reconcile.md RC-03].

| ID | Stamps | Place |
|---|---|---|
| CV-040 | A, N | Forest Temple |
| CV-041 | H, U | Goron Mines |
| CV-042 | K, Y | Lakebed Temple |
| CV-043 | D, Surprised Midna | Arbiter's Grounds |
| CV-044 | B, Q | Snowpeak Ruins |
| CV-045 | L, T | Temple of Time |
| CV-046 | G, Z, Ooccoo | City in the Sky |
| CV-047 | Zant, Angry Midna | Palace of Twilight |
| CV-048 | Happy Zelda, Sad Zelda | Hyrule Castle |
| CV-049 | C, Sad Link, Piece of Heart, E, O | Eldin field, Bridge of Eldin, Kakariko Gorge (S052 says E needs the Dominion Rod) |
| CV-050 | F, I, P, Angry Link | Lanayru field, north and west |
| CV-051 | V, Surprised Zelda | south of Castle Town (V needs Double Clawshots, Surprised Zelda Spinner and Clawshot per S052) |
| CV-052 | J, Treasure Chest, M, S, W | Lake Hylia and its cavern, grottos and bridge |
| CV-053 | R, Sad Midna | Gerudo Desert |
| CV-054 | X | Sacred Grove (Spinner per S052) |
| CV-055 | Happy Link, Wolf Link | Ordon Ranch barn; south field grotto Settled: both are grotto chests (Happy Link: grotto stage D_SB05, layer 2; Wolf Link: D_SB06, layer 1); S050's own table calls the first a grotto at Ordon Ranch, not the barn. Which field entrance loads which grotto layer is not decoded [D00]. |
| CV-056 | Cucco | Flight-by-Fowl chest |
| CV-057 | Rupee, Agitha, Malo Mart, Twili Midna | Gengle after 60 Poes; 12 bugs; buy for 50; all other 49 Settled: these four are the only stamps in no placed record (scripted rewards), so 46 + 4 = 50 [D00 DATA-007]. |

## Skip consequences for optional grinds

| ID | Grind | Grants | Done when | If skipped |
|---|---|---|---|---|
| CV-060 | Poes beyond 20 | stamp, Gengle income | 60 handed in | lose Rupee stamp and repeat rupees |
| CV-061 | Bugs | wallets, rupees, stamp | 24 given | wallet stays 500, so Magic Armor's 598 is unaffordable |
| CV-062 | Magic Armor donations | armor, Castle Town shop, stamp | 598 paid | take more damage, no stamp 47 |
| CV-063 | Cave of Ordeals | Tears refill, 3 Poes, 5 stamps | floor 50 | lose 60-Poe total and 5 stamps |
| CV-064 | Fishing, Rollgoal | journal, lures | all six logged; 64 boards | no other effect |
| CV-065 | STAR Game, Rapid Ride | quiver, bag size | prizes held | smaller ammo |

## Conflicts

- **C-01** Cave of Ordeals fairy stamp floor: S050 floor 49; S052 "end of 5th ordeal" (compatible); S056 speaks of a floor-50 stamp. Check in the dump. Settled: floor 50 [D00 D_SB01 room 49; reconcile.md RC-03].
- **C-02** S050's checklist page puts stamp V in the Palace of Twilight; its own stamp table and S052 say South Hyrule Field. Use the field. Settled: South Hyrule Field, outside south Castle Town fountain chest (F_SP122 room 16) [D00].
- **C-03** Pieces of Heart 38: S050 heart-pieces says bombs or Ball and Chain; its checklist says Ball and Chain only. Settled for routing: this is the Snowpeak Ruins broken-floor chest (D_MN11 room 7); both pages accept the Ball and Chain, so the route uses it. Whether bombs also break the floor is not in the data and not needed.
- **C-04** Kakariko Gorge cavern turns: S050 gives "right, right, left, right" for the heart piece and "right, right, left, left" for Poe 19 (possibly two different rooms). Verify. Partly settled: the Heart Piece lantern chest, Poe and stamp O are all in the one room of the Eldin Lantern Cave (D_SB02 room 0), so these are two paths in the same cave. The turn sequences are not in the data; flip them for Hero Mode. Play check (stays open, reconcile.md). Settled: the Golden Bugs page has no cavern path [R04B]; still open.
- **C-05** Golden Bug numbering and Poe numbering differ between S050 pages and S051; ids here follow S050's location pages. Settled: numbering only; all 24 bugs match the data by stage, species and sex (DATA-004).

## Gaps

- Postman letter list (CV-014), Fish Journal minimum sizes (not a 100% item), HD Magic Armor drain, post-game behaviour (EG-020).
