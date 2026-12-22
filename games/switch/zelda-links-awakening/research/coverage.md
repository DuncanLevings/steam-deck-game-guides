# Coverage evidence — The Legend of Zelda: Link’s Awakening (Switch 2019, update 1.1.0 (1.0.1 equivalent, device-compat DC-001 to DC-004), Hero Mode, no mods)

Original summary, Stage 2, 2026-12-22. Feeds `../coverage.json` (0 achievements, 198 collectibles plus 1 excluded). Claim IDs are permanent. Source IDs: `source-manifest.md`. Evidence grades:

- **S001** Zelda Dungeon (walkthrough and LA wiki pages) and **S002** Gamer Guides (walkthrough and appendix) are the two independent written sources. **S003** Zelda Wiki is a third. **D01** is the LAS Randomizer logic (vanilla contents per check, `source-notes/decoded-checks.json`).
- **D02** is new this pass: `leoetlino/la-re-notes`, a community dump of the game’s own datasheets (YAML of the romfs `.gsheet` files: `CranePrize`, `FishingFish`, `ShopItem`, `ShopPanelItem`, `MapPieceClearReward`, `Conditions`, `GlobalFlags`, `WarpPoint`, `UiMemory*`, `Items`, `ItemDrop`). Published 2019-10-31, so built from v1.0.0 or v1.0.1 (1.0.1 only fixed a Marin error, S003 game page). It is game data, so it outranks the written sources for what it holds: unlock conditions and reward tables. It has no prices (those live in message text). Private copy: `source-notes/cap/la-re-notes/` (git-ignored). See `data.md` DA-002 onward.

## What 100% means here

- **CV-001 No achievements and no completion percentage.** The Switch release has no achievement system (intake). No source read mentions an in-game completion percentage: S001 tracks its own counters (“Heart Pieces 19/32, Seashells 32/50”), and the game’s own progress aid is the **Memories** screen on the map, which shows past conversations and where obtained Pieces of Heart and Secret Seashells were found (S003 game page). D02 has exactly two Memories marker tables: 32 heart positions and 50 shell positions (`UiMemoryHearts`, `UiMemoryShells`). So “100%” is the checklist below, ticked by hand. Proposed definition: every Piece of Heart, Secret Seashell, Heart Container, Chamber Stone, Chamber Dungeon challenge, figure, trading item, equipment item and upgrade, song, instrument and Golden Leaf, plus the zero-death ending.
- **CV-002 Coverage groups (198 tracked).** Secret Seashells 50; Pieces of Heart 32; Heart Containers 9; Chamber Stones 14; Chamber Dungeon challenges 24; Trendy Game figures 10; Trading sequence 15 (14 trade items and the Boomerang); Equipment and upgrades 26; Instruments 8; Songs 3; Golden Leaves 5; Story 2. Excluded: amiibo-only chambers (CV-060). Dungeon maps, compasses, keys and stone beaks are left out: they are per-dungeon tools the dungeon steps collect anyway.
- **CV-003 Nothing in the scope is permanently missable** for the items the sources discuss: the remake made every seashell obtainable at any time and the Seashell Mansion now rewards “at least N” rather than exactly 5 or 10 (S003 game page, Items section). The old rule that unfound shells vanish after the sword reward (S001 items page) is the Game Boy version’s. Time-limited states (Grandma Yahoo moving to Animal Village, Marin following) are `missables.md`’s.

## Secret Seashells (50)

- **CV-010 Count and mapping.** 50 in S001 (wiki list), S002 (appendix), S003 (Secret Seashell page) and D01 (50 `seashell` checks, indices 0 to 49). Every S001 entry maps to exactly one D01 index and every S002 entry to the same spot, so all 50 are two-source plus D01. D02 adds `UiMemoryShells` (50 rows) and the reward rows for the Trendy Game (indices 42, 43) and Dampé (48).
- **CV-011 Table** (S001 numbers are its wiki list; S002 numbers are its appendix; “gate” is the earliest item or milestone, D1 to D8 = dungeon cleared or its item in hand):

