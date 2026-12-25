# Stages: The Wind Waker HD (Wii U, USA), segment by segment

Original summary, Stage 2, 2026-12-24, stages agent. Written from the private library (`research/source-notes/cap/`, plus the extraction notes `source-notes/extract-prima.md` and `extract-zc.md`). Source entries are in `source-notes/manifest-stages.md` (merged into `source-manifest.md` by the main session). Claim IDs `ST-nnn` are permanent: add at the end of a band, never renumber. The main session validates locations against the decoded game data (`data.md`, D01–D19); where a claim conflicts with data, data wins.

## Conventions

| ID | Source | Platform coverage | Role |
|---|---|---|---|
| S001 | Prima Games, official *The Wind Waker HD* eGuide (walkthrough, Islands of the Great Sea, Legendary Checklist) | **Wii U HD only** | complete HD walkthrough #1 |
| S002 | Zelda Central, *The Wind Waker* 100% walkthrough and reference pages | GameCube and Wii U HD, differences marked | complete walkthrough #2 |
| S003 | Gamer Guides, *The Wind Waker* guide (59 pages) | GameCube text, HD screenshots, an HD differences page and an HD shard table | story cross-check |
| S004 | Zelda Xtreme, *The Wind Waker HD* section (What's New, Heart Pieces, Triforce Shards, Bottles, Items, Big Octos, Bosses) | Wii U HD | HD-change and list cross-check |

- **Independence.** S001 and S002 are the two complete walkthroughs. They use different numbering (Piece of Heart order, shard numbers) and different room descriptions, so neither copies the other. S002 is a recent rewrite with visible slips (doubtful-statement list in `extract-zc.md`), so where S001 and S002 disagree and S004 sides with one, that pair wins; otherwise the item goes to the data check. S003 is a GameCube guide with HD notes; it covers the story only (no side-quest or collectible chapters). S004 is a short HD reference, not a walkthrough.
- **Blocked:** Zelda Dungeon (walkthrough, HD charts post) returns 403 to curl and a bot check in the built-in browser; GameSpot 403; IGN's old WW wiki URL 404. Not needed once S001 and S002 were captured.
- Locators: `[S001 page-stem > heading]` (page stems are capture file names in `cap/prima/txt/`), `[S002 page-stem]` (`cap/zc/txt/`), `[S003 page-stem]`, `[S004 page]`.
- **M** = needed to finish the story, **O** = optional (100%).
- Numbers: `PoH` uses **S001's** numbering (its Legendary Checklist table); S002's number is given in brackets where it matters (`S002 #n`). `TC` = Treasure Chart number (the game's own chart number, shared by all sources). `TrC` = Triforce Chart (HD numbering 1–3). Triforce Shards are named by place, because every source numbers them differently (C-15).
- Sectors are the Sea Chart's letter-number squares (A–G across, 1–7 down), e.g. Windfall D2.

## Main path at a glance

- **ST-001 (M) Order.** Outset Island (prologue) → pirate ship → Forsaken Fortress, visit 1 → Windfall Island → Dragon Roost Island and Dragon Roost Cavern (Din's Pearl) → Forest Haven and the Forbidden Woods (Farore's Pearl) → Greatfish Isle → Windfall at night (Bombs from the pirates) → Outset (Jabun, Nayru's Pearl) → the three Triangle Islands → Tower of the Gods → Hyrule (Master Sword) → Forsaken Fortress, visit 2 (Skull Hammer, Aryll) → Mother & Child Isles (Fire and Ice Arrows) → Fire Mountain (Power Bracelets) and Ice Ring Isle (Iron Boots) → Headstone Island, Dragon Roost (Medli) and the Earth Temple → Gale Isle, Forest Haven (Makar) and the Wind Temple → Triforce of Courage (8 shards) → Tower of the Gods → Hyrule → Ganon's Tower. [S001 walkthrough page order; S002 walkthrough page order; S003 toc]
- **ST-002 (M) Story-forced items, in order.** Hero's Clothes, Telescope, Hero's Sword, Hero's Shield, Spoils Bag (ST-013), Pirate's Charm, Sail, Wind Waker, Wind's Requiem, Delivery Bag, Empty Bottle (Medli), Grappling Hook, Din's Pearl, Deku Leaf (and magic), Boomerang, Farore's Pearl, Bombs, Nayru's Pearl, Command Melody, Hero's Bow, Master Sword, Ballad of Gales, Skull Hammer, Fire and Ice Arrows, Power Bracelets, Iron Boots, Earth God's Lyric, Mirror Shield, Wind God's Aria, Hookshot, 8 Triforce Shards, Light Arrows. [S001 legendary-checklist__quest-items; S002 100-completion-checklist > IV]
- **ST-003 Saving.** Saves are made from the pause menu anywhere; reloading puts Link at the island or dungeon entrance he last entered (S001 how-to-play__game-file-management). Ganon's Tower and Puppet Ganon figurine tricks rely on that (MI-030).
- **ST-004 HD-specific changes that touch where/when** (detail in coverage.md CV-090 to CV-099): Swift Sail at the Windfall auction; Picto Box holds 12; Deluxe Picto Box without the Forest Firefly; Tingle Bottle instead of the Tingle Tuner; only 3 Triforce Charts, 5 shards in former chart chests; Treasure Charts 42–46 new; Hero's Charm at the Savage Labyrinth bottom; the labyrinth's Piece of Heart moved to TC 46; Mrs. Marie's 40 pendants give TC 45; starting wallet 500; Forest Water lasts 30 minutes; Knuckle via the five Tingle Statues. [S004 hd-whats-new; S003 differences page; S002 100-completion-checklist > HD notes]

## 1. Outset Island, prologue (B7)

- **ST-010 (M)** Hero's Clothes from Grandma, Telescope from Aryll on the lookout, Hero's Sword from Orca (sword tutorial; Sturgeon teaches targeting upstairs). Forest of Fairies: Bokoblins, free Tetra; Aryll is taken. Hero's Shield from Grandma at home. [S001 humble-beginnings__outset-island-b7, __forest-of-fairies; S002 walkthrough__prologue-outset-island]
- **ST-011 (O) Prologue-only rupee errands.** Herd the three pigs into Abe and Rose's pen (rupees each; S001 says Red Rupee each, S002 says 20 each — Red is 20, so they agree). S001's island page says this exists only in the earliest stage (MI-001). Chest under Link's porch (Orange Rupee, 100); chest reached by crawling under a bed in the house facing the lookout (Red Rupee, S001 only). [S001 humble-beginnings__forest-of-fairies > Three Little Pigs, Secret Stash; S002 prologue]
- **ST-012 (O)** Beedle's Shop Ship off Outset: Bait Bag 20 Rupees (needed for Fishmen), All-Purpose Bait 30, Hyoi Pear 10 (HD prices; bait was 10 on GC per S004). [S001 __forest-of-fairies > Bait Boat; S002 prologue; S004 hd-whats-new > Prices]
- **ST-013 (M)** Pirate ship: Niko's timed rope course gives the **Spoils Bag** (chest); Tetra gives the Pirate's Charm. [S001 the-hunt-for-aryll__pirate-ship; S002 prologue]

## 2. Forsaken Fortress, visit 1 (A1)

- **ST-020 (M)** Stealth without a sword: hide in barrels, knock out the three searchlights; being spotted sends Link to the jail cell (exit via the pot and crawlspace). Recover the sword at the top; Helmaroc King throws Link out to sea. [S001 the-hunt-for-aryll__forsaken-fortress-a1; S002 walkthrough__forsaken-fortress-first-visit]
- **ST-021 (O) PoH 1** (S002 #1): in the room below the lantern/cell room (drop down instead of swinging), move barrels, press the hidden floor switch, chest in the cell. S001 says it can be taken on either visit. [S001 ff-a1 > Heart Piece Opportunity; S002 ff-first-visit; S004 hd-heart-pieces]
- **ST-022 (O) Other chests:** Dungeon Map (2F, lantern room), Compass (behind barrels at the end of the hall), Yellow Rupee (northern room, bottom bunk; S001 only). First Joy Pendant drops here once the Spoils Bag is held. [S001 ff-a1; S002 ff-first-visit]

## 3. Windfall Island, first visit (D2)

- **ST-030 (M)** King of Red Lions. Free Tingle from the jail (pots hide a floor switch): in HD he gives the **Tingle Bottle** and **Tingle's Chart** (S001); S002 says HD gives the bottle "instead" of the Tuner and is unclear about the chart (C-28). Buy the **Sail** from Zunari, 80 Rupees. [S001 the-waker-of-winds__windfall-island-d2 > Tingle's Prison Break; S002 walkthrough__windfall-island]
- **ST-031 (O) Picto Box:** chest at the end of the crawlspace maze behind the crate in Tingle's cell. Holds 12 pictures in HD (3 on GC). [S001 same > Tingle; S002 windfall-island; S004 hd-whats-new]
- **ST-032 (O) Killer Bees** (via Mrs. Marie, talk twice): find Ivan (tree by the town arch, roll into it), Jan (bush beyond the left arch of the school), Jun-Roberto (behind the hilltop gravestone), Jin (behind the Bomb Shop, sidle). **PoH 2** (S002 #3). S001 says Ivan hands it over, S002 says Mrs. Marie (C-01). Mrs. Marie then gives 50 Rupees. A Joy Pendant sits in the tree right of the Bomb Shop (roll); giving it to Mrs. Marie starts her pendant count. [S001 windfall-island-d2 > Tourist Attractions; S002 windfall-island; S001 legendary-checklist__pieces-of-heart]
- **ST-033 (O) Squid-Hunt** (Salvatore, 10 Rupees, 24 shots, three squid): 1st win **PoH 3** (S002 #2); 2nd win **TC 7**; a win under the record (19 or fewer shots) **TC 23**; later wins rupees. [S001 windfall-island-d2 table rows 14–15; S002 windfall-island, battleship-game; C-03]
- **ST-034 (O) Lenzo's three assignments** (needs Picto Box): Garrickson posting a letter, Gossack startled in the café, Linda and Anton looking at each other → **Deluxe Picto Box** at once in HD (no Forest Firefly; S004, S002). S002 says Lenzo also gives a Joy Pendant here; S001 says he gives one later for a Forest Firefly (ST-062). [S001 windfall-island-d2 > Lenzo's Apprentice; S002 windfall-island; S004 hd-whats-new]
- **ST-035 (O)** Auction House 2F: climb the railing, drop to the stage chest (Red Rupee; S001 only). [S001 windfall-island-d2]

## 4. Dragon Roost Island and Dragon Roost Cavern (F2)

- **ST-040 (M)** On arrival the King gives the **Wind Waker**; the **Wind's Requiem** is on the Wind Shrine tablet (Zephos appears and warns of Cyclos). Quill gives the **Delivery Bag**; Medli gives the **Father's Letter** for Komali. [S001 the-waker-of-winds__dragon-roost-island-f2, __rito-aerie; S002 dragon-roost-island-cavern]
- **ST-041 (M) Empty Bottle 1:** carry and throw Medli to the far ledge in the gorge; fill it at the spring to water the Bomb Flowers. [S001 rito-aerie; S002 dragon-roost; S004 hd-bottles]
- **ST-042 (O)** Mail-sorting with Koboli: tiers at 10/20/25 letters; 25 starts the Baito chain (ST-055). [S001 rito-aerie; S002 dragon-roost]
- **ST-043 (O) Kogoli photo window** opens here (MI-010). [S001 rito-aerie > Nintendo Gallery Notice; S002 great-sea-sidequest-adventure]
- **ST-044 (M) Dragon Roost Cavern.** Item: **Grappling Hook** from Medli after the Moblin mini-boss (not a chest). Boss **Gohma** (hook Valoo's tail three times, then hook the eye) → Heart Container 1 → **Din's Pearl** from Komali. Warp pots green/blue/yellow. [S001 dins-pearl…__dragon-roost-cavern-f2; S002 dragon-roost-island-cavern]
- **ST-045 (O) DRC chests:** Small Key ×3 + one key in a Kargaroc nest (not a chest); Map (1F lava room); Compass (2F block room); 2 Joy Pendants (dark Keese room; rope-bridge chest); Big Key (flame-ring chest, curled Magtail on the switch); Knight's Crest and Yellow Rupee by the boss stairs; **TC 11** and **TC 39** (room assignment disputed, C-24: S001 puts TC 39 across a 1F gap needing the hook and TC 11 behind a lit torch on 2F; S002 and S004 put TC 11 across the 1F gap with the hook and TC 39 in the 2F torch/ambush room). **Tingle Statue (Dragon)**: bomb the recessed empty ledge beside the path to the Big Key (S002 only). [S001 dragon-roost-cavern-f2; S002 dragon-roost-island-cavern, tingleceiver-statues; S004 hd-heart-pieces table]

## 5. First open sea (before the Forbidden Woods)

- **ST-050 (O)** Fishman east of Dragon Roost: All-Purpose Bait charts a square; HD saves each Fishman's tip on the Sea Chart and Fishmen no longer move after feeding (S004). The King keeps Link heading to Forest Haven but other squares are open. [S001 dragon-roost-cavern-f2 > A Good Ol'-Fashioned Cartographer; S004 hd-whats-new > Sailing]
- **ST-051 (O) PoH 4** (S002 #4): Pawprint Isle (E2), crawl into the dome, Secret Cave, Red ChuChus, chest. Boulders inside hide a Joy Pendant and rupees (bombs later). [S001 dragon-roost-cavern-f2 > Jelly Dome; S002 dragon-roost]
- **ST-052 (O) TC 34:** from the Salvage Corp. on first meeting (their boat roams; seen near E2, F4, A3). [S001 dragon-roost-cavern-f2 > Salvage Corp.; S002 dragon-roost]
- **ST-053 (O) Empty Bottle 2:** Bomb Island (F5) submarine, clear the enemies. [S001 legendary-checklist__submarines; S002 submarines; S004 hd-bottles]
- **ST-054 (O)** Beedle's Chart comes by mail later (after Bombs per S002; S001 lists it with the pirate-bomb visit). [S001 the-spirit-of-water…__windfall-island-d2; S002 special-charts]
- **ST-055 (O) PoH 5** (S002 #22): sort 25 letters for Koboli, then for Baito; mail Baito's note; his mother's letter carries the piece. [S001 legendary-checklist__pieces-of-heart; S002 heart-piece-locations]

## 6. Forest Haven and the Forbidden Woods (F6)

- **ST-060 (M)** Roll into the Deku Tree to drop the ChuChus; **Deku Leaf** on the high branch via Baba Buds (gives the Magic Meter). Glide to the Forbidden Woods from the islet with the updraft. [S001 somethings-amiss…__forest-haven-f6-a; S002 forest-haven-forbidden-woods]
- **ST-061 (M) Forbidden Woods.** Item: **Boomerang** (chest after the Mothula mini-boss). Boss **Kalle Demos** (Boomerang the ceiling vines; HD: the Boomerang no longer hits the core on its way back, S004) → Heart Container 2 → Makar freed → **Farore's Pearl**. [S001 __forbidden-woods-f6; S002 forest-haven-forbidden-woods; S004 hd-whats-new > Bosses]
- **ST-062 (O) FW chests:** Map, Compass, Small Key, Big Key (inside the big stump, five switches in one throw), Knight's Crest (vine-covered chest), Red and Yellow Rupees, 3–4 Joy Pendants, **TC 1** and **TC 15** (room assignment disputed, C-23: S001 puts TC 1 in the basement behind a bombed board and TC 15 high in the first room; S002 and S004 put TC 15 in an optional basement room and TC 1 on a central-chamber ledge behind Boomerang vines). **Tingle Statue (Forbidden):** basement TC 15 room, lower grassy ledge right of the doorway (S002 only). [S001 __forbidden-woods-f6; S002 forest-haven-forbidden-woods, tingleceiver-statues; S004 hd-heart-pieces table]
- **ST-063 (O) After the Woods:** the eight Koroks leave to plant trees (they move to G6, C6, B4, A5, E5, E3, B2, B1 — figurine subjects, ST-131). Forest Firefly in a bottle → Lenzo gives a Joy Pendant in HD (S001, S004). **TC 3**: chest on an islet glided to from Forest Haven's highest ledge (S001; S002's walkthrough says from the Woods entrance — C-26). Nintendo Gallery hatch: Hyoi Pear seagull into the switch on Forest Haven's side; needs the Deluxe Picto Box to use. Hollo's shop opens (4 Boko Baba Seeds → Blue Potion). [S001 __forest-haven-f6-b; S002 post-forbidden-woods-exploration; S004 hd-whats-new]
- **ST-064 (O) PoH 7** (S002 #5): any postbox after the Woods — letter from the Rito Chieftain. [S001 pieces-of-heart; S002 post-forbidden-woods]

## 7. Optional sweep after the Woods (S001 "Conquering" detours; S002 post-forbidden-woods and great-sea-sidequest pages)

Everything here is optional and reachable with Deku Leaf, Boomerang, Grappling Hook (no Bombs yet unless noted).

- **ST-070 (O)** Boating Course (F7): glide to the small isle, Secret Cave, Boomerang three switches → **Submarine Chart**. Five-Star Isles (G7) submarine → **PoH 6**. Angular Isles (E7) block stack → **PoH 8**; TC 15 salvage there → **PoH 9**. [S001 the-spirit-of-water…__introduction; S002 post-forbidden-woods]
- **ST-071 (O) Two-Eye Reef (D7) Big Octo** (4 eyes, Boomerang) → its fountain: Great Fairy, **double Magic Meter**. Needed for the Bird-Man contest. [S001 __introduction; S002 post-forbidden-woods; S001 legendary-checklist__great-fairies]
- **ST-072 (O)** Flight Control Platform (G2) Bird-Man contest (10 Rupees, needs double magic) → **PoH 10**. [S001 __introduction; S002 great-sea-sidequest]
- **ST-073 (O)** Seven-Star Isles (F1) Big Octo (12 eyes) → **PoH 11**; Crescent Moon (E1): island chest **TC 10**, submarine **TC 9**, TC 11 salvage → **PoH 12**. Tingle Island (C3) Big Octo → **PoH 16**. [S001 __introduction; S002 great-sea-sidequest]
- **ST-074 (O) Windfall, second visit** (S001 places it here; S002 after Bombs): **Song of Passing** from Tott (needs the Wind Waker); **auction** (nightly; ST-120); Kamo full-moon picture → **TC 31**; Minenco picture → **TC 33**; Lenzo's balcony via windmill gondola / Deku Leaf → **TC 29** plus a second chest (Purple Rupee per S001; Joy Pendant in HD per S002 — C-08); picture of Lenzo and Minenco talking, shown to Pompie and Vera → **TC 24**; Linda's picture to Anton, a day passes, café → **PoH 14** (S002 #18); Dampa's Piggy-Sitting (3 Skull Necklaces, pen his pigs in time) → **TC 42** (HD-only chart). [S001 __introduction; S002 great-sea-sidequest; S004 hd-triforce-shards > new charts]
- **ST-075 (O)** Northern Fairy Island (C1): Great Fairy (wallet, needs Bombs); submarine → **TC 22**. Spectacle Island (C2) cannon game (50 Rupees): 1st win **PoH 15**, 2nd win **TC 17**. [S001 __introduction; S002 great-sea-sidequest]

## 8. Greatfish Isle, pirates' Bombs, Outset and Jabun

- **ST-080 (M)** Greatfish Isle (B4) is wrecked; Quill says Jabun went to Outset. **PoH 17** (S002 #12): glide from the corkscrew spire to the cliff-alcove chest. [S001 the-spirit-of-water…__greatfish-isle-b4; S002 greatfish-isle-nayrus-pearl]
- **ST-081 (M)** Windfall at night: climb into the Bomb Shop, overhear the pirates' password (random per file; the King repeats it), Niko's second rope course → **Bombs** (bag of 30). S001 says Windfall's side quests are closed during this visit (MI-005). [S001 __windfall-island-d2; S002 greatfish-isle-nayrus-pearl]
- **ST-082 (O)** On the way: Stone Watcher (C5) lookout platform cannons → **PoH 18** (S002 #15); Six-Eye Reef (D4) submarine → **PoH 23** (S002 #13). [S001 __windfall-island-d2 detour, __northern-triangle-island-d3; S002 greatfish-isle, great-sea-sidequest]
- **ST-083 (M)** Outset: a Fairy or Red Potion cures Grandma → **Elixir Soup** (two servings; refills into an empty bottle). Cannon the stone slab off Jabun's cave (whirlpool) → **Nayru's Pearl**. [S001 __outset-island-b7; S002 greatfish-isle]
- **ST-084 (O) Outset extras:** Forest of Fairies (glide across the broken bridge, bomb the boulder) → Great Fairy, wallet upgrade. **Orca's training**: 100 hits Purple Rupee, 300 Orange, 500 **PoH 19** (S002 #14), 1,000 a Silver Rupee (S001; S002 treats 999 as the cap — C-10). [S001 __outset-island-b7; S002 greatfish-isle]
- **ST-085 (O) Detours with Bombs/Hyoi Pears:** Headstone (C7) seagull → **PoH 20**, submarine → **TC 14**; Horseshoe (A7) Deku Nut golf cave → **TC 8**, pillar chest → **TC 28**; Diamond Steppe (A6) TC 23 salvage → **PoH 21**; Needle Rock (A5) seagull switch drops the fire ring → **PoH 22**; Bomb Island (F5) cave (curled Magtails on switches) → **PoH 24**; Star Island (B1) bomb the boulder, cave → **PoH 27**. [S001 __outset-island-b7, __northern-triangle-island-d3, return-to-the-forsaken-fortress…; S002 post-forbidden-woods, great-sea-sidequest]

## 9. Triangle Islands and Tower of the Gods (D3, D5, F4, E4)

- **ST-090 (M)** Place the pearls: Din's at Northern Triangle (D3), Farore's at Eastern (F4), Nayru's at Southern (D5). Tower of the Gods rises at E4. Cyclos's cyclone patrols here but can't be beaten without the Bow. [S001 the-spirit-of-water… triangle pages; S002 tower-of-the-gods]
- **ST-091 (M) Tower of the Gods.** **Command Melody** (2F tablet); **Hero's Bow** (chest after the Darknut mini-boss, 2F). Boss **Gohdan** (arrows into hand and head eyes, bomb the mouth) → Heart Container 3. Ring the bell (Grappling Hook) → portal to Hyrule. [S001 the-heros-test…__tower-of-the-gods-e5; S002 tower-of-the-gods]
- **ST-092 (O) ToTG chests:** Map (1F, bomb a cracked wall), Compass (1F NW, Red Bubble), 2 Small Keys, Big Key (3F, statues on switches), 3–4 Joy Pendants, **TC 6** (Compass room, shoot the eye plate after getting the Bow), **TC 30** (2F scale room, bomb the cracked west wall, Wind's Requiem on the crest, Armos Knights). **Tingle Statue (Goddess):** the stationary platform in the moving-platform shaft (S002 only). [S001 tower-of-the-gods-e5; S002 tower-of-the-gods, tingleceiver-statues; S004 hd-heart-pieces table]
- **ST-093 (M) Hyrule:** push the three blocks into the Triforce floor → **Master Sword**; time resumes (Moblins, Darknuts; Knight's Crests and Skull Necklaces to farm). [S001 the-castle-frozen-in-time; S002 hyrule-castle]

## 10. Between Hyrule and the Fortress

- **ST-100 (M) Cyclos:** three arrows into the cyclone → **Ballad of Gales** (warp song; 9 cyclone warp points per S002). Photograph Cyclos first (MI-012). [S001 return-to-the-forsaken-fortress…__northern-triangle-island; S002 post-hyrule-castle-exploration, songs]
- **ST-101 (O)** Eastern Fairy (E3) and Southern Fairy (D6) Great Fairies: bomb bag 60 then 99 (order doesn't matter). Rock Spire Isle (B3): platform cannons, bombed cave → **TC 37**, two Warships sunk → **PoH 26** (one wreck; the other gives rupees), **Beedle's special shop ship** (Bottle 500, **PoH 25** 950, **TC 4** 900; availability C-29). Mother & Child (B2) merchant. Star Island (B1) TC 7 salvage. [S001 return-to-the-forsaken-fortress…__forsaken-fortress-a1 (detours); S002 great-sea-sidequest, post-hyrule]
- **ST-102 (O)** Seven-Star platforms (Wizzrobes) → **TC 16**; Flight Control submarine → **Platform Chart**; Pawprint TC 30 salvage → **PoH 36**. [S001 restoring-evils-bane… ; S002 post-hyrule-castle-exploration]

## 11. Forsaken Fortress, visit 2 (A1)

- **ST-110 (M)** Blast the gate with the boat cannon. Mini-boss **Phantom Ganon** (reflect his orbs) → chest: **Skull Hammer**. Searchlights again. Aryll, Mila and Maggie freed. Boss **Helmaroc King** (race up the tower; Skull Hammer the mask, then the head) → Heart Container 4. Ganondorf; Valoo; Tetra revealed as Zelda in Hyrule. [S001 return-to-the-forsaken-fortress…__forsaken-fortress-a1; S002 forsaken-fortress-second-visit]
- **ST-111 (O) Photo windows here:** Helmaroc King during the fight (MI-013); Phantom Ganon (also later in Ganon's Tower, MI-019); Tetra while she follows Link in Hyrule (MI-014). [S001 ff-a1; S002 forsaken-fortress-second-visit, figurine-collection]
- **ST-112 (O)** After the visit, reefs (warships and wall cannons) carry enemies: Six-Eye → TC 26, Cyclops → TC 21, Two-Eye → TC 13, Three-Eye → TC 32, Four-Eye → TC 19, Five-Eye → TC 41 (S001 says reefs only gain enemies after Aryll's rescue; S002 says FF2 needed). [S001 islands-of-the-great-sea reef pages; S002 reef-special-charts-and-windfall-side-quests]

## 12. Sages: Fire and Ice Arrows, Power Bracelets, Iron Boots

- **ST-120 (O, but routed early) Windfall auction** (nightly, one item per night, random order): **Swift Sail** (HD), **PoH 13** (S002 #28), **TC 18**, **TC 38**, a Joy Pendant. Timing of first availability is disputed (C-06). [S001 the-spirit-of-water…__introduction; S002 great-sea-sidequest, 100-completion-checklist > VIII; S004 hd-whats-new]
- **ST-121 (M)** Ballad of Gales to Mother & Child Isles (B2): the Queen of Fairies gives **Fire and Ice Arrows**. [S001 restoring-evils-bane…__introduction; S002 reef-special-charts…]
- **ST-122 (O) Windfall, post-Fortress side quests:** north wind, windmill switch, then at night a Fire Arrow into the lighthouse lamp from a gondola → **PoH 28** from Kreeb (S001, S002; S004 says the windmill turning is enough — C-02) and a translucent chest on the islet SW of the Bomb Shop → **PoH 29**. Mila at night, tail her to Zunari's safe → **Empty Bottle 4**. Maggie's letter → postman → Moblin's Letter → Maggie → **PoH 30**. Maggie's father, 20 Skull Necklaces → **TC 2**. Doc Bandham: 15 Blue Chu Jelly → Blue Potion on sale. Mrs. Marie: 20 more pendants → **Cabana Deed**; 20 beyond that → **TC 45** (C-04). Tingle's letter → **IN-credible Chart** (C-28). [S001 restoring-evils-bane…__introduction; S002 reef-special-charts…; S004 hd-heart-pieces]
- **ST-123 (M) Fire Mountain (F3):** Ice Arrow freezes it for 5 minutes; cave chest → **Power Bracelets**. **Ice Ring Isle (E6):** Fire Arrow into the dragon's mouth (5 minutes); frozen chest outside → **TC 36**; cave chest → **Iron Boots**; a second cave behind the wind (Iron Boots) → Orange Rupee. [S001 restoring-evils-bane… ; __ice-ring-isle-e6; S002 fire-mountain-ice-ring-isle]
- **ST-124 (O)** Western Fairy (A3) and Thorned Fairy (G4) Great Fairies (Skull Hammer pegs): quiver 60 then 99. Outset pig (Power Bracelets + All-Purpose Bait on dark soil) → **PoH 37** (S002 #41). Orca + 10 Knight's Crests → **Hurricane Spin**. Private Oasis (E5) with the deed: cabana sliding puzzles (16; 50 Rupees each, +200 for all) and the basement → **Triforce Shard (Private Oasis)**. [S001 restoring-evils-bane…; S002 reef…, triforce-shard-quest, 100-completion-checklist > VIII]

## 13. Earth Temple (C7) and Wind Temple (D1)

- **ST-130 (M)** Headstone Island: lift the stone (Power Bracelets), Laruto's tablet → **Earth God's Lyric**; play it for Medli at Dragon Roost (closes the Kogoli window per S002, MI-010), bring her back. [S001 restoring-evils-bane…__headstone-island-c7-a, __dragon-roost-island-f2, __headstone-island-c7-b; S002 earth-temple]
- **ST-131 (M) Earth Temple.** Item **Mirror Shield** (chest after Stalfos). Boss **Jalhalla** (shine light, throw into spikes, kill the small Poes) → Heart Container 5; Master Sword half-powered. HD: Medli follows through doors (S004). [S001 __earth-temple-c7; S002 earth-temple; S004 hd-whats-new]
- **ST-132 (O) ET chests:** Map (invisible, reveal with Medli's light), Compass, 3 Small Keys (one in a coffin, not a chest), Big Key, Joy Pendants (3–4, incl. translucent chests in the mirror room), Purple and Red Rupees, **TC 12** and **TC 20** (room assignment disputed, C-22: S002 and S004 put TC 20 in the B1 fog room where all Floormasters must die; S001 puts TC 12 there and TC 20 in a B2 side room). **Tingle Statue (Earth):** wooden-bridge room with two Blue Bubbles, glide to the small side room (S002 only). [S001 __earth-temple-c7; S002 earth-temple, tingleceiver-statues; S004 hd-heart-pieces table]
- **ST-133 (M)** Gale Isle: Iron Boots and Skull Hammer open it; Fado's tablet → **Wind God's Aria**; Makar behind the Forest Haven waterfall (Grappling Hook); play the Aria. [S001 the-sword-shines-again…__gale-isled1, __forest-haven-f6; S002 wind-temple]
- **ST-134 (M) Wind Temple.** Item **Hookshot** (chest after the masked red Wizzrobe mini-boss). Boss **Molgera** (Hookshot the tongue; HD: can't hook it during the charge, S004) → Heart Container 6; Master Sword fully powered. [S001 __the-wind-temple-d1; S002 wind-temple]
- **ST-135 (O) WT chests:** Map, Compass, 2 Small Keys, Big Key, Orange Rupee (plant two seeds), 3–4 Joy Pendants (one in Makar's cage), **TC 35** (basement, break all five cracked panels with Iron Boots), **TC 5** (basement room before the boss: pull the wall faces, clear every enemy). **Tingle Statue (Wind):** Makar seed-gate room, floor below, gap between two grassy bases (S002 only). [S001 __the-wind-temple-d1; S002 wind-temple, tingleceiver-statues; S004 hd-heart-pieces]
- **ST-136 (O)** Angular Isles small-isle cave (Mirror Shield on a translucent chest) Silver Rupee; Two-Eye Reef → TC 13. [S001 the-sword-shines-again…__introduction]

## 14. Triforce of Courage (HD)

- **ST-140 (M) Five shards in chests:** Private Oasis cabana basement (Cabana Deed); Savage Labyrinth floor 30 on Outset (Wind's Requiem on the crest; needs Power Bracelets and a glide to the summit); Stone Watcher Island cave (Power Bracelets, four rooms with Darknuts); Overlook Island cave (Hookshot); the Ghost Ship (Ghost Ship Chart from the Diamond Steppe warp-jar cave, Hookshot; board at night at the island the moon phase names). [S001 rebuilding-the-triforce… pages; S002 triforce-shard-quest; S003 wii-u-version-shard-locations; S004 hd-triforce-shards]
- **ST-141 (M) Three charts, deciphered by Tingle (398 Rupees each, 1,194 total):** TrC 1 Islet of Steel (B5; sink the warship, Wind's Requiem on the crest) → shard salvaged near Greatfish (B4); TrC 2 Bird's Peak Rock (G5; seagull onto the nest switches — 5 per S001, 6 per S002, C-18) → shard near Stone Watcher (C5); TrC 3 golden warship near Needle Rock (A5) → shard near Cliff Plateau (G6). [same; S002 100-completion-checklist > III]
- **ST-142 (O) Savage Labyrinth floors 31–50** (Mirror Shield on the statue at 30): floor 50 chest → **Hero's Charm** (HD). Rest floors at 10/20/30/40, no enemy drops. [S001 triforce-shard-2-outset-island-b7; S002 triforce-shard-quest; S004 hd-heart-pieces]
- **ST-143 (O) Clean-up sweep** (S001 the-triforce-of-courage): Withered Trees (needs a bottle of Forest Water, 30 minutes in HD) → **PoH 40**; trading chain → Magic Armor and **PoH 42**; Windfall decorations → **PoH 43** (Sam); Pawprint toe-isle cave (Hookshot) → **TC 46** → Two-Eye Reef → **PoH 44**; Shark Island (C6) switch puzzle cave; Horseshoe platforms → **TC 43**; Star Belt platform → **TC 44**; remaining salvages. [S001 the-triforce-of-courage; S002 the-forest-water-challenge, post-hyrule-castle-exploration]

## 15. Return to Hyrule and Ganon's Tower

- **ST-150 (M)** Eight shards → warp to E4 → Hyrule: Zelda is taken; two Mighty Darknuts (photo window MI-018). [S001 rebuilding-the-triforce…__tower-of-the-gods-e5; S002 ganons-tower]
- **ST-151 (M) Ganon's Tower.** Four rematch rooms with era-limited gear (Gohma, Kalle Demos, Jalhalla, Molgera: boss-photo second chances, MI-017); main hall torch puzzle opens a portal back to the sea (last chance to leave, MI-030); Phantom Ganon maze → chest **Light Arrows**; Puppet Ganon (three forms); Ganondorf on the roof (parry; reflect Zelda's Light Arrows with the Mirror Shield). [S001 ganons-tower-the-final-showdown__ganons-tower; S002 ganons-tower]
- **ST-152 Ending:** credits, then a cleared save for the Second Quest (New Game+): Deluxe Picto Box from the start, Hylian readable, Link's alternative outfit, gallery carries over (S001, S002). Not part of this pack's 100% (coverage.md CV-099). [S001 ganons-tower; S002 ganons-tower]

## Conflicts

| ID | Point | Sources | Status |
|---|---|---|---|
| C-01 | Who hands over the Killer Bees piece | Ivan (S001) vs Mrs. Marie (S002) | Open, cosmetic; reward identical. Data or first play settles |
| C-02 | Kreeb's PoH condition | lighthouse lit with a Fire Arrow (S001, S002) vs windmill/ferris wheel turning (S004) | 2 vs 1: route the Fire Arrow version (it satisfies both). Data check |
| C-03 | Squid-Hunt 2nd-win chart | TC 7 (S001 chart table, S002) vs TC 17 (S001 minigame table) | Resolved: TC 7 (TC 17 is the cannon game's) |
| C-04 | Mrs. Marie's pendant counts | 20 / 40 (S002, S004) vs 21 / 41 (S001) | Resolved as counting convention: S001 includes the first pendant from the tree. Data gives exact thresholds |
| C-05 | Kogoli photo deadline | before Dragon Roost Cavern (S001) vs before awakening Medli / Earth Temple (S002) | Open → data (actor spawn conditions) |
| C-06 | First night the Swift Sail can appear at auction | after the Wind Waker (S004), after Dragon Roost Cavern (S002), S001 first offers it in the post-Woods Windfall visit | Open → data (auction item conditions) |
| C-08 | Lenzo balcony second chest in HD | Purple Rupee (S001) vs Joy Pendant (S002, "HD change") | **Resolved by data: Purple Rupee** (right chest; left chest TC 29). The Joy Pendant is Lenzo's Forest Firefly reward (data.md DATA-008) |
| C-10 | Orca top tier | 1,000 hits Silver Rupee (S001) vs 999 cap, no prize (S002) | Open, not tracked for 100% |
| C-14 | Platform counts | Seven-Star 3 vs 4 (S001 pages), Southern Fairy 3 vs 2 (S002 pages); Star Belt "no condition, minor rewards" (S001 table) vs TC 44 there (S001 chart table, S002, S004) | **Resolved by data:** Seven-Star 3 reward platforms (centre, north, south: Red Rupee, Golden Feather, TC 16); Southern Fairy 2 (north-west TC 40, south-east Skull Necklace); Star Belt chest TC 44 (data.md DATA-008) |
| C-15 | Shard numbering | S001, S002, S003, S004 all differ | Resolved: name shards by place |
| C-17 | When Zunari's trade starts | Town Flower offered at the post-Woods Windfall visit (S001 walkthrough) vs after Helmaroc King (S001 island page) | Open → data |
| C-18 | Bird's Peak switches | 5 (S001) vs 6 (S002) | Open, cosmetic |
| C-22 | Earth Temple TC 12 / TC 20 rooms | swapped between S001 and S002+S004 | **Resolved by data for S002+S004:** TC 20 is in room 11 (upper basement level), TC 12 in room 19 (the deepest level) (DATA-008) |
| C-23 | Forbidden Woods TC 1 / TC 15 rooms | swapped between S001 and S002+S004 | **Resolved by data for S002+S004:** TC 15 is in the basement room 14 (same room as the Forbidden Tingle Statue), TC 1 high up in room 1 (DATA-008) |
| C-24 | Dragon Roost Cavern TC 11 / TC 39 rooms | swapped between S001 and S002+S004 | **Resolved by data for S002+S004:** TC 11 is on the lower floor (room 11), TC 39 on the upper floor (room 6) (DATA-008) |
| C-26 | TC 3 approach | glide from Forest Haven's top (S001, S002 treasure-maps) vs from the Woods entrance (S002 walkthrough) | 2 vs 1 → top of Forest Haven |
| C-28 | Tingle's Chart and the IN-credible Chart in HD | S001: Tingle gives Tingle Bottle and Tingle's Chart; IN-credible Chart arrives by mail, free. S002: IN-credible costs 201 Rupees, arrives after FF2 / a wallet upgrade; HD Tingle's Chart unclear | Open → data (mail and shop tables) |
| C-29 | Beedle's special ship at Rock Spire | open after the first wallet upgrade (S004); GC needs a wallet upgrade (S002); S001 says it remodels after seven days and sells ammo afterwards | Open → data |

The three swapped-room conflicts (C-22 to C-24) share a pattern: in each pair, both charts come from the same dungeon, so the chart's sea destination and contents are not affected, only which room holds which chest.
