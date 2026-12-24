# Coverage evidence — The Legend of Zelda: Ocarina of Time 3D (3DS, USA), Master Quest file

Original summary, Stage 2, 2026-12-24, coverage agent. Feeds `../coverage.json`: 0 achievements, 261 tracked collectibles, 7 excluded entries. Claim IDs `CV-nnn` are permanent. Source IDs are in `source-manifest.md` (S200 in `source-notes/manifest-cov.md`). Inputs: `stages.md` (ST-), `stages-mq.md` (MQ-), `data.md` (DATA-, decoded tables in `source-notes/decoded/`), D01 = OoT3D Randomizer vanilla location tables (names quoted only as short location labels for cross-reference).

Evidence grades used below: **data** = the decoded cartridge (Rev 0) holds the fact (DATA-004 to DATA-007); **2 sources** = two independent written sources; **1 source**; **inferred** = a pairing or reading made here, flagged in the row.

## What 100% means here

- **CV-001 No achievements, no completion percentage.** The 3DS has no achievement system (intake). No source read describes an in-game completion percentage or a checklist screen. The game's own progress aids are the Quest Status and Gear subscreens (stones, medallions, songs, heart-piece fraction, Gold Skulltula count) and the Boss Challenge list; none of the captured sources describes those screens in detail, so whether the token counter is on screen is listed as an open question (Q-01). So "100%" is the checklist below, ticked by hand.
- **CV-002 Which file.** The route is a main-path normal-quest clear, then the full 100% on a new **Master Quest** file. MQ has its own save slots and starts fresh; nothing carries over between the two files (MQ-001: S053, S050, S052; also S002 ganons-castle > ending, which says MQ has separate save slots). All coverage items are for the MQ file. Overworld collectibles are the same in both quests (DATA-003: no `_dd` scene files outside the 12 dungeons, so the overworld, boss rooms and Ganon's Tower use shared data); dungeon Gold Skulltulas and chests are MQ's.
- **CV-003 Definition proposed.** Every Gold Skulltula (100), Piece of Heart (36), Heart Container (8), Spiritual Stone (3), Medallion (6), song (12), Great Fairy gift (6), inventory item, equipment piece and capacity upgrade, Quest Status item, bottle (4), child and adult trade step (Biggoron's Sword at the end), Big Poe (10), every Master Quest Boss Challenge entry including the Boss Gauntlet (9), and three milestones (Epona, Scarecrow's Song, Ganon defeated). Minigame prizes are not a separate group: every minigame that gives a tracked item has that item in its own group (CV-040). Dungeon maps, compasses, keys and minor chests are excluded (CV-060) but the dungeon steps sweep them anyway.
- **CV-004 Group counts.** Gold Skulltulas 100 (overworld 56, MQ dungeons 44); Pieces of Heart 36; Heart Containers 8; Spiritual Stones 3; Medallions 6; Songs 12; Great Fairy gifts 6; Inventory items 16; Equipment 10; Upgrades 18; Quest Status items 2; Bottles 4; Child trading sequence 7; Adult trading sequence 11; Big Poes 10; Boss Challenge 9; Story milestones 3. Total 261.
- **CV-005 Heart arithmetic.** 3 starting hearts + 8 Heart Containers + 36/4 = 9 from pieces = 20 hearts. All written sources give 36 pieces (S003's "eight hearts" is its own arithmetic slip, ST-197).

## Cross-checks against the decoded data

- **CV-010 Gold Skulltulas: 100, data-validated.** The decoder found 100 unique (bank, bit) token pairs for the MQ world and they match D01's table exactly, no missing, no extras (DATA-004, `validation.json` goldSkulltulas.mq). Per-area counts are identical in both quests. The 44 MQ dungeon tokens are placed actors in the `_dd` room files; their room numbers are in the table. Where a written claim (MQ-nnn) is paired with a D01 name only by matching the room description, the row says "pairing inferred".
- **CV-011 Night and age for overworld tokens, from the data.** Each overworld token's scene setup (0 child day, 1 child night, 2 adult day, 3 adult night) and the wall-Skulltula night bit (params bit 13: set on every token the written sources agree is night-only, clear on every token they agree is any-time) settle the written conflicts: Kakariko tree is child-night (setup 1 only; C-01 goes to S001), Skulltula House wall is night (C-01 to S002/S003), Graveyard soil is any time (C-01 to S002/S003), the Death Mountain Trail bombable wall is any time and either age (C-01 to S001/S003), the four adult tokens in C-03 are all night. Reading of bit 13 is an inference from that perfect correlation, not from code (Q-02).
- **CV-012 Pieces of Heart: 36.** Data: 18 freestanding pieces plus 3 heart-piece chests in the normal world; the other 15 come from NPCs, minigames and the Goron City pot (DATA-006). In the MQ world the Ice Cavern piece survives as an MQ freestanding piece (flag 0x01), so the count stays 36 (MQ-123; DATA-006). The other 35 are overworld and shared.
- **CV-013 Heart Containers: 8.** Not placed in scene data; each spawns on the boss's defeat (DATA-006). The eight boss rooms are shared between quests (no `_dd` boss rooms, DATA-003).
- **CV-014 Chests.** The MQ world has 148 placed chests (125 in the twelve MQ dungeons, 23 shared). Not tracked as coverage (CV-060); the Stage 3 route uses `item-locations.json` to sweep them.
- **CV-015 Lead, not counted.** A freestanding heart piece in the Gerudo's Fortress child-day setup (flag 0x01) has no D01 entry and is probably unreachable (DATA-006). Not added; to confirm while playing (Q-03).

## Group notes

- **CV-020 Gold Skulltula rewards** (House of Skulltula): 10 Adult's Wallet, 20 Shard of Agony, 30 Giant's Wallet, 40 Bombchus, 50 Piece of Heart, 100 a repeatable 200 rupees (ST-195, 2 sources). The 40-token Bombchus are folded into `item-bombchus`; the 100-token reward gives no item (CV-060).
- **CV-021 Gold Skulltula gates in MQ dungeons.** First-visit counts and the return visits (Deku 3 returns, Dodongo 2-3, Jabu 1-2, Water 1 after Fire Arrows) are in MQ-240 to MQ-245 and `missables.md` MI-040 to MI-047.
- **CV-022 Songs.** The 12 Quest Status songs. The Scarecrow's Song is not a Quest Status song but is required for MQ tokens and keys (Fire key 5, Ice GS3, Water key 2 and GS5), so it is a milestone (`story-scarecrows-song`).
- **CV-023 Great Fairy gifts.** Six fountains (ST-235, S001, S002, S004). The summit fairy's magic comes with the stronger spin attack. Kept as one group so spells are not duplicated under inventory.
- **CV-024 Upgrades.** Deku Stick and Nut capacity upgrades are progressive in effect: each source gives the next tier whatever the order, so they are named by giver, not by tier (ST-032 and ST-205 disagree on which nut upgrade is the 30 and which the 40). The first Deku Nut upgrade being lost after the Poacher's Saw is N64/VC only (ST-251).
- **CV-025 Equipment.** Kokiri Tunic and Kokiri Boots are worn from the start and not tracked. Giant's Knife is excluded (CV-060). Deku Shield and Hylian Shield can be burned or eaten; buying again re-satisfies them (ST-255).
- **CV-026 Trades.** Child sequence: Weird Egg, Zelda's Letter, four mask sales and the Mask of Truth (ST-204). Adult sequence: 11 items ending in the Claim Check (ST-200); Biggoron's Sword itself sits in Equipment. Timed legs and their rules: MI-010 to MI-013.
- **CV-027 Big Poes.** Ten field spots (ST-211, three sources); the D01 names are paired to the ST-211 spot descriptions by wording, so the pairing is inferred. The bottle reward is `bottle-big-poes`.
- **CV-028 Boss Challenge.** Reached from Link's bed after Sheik's scene that follows the Forest Temple (S003 boss-challenge; S001; MQ-006). Each boss appears once beaten on that file. The Gauntlet opens after the Spirit Temple once all eight are beaten in Boss Challenge (S003; S001 says all eight beaten; C-11). MQ has its own version: mirrored arenas, double damage (S054), fixed loadouts, Gauntlet on 3 hearts (S003 MQ section; MQ-007 says 3 hearts, ST-240 normal quest 5). No source describes a reward beyond the recorded times, so completion means a clear of each entry.
- **CV-029 Gossip and Sheikah Stones.** Gossip Stones are never tracked. Sheikah Stones are absent in MQ (S001 3DS_Version_Differences; MQ-005). Both excluded.

## Minigames and what they give

- **CV-040** Every prize-giving minigame maps to a tracked item: Shooting Gallery (child) `upg-bullet-bag-40`; Kakariko gallery `upg-quiver-40`; Lost Woods target `upg-bullet-bag-50`; Deku Theater `upg-deku-stick-30`, `upg-deku-nut-40`; Bombchu Bowling `hp-bombchu-bowling`, `upg-bomb-bag-40`; Treasure Chest Game `hp-treasure-chest-game`; frogs `hp-zr-frogs-storms`, `hp-zr-frogs-game`; Skull Kid `hp-lw-memory-game`; Dampé's tour `hp-gy-dampe-dig`; Dampé's race `item-hookshot`, `hp-gy-dampe-race`; diving `upg-silver-scale`; fishing `hp-lh-child-fishing`, `upg-golden-scale`; Super Cucco `bottle-talon-cuccos`; horseback archery `hp-gf-horseback-1000`, `upg-quiver-50`; Ingo's races `story-epona`. No-prize minigames are excluded (CV-060). [ST-230 to ST-233]

## What the normal-quest file must or should collect

- **CV-050** Must: the main path in ST-001 to ST-003 (including Magic and Din's Fire for the Shadow Temple torches) and **watch the whole ending**, which unlocks MQ on the title screen (ST-193; S002 ganons-castle > ending). Should: whatever makes the max-difficulty main path safe (Double Defense, bottles, Biggoron's Sword are the stage-5 difficulty decision, not coverage). Nothing collected there counts toward or carries into the MQ file (CV-002).

## Exclusions

- **CV-060** Excluded with reasons (also in `coverage.json` group "Exclusions"): Gossip Stones; Sheikah Stones; dungeon maps, compasses, keys and minor chests; Giant's Knife; minigame records and repeat prizes (fishing records, Hylian Loach, Running Man, Lon Lon obstacle course cow, repeat Bombchu Bowling, 100-token rupees); the borrowed Goron, Zora and Gerudo Masks; normal-quest collectibles. Also not tracked and not listed: the Magic Beans' ten plantings (a means to six collectibles, each tracked), cows and milk, rupee circles, Business Scrub ammo sales, frog rupee songs.

## Tables

Gate wording: C = child, A = adult; "night" = night only. "First visit" means obtainable on the dungeon's story visit. Evidence names the claim, the D01 label and the decoded room or setup.

### Gold Skulltulas: overworld (56)

| coverage id | Where | Method | Earliest gate | Evidence |
| --- | --- | --- | --- | --- |
| gs-kf-know-it-all-house | Kokiri Forest, back wall of the Know-It-All Brothers' house | wall token at night | child, night | S001 GS-004; D01 KF GS Know It All House; data spot04 night bit |
| gs-kf-bean-patch | Kokiri Forest, soft soil behind the shop | release bugs on the soil | child, bottled bug | S001 GS-015; D01 KF GS Bean Patch; data soil, setup 0 |
| gs-kf-house-of-twins | Kokiri Forest, wall of the Twins' house | Hookshot the wall token | adult, night, Hookshot | S001 GS-047; D01 KF GS House of Twins; data setups 2-3, night bit |
| gs-lw-bean-patch-bridge | Lost Woods, soft soil by the bridge | bugs on the soil | child, bottled bug | S001 GS-016; D01 LW GS Bean Patch Near Bridge; data soil |
| gs-lw-bean-patch-theater | Lost Woods, soft soil by the theater scrubs | bugs on the soil | child, bottled bug | S001 GS-017; D01 LW GS Bean Patch Near Theater; data soil |
| gs-lw-above-theater | Lost Woods, high ledge above the Deku Theater | ride the bean plant planted as child | adult, night, bean planted | S001 GS-048; D01 LW GS Above Theater; data setup 2, night bit |
| gs-sfm-maze-wall | Sacred Forest Meadow, wall above the maze | Hookshot | adult, night, Hookshot | S001 GS-049; D01 SFM GS; data setup 2, night bit |
| gs-market-guard-house | Castle Town entrance guardhouse, crate | roll into the crate | child | S001 GS-005; D01 Market GS Guard House; data crate |
| gs-hc-tree | Hyrule Castle path, tree | roll into the tree | child | S001 GS-006; D01 HC GS Tree; data tree, setup 0 |
| gs-hc-storms-grotto | Hyrule Castle grounds, grotto by the moat tree | Song of Storms opens the grotto, bomb the wall, Boomerang | child, Song of Storms, bombs, Boomerang | S001 GS-058; D01 HC GS Storms Grotto; data grotto room 8 |
| gs-ogc-arch | Outside Ganon's Castle, rock arch over the lava | Hookshot | adult, Hookshot | S001 GS-045; D01 OGC GS; data ganon_tou |
| gs-llr-tree | Lon Lon Ranch, tree near the entrance | roll into the tree | child | S001 GS-007; D01 LLR GS Tree; data tree, setups 0-1 |
| gs-llr-rain-shed | Lon Lon Ranch, back of the wooden shelter | wall token | child, night | S001 GS-008; D01 LLR GS Rain Shed; data setup 1 |
| gs-llr-house-window | Lon Lon Ranch, house window | Boomerang | child, night, Boomerang | S001 GS-035; D01 LLR GS House Window; data setup 1 |
| gs-llr-back-wall | Lon Lon Ranch, wall by the corral tower | Boomerang | child, night, Boomerang | S001 GS-036; D01 LLR GS Back Wall; data setup 1 |
| gs-hf-near-kak-grotto | Hyrule Field, grotto under the tree by the Kakariko path | bomb into the grotto, kill the token behind the web | bombs (Boomerang helps) | S001 GS-038; D01 HF GS Near Kak Grotto; data grotto room 13 |
| gs-hf-cow-grotto | Hyrule Field, grotto in the stone ring near Gerudo Valley | bomb the stone, burn the web | bombs, fire (Din's Fire or a lit stick) | S001 GS-039; D01 HF GS Cow Grotto; data grotto room 4 |
| gs-kak-tree | Kakariko Village, tree | roll into the tree | child, night | S001 GS-009; D01 Kak GS Tree; data tree, setup 1 only (settles C-01) |
| gs-kak-guards-house | Kakariko, house by the mountain gate | wall token | child, night | S001 GS-010; D01 Kak GS Guards House; data setup 1 |
| gs-kak-watchtower | Kakariko, watchtower ladder | Slingshot it down | child, night, Slingshot | S001 GS-011; D01 Kak GS Watchtower; data setup 1 |
| gs-kak-construction-site | Kakariko, brick pile at the construction site | wall token | child, night | S001 GS-012; D01 Kak GS House Under Construction; data setup 1 |
| gs-kak-skulltula-house | Kakariko, wall of the House of Skulltula | wall token | child, night | S001 GS-013; D01 Kak GS Skulltula House; data setup 1 (settles C-01) |
| gs-kak-above-impas-house | Kakariko, roof of Impa's house | climb or Hookshot to the roof | adult, night | S001 GS-046; D01 Kak GS Above Impas House; data setup 3 |
| gs-gy-bean-patch | Graveyard, soft soil | bugs on the soil | child, bottled bug | S001 GS-014; D01 Graveyard GS Bean Patch; data soil, setups 0-1, any time (settles C-01) |
| gs-gy-wall | Graveyard, back wall | Boomerang | child, night, Boomerang | S001 GS-037; D01 Graveyard GS Wall; data setup 1 |
| gs-dmt-bean-patch | Death Mountain Trail, soft soil by Dodongo's Cavern | bugs on the soil | child, cavern opened, bottled bug | S001 GS-018; D01 DMT GS Bean Patch; data soil |
| gs-dmt-near-kak | Death Mountain Trail, bombable wall near the bottom | bomb the wall | bombs; either age, any time | S001 GS-022; D01 DMT GS Near Kak; data setups 0 and 2, no night bit (settles C-01) |
| gs-dmt-falling-rocks | Death Mountain Trail, rock by the upper climb | hammer the rock | adult, night, Megaton Hammer | S001 GS-065; D01 DMT GS Falling Rocks Path; data setup 2, night bit |
| gs-dmt-above-dodongo | Death Mountain Trail, rock above Dodongo's Cavern | hammer the rock | adult, night, Megaton Hammer | S001 GS-066; D01 DMT GS Above Dodongos Cavern; data setup 2, night bit |
| gs-gc-boulder-maze | Goron City, crate behind the boulders | bomb the boulders, roll into the crate | child, bombs | S001 GS-024; D01 GC GS Boulder Maze; data crate, setup 0 |
| gs-gc-center-platform | Goron City, hanging platform | Hookshot | adult, Hookshot | S001 GS-059; D01 GC GS Center Platform; data setup 2, no night bit |
| gs-dmc-crate | Death Mountain Crater, crate just inside | roll into the crate | child (S001 says either age) | S001 GS-023; D01 DMC GS Crate; data crate, setup 0 |
| gs-dmc-bean-patch | Death Mountain Crater, soft soil by the Bolero warp | bugs on the soil | child, Bolero of Fire, bottled bug | S001 GS-068; D01 DMC GS Bean Patch; data soil |
| gs-zr-tree | Zora's River, first tree | roll into the tree | child | S001 GS-025; D01 ZR GS Tree; data tree, setup 0 (C-02) |
| gs-zr-ladder | Zora's River, ladder by the waterfall | Slingshot or Boomerang | child, night | S001 GS-026; D01 ZR GS Ladder; data night bit (C-02) |
| gs-zr-near-raised-grottos | Zora's River, upper ledge by the raised grottos | Hookshot | adult, night, Hookshot | S001 GS-069; D01 ZR GS Near Raised Grottos; data setup 2, night bit (C-03) |
| gs-zr-above-bridge | Zora's River, wall past the bridge | Hookshot | adult, night, Hookshot | S001 GS-070; D01 ZR GS Above Bridge; data setup 2, night bit (C-03) |
| gs-zd-frozen-waterfall | Zora's Domain, top of the frozen waterfall | Hookshot or Boomerang range | adult, night, Hookshot | S001 GS-071; D01 ZD GS Frozen Waterfall; data setup 2, night bit |
| gs-zf-tree | Zora's Fountain, tree | roll into the tree | child | S001 GS-027; D01 ZF GS Tree; data tree, setups 0-1 |
| gs-zf-above-log | Zora's Fountain, wall by the log | Boomerang | child, night, Boomerang | S001 GS-032; D01 ZF GS Above The Log; data setup 1 |
| gs-zf-hidden-cave | Zora's Fountain, hidden cave above the silver rock | lift the silver rock, blast the rock below, Lens in the cave | adult, night, Silver Gauntlets, bombs or Hammer, Lens | S001 GS-100; D01 ZF GS Hidden Cave; data setup 2, night bit (C-04) |
| gs-lh-bean-patch | Lake Hylia, soft soil by the laboratory | bugs on the soil | child, bottled bug | S001 GS-042; D01 LH GS Bean Patch; data soil |
| gs-lh-lab-wall | Lake Hylia, laboratory wall | Boomerang | child, night, Boomerang | S001 GS-043; D01 LH GS Lab Wall; data night bit |
| gs-lh-small-island | Lake Hylia, small island | wall token | child, night | S001 GS-044; D01 LH GS Small Island; data night bit |
| gs-lh-lab-crate | Lake Hylia laboratory, crate on the tank floor | Iron Boots to the floor, break the crate | adult, Iron Boots | S001 GS-075; D01 LH GS Lab Crate; data crate |
| gs-lh-tree | Lake Hylia, dead tree on the island | Longshot | adult, night, Longshot | S001 GS-081; D01 LH GS Tree; data setup 2, night bit |
| gs-gv-small-bridge | Gerudo Valley, waterfall by the first bridge | Boomerang | child, night, Boomerang | S001 GS-040; D01 GV GS Small Bridge; data night bit |
| gs-gv-bean-patch | Gerudo Valley, soft soil on the lower ledge | bugs on the soil | child, bottled bug | S001 GS-041; D01 GV GS Bean Patch; data soil |
| gs-gv-behind-tent | Gerudo Valley, behind the carpenters' tent | wall token | adult, night | S001 GS-087; D01 GV GS Behind Tent; data setup 2, night bit |
| gs-gv-pillar | Gerudo Valley, rock pillar across from the tent | Hookshot | adult, night, Hookshot | S001 GS-088; D01 GV GS Pillar; data setup 2, night bit (C-03) |
| gs-gf-top-floor | Gerudo's Fortress, high wall | Hookshot up the rooftops | adult, night | S001 GS-089; D01 GF GS Top Floor; data setup 3 |
| gs-gf-archery-range | Gerudo's Fortress, far archery target | Hookshot | adult, night, Gerudo card | S001 GS-090; D01 GF GS Archery Range; data setup 3 (C-03) |
| gs-wasteland-building | Haunted Wasteland, inside the stone building | Hookshot or Boomerang across the fire | adult (reached after the quicksand) | S001 GS-091; D01 Wasteland GS; data spot13, no night bit |
| gs-colossus-bean-patch | Desert Colossus, soft soil by the temple | bugs on the soil | child, Requiem, bottled bug | S001 GS-093; D01 Colossus GS Bean Patch; data soil |
| gs-colossus-tree | Desert Colossus, palm tree | Hookshot | adult, night | S001 GS-092; D01 Colossus GS Tree; data setup 2, night bit |
| gs-colossus-hill | Desert Colossus, mound | ride the bean plant planted as child | adult, night, bean planted | S001 GS-094; D01 Colossus GS Hill; data setup 2, night bit |

### Gold Skulltulas: Master Quest dungeons (44)

| coverage id | Where | Method | Earliest gate | Evidence |
| --- | --- | --- | --- | --- |
| gs-mq-deku-lobby | Deku Tree MQ, crate beside the map chest | roll into the crate | child, first visit | MQ-020; D01 Deku Tree MQ GS Lobby; data room 0 |
| gs-mq-deku-compass-room | Deku Tree MQ, behind boulders high in the compass room | Bombchus, or Song of Time and a bomb; Boomerang to collect | child return: Bombchus or Song of Time, Boomerang | MQ-024; D01 Deku Tree MQ GS Compass Room; data room 2 |
| gs-mq-deku-basement-graves | Deku Tree MQ, ceiling of the four-torch basement room | Song of Time blocks as steps, Boomerang | child return: Song of Time, Boomerang | MQ-028 GS3; D01 Deku Tree MQ GS Basement Graves Room; data room 7 (room-to-claim match inferred) |
| gs-mq-deku-basement-back | Deku Tree MQ, side room behind a web | burn the web, Boomerang | child return: Boomerang | MQ-028 GS4; D01 Deku Tree MQ GS Basement Back Room; data room 8 |
| gs-mq-dodongo-larvae-room | Dodongo's Cavern MQ, crate in the egg room | break the crate | child, first visit | MQ-045; D01 Dodongos Cavern MQ GS Larvae Room; data room 6 |
| gs-mq-dodongo-lizalfos-room | Dodongo's Cavern MQ, behind the boulder line after the Lizalfos | bomb the boulders | child, bombs | MQ-047; D01 Dodongos Cavern MQ GS Lizalfos Room; data room 3 |
| gs-mq-dodongo-sot-block-room | Dodongo's Cavern MQ, under the rearmost time block in the pillar room | Song of Time, bombable wall | return visit: Song of Time | MQ-043; D01 Dodongos Cavern MQ GS Song of Time Block Room; data room 15 (pairing with MQ-043 inferred) |
| gs-mq-dodongo-scrub-room | Dodongo's Cavern MQ, side room opened by the bomb-flower chain | Boomerang | return visit: Boomerang | MQ-051; D01 Dodongos Cavern MQ GS Scrub Room; data room 13 (pairing with MQ-051 inferred) |
| gs-mq-dodongo-back-room | Dodongo's Cavern MQ, wall ledge inside the skull | Boomerang, a jump from the block, or adult Hookshot | Boomerang or adult Hookshot | MQ-053; D01 Dodongos Cavern MQ GS Back Room; data room 8 |
| gs-mq-jabu-boomerang-room | Jabu-Jabu MQ, under the time block in the Boomerang room | Song of Time | child return: Song of Time | MQ-064; D01 Jabu Jabus Belly MQ GS Boomerang Chest Room; data room 14 |
| gs-mq-jabu-tentacle-room | Jabu-Jabu MQ, side room by the green tentacle | break the high boulder (timed bomb, Bombchu or Song of Time), Boomerang | child, Boomerang | MQ-067; D01 Jabu Jabus Belly MQ GS Tail Parasan Room; data room 12 |
| gs-mq-jabu-invisible-enemies | Jabu-Jabu MQ, hidden-Keese room below the pit room | kill the Keese, burn the web, Boomerang | child, fire (Din's Fire or flame), Boomerang | MQ-068; D01 Jabu Jabus Belly MQ GS Invisible Enemies Room; data room 13 |
| gs-mq-jabu-near-boss | Jabu-Jabu MQ, behind webbing up the vines before Barinade | Boomerang from the platform | child, Boomerang | MQ-070; D01 Jabu Jabus Belly MQ GS Near Boss; data room 5 |
| gs-mq-forest-first-hallway | Forest Temple MQ, above the first locked door | Hookshot | adult, Hookshot | MQ-081; D01 Forest Temple MQ GS First Hallway; data room 1 |
| gs-mq-forest-block-push-room | Forest Temple MQ, corner of the block-puzzle room | sword | adult | MQ-083; D01 Forest Temple MQ GS Block Push Room; data room 11 |
| gs-mq-forest-raised-courtyard | Forest Temple MQ, raised-island courtyard | Hookshot | adult, Hookshot | MQ-089 (GS3 or GS5, MC-05); D01 Forest Temple MQ GS Raised Island Courtyard; data room 7 |
| gs-mq-forest-level-courtyard | Forest Temple MQ, level-island courtyard | Hookshot | adult, Hookshot | MQ-089 (GS3 or GS5, MC-05); D01 Forest Temple MQ GS Level Island Courtyard; data room 8 |
| gs-mq-forest-well | Forest Temple MQ, far end of the drained well | drain the well (eye switch) | adult, Bow | MQ-089 GS4; D01 Forest Temple MQ GS Well; data room 9 |
| gs-mq-fire-big-lava-room | Fire Temple MQ, Goron cell off the big lava room | free the Goron | adult, Hammer | MQ-103; D01 Fire Temple MQ GS Big Lava Room Open Door; data room 20 |
| gs-mq-fire-skull-on-fire | Fire Temple MQ, flame-ringed block at the top of the spiral | rusted and floor switches, push the block, Hookshot | adult, Hammer, Hookshot | MQ-108; D01 Fire Temple MQ GS Skull on Fire; data room 8 |
| gs-mq-fire-above-maze | Fire Temple MQ, past the flame wall above the maze | Song of Time, kill the Lizalfos | adult, Song of Time | MQ-110; D01 Fire Temple MQ GS Above Fire Wall Maze; data room 10 |
| gs-mq-fire-maze-side-room | Fire Temple MQ, bombed alcove off the fire-wall maze | Hookshot across, rusted switch, bomb the false wall | adult, Hookshot, Hammer, bombs | MQ-111; D01 Fire Temple MQ GS Fire Wall Maze Side Room; data room 25 |
| gs-mq-fire-maze-center | Fire Temple MQ, room past the stone face | through the stone-face door | adult, Hammer, Scarecrow's Song route | MQ-113 GS5; D01 Fire Temple MQ GS Fire Wall Maze Center; data room 11 (pairing inferred) |
| gs-mq-ice-red-ice | Ice Cavern MQ, red ice on a high ledge in the compass room | Song of Time blocks, Blue Fire | adult, Song of Time, Blue Fire | MQ-124; D01 Ice Cavern MQ GS Red Ice; data room 9 |
| gs-mq-ice-ice-block | Ice Cavern MQ, large room past the crystal switch | hit the crystal switch so the ice platforms vanish | adult | MQ-125 GS2; D01 Ice Cavern MQ GS Ice Block; data room 5 |
| gs-mq-ice-scarecrow | Ice Cavern MQ, north alcove of the large room | Scarecrow's Song, Hookshot | adult, Scarecrow's Song, Hookshot | MQ-125 GS3; D01 Ice Cavern MQ GS Scarecrow; data room 5 |
| gs-mq-water-lizalfos-hallway | Water Temple MQ, south passage on the second floor | floor switch, Din's Fire on the torch, behind the crates | adult, Din's Fire, water at middle | MQ-134; D01 Water Temple MQ GS Lizalfos Hallway; data room 20 (pairing inferred) |
| gs-mq-water-before-upper-switch | Water Temple MQ, storeroom across the spikes | crate onto the switch, Longshot, smash crates | adult, Longshot | MQ-135; D01 Water Temple MQ GS Before Upper Water Switch; data room 10 (pairing inferred) |
| gs-mq-water-river | Water Temple MQ, wall above the river current | Iron Boots near the whirlpools | adult, Iron Boots, Longshot | MQ-138; D01 Water Temple MQ GS River; data room 21 |
| gs-mq-water-freestanding-key-area | Water Temple MQ, room behind the chained door | Key 2, Din's Fire from the water jet, Dodongos, Longshot, smash crate | adult, Scarecrow's Song (key 2), Din's Fire, Longshot | MQ-140/141; D01 Water Temple MQ GS Freestanding Key Area; data room 12 |
| gs-mq-water-triple-torch | Water Temple MQ, ceiling of the three-torch room | Fire Arrows on three torches, Scarecrow's Song, two Stalfos | adult, Fire Arrows (after Morpha on 3DS), Scarecrow's Song | MQ-142; D01 Water Temple MQ GS Triple Wall Torch; data room 3 |
| gs-mq-well-basement | Bottom of the Well MQ, end of the north-east passage | past the invisible Skulltulas | child, Lens helps | MQ-155 GS1; D01 Bottom of the Well MQ GS Basement; data room 1 (pairing inferred) |
| gs-mq-well-coffin-room | Bottom of the Well MQ, under a gravestone west of the map chest | lift or blast the cover, Boomerang | child, Boomerang | MQ-155 GS2; D01 Bottom of the Well MQ GS Coffin Room; data room 2 (pairing inferred) |
| gs-mq-well-west-inner-room | Bottom of the Well MQ, behind the right-hand bird statue | second small key, torches left unlit | child, both keys | MQ-155 GS3; D01 Bottom of the Well MQ GS West Inner Room; data room 6 |
| gs-mq-shadow-falling-spikes | Shadow Temple MQ, south cell of the spike-ceiling room | hidden block holds the ceiling | adult | MQ-166; D01 Shadow Temple MQ GS Falling Spikes Room; data room 10 |
| gs-mq-shadow-wind-hint | Shadow Temple MQ, face on the wall in the invisible-spike ReDead room | Hookshot or Longshot | adult, Lens | MQ-168; D01 Shadow Temple MQ GS Wind Hint Room; data room 19 (pairing inferred) |
| gs-mq-shadow-after-wind | Shadow Temple MQ, under rubble north-west after the fans | bombs | adult, Hover Boots, bombs | MQ-169; D01 Shadow Temple MQ GS After Wind; data room 20 |
| gs-mq-shadow-after-ship | Shadow Temple MQ, under the bird statue past the ship | Longshot from halfway back | adult, Longshot | MQ-171; D01 Shadow Temple MQ GS After Ship; data room 21 |
| gs-mq-shadow-near-boss | Shadow Temple MQ, side of an invisible platform before the boss | hit it from above | adult, Lens, Hover Boots | MQ-173; D01 Shadow Temple MQ GS Near Boss; data room 3 |
| gs-mq-spirit-sun-block-room | Spirit Temple MQ, adult side of the sun-block room | push the sun block into the light, Longshot | adult, Silver Gauntlets, Longshot | MQ-192; D01 Spirit Temple MQ GS Sun Block Room; data room 8 |
| gs-mq-spirit-leever-room | Spirit Temple MQ, ceiling over the Leever sand pit | Hookshot | adult, Zelda's Lullaby to leave | MQ-193; D01 Spirit Temple MQ GS Leever Room; data room 14 |
| gs-mq-spirit-symphony-room | Spirit Temple MQ, east wall of the five-song room | Hammer switch, then the song alcoves in order | adult, Hammer, five songs | MQ-195; D01 Spirit Temple MQ GS Symphony Room; data room 12 |
| gs-mq-spirit-thrones-west | Spirit Temple MQ, west throne in the Iron Knuckle room | let the Iron Knuckle smash the throne | adult | MQ-198; D01 Spirit Temple MQ GS Nine Thrones Room West; data room 22 |
| gs-mq-spirit-thrones-north | Spirit Temple MQ, north throne in the Iron Knuckle room | let the Iron Knuckle smash the throne | adult | MQ-198; D01 Spirit Temple MQ GS Nine Thrones Room North; data room 22 |

### Pieces of Heart (36)

| coverage id | Where | Method | Earliest gate | Evidence |
| --- | --- | --- | --- | --- |
| hp-market-lost-dog | Castle Town, return the lost dog | find the white dog at night, return it to the woman | child, night | S001 HP-01; D01 MK Lost Dog |
| hp-llr-silo | Lon Lon Ranch silo | move the crates, crawl through | child | S001 HP-02; D01 LLR Freestanding PoH; data freestanding |
| hp-gy-redead-grave | Graveyard, ReDead grave chest | pull the grave, Sun's Song | Sun's Song; child at night or adult | S001 HP-03; D01 GY Heart Piece Grave Chest; data chest |
| hp-gy-dampe-dig | Dampé's gravedigging tour | pay per dig until the piece turns up | child, evening (C-05) | S001 HP-04; D01 GY Dampe Gravedigging Tour |
| hp-kak-man-on-roof | Kakariko, man on the roof | Hookshot or climb to him | adult, day, Hookshot | S001 HP-05; D01 Kak Man on Roof |
| hp-kak-impa-cow-pen | Kakariko, cow pen in Impa's house | owl flight or Cucco jump (child), Hookshot (adult) | child after the summit owl, or adult | S001 HP-06; D01 Kak Impas House Freestanding PoH; data freestanding |
| hp-lw-memory-game | Lost Woods, Skull Kid ocarina memory game | win three rounds | child, Fairy Ocarina | S001 HP-07; D01 LW Ocarina Memory Game |
| hp-lw-skull-kid | Lost Woods, lone Skull Kid | play Saria's Song to him | child, Saria's Song | S001 HP-08; D01 LW Skull Kid |
| hp-gc-spinning-pot | Goron City, spinning urn | light the torches, drop a bomb in on the happy face | child, bombs, lit Deku Stick | S001 HP-09; D01 GC Pot Freestanding PoH |
| hp-dmt-above-dodongo | Death Mountain Trail, ledge above Dodongo's Cavern | backflip from the fence, or the bean | either age | S001 HP-10; D01 DMT Freestanding PoH; data freestanding |
| hp-dmc-wall-alcove | Death Mountain Crater, wall alcove | climb down before the heat timer runs out | either age | S001 HP-11; D01 DMC Wall Freestanding PoH; data freestanding |
| hp-hf-scrub-grotto | Hyrule Field, scrub grotto by the Lake Hylia path | buy from the Business Scrub | bombs, rupees | S001 HP-12; D01 HF Deku Scrub Grotto |
| hp-bombchu-bowling | Castle Town, Bombchu Bowling prize | win the heart-piece prize | child, after Dodongo's Cavern | S001 HP-13; D01 MK Bombchu Bowling prizes (C-10) |
| hp-zr-pillar | Zora's River, pillar near the open grotto | Cucco glide (child) or hop/Hover Boots (adult) | either age | S001 HP-14; D01 ZR Near Open Grotto Freestanding PoH; data freestanding |
| hp-zr-waterfall-ledge | Zora's River, ledge by the waterfall | Cucco glide (child) or Hover Boots (adult) | either age | S001 HP-15; D01 ZR Near Domain Freestanding PoH; data freestanding |
| hp-zd-torches-chest | Zora's Domain, torch chest | light every torch with a Deku Stick | child, Deku Sticks | S001 HP-16; D01 ZD Chest; data chest |
| hp-gv-crate | Gerudo Valley, crate across the river | Cucco glide (child) or Longshot (adult) | either age | S001 HP-17; D01 GV Crate Freestanding PoH; data freestanding |
| hp-gv-waterfall | Gerudo Valley, behind the waterfall | Cucco, bean, or Iron Boots | either age | S001 HP-18; D01 GV Waterfall Freestanding PoH; data freestanding |
| hp-lh-child-fishing | Fishing Pond, child prize | catch a fish over the child target (C-06) | child, rupees | S001 HP-19; D01 LH Child Fishing |
| hp-gy-bean-ledge | Graveyard, ledge above the graves | bean plant or Longshot | adult | S001 HP-20; D01 GY Freestanding PoH; data freestanding |
| hp-kak-windmill | Kakariko windmill platform | reach the platform via Dampé's tunnel exit | adult (child trick not used) | S001 HP-21; D01 Kak Windmill Freestanding PoH; data freestanding |
| hp-gy-dampe-race | Dampé's tomb, second race | finish the race in one minute or less | adult, Hookshot race done | S001 HP-22; D01 GY Dampe Race Freestanding PoH |
| hp-zr-frogs-storms | Zora's River frogs, Song of Storms | play the Song of Storms to the frogs | child, Song of Storms | S001 HP-23; D01 ZR Frogs in the Rain |
| hp-zr-frogs-game | Zora's River frogs, ocarina game | teach all frog songs, then win the game | child, all frog songs | S001 HP-24; D01 ZR Frogs Ocarina Game |
| hp-treasure-chest-game | Castle Town, Treasure Chest Game | reach the last room's prize chest | child, night, rupees; Lens of Truth helps | S001 HP-25; D01 MK Treasure Chest Game Reward |
| hp-skulltula-50 | House of Skulltula, 50-token reward | turn in 50 tokens | 50 Gold Skulltula tokens | S001 HP-26; D01 Kak 50 Gold Skulltula Reward |
| hp-lh-lab-roof | Lake Hylia, laboratory roof | bean plant or Scarecrow's Song | adult | S001 HP-27; D01 LH Freestanding PoH; data freestanding |
| hp-dmc-volcano | Death Mountain Crater, rock stack | ride the bean plant planted as child | adult, bean planted via Bolero | S001 HP-28; D01 DMC Volcano Freestanding PoH; data freestanding |
| hp-zf-iceberg | Zora's Fountain, iceberg | hop across the ice | adult | S001 HP-29; D01 ZF Iceberg Freestanding PoH; data freestanding |
| hp-mq-ice-cavern | Ice Cavern MQ, compass room | bomb the half-buried crystal switch | adult, bombs (MC-08) | MQ-123; D01 Ice Cavern MQ Freestanding PoH; data ice_doukutu mq flag 0x01 |
| hp-zf-bottom | Zora's Fountain, lake floor | Iron Boots and Zora Tunic | adult, Iron Boots, Zora Tunic | S001 HP-31; D01 ZF Bottom Freestanding PoH; data freestanding |
| hp-hf-tektite-grotto | Hyrule Field, flooded grotto | dive the deep pool | Golden Scale, or Iron Boots as adult | S001 HP-32; D01 HF Tektite Grotto Freestanding PoH; data freestanding |
| hp-lh-lab-dive | Lake Hylia laboratory, diving test | dive to the bottom of the tank | Golden Scale | S001 HP-33; D01 LH Lab Dive |
| hp-gf-roof-chest | Gerudo's Fortress, rooftop chest | Longshot, or Hookshot with the Scarecrow | adult | S001 HP-34; D01 GF Chest; data chest |
| hp-gf-horseback-1000 | Horseback archery, 1000 points | score 1000 on Epona | adult, Epona, Gerudo card | S001 HP-35; D01 GF HBA 1000 Points |
| hp-colossus-arch | Desert Colossus, arch | ride the bean plant planted as child | adult, bean planted via Requiem | S001 HP-36; D01 Colossus Freestanding PoH; data freestanding |

### Heart Containers (8)

| coverage id | Where | Method | Earliest gate | Evidence |
| --- | --- | --- | --- | --- |
| hc-gohma | Heart Container: Queen Gohma | defeat Queen Gohma in Deku Tree MQ | child | MQ-031; D01 Deku Tree Queen Gohma Heart Container; data: spawned on boss defeat, not placed (DATA-006) |
| hc-king-dodongo | Heart Container: King Dodongo | defeat King Dodongo in Dodongo's Cavern MQ | child | MQ-054; D01 Dodongos Cavern King Dodongo Heart Container; data: spawned on boss defeat, not placed (DATA-006) |
| hc-barinade | Heart Container: Barinade | defeat Barinade in Jabu-Jabu MQ | child | MQ-071; D01 Jabu Jabus Belly Barinade Heart Container; data: spawned on boss defeat, not placed (DATA-006) |
| hc-phantom-ganon | Heart Container: Phantom Ganon | defeat Phantom Ganon in Forest Temple MQ | adult | MQ-095; D01 Forest Temple Phantom Ganon Heart Container; data: spawned on boss defeat, not placed (DATA-006) |
| hc-volvagia | Heart Container: Volvagia | defeat Volvagia in Fire Temple MQ | adult | MQ-114; D01 Fire Temple Volvagia Heart Container; data: spawned on boss defeat, not placed (DATA-006) |
| hc-morpha | Heart Container: Morpha | defeat Morpha in Water Temple MQ | adult | MQ-143; D01 Water Temple Morpha Heart Container; data: spawned on boss defeat, not placed (DATA-006) |
| hc-bongo-bongo | Heart Container: Bongo Bongo | defeat Bongo Bongo in Shadow Temple MQ | adult | MQ-174; D01 Shadow Temple Bongo Bongo Heart Container; data: spawned on boss defeat, not placed (DATA-006) |
| hc-twinrova | Heart Container: Twinrova | defeat Twinrova in Spirit Temple MQ | adult | MQ-200; D01 Spirit Temple Twinrova Heart Container; data: spawned on boss defeat, not placed (DATA-006) |

### Spiritual Stones (3)

| coverage id | Where | Method | Earliest gate | Evidence |
| --- | --- | --- | --- | --- |
| stone-kokiri-emerald | Kokiri's Emerald | Deku Tree MQ boss | child | MQ-031; ST-011 |
| stone-goron-ruby | Goron's Ruby | Dodongo's Cavern MQ boss | child | MQ-054; ST-060 |
| stone-zora-sapphire | Zora's Sapphire | Jabu-Jabu MQ boss | child | MQ-071; ST-080 |

### Medallions (6)

| coverage id | Where | Method | Earliest gate | Evidence |
| --- | --- | --- | --- | --- |
| medallion-light | Light Medallion | Rauru, on first becoming adult | adult, Master Sword | ST-090 (story, both quests) |
| medallion-forest | Forest Medallion | Forest Temple MQ boss | adult | MQ-095 |
| medallion-fire | Fire Medallion | Fire Temple MQ boss | adult | MQ-114 |
| medallion-water | Water Medallion | Water Temple MQ boss | adult | MQ-143 |
| medallion-shadow | Shadow Medallion | Shadow Temple MQ boss | adult | MQ-174 |
| medallion-spirit | Spirit Medallion | Spirit Temple MQ boss | adult | MQ-200 |

### Songs (12)

| coverage id | Where | Method | Earliest gate | Evidence |
| --- | --- | --- | --- | --- |
| song-zeldas-lullaby | Zelda's Lullaby | Impa, Hyrule Castle courtyard | child, after Zelda | ST-020 |
| song-eponas-song | Epona's Song | Malon, Lon Lon Ranch | child, after the castle | ST-022 |
| song-sarias-song | Saria's Song | Saria, Sacred Forest Meadow | child, Zelda's Lullaby | ST-030 |
| song-suns-song | Sun's Song | Royal Family Tomb, Graveyard | child, Zelda's Lullaby | ST-043 |
| song-song-of-time | Song of Time | Zelda at the castle moat, with the Ocarina of Time | child, three Spiritual Stones | ST-090 |
| song-song-of-storms | Song of Storms | man in the Kakariko windmill | adult, Ocarina of Time | ST-101 |
| song-minuet-of-forest | Minuet of Forest | Sheik, Sacred Forest Meadow | adult | ST-110 |
| song-bolero-of-fire | Bolero of Fire | Sheik, Death Mountain Crater | adult, Hookshot | ST-120 |
| song-serenade-of-water | Serenade of Water | Sheik, end of the Ice Cavern | adult | ST-130; MQ-126 |
| song-nocturne-of-shadow | Nocturne of Shadow | Sheik, Kakariko | adult, Forest, Fire and Water Medallions | ST-143 |
| song-requiem-of-spirit | Requiem of Spirit | Sheik, Desert Colossus | adult, Wasteland crossed | ST-180 |
| song-prelude-of-light | Prelude of Light | Sheik, Temple of Time | adult, Forest Medallion | ST-112 |

### Great Fairy gifts (6)

| coverage id | Where | Method | Earliest gate | Evidence |
| --- | --- | --- | --- | --- |
| fairy-magic-meter | Magic meter (and spin attack) | Great Fairy at the Death Mountain summit | child, bombs | ST-070, ST-235 |
| fairy-dins-fire | Din's Fire | Great Fairy outside Hyrule Castle | child, bombs, Zelda's Lullaby | ST-023, ST-235 |
| fairy-farores-wind | Farore's Wind | Great Fairy in Zora's Fountain | child, bombs | ST-076, ST-235 |
| fairy-double-magic | Double magic | Great Fairy in Death Mountain Crater | adult, Megaton Hammer | ST-122, ST-235 |
| fairy-nayrus-love | Nayru's Love | Great Fairy at the Desert Colossus | child (S001), bombs, Requiem | ST-181, ST-235 |
| fairy-double-defense | Double Defense | Great Fairy outside Ganon's Castle | adult, Golden Gauntlets | ST-191; MQ-228 |

### Inventory items (16)

| coverage id | Where | Method | Earliest gate | Evidence |
| --- | --- | --- | --- | --- |
| item-deku-sticks | Deku Sticks | Deku Babas, Kokiri Shop | child | ST-021 |
| item-deku-nuts | Deku Nuts | Deku Babas, shops | child | MQ-021 |
| item-fairy-slingshot | Fairy Slingshot | Deku Tree MQ chest | child | MQ-022 |
| item-fairy-ocarina | Fairy Ocarina | Saria, leaving Kokiri Forest | child | ST-012 |
| item-ocarina-of-time | Ocarina of Time | Zelda, castle moat | child, three Spiritual Stones | ST-090; D01 HF Ocarina of Time Item |
| item-boomerang | Boomerang | Jabu-Jabu MQ chest | child | MQ-064 |
| item-bombchus | Bombchus | Jabu-Jabu MQ chest, Bombchu Shop, 40 tokens | child | MQ-062; ST-195 |
| item-magic-beans | Magic Beans | salesman at Zora's River | child, rupees | ST-073 |
| item-fairy-bow | Fairy Bow | Forest Temple MQ chest | adult | MQ-086 |
| item-fire-arrows | Fire Arrows | shoot the sunrise from Lake Hylia's island | adult, Bow, Water Temple cleared | ST-142; D01 LH Sun |
| item-ice-arrows | Ice Arrows | Gerudo Training Ground MQ final chest | adult, Silver Gauntlets, Fire Arrows | MQ-216 |
| item-light-arrows | Light Arrows | Sheik, Temple of Time | adult, Shadow and Spirit Medallions (C-09) | ST-190; D01 ToT Light Arrow Cutscene |
| item-hookshot | Hookshot | Dampé's race | adult | ST-100; D01 GY Hookshot Chest |
| item-longshot | Longshot | Water Temple MQ chest | adult | MQ-131 |
| item-megaton-hammer | Megaton Hammer | Fire Temple MQ chest | adult | MQ-102 |
| item-lens-of-truth | Lens of Truth | Bottom of the Well MQ chest | child, Sun's Song | MQ-154 |

### Equipment (10)

| coverage id | Where | Method | Earliest gate | Evidence |
| --- | --- | --- | --- | --- |
| equip-kokiri-sword | Kokiri Sword | chest past the training-area crawlspace | child | ST-010; D01 KF Kokiri Sword Chest |
| equip-master-sword | Master Sword | Temple of Time pedestal | Song of Time, three Spiritual Stones | ST-090; D01 ToT Master Sword |
| equip-biggorons-sword | Biggoron's Sword | end of the adult trading sequence | adult, Claim Check, three days | ST-200 |
| equip-deku-shield | Deku Shield | Kokiri Shop (40) or Deku Tree MQ chest | child | ST-010; MQ-022 |
| equip-hylian-shield | Hylian Shield | Graveyard grave chest at night, or the Bazaar | child grave, or rupees | ST-041; D01 GY Shield Grave Chest |
| equip-mirror-shield | Mirror Shield | Spirit Temple MQ chest | adult | MQ-189 |
| equip-goron-tunic | Goron Tunic | stop the rolling Goron as adult, or Goron Shop | adult | ST-120; D01 GC Rolling Goron as Adult |
| equip-zora-tunic | Zora Tunic | thaw King Zora with Blue Fire, or Zora Shop | adult, Blue Fire | ST-131; D01 ZD King Zora Thawed |
| equip-iron-boots | Iron Boots | Ice Cavern MQ chest | adult | MQ-126 |
| equip-hover-boots | Hover Boots | Shadow Temple MQ chest | adult | MQ-163 |

### Upgrades (18)

| coverage id | Where | Method | Earliest gate | Evidence |
| --- | --- | --- | --- | --- |
| upg-bomb-bag-20 | Bomb Bag (20) | Dodongo's Cavern MQ chest | child | MQ-051 |
| upg-bomb-bag-30 | Bomb Bag (30) | bomb the rolling Goron as child | child, bombs | ST-062; D01 GC Rolling Goron as Child |
| upg-bomb-bag-40 | Bomb Bag (40) | Bombchu Bowling prize | child, 30 bag first (C-10) | ST-231; D01 MK Bombchu Bowling prizes |
| upg-bullet-bag-40 | Bullet Bag (40) | Castle Town Shooting Gallery, perfect round | child, Slingshot | ST-021, ST-230; D01 MK Shooting Gallery |
| upg-bullet-bag-50 | Bullet Bag (50) | Lost Woods hanging target, three hits | child, Slingshot | ST-031; D01 LW Target in Woods |
| upg-quiver-40 | Quiver (40) | Kakariko Shooting Gallery, perfect round | adult, Bow | ST-230; D01 Kak Shooting Gallery Reward |
| upg-quiver-50 | Quiver (50) | Horseback archery, 1500 points | adult, Epona, Gerudo card | ST-171; D01 GF HBA 1500 Points |
| upg-wallet-adult | Adult's Wallet (200) | House of Skulltula, 10 tokens | 10 tokens | ST-195; D01 Kak 10 Gold Skulltula Reward |
| upg-wallet-giant | Giant's Wallet (500) | House of Skulltula, 30 tokens | 30 tokens | ST-195; D01 Kak 30 Gold Skulltula Reward |
| upg-silver-scale | Silver Scale | Zora's Domain diving game | child, 20 rupees | ST-075; D01 ZD Diving Minigame |
| upg-golden-scale | Golden Scale | Fishing Pond, adult prize (C-06) | adult, rupees | ST-142; D01 LH Adult Fishing |
| upg-gorons-bracelet | Goron's Bracelet | Darunia, after Saria's Song | child, Zelda's Lullaby, Saria's Song | ST-050; D01 GC Darunias Joy |
| upg-silver-gauntlets | Silver Gauntlets | Spirit Temple MQ, child half | child, Requiem | MQ-186 |
| upg-golden-gauntlets | Golden Gauntlets | Ganon's Castle MQ, Spirit trial | adult, Light Arrows | MQ-225 |
| upg-deku-stick-20 | Deku Stick capacity (first upgrade) | Business Scrub by the Lost Woods bridge | child, rupees | ST-032; D01 LW Deku Scrub Near Bridge |
| upg-deku-stick-30 | Deku Stick capacity (second upgrade) | Deku Theater wearing the Skull Mask | child, Skull Mask | ST-205 |
| upg-deku-nut-30 | Deku Nut capacity (scrub grotto) | Business Scrub in the grotto near the Sacred Forest Meadow | child, bombs, rupees | ST-032; D01 LW Deku Scrub Grotto Front |
| upg-deku-nut-40 | Deku Nut capacity (Deku Theater) | Deku Theater wearing the Mask of Truth | child, Mask of Truth | ST-205 |

### Quest Status items (2)

| coverage id | Where | Method | Earliest gate | Evidence |
| --- | --- | --- | --- | --- |
| quest-shard-of-agony | Shard of Agony | House of Skulltula, 20 tokens | 20 tokens | ST-195; D01 Kak 20 Gold Skulltula Reward |
| quest-gerudo-card | Gerudo's Membership Card | free all four carpenters | adult, valley crossed | ST-170; D01 GF Gerudo Token |

### Bottles (4)

| coverage id | Where | Method | Earliest gate | Evidence |
| --- | --- | --- | --- | --- |
| bottle-ruto-letter | Bottle with Ruto's Letter | Lake Hylia underwater, via the Zora's Domain dive | child, Silver Scale | ST-075, ST-234; D01 LH Underwater Item |
| bottle-talon-cuccos | Bottle of Lon Lon Milk (Super Cucco game) | Talon's Cucco game at the ranch | child | ST-022, ST-234; D01 LLR Talons Chickens |
| bottle-anju-cuccos | Bottle from Anju (seven Cuccos) | return Anju's seven Cuccos | child | ST-041, ST-234; D01 Kak Anju as Child |
| bottle-big-poes | Bottle for ten Big Poe points | sell Big Poes to the ghost shop | adult, ten Big Poes | ST-210, ST-234; D01 MK 10 Big Poes |

### Child trading sequence (7)

| coverage id | Where | Method | Earliest gate | Evidence |
| --- | --- | --- | --- | --- |
| trade-child-weird-egg | Weird Egg (hatched to a Cucco) | Malon outside the castle | child | ST-020; D01 HC Malon Egg |
| trade-child-zeldas-letter | Zelda's Letter | Zelda in the courtyard | child | ST-020; D01 HC Zeldas Letter |
| trade-child-keaton-sold | Keaton Mask sold | Kakariko gate guard | child, letter shown | ST-204 |
| trade-child-skull-sold | Skull Mask sold | Skull Kid in the Lost Woods | child, Keaton paid | ST-204 |
| trade-child-spooky-sold | Spooky Mask sold | boy in the Graveyard, day | child, Skull paid | ST-204 |
| trade-child-bunny-sold | Bunny Hood sold | running man in Hyrule Field | child, Spooky paid | ST-204 |
| trade-child-mask-of-truth | Mask of Truth | Happy Mask Shop, after all four sales | child, Bunny paid | ST-204 |

### Adult trading sequence (11)

| coverage id | Where | Method | Earliest gate | Evidence |
| --- | --- | --- | --- | --- |
| trade-adult-pocket-egg | Pocket Egg | Anju (adult) | adult | ST-200 |
| trade-adult-pocket-cucco | Pocket Cucco | hatch the egg, wake Talon in Kakariko | adult | ST-200 |
| trade-adult-cojiro | Cojiro | Anju, once the Cucco has woken Talon | adult | ST-200 |
| trade-adult-odd-mushroom | Odd Mushroom | the boy in the Lost Woods | adult | ST-200 |
| trade-adult-odd-potion | Odd Potion | Granny's shop in Kakariko (timed) | adult | ST-200, ST-201 |
| trade-adult-poachers-saw | Poacher's Saw | the girl in the Lost Woods | adult | ST-200 |
| trade-adult-broken-sword | Broken Goron's Sword | carpenter boss in Gerudo Valley | adult, valley crossed | ST-200, ST-202 |
| trade-adult-prescription | Prescription | Biggoron on the summit | adult | ST-200 |
| trade-adult-eyeball-frog | Eyeball Frog | King Zora, thawed (timed) | adult, King Zora thawed | ST-200, ST-201 |
| trade-adult-eyedrops | World's Finest Eyedrops | Lake Hylia scientist (timed) | adult | ST-200, ST-201 |
| trade-adult-claim-check | Claim Check | Biggoron | adult | ST-200 |

### Big Poes (10)

| coverage id | Where | Method | Earliest gate | Evidence |
| --- | --- | --- | --- | --- |
| big-poe-near-castle | Big Poe: south of the castle drawbridge path | ride Epona, two arrows, bottle the soul, sell at the ghost shop | adult, Epona, Bow, empty bottle | ST-210, ST-211; D01 HF Big Poe near Castle (spot pairing inferred) |
| big-poe-near-kakariko | Big Poe: by the Kakariko stairs near the water | ride Epona, two arrows, bottle the soul, sell at the ghost shop | adult, Epona, Bow, empty bottle | ST-210, ST-211; D01 HF Big Poe near Kakariko (spot pairing inferred) |
| big-poe-central-wall | Big Poe: corner of the long stone wall | ride Epona, two arrows, bottle the soul, sell at the ghost shop | adult, Epona, Bow, empty bottle | ST-210, ST-211; D01 HF Big Poe near central wall (spot pairing inferred) |
| big-poe-near-ranch | Big Poe: tree at the Lon Lon Ranch entrance | ride Epona, two arrows, bottle the soul, sell at the ghost shop | adult, Epona, Bow, empty bottle | ST-210, ST-211; D01 HF Big Poe near Ranch (spot pairing inferred) |
| big-poe-silver-boulder | Big Poe: south of Lon Lon before the fence (silver boulder) | ride Epona, two arrows, bottle the soul, sell at the ghost shop | adult, Epona, Bow, empty bottle | ST-210, ST-211; D01 HF Big Poe near silver boulder (spot pairing inferred) |
| big-poe-gv-road | Big Poe: crossroads by the Gerudo Valley entrance | ride Epona, two arrows, bottle the soul, sell at the ghost shop | adult, Epona, Bow, empty bottle | ST-210, ST-211; D01 HF Big Poe near GV along road (spot pairing inferred) |
| big-poe-gv-tree | Big Poe: bush by the tree near the Gerudo Valley entrance | ride Epona, two arrows, bottle the soul, sell at the ghost shop | adult, Epona, Bow, empty bottle | ST-210, ST-211; D01 HF Big Poe near GV and tree (spot pairing inferred) |
| big-poe-southeast-bush | Big Poe: bush circle near the southern woods | ride Epona, two arrows, bottle the soul, sell at the ghost shop | adult, Epona, Bow, empty bottle | ST-210, ST-211; D01 HF Big Poe near south-east bush (spot pairing inferred) |
| big-poe-southeast-grass | Big Poe: tree or grass in the southern woods | ride Epona, two arrows, bottle the soul, sell at the ghost shop | adult, Epona, Bow, empty bottle | ST-210, ST-211; D01 HF Big Poe near south-east grass (spot pairing inferred) |
| big-poe-northwest-river | Big Poe: bushes west of Castle Town by the river | ride Epona, two arrows, bottle the soul, sell at the ghost shop | adult, Epona, Bow, empty bottle | ST-210, ST-211; D01 HF Big Poe near north-west river (spot pairing inferred) |

### Boss Challenge (9)

| coverage id | Where | Method | Earliest gate | Evidence |
| --- | --- | --- | --- | --- |
| boss-challenge-gohma | Boss Challenge (Master Quest): Queen Gohma | Link's bed, Relive a Battle | Forest Temple done and Sheik's scene; Queen Gohma beaten on this file | ST-240; MQ-006; S003 boss-challenge |
| boss-challenge-king-dodongo | Boss Challenge (Master Quest): King Dodongo | Link's bed, Relive a Battle | Forest Temple done and Sheik's scene; King Dodongo beaten on this file | ST-240; MQ-006; S003 boss-challenge |
| boss-challenge-barinade | Boss Challenge (Master Quest): Barinade | Link's bed, Relive a Battle | Forest Temple done and Sheik's scene; Barinade beaten on this file | ST-240; MQ-006; S003 boss-challenge |
| boss-challenge-phantom-ganon | Boss Challenge (Master Quest): Phantom Ganon | Link's bed, Relive a Battle | Forest Temple done and Sheik's scene; Phantom Ganon beaten on this file | ST-240; MQ-006; S003 boss-challenge |
| boss-challenge-volvagia | Boss Challenge (Master Quest): Volvagia | Link's bed, Relive a Battle | Forest Temple done and Sheik's scene; Volvagia beaten on this file | ST-240; MQ-006; S003 boss-challenge |
| boss-challenge-morpha | Boss Challenge (Master Quest): Morpha | Link's bed, Relive a Battle | Forest Temple done and Sheik's scene; Morpha beaten on this file | ST-240; MQ-006; S003 boss-challenge |
| boss-challenge-bongo-bongo | Boss Challenge (Master Quest): Bongo Bongo | Link's bed, Relive a Battle | Forest Temple done and Sheik's scene; Bongo Bongo beaten on this file | ST-240; MQ-006; S003 boss-challenge |
| boss-challenge-twinrova | Boss Challenge (Master Quest): Twinrova | Link's bed, Relive a Battle | Forest Temple done and Sheik's scene; Twinrova beaten on this file | ST-240; MQ-006; S003 boss-challenge |
| boss-challenge-gauntlet | Boss Challenge (Master Quest): Boss Gauntlet | Link's bed; all eight in a row on 3 hearts, no healing | Spirit and Shadow Temples done; all eight beaten in Boss Challenge (EG-036) | ST-240; MQ-007; S003 boss-challenge; S001 3DS_Version_Differences |

### Story milestones (3)

| coverage id | Where | Method | Earliest gate | Evidence |
| --- | --- | --- | --- | --- |
| story-epona | Win Epona from Ingo | Lon Lon Ranch races | adult, Epona's Song | ST-103 |
| story-scarecrows-song | Scarecrow's Song set with Bonooru | teach eight notes at Lake Hylia as child, play to Pierre as adult | child then adult | ST-076; MQ-244 |
| story-ganon-defeated | Defeat Ganon (Master Quest) | end of Ganon's Tower | all six medallions | ST-192; MQ-229 |

### Exclusions

| coverage id | Item | Reason |
| --- | --- | --- |
| excl-gossip-stones | Gossip Stones | Not tracked by the game and give no item; the Mask of Truth only reads hints |
| excl-sheikah-stones | Sheikah Stone visions | Not present in Master Quest (MQ-005); never tracked |
| excl-dungeon-chests | Dungeon maps, compasses, keys and minor chests | Not tracked by the game; the dungeon steps open every Master Quest chest anyway (125 placed, DATA-005) |
| excl-giants-knife | Giant's Knife (Medigoron) | Breaks and is replaced by Biggoron's Sword in the same slot; buying it adds nothing to the file |
| excl-minigame-extras | Records and repeat prizes | Fishing records and the Hylian Loach, the Running Man race, the Lon Lon obstacle course cow, repeat Bombchu Bowling and 100-token rupees: no tracked item |
| excl-borrowed-masks | Goron, Zora and Gerudo Masks | Borrowed from the Happy Mask Shop after the Mask of Truth; never owned, nothing tracked |
| excl-normal-quest-file | Normal-quest collectibles | The 100% is done on the Master Quest file; the normal-quest file is a main-path clear and nothing carries over (MQ-001) |

## Open questions

- **Q-01** *(the R01 pastes don't describe it; still confirm while playing)* Does the 3DS Quest Status screen show the Gold Skulltula token count (as on N64), and does any screen show a heart-piece or completion count? No captured source describes it; confirm while playing or from `romfs/menu`.
- **Q-02** Wall-Skulltula night flag: params bit 13 is read as "night only" from a perfect correlation with the written sources (CV-011). Confirm from the decomp's `EnSw` or while playing; it only matters for tokens where the sources disagree (C-01 to C-03).
- **Q-03** Gerudo's Fortress child-day freestanding heart piece (CV-015): reachable or not?
- **Q-04** Room pairings marked "inferred" (Deku basement, Dodongo scrub vs Song of Time room, Forest courtyards, Fire maze centre, Water hallway vs storeroom, Well basement vs coffin room, Shadow wind-hint room) need a check against the decoded positions when the MQ steps are written.
- **Q-05** *(settled 2026-12-24: the menu records each boss's wins and best time, EG-034; the Gauntlet opens once every boss is beaten in Boss Challenge after Shadow and Spirit, EG-036)* Boss Challenge: is a clear recorded per boss on the file (so the player can tick from the menu), and is the Gauntlet's unlock "all eight beaten in Boss Challenge" (S003) or "all eight beaten in the story" (S001)? (C-11)
- **Q-06** Nut capacity tiers (CV-024): which giver is the 30 and which the 40 on 3DS; irrelevant to coverage, relevant to step text.
- **Q-07** Bombchu Bowling: the Bomb Bag prize appears only after the 30 bag (C-10), single-source implication.
- **Q-08** The decoded data is Rev 0; the play copy for ReFramed is Rev 1 (DATA-009). Coverage counts assume the revisions share scene data; re-run the validators on a Rev 1 copy if one is decrypted.