| # | coverage id | Where | Method | Earliest gate | S001 # | S002 # | D01 idx | Note |
|---|---|---|---|---|---|---|---|---|
| 1 | shell-mabe-bushes | Mabe Village, bush patch north of the Trendy Game | cut the 6x6 bush patch | start (sword) | 1 | 1 | 0 |  |
| 2 | shell-trendy-prize-3 | Trendy Game, first seashell prize | crane prize (10 per play) | after the Yoshi Doll and first heart piece | 2 | 5/6 | 42 | D02 CranePrize layout 0, no condition |
| 3 | shell-woods-south-chest | Mysterious Forest, chest behind a boulder | lift boulder, open chest | D2 (Power Bracelet) | 3 | 13 | 3 | S002 says Lv2 bracelet; S001 and D01 say Lv1 |
| 4 | shell-doghouse-dig | CiaoCiao's doghouse floor | dig bottom-right of the room | Shovel (shop, 200) | 4 | 4 | 1 |  |
| 5 | shell-d1-bomb-room | Tail Cave, bombable side room | bomb the cracked west wall, chest | Bombs (shop after D2) | 5 | 8 | 2 | revisit D1 |
| 6 | shell-ghost-grave-dig | Koholint Prairie, lone bush west of the Witch’s Hut | cut bush, dig | Shovel | 6 | 18 | 4 |  |
| 7 | shell-beside-seashell-mansion | Bushes east of the Seashell Mansion | cut bushes | reach Ukuku Prairie | 7 | 26 | 9 | S002 says dig in the corner; D01 type is bush (hidden) |
| 8 | shell-plains-rock-maze | Rock maze west of Catfish’s Maw (Boarblin area) | lift lone rock | D2 (Power Bracelet) | 8 | 25 | 8 |  |
| 9 | shell-above-cave-dig | Cliff top by the owl statue, via the bay cave | bomb cave wall, dig left of owl statue | Bombs, Roc’s Feather, Shovel | 9 | 24 | 7 |  |
| 10 | shell-southwest-bay-bush | Martha’s Bay, corner east of the phone booth | cut corner bush | reach Martha’s Bay | 10 | 31 | 11 | S002 says dig; D01 type is bush (hidden) |
| 11 | shell-under-skull-rock | Big skull rock southwest of Kanalet Castle | bomb skull, dig the soft soil | Bombs, Shovel | 11 | 23 | 30 |  |
| 12 | shell-woods-east-dig | Mysterious Forest, ring of blue flowers | dig in the middle | Shovel | 12 | 12 | 5 |  |
| 13 | shell-woods-west-dig | Mysterious Forest, northwest exit tree | dig by the west wall/tree | Shovel | 13 | 11 | 26 |  |
| 14 | shell-goponga-west-dig | North of the phone booth west of Goponga Swamp | cut bush, dig | Shovel | 14 | 17 | 27 |  |
| 15 | shell-north-of-moblin-cave | Rock right of the sign, northwest Tabahl Wasteland | lift rock | D2 (Power Bracelet) | 15 | 15 | 32 | S001 places it east of the Bottle Grotto entrance; same sign-and-rocks spot |
| 16 | shell-wasteland-dig | Tabahl Wasteland, east edge below Dampé’s Shack | dig by the trees | Shovel | 16 | 14 | 28 |  |
| 17 | shell-taltal-heights-hole | Tal Tal Heights, hole beside the warp point | throw a bomb into the hole | Bombs | 17 | 38 | 29 |  |
| 18 | shell-beach-dig | Toronbo Shores, southeast by a log | dig against the west wall | Shovel | 18 | 10 | 10 |  |
| 19 | shell-villa-cave | Richard’s Villa secret stairs, left room | push block, jump gap, chest | Golden Leaves (Slime Key quest), Roc’s Feather | 19 | 22 | 12 |  |
| 20 | shell-above-d3 | Above the Key Cavern entrance, grass patch | dig in the middle | Shovel; Feather or swim | 20 | 20 | 6 | remake moved this spot north (S003 game page) |
| 21 | shell-desert-dig | Yarna Desert, below the northeast owl statue | dig between cacti | Shovel | 21 | 35 | 34 |  |
| 22 | shell-desert-south | Yarna Desert, southeast rocks | lift the lower rock | D2 (Power Bracelet) | 22 | 36 | 16 |  |
| 23 | shell-walrus | Walrus spot at the desert entrance | play the Ballad of the Wind Fish | Ocarina + Ballad | 23 | 37 | 39 |  |
| 24 | shell-south-bay-dig | Owl-statue islet east of Catfish’s Maw | dig left of the statue | Shovel (S001 also lists Flippers) | 24 | 32 | 15 | S002 walks there over a bridge |
| 25 | shell-armos-cave | Ancient Ruins, Armos staircase | touch bottom-right Armos, stairs, chest | reach Ancient Ruins (after D4) | 25 | 42 | 17 |  |
| 26 | shell-rock-maze | Rock maze north of the Ancient Ruins | lift the far northeast rock | D2 (Power Bracelet), reach the ruins | 26 | 43 | 33 |  |
| 27 | shell-dampe-page-1 | Dampé: fourth Level 1 challenge cleared | clear four Level 1 Chamber Dungeon challenges | D3 (A Passage Across unlock) | 27 | 16 | 48 | D02 MapPieceClearReward row 3 |
| 28 | shell-ukuku-bonk-tree | Ukuku Prairie, tree by the phone booth | Pegasus dash into the tree | D3 (Pegasus Boots) | 28 | 19 | 14 |  |
| 29 | shell-tail-cave-bonk-tree | Lone tree west of the Tail Cave entrance | Pegasus dash into the tree | D3 (Pegasus Boots) | 29 | 7 | 13 |  |
| 30 | shell-beach-bonk-tree | Toronbo Shores, lower of four palm trees | Pegasus dash into the tree | D3 (Pegasus Boots) | 30 | 9 | 49 |  |
| 31 | shell-kanalet-moat-north | Kanalet moat, under the new waterfall | dive at the waterfall | D4 (Flippers) | 31 | 27 | 38 |  |
| 32 | shell-ghost-house-pot | House at the west end of Martha’s Bay | lift the bottom-right pots | reach the house (S001 lists Bracelet) | 32 | 29 | 20 |  |
| 33 | shell-trendy-prize-6 | Trendy Game, second seashell prize | crane prize | D4 (Surf Harp) | 33 | 5/6 | 43 | D02 CranePrize layout 1, condition SurfHarp |
| 34 | shell-small-coast-island | Tiny island, south Martha’s Bay | swim, cut bush | D4 (Flippers) | 34 | 30 | 19 |  |
| 35 | shell-christine-grateful | Christine, after the letter is delivered | talk to her after getting the Broom | trading sequence: Broom | 35 | 33 | 35 |  |
| 36 | shell-pond-island | Islet northeast of Key Cavern | swim, cut bush | D4 (Flippers) | 36 | 21 | 18 |  |
| 37 | shell-invisible-zora | Secret Zora, Animal Village northeast house | talk to him | Magnifying Lens | 37 | 34 | 36 |  |
| 38 | shell-kanalet-south-cave | Stairs west of Kanalet’s front gate | Hookshot over the holes, stairs, chest | D5 (Hookshot) | 38 | 28 | 24 | a new Hookshot stump means it is no longer missable (S003 game page) |
| 39 | shell-rapids-east-island | Rapids Ride, middle island | Hookshot to vines, dig top-right | D5 (Hookshot), Shovel, 100 per ride | 39 | 39/40 | 46 |  |
| 40 | shell-rapids-race-35 | Rapids Race under 35 seconds | race prize | D5 (Hookshot recommended), 100 per ride | 40 | 39/40 | 47 |  |
| 41 | shell-rapids-south-island | Rapids island chest via the Face Shrine exit | take the Face Shrine northwest exit | inside D6 (Lv2 bracelet) | 41 | 41 | 23 |  |
| 42 | shell-fishing-cheep-cheep | Fishing Pond: first Cheep Cheep | catch a Cheep Cheep | D4 (Surf Harp) | 42 | 2/3 | 44 | D02 FishingFish row 2 opens on SurfHarp; S001 says after D5 |
| 43 | shell-fishing-100 | Fishing Pond: first fish of 100 size or more | catch a big fish (Blooper, or an Ol’ Baron) | D5 (Wind Marimba) | 43 | 2/3 | 45 | S002 ties it to the Blooper; S001 to any fish 100 to 150 |
| 44 | shell-taltal-sunken | Tal Tal Mountains east, under the waterfall | dive | D4 (Flippers) | 44 | 46 | 37 |  |
| 45 | shell-taltal-bomb-hole | Hole under the bridge west of the Henhouse | throw a bomb into the hole | Bombs, reach the mountain top | 45 | 44 | 31 |  |
| 46 | shell-taltal-east-bridge | East of the Henhouse bridge, three rocks | lift the right rock | Feather, Power Bracelet | 46 | 45 | 21 |  |
| 47 | shell-taltal-ledge-chest | Cave toward Eagle’s Tower, outside ledge chest | bomb north wall, push blocks, chest | Bombs (S001 also lists Flippers) | 47 | 47 | 22 |  |
| 48 | shell-d7-west-ledge | Eagle’s Tower 1F northwest chest | drop through a hole by the Hinox room | inside D7 | 48 | 48 | 25 |  |
| 49 | shell-taltal-west-rock | Rocks west of the Egg, top of the mountain | lift the northeast rock | D5 (Hookshot), Power Bracelet | 49 | 49 | 40 |  |
| 50 | shell-taltal-west-dig | Soil ringed by rocks east of the Turtle Rock entrance | dig | Shovel, west Tal Tal access (S001 lists Mirror Shield) | 50 | 50 | 41 |  |

- **CV-012 Method conflicts (minor, all settled by D01’s check type).** Shell 7 (`beside-seashell-mansion`) and shell 10 (`southwest-bay-bush`): S002 says dig, S001 says cut a bush; D01 types both as hidden-in-bush, so cut first, then dig if nothing appears. Shell 3 (`woods-south-chest`): S002 says the Lv2 bracelet, S001 and D01 say the Power Bracelet (Lv1). Shell 42/43 fishing: see CV-035.

## Pieces of Heart (32)

- **CV-013 Count.** 32 in S001, S002, S003 (Piece of Heart page: “32 … totaling 20”), D01 (indices 0 to 31) and D02 (`UiMemoryHearts`, 32 rows). All 32 S001 entries map one-to-one to D01; S002 covers the same spots by area.

| # | coverage id | Where | Method | Earliest gate | S001 # | S002 section | D01 idx | Note |
|---|---|---|---|---|---|---|---|---|
| 1 | poh-mabe-well | Mabe Village well | cut bushes, drop into the well | start (sword) | 1 | Mabe #1 | 0 |  |
| 2 | poh-trendy-prize-2 | Trendy Game, first heart prize | crane prize | start | 2 | Mabe #5/6 | 25 | D02 CranePrize HeartPiece layout 0 |
| 3 | poh-fishing-orange | Fishing Pond: first fish of any size | catch any fish | start (10 per cast session) | 3 | Mabe #2/3 | 1 |  |
| 4 | poh-fishing-50 | Fishing Pond: first lunker (size 50 or more) | catch a lunker | start | 4 | Mabe #2/3 | 27 | lunker size range 50 to 90 (D02 FishingFish row 1) |
| 5 | poh-diamond-island | Koholint Prairie, ringed by holes | jump in with Roc’s Feather | D1 (Feather) | 5 | Koholint Prairie #10 | 2 |  |
| 6 | poh-north-wasteland | Tabahl Wasteland northeast corner | jump the gap | D1 (Feather) | 6 | Tabahl #16 | 12 |  |
| 7 | poh-woods-crossing-cave-loose | Mysterious Forest centre cave, behind a skull | lift the skull | D2 (Power Bracelet) | 7 | Forest | 3 |  |
| 8 | poh-shop-slot6 | Town Tool Shop | buy for 200 | start (after the shield) | 8 | Mabe #4 | 24 | D02 ShopItem slot 5; buy, don’t steal |
| 9 | poh-ukuku-cave-west-loose | Ukuku Prairie block-puzzle cave | push blocks, lift two skulls | D2 (Power Bracelet) | 9 | Ukuku | 14 |  |
| 10 | poh-5-seashell-reward | Seashell Mansion: 5 seashells | stand on the scale with 5+ | 5 seashells | 10 | Kanalet #21 | 22 |  |
| 11 | poh-taltal-entrance-blocks | First Tal Tal Mountain cave, block puzzle | break crystal, push blocks | D2 (Bracelet); crystal needs a dash or similar | 11 | Tal Tal Mtn | 13 |  |
| 12 | poh-pothole-north | Pothole Field northeast corner | jump the double hole (Boots+Feather help) | Golden Leaves, Feather | 12 | Pothole #13 | 15 |  |
| 13 | poh-ukuku-cave-east-loose | Ukuku Prairie bomb cave behind dash blocks | bomb in, dash blocks, bomb the wall | D3 (Boots), Bombs | 13 | Ukuku | 4 |  |
| 14 | poh-animal-village-northwest | Animal Village northwest corner | walk round behind the houses | reach Animal Village | 14 | Animal Village #17 | 16 |  |
| 15 | poh-desert-cave | Cave under the Lanmola quicksand | bomb the north wall | after the Lanmola, Bombs | 15 | Yarna #28 | 5 |  |
| 16 | poh-dampe-heart-challenge | Dampé: Fill Up Your Hearts | clear that challenge | D3 (unlock chain) | 16 | Tabahl #14/15 | 30 | event reward, not in D02 clear table |
| 17 | poh-trendy-prize-5 | Trendy Game, second heart prize | crane prize | D3 (Sea Lily’s Bell) | 17 | Mabe #5/6 | 26 | D02 CranePrize layout 1, condition SeaLilysBell |
| 18 | poh-taltal-east-drop | Cave east of Angler’s Tunnel, underwater | dive | D4 (Flippers) | 18 | Tal Tal Heights #24 | 7 |  |
| 19 | poh-kanalet-moat-south | Kanalet moat west of the gate, underwater | dive | D4 (Flippers) | 19 | Kanalet #23 | 6 |  |
| 20 | poh-south-bay-sunken | South Martha’s Bay narrows, underwater | dive | D4 (Flippers) | 20 | Martha’s Bay #19 | 17 |  |
| 21 | poh-bay-passage-sunken | Bushy stairs south of Martha’s Bay, cave pool | cross the gap, dive | D4 (Flippers) + Feather (S001: Boots) | 21 | Martha’s Bay #20 | 23 |  |
| 22 | poh-river-crossing-cave | Underground passage south of the Seashell Mansion | dive | D4 (Flippers) | 22 | Kanalet #22 | 18 |  |
| 23 | poh-animal-village-cave | Animal Village northeast cave | bomb in, bomb a block | D5 (Hookshot) + Feather, Bombs | 23 | Animal Village #18 | 8 |  |
| 24 | poh-woods-north-cave-loose | Mysterious Forest north cave (three blocks) | Hookshot to a rock, push it | D5 (Hookshot) | 24 | Forest #8 | 19 |  |
| 25 | poh-graveyard-cave | Cave under rocks south of the Witch’s Hut | bomb boulder, Hookshot, jump | D5 (Hookshot), Bombs, Feather | 25 | Koholint Prairie #9 | 9 |  |
| 26 | poh-dampe-page-2 | Dampé: fourth Level 2 challenge cleared | clear four Level 2 challenges | D5 (Treasure Vault unlock) | 26 | Tabahl #14/15 | 31 | D02 MapPieceClearReward row 7 |
| 27 | poh-rapids-ascent-cave | Cave up to the Rapids Ride | Hookshot across the gap | D5 (Hookshot) | 27 | Rapids #27 | 20 |  |
| 28 | poh-rapids-west-island | Rapids Ride far-left island | Hookshot to the vines | D5 (Hookshot), 100 per ride | 28 | Rapids #25/26 | 28 |  |
| 29 | poh-rapids-race-45 | Rapids Race under 40 seconds | race prize | reach the Raft Shop, 100 per ride | 29 | Rapids #25/26 | 29 | D01 id says 45; S001 and S002 say 40 |
| 30 | poh-taltal-crossing-cave | West of the Henhouse: bush stairs, bomb wall | Hookshot the broken bridge, bomb, walk right | D5 (Hookshot), Bombs | 30 | Tal Tal Mtn | 10 |  |
| 31 | poh-taltal-west-escape | Ledge west of the Like Like drop | walk the narrow ledge | D5 (Hookshot) route west | 31 | Mt. Tamaranch | 21 |  |
| 32 | poh-above-turtle-rock | Turtle Rock outside platform (Vire room stairs) | leave the dungeon by the stairs | inside D8 | 32 | Mt. Tamaranch #32 | 11 |  |

- **CV-014 Conflict, Rapids Race heart.** S001 (face-shrine chapter and heart list) and S002 (loose ends) both give **under 40 seconds**; D01’s check id is `rapids-race-45`, a label only. Use 40.
- **CV-015 The two Dampé hearts.** S001 (#16 Fill Up Your Hearts, #26 all Level 2), S002 (PoH appendix: fourth challenge and Passageway Central; Dungeon Maker table), D01 (`dampe-heart-challenge`, `dampe-page-2`), and D02 (`MapPieceClearReward` row 7: fourth Level 2 clear gives HeartPiece index 31). The Fill Up Your Hearts piece is given by the event, not the clear table, which is why D02 only shows one.

## Heart Containers and total hearts

- **CV-016 Nine containers: eight bosses and Dampé.** D01 lists 9 (`D1-moldorm` … `D8-hothead`, `dampe-final`). D02 `MapPieceClearReward` row 12: 12 clears across Levels 1 to 3 give a HeartContainer. S001 (heart list, “Full Heart Container”), S002 (Dungeon Maker table: Ticking Clock row) and S003 (Chamber Dungeon page) agree. This settles `data.md` DA-001: it is a Heart Container, not a piece.
- **CV-017 Twenty hearts.** 3 at start + 9 containers + 32 / 4 = 20, matching S003 (“20 in Link’s Awakening for Nintendo Switch”; game page “increased from 14 to 20”). S002’s intro says “eight Heart Containers … 20 Hearts”, which only adds up with Dampé’s container: S002 miscounts.
- **CV-018 Boss containers are optional.** The instrument door opens before the container is taken (S003 game page and Heart Container page). The route takes them all.

## Chamber Stones (14) and the Chamber Dungeon

- **CV-020 Fourteen Chamber Stones.** S003 (Chamber Stone page: “A total of 14”), S001 items page (“fourteen”), D01 (14 `chamber-stone` checks). Sources per stone:

| Coverage id | How | Unlock (D02 where it has it) | Sources |
|---|---|---|---|
| stone-shop-1, -2 | Town Tool Shop | `Lv10DungeonClear` (Color Dungeon cleared) | D02 `ShopPanelItem` rows 5–6; D01 `shop-slot5-1st/2nd`; S003 |
| stone-shop-3 | Town Tool Shop | `CoralTriangleGet` (after Face Shrine) | D02 row 0; D01; S003 |
| stone-shop-4 to -7 | Town Tool Shop | `ThunderDrumGet` (after Turtle Rock) | D02 rows 1–4; D01; S003 |
| stone-trendy | Trendy Game crane | Conch Horn (after Bottle Grotto) | D02 `CranePrize.PanelDungeonPiece`; D01 `trendy-prize-4`. S003 says after Catfish’s Maw: **overruled by D02** |
| stone-trendy-figures | Trendy Game owner after all 10 figures | the 10th figure needs the final boss beaten (CV-031) | S003; D01 `trendy-prize-final` (D01’s condition is an approximation) |
| stone-fishing-ol-baron | first Ol’ Baron caught | Ol’ Baron appears after Face Shrine (D02 `FishingFish` row 4) | S003 Chamber Stone and Fishing pages; D01 `fishing-ol-baron` |
| stone-fishing-150 | first fish of size 150+ | Ol’ Baron range is 130–170, so only a large one | D01 `fishing-150`; S003 says “at least 60 units”, which matches no D02 size: treat 150 as the threshold, **to confirm** |
| stone-mansion-30 | Seashell Mansion, 30 shells | — | S003 (Chamber Stone, Secret Seashell); S002 (“a Tile”); D01 |
| stone-mansion-50 | Seashell Mansion, 50 shells (+300 rupees) | — | S003; D01. S002 calls it a “Modifier” (an effect panel) |
| stone-rapids-race-30 | Rapids Race under 30 s | — | S001 (face-shrine chapter); S003; D01 |

  The shop price is **1,280 rupees each** (S003 only; 7 stones = 8,960). No second source: to confirm. The shop shows one stone at a time (`ShopOpenPanel` / `ShopPanelStocks` in D02).
- **CV-021 Twenty-four challenges, rewards fixed by clear count.** D02 `GlobalFlags` has `PanelCharengeClear01`–`24`. Rewards are by number cleared within a level, not by which challenge (S003, D02):
  - Level 1: 1st–3rd clears a chamber each; 4th a **Secret Seashell** (`shell-dampe-page-1`).
  - Level 2: 1st–3rd a chamber each; 4th a **Piece of Heart** (`poh-dampe-page-2`).
  - Level 3: four chambers.
  - All 12 of Levels 1–3: **Heart Container** (`hc-dampe-all-12`).
  - Level 4: **300 rupees** per clear, 12 clears = 3,600 (D02 rows 13–24; S002; S003).
  - Event extras: Fill Up Your Hearts = Piece of Heart (S001, S002, D01); Bombs Away! = +Bombs effect; Heart Shortage = **Bottle** (S001, S002, S003, D01 `dampe-bottle-challenge`); Sheathed Sword = +Hearts effect; Ticking Clock = +Wallmasters effect (S002, S003).
  - Unlocks (S003 list, matching S001/S002 timing): Placing the Basics after 101; A Passage Across after Key Cavern; Bombs Away! after Angler’s Tunnel; Treasure Vault after Catfish’s Maw; Stair Decisions after Face Shrine; Sheathed Sword after Eagle’s Tower; Ticking Clock after Turtle Rock; all twelve Level 4 after the first twelve. Free arranging opens after the first four (D02 `PanelFreeChallengeOpen`).
  - Restrictions: Heart Shortage 3 hearts; Crafting a Shield 5 hearts; Sheathed Sword, Bows > Swords, Need a Hand? no sword; Ticking Clock and Back to Square One 5 minutes; House of the Hinox 3 minutes (S003).
- **CV-022 Shack access.** Dampé’s Shack is in Tal Tal Heights, open after Bottle Grotto (S002 overview; S001 introduces him in the Key Cavern chapter). Dampé supplies bombs and arrows for each run and you keep rupees collected inside (S002).

## Trendy Game (10 rupees per play)

- **CV-030 Featured prizes from D02 `CranePrize` (game data), cross-checked:**
  - Yoshi Doll: always (S001, S002, S003, D01 `trendy-prize-1`). Needed for the trading sequence.
  - Piece of Heart 1: always; Piece of Heart 2: after Sea Lily’s Bell (D3). S001 agrees (“after Key Cavern”).
  - Secret Seashell 1: always (S001 says it appears after the doll and first piece are won); Secret Seashell 2: after Surf Harp (D4) (S001 agrees).
  - Chamber Stone: after Conch Horn (D2) (CV-020).
  - Ten figures in a chain (CV-031).
  - Non-featured: rupees worth 20, 50 and 100 (message labels `UFORupee20/50/100`), a recovery heart, Magic Powder (×10), Bombs (×20, after Surf Harp) and a Shield. Featured prizes autosave on pickup (D02 `isAutoSave`).
- **CV-031 Ten figures (D02 `CranePrize`, conditions per figure; names from S001 items page).** Each needs the previous figure’s flag and an instrument:

  | Order | Figure | Needs |
  |---|---|---|
  | 1 | CiaoCiao | flag `HintYosshi` (set around the Yoshi Doll; S001 sees it right after the doll and first heart piece) |
  | 2 | Goomba | Full Moon Cello (D1) + CiaoCiao figure |
  | 3 | Spiny | Conch Horn (D2) + Goomba |
  | 4 | Boo | Sea Lily’s Bell (D3) + Spiny |
  | 5 | Cheep Cheep | Surf Harp (D4) + Boo |
  | 6 | Blooper | Wind Marimba (D5) + Cheep Cheep |
  | 7 | Shy Guy | Coral Triangle (D6) + Blooper |
  | 8 | Piranha Plant | Organ of Evening Calm (D7) + Shy Guy |
  | 9 | Pokey | Thunder Drum (D8) + Piranha Plant |
  | 10 | BowWow | **final boss beaten** (`ShadowClear`) + Pokey |

  S001: place each figure on its stand in a house and the next one appears; CiaoCiao’s stand is the table in Madam MeowMeow’s house (S001, S002). The `<Name>Figure` flags in D02 `GlobalFlags` are probably “placed”, matching S001. **Gap:** the house of stands 2–10 is in no captured source (to confirm while playing; S003 game page only says some houses have stands). D01 notes the BowWow condition (“ShadowClear”) in its code comments. The figure-collection Chamber Stone is therefore **post-game** (endgame.md EN-040).
- **CV-032 Conflict, CiaoCiao timing.** S002 wins it only after Face Shrine; S001 right after the doll. D02 has no dungeon condition on it, so S001’s timing holds; S002 simply played it late.

## Fishing Pond (10 rupees per session)

- **CV-035 Prizes** (D01 events in `fishing.py`, conditions from D02 `FishingFish`):
  - First fish of any size: Piece of Heart (S001 #3, S002, S003, D01 `fishing-orange`).
  - First fish of size 50+: Piece of Heart. Lunkers are 50–90 (D02), so this is the first lunker (S001 #4, S002, D01 `fishing-50`). First lunker also gives the **Middleweight Lure** (S001, S003).
  - First Cheep Cheep: Secret Seashell (S001 #42, S002, D01). Cheep Cheep appears after **Surf Harp (D4)** (D02 row 2, S003); S001’s “after Catfish’s Maw” is wrong.
  - First fish of size 100+: Secret Seashell. Bloopers (after Wind Marimba, D5) are 80–120; Ol’ Baron (after Coral Triangle, D6) 130–170 (D02). S001 #43 says any fish 100–150; S002 credits the Blooper.
  - First Blooper: **Heavyweight Lure** (S001, S161; S003 also names the Cheep Cheep, wrongly, SY-095).
  - First Ol’ Baron: Chamber Stone; first fish 150+: Chamber Stone (CV-020).
  - Bottle on the pond floor, hooked with the line (S001, S003, D01 `fishing-loose`).
  - Rupees per fish scale with size (D02 `mMoreRupeeTbl`): runt 9–15, lunker 17–26, Cheep Cheep 25–40, Blooper 45–60, Ol’ Baron 90–120.

## Rapids Ride (100 rupees per ride)

- **CV-036** Two modes, Raid (free run) and Race (timed) (S001). Race prizes: under 40 s Piece of Heart, under 35 s Secret Seashell, under 30 s Chamber Stone (S001; S002 gives the first two; S003 the stone). On the course: Piece of Heart on the far-left island and a Secret Seashell dug on the middle island, both Hookshot (S001, S002, D01). Whether one fast run awards slower tiers too is unclear: D01’s randomizer patch makes the prizes stack, which suggests vanilla does not. Plan one race per tier, slowest first (rates.md RT-031).

## Seashell Mansion

- **CV-037** Rewards at 5, 15, 30, 40, 50 shells held: Piece of Heart, Seashell Sensor, Chamber Stone, Koholint Sword (Lv2), Chamber Stone + 300 rupees. S002 and S003 list all five (S002 says “Modifier” at 50); D01 has the same five checks (`5-`, `15-`, `30-`, `40-`, `50-seashell-reward`). Shells are counted, not spent (“at least” rule, S003 game page). The sword at 40 contradicts S001’s items page text for the old versions (20): ignore that line.

## Trading sequence and Boomerang

- **CV-040** Fourteen items in fixed order: Yoshi Doll (Trendy Game) → Ribbon (Mamasha) → Dog Food (CiaoCiao) → Bananas (Sale, Toronbo Shores) → Stick (Kiki, Ukuku Prairie bridge; needs Power Bracelet to reach) → Honeycomb (Tarin at the beehive, after entering Kanalet Castle) → Pineapple (Chef Bear, Animal Village) → Hibiscus (Papahl, Tal Tal Mountains) → Goat’s Letter (Christine) → Broom (Mr. Write, north of the forest) → Fishing Hook (Grandma Yahoo) → Necklace (fisherman under the Martha’s Bay bridge, Flippers) → Mermaid’s Scale (Martha the mermaid) → Magnifying Lens (Mermaid Statue cave, Hookshot). S001 trading page and chapters, S002 walkthrough, D01 `trade_quest.py` and checks agree on every link. Items up to the Stick are story-required (S001).
- **CV-041 Boomerang.** With the Lens, bomb the cave east of the sword beach; the Secret Goriya swaps the Boomerang for the item on your button (S001 recommends the Shovel). The swapped item can be bought back for 300 (S002: from the Goriya; S003 game page). Keep the Shovel needed for digs in mind (rates.md).
- **CV-042 Christine’s seashell** follows the Broom (CV-011 #35).

## Equipment, upgrades, bottles, tunics, songs, instruments, Golden Leaves

- **CV-050 Equipment** (each two sources; dungeon items also in D01 checks): Sword (beach), Shield (Tarin), Roc’s Feather (D1), Power Bracelet (D2), Pegasus Boots (D3), Flippers (D4), Hookshot (D5), Powerful Bracelet Lv2 (D6), Mirror Shield (D7), Magic Rod (D8), Ocarina (Dream Shrine), Magic Powder (toadstool to Syrup), Shovel (shop 200, S001/S002), Bow (shop 980, S001; appears only once the Shovel is owned, D02 `ShopBowCondition`), Bombs (shop, after Conch Horn, D02 `ShopBombCondition`; S001 buys 10 for 10), Koholint Sword (40 shells), Seashell Sensor (15 shells).
- **CV-051 Capacity upgrades (the Li’l Devil / Mad Batter, Magic Powder on the altar):** powder in the Mysterious Forest well, bombs at Martha’s Bay, arrows west Tal Tal near Turtle Rock (S001, S002, D01 `mad-batter-*`). Caps after upgrade: powder 40, bombs 60, arrows 60 (S001; bombs 20 → 60 also S003 Bomb page). Starting caps for powder and arrows are unsourced.
- **CV-052 Three bottles:** Fishing Pond floor; the Ghost’s reward at his grave after Angler’s Tunnel (S002, D01 `ghost-reward`); Dampé’s Heart Shortage (CV-021). S003 game page: “Three Fairy Bottles”.
- **CV-053 Tunic:** the Color Dungeon fairy gives Red (attack) or Blue (defence) (S001, S002, S003, D01). One coverage line; the choice is endgame.md EN-003.
- **CV-054 Songs:** Ballad of the Wind Fish (Marin, once you have the Ocarina), Manbo’s Mambo (Manbo, needs Flippers), Frog’s Song of Soul (Mamu, Signpost Maze, **300 rupees**: S001, S002). D01 `marin`, `manbo`, `mamu`.
- **CV-055 Instruments:** eight, one per dungeon (all sources).
- **CV-056 Golden Leaves:** five in and around Kanalet Castle (S001 items page; S003; D01 lists the five sources: Mad Bomber, crow, a room of enemies, a guard behind a bombed wall, the last guard). Story-required for the Slime Key, so tracked only for completeness.
- **CV-057 Lures:** Middleweight and Heavyweight (CV-035); the Lightweight Lure is the default and not tracked.

## Companions and story extras

- **CV-058 Companions give no items of their own** except: Marin teaches the Ballad; the Ghost gives a Bottle; the walrus (moved by Marin’s song) later gives a seashell to the Ballad. BowWow (after D1 to D2) eats Goponga flowers and sniffs buried shells (S003); the Flying Rooster (Song of Soul) is the Bird Key route (D01 `taltal-rooster-cave`). Marin following Link has extra scenes (Trendy Game, sea cliff; S001, S003) with no reward.
- **CV-059 Zero-death ending.** If Link never died, the credits add a scene of Marin as a seagull (S001 the-awakening, Credits). Tracked as `story-no-death-ending`. How the game counts a death under the zero-loss reset policy is **to confirm** (difficulty.md DF-006).
- **CV-060 Excluded: amiibo chambers.** Zelda amiibo unlock extra Chamber Dungeon content (S003 game page; S002). It is outside the game’s own progression and needs hardware the owner may not use on the Deck. Excluded unless the owner opts in.
- **CV-061 Not in this version:** the DX photographs (Camera Shop replaced by Dampé’s Shack, S003 game page; S004 lists photos as DX only).

## Conflicts and gaps that matter

| ID | Issue | Status |
|---|---|---|
| CV-020 | Chamber Stone shop price 1,280 | single source (S003): to confirm |
| CV-020 | “Big Ol’ Baron” threshold: S003 60 units vs D01 150 | D02 sizes favour 150: to confirm |
| CV-020 | Trendy stone after D2 (D02, D01) vs after D5 (S003) | settled by D02 |
| CV-031 | Stand locations for figures 2–10 | gap: to confirm while playing |
| CV-035 | Cheep Cheep after D4 (D02, S003) vs D5 (S001) | settled by D02 |
| CV-036 | Race prizes stack or not | inferred from D01 code; play slowest tier first |
| CV-016 | S002 says 8 containers | arithmetic and D02 give 9 |
| CV-059 | Death counting vs soft reset | to confirm |
