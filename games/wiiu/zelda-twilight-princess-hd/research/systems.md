# Systems: The Legend of Zelda: Twilight Princess HD (Wii U, USA)

Original summary, Stage 2, 2026-12-26 (systems agent). Claim IDs are permanent. Sources `S050`-`S058` are in `source-notes/manifest-systems.md`. **HD** marks a change from GameCube/Wii, **single** marks one source, **data** marks a value to check against the decoded dump.

Orientation: the guide is written for HD Hero Mode, which mirrors the world. The captured sources give directions for **HD Normal** (GameCube layout) unless they say otherwise; swap left/right and east/west when writing steps (see `difficulty.md` DF-004).

## Saving, loading, menus

- **SY-001** Save from the Collection screen ("Save Game"). Loading a save can put you somewhere other than the exact spot you saved. Game over offers Retry or Return to Title. [S053 §7-8]
- **SY-002** Difficulty is picked when the file is created, after naming the hero and horse. Names and difficulty cannot be changed afterwards. [S053 §6; S050 guides/introduction, versions; S051 whats-new]
- **SY-003** **HD** The GamePad shows the Map or the Items screen; items are dragged onto Y, X or R. The minus button moves the game onto the GamePad (off-TV), and then plus opens the Items screen, as it does with a Pro Controller. [S053 §8-9] For the Deck this is the Cemu GamePad view; layout belongs to the device research.
- **SY-004** **HD** Three item buttons (X, Y, R) with L for Midna; tapping the GamePad transforms once transforming at will is unlocked. [S051 whats-new; S057] **data** (exact touch targets).
- **SY-005** **HD** Gyro aiming for slingshot, boomerang and bow; free camera; aim can be first or third person. Options also hold lock-on Hold/Switch, camera and air/water control inversion, rumble, motion controls, brightness. [S053 §9, Options]
- **SY-006** **HD** The map marks Horse Grass, minigames, side quests, the last save point and how many Poe Souls remain in each area. [S051 whats-new; S050 poe-souls "How Poes work"]

## Combat

- **SY-010** Sword: B; ZL+B vertical slash; ZL + stick up + B thrust; ZL+A jump attack; ZL + side + A side hop; ZL + down + A backflip; spin attack by holding B or rotating the stick and pressing B. [S053 §12]
- **SY-011** Ending Blow and the other six Hidden Skills come from howling at Howling Stones as Wolf Link, then meeting the Golden Wolf that the stone calls, who teaches the skill to Link. Seven skills in a fixed order. Only Ending Blow is mandatory. [S050 collectibles/howling-stones; S051 hidden-skills; S055 howling-stones]
- **SY-012** Skill order, stone and wolf. Castle Town directions are HD Normal. [S050 howling-stones; S051 hidden-skills; S056 route order agrees] Settled: Back Slice's Golden Wolf is on the **west** side of Castle Town in HD Normal (outside-Castle-Town room 8; **east in Hero Mode**), not the east; the other six wolves are where the table says (Ordon Spring, Faron, south of Castle Town, Gerudo Desert, Kakariko Graveyard, Castle Town) [D00 `GWolf` records, skill number in the params; reconcile.md RC-05].

| # | Skill | Stone | Golden Wolf | Use |
|---|---|---|---|---|
| 1 | Ending Blow | automatic | path to the Forest Temple | finish a downed enemy |
| 2 | Shield Attack | Death Mountain | Ordon Spring | staggers shielded enemies |
| 3 | Back Slice | Upper Zora River near Hena's (after the river thaws) | Castle Town east entrance | gets behind guarded enemies |
| 4 | Helm Splitter | North Faron near the Sacred Grove | south stairs of Castle Town | follow-up to Shield Attack |
| 5 | Mortal Draw | Lake Hylia, south watchtower cliff | Gerudo Desert, past the Bulblin barricades | sword sheathed, lock on, one hit |
| 6 | Jump Strike | Snowpeak cliff | Kakariko Graveyard | charged area jump attack |
| 7 | Great Spin | Hidden Village | Castle Town north road (final pass: `GWolf` skill 7 is in F_SP116 room 1, the road north of the central square, at z −9500; room 0 is the square) | bigger spin, **only at full hearts** |

- **SY-013** There is also a Howling Stone in the Sacred Grove that opens the grove and teaches nothing. [S050; S051] ZeldaSpeedRuns numbers its stops differently but lists the same skills. [S056]

## Wolf form, senses, travel

- **SY-020** Wolf controls: X senses, Y dig, L call Midna, ZL+A jump attack, hold then release B with Midna for the circle attack. Howl at reeds. [S053 §14]
- **SY-021** Senses reveal Poes, buried hearts and rupees, dig spots and scent trails. Poes can only be fought in wolf form. [S050 poe-souls; S055 poes]
- **SY-022** Midna warps between opened portals (unlocked partway through the story). Reed whistles call a horse or a hawk; the hawk is used for the hornet and apple tricks early on. [S053 §13-14]
- **SY-023** Outdoor Imp Poes appear only at night; ones in dungeons and caves, including the Cave of Ordeals, appear at any time. [S050 poe-souls; S051 poe-souls] Leaving Arbiter's Grounds by the route's warp gives night, which the speedrun route uses. [S056, single] Settled with exceptions: each Poe record carries a night-only bit. 30 are night-only; 26 appear at any hour, including outdoor ones: Faron Mist, the Lost Woods boulder Poe, the Temple of Time owl-statue Poe, and four of the five Snowpeak Poes (only the one among the trees is night-only); the 4 Arbiter's Grounds Poes are a different actor [D00 Poe records; D01 `d_a_e_hp.cpp`; list in reconcile.md RC-06].

## Horseback

- **SY-030** A mounts and dashes; spurs regenerate over time. Jumping gates is by dashing at them. [S053 §13; S050 walkthrough]
- **SY-031** The Horse Call replaces horse grass once Ilia's memory is restored. [S050 items-equipment]
- **SY-032** Mounted fights: the King Bulblin joust on the bridge (swerve at the last moment and slash), and the Ganondorf chase with Zelda's Light Arrows (dash to the side of his swing, line up Epona, strike with spin when an arrow lands, three cycles). [S050 boss-guide; S051 walkthrough]

## Items

- **SY-040** Dungeon items in order: Gale Boomerang (Ook), Hero's Bow (Dangoro), Clawshot (Deku Toad), Spinner (Death Sword), Ball and Chain (Darkhammer), Dominion Rod (Darknut), Double Clawshots (Aeralfos). Other key tools: Iron Boots (after the sumo match with Mayor Bo), Lantern (Coro), Fishing Rod (Uli). [S050 guides/dungeon-items, items-equipment; S051 items]
- **SY-041** Aiming: gyro helps; ZR locks several boomerang targets; bombs combine with the bow to make bomb arrows through the combo slot. [S053 §9]
- **SY-042** Gear: swords Wooden, Ordon, Master, Light (charged in the Palace of Twilight); shields Ordon, Wooden (burns), Hylian (does not burn); tunics Hero's, Zora (avoid on fire and ice floors), Magic Armor. [S050 items-equipment; S051 cave-of-ordeals, items]
- **SY-043** Hylian Shield 200 Rupees (210 at the Castle Town Goron), Hawkeye 100 after Talo's archery contest, Slingshot 30, Wooden Shield 50. [S050 guides/shops-and-prices] **data**

## Wallets, quivers, bomb bags, bottles

- **SY-050** **HD** Wallets hold 500, Big 1,000, Giant 2,000, Colossal 9,999 (originals: 300 / 600 / 1,000). Big Wallet: first Golden Bug to Agitha. Giant Wallet: all 24 bugs. Colossal is reachable only with the Wolf Link amiibo, so it is **excluded**; max for this pack is 2,000. [S050 golden-bugs, versions; S051 golden-bugs, whats-new; S054; S057]
- **SY-051** **HD** With a full wallet, a rupee chest is left closed rather than wasted and you can come back. [S054; S051 whats-new]
- **SY-052** Quiver: 30 (with the bow), 60 (first STAR Game clear, 10 Rupees), 100 (second, harder STAR Game with Double Clawshots, 15 Rupees, under 1:30). A later 20-Rupee time trial gives nothing. [S050 equipment-upgrades, mini-games; S051 items]
- **SY-053** Bomb bags: first from Barnes' kit (120 Rupees, after Goron Mines; holds 30 bombs), second from Iza's first boat ride, third free from the Goron in Zora's Domain (needs the Iron Boots and Zora Armor to reach). Barnes refills bombs at 10/20/30 Rupees for 30/60/90. [S050 equipment-upgrades, shops; S051 items]
- **SY-054** Giant Bomb Bag: score 25 or more in Iza's Rapid Ride (20 Rupees). It doubles every bag: bombs 30 to 60, water bombs 15 to 30, bomblings 10 to 20. [S050 equipment-upgrades; S051 items]
- **SY-055** Four bottles. (1) Sera, after her cat gets a fish (**HD** needs 1 fish, originally 2 [S051 whats-new]); (2) Coro sells one full of oil for 100 Rupees once Faron's light is back; (3) fish it out at Hena's pond beside the no-littering sign with the bobber rod; (4) Jovani's 20-Poe reward, filled with Great Fairy's Tears. [S050 bottle-locations; S051 bottles; S055 bottles] Settled for (3) from GameCube code: the Fishing Hole bottle is a one-time bobber catch, 50% per bite while within reach of a fixed spot and facing it [D01 `d_a_mg_rod.cpp` (MG_CATCH_BIN)]; HD code not compared.
- **SY-056** Contents: milk (Sera, 10 Rupees); lantern oil; red potion (large heal; 30 at Kakariko Malo Mart and Trill, 15 at Castle Town); blue potion (full heal, 50 at Castle Town); Great Fairy's Tears (full heal plus double strength for about 16 s; the strength figure is single-source, S050); Rare Chu Jelly works like the Tears; fairy (revives automatically); hot springwater (full heal, cools after about 3 minutes); yellow chu jelly (lantern fuel); water, bee larvae, worms (bait). [S050 bottle-locations, shops; S051 bottles] **data**
- **SY-057** Recommended late loadout: Tears, a red or blue potion, a fairy, lantern oil; keep one bottle free for the fairy or the Cave of Ordeals reward. [S050 cave-of-ordeals, bottle-locations]

## Pieces of Heart and Heart Containers

- **SY-060** Start with 3 hearts. 8 boss Heart Containers and 45 Pieces (5 per container, 9 containers) give 20 hearts. [S050 heart-pieces; S051 heart-pieces]
- **SY-061** Madame Fanadi in Castle Town points to a missing piece if asked about love (10 Rupees). [S050 heart-pieces]
- **SY-062** Containers: Diababa, Fyrus, Morpheel, Stallord, Blizzeta, Armogohma, Argorok, Zant. None from the story finale. [S050 boss-guide; S051 bosses] **data**

## Poe Souls and Jovani

- **SY-070** 60 Poe Souls, handed to Jovani in Castle Town (dig in from the cat alley by the east road, Normal layout). [S050 poe-souls; S051 poe-souls]
- **SY-071** 20 souls: bottle with Great Fairy's Tears and **HD** the Ghost Lantern, which glows even by day when an Imp Poe is in the area and needs no oil. [S050 poe-souls; S051 whats-new, poe-souls; S054]
- **SY-072** 60 souls: Jovani's curse lifts and Gengle pays up to 200 Rupees once per visit to Castle Town, plus the Rupee stamp. You talk to Jovani at Telma's Bar first, then go back to the cat. [S050 poe-souls; S052 stamps] S051 does not mention the bar step.
- **SY-073** Poe hunting in earnest starts with the Master Sword; the Arbiter's Grounds Poes and Jovani's first are collected before or during the story. [S051 poe-souls; S050 poe-souls requirements]

## Golden Bugs and Agitha

- **SY-080** 12 species, male and female, 24 in all. Each pays 50 Rupees; completing a pair pays 100. 12 bugs give the Agitha stamp. Bugs glow at night and chime nearby; most can be pulled in with the boomerang or Clawshot. [S050 golden-bugs; S051 golden-bugs; S055 golden-bugs]
- **SY-081** Only the female Temple of Time Snail is locked late: after Snowpeak Ruins. [S050; S051]

## Miiverse stamps (HD)

- **SY-090** 50 stamps: Hylian letters A-Z, Rupee, Treasure Chest, Piece of Heart, Heart Container, four Link faces, Wolf Link, four Midna faces, four Zelda faces, Ooccoo, Zant, Agitha, Malo Mart, Cucco, Fairy and Twili Midna (given automatically once the other 49 are held). [S050 miiverse-stamps; S052]
- **SY-091** They **stay collectible offline**: they are chest and reward items in the game data, only posting them needed Miiverse (closed November 2017). [S050 miiverse-stamps; S051 whats-new (can no longer be posted); S056 (the current HD 100% route requires all 50); S053 §16] This settles the intake question: all 50 are in scope. **data** to confirm the chest placements. Settled: the 46 stamp chests are in the HD stage files and match the coverage table [D00 DATA-007].
- **SY-092** Most stamp chests replaced rupee chests, so GameCube/Wii guides show rupees there. [S050 miiverse-stamps]

## Ooccoo

- **SY-100** Ooccoo (with Ooccoo Jr.) warps you out of a dungeon and back to where you left. If you re-enter the dungeon without using Ooccoo Jr., the return point is lost. [S053 §9]
- **SY-101** She is found in a pot in each dungeon from the Forest Temple to the Temple of Time; in the City in the Sky she is met in the shop. Not usable in boss rooms. [S050 characters, walkthrough] **data** Settled: seven Ooccoo records (Forest Temple, Goron Mines, Lakebed, Arbiter's Grounds, Snowpeak Ruins, Temple of Time, Sacred Grove), none in City in the Sky, consistent with the shop meeting [D00 DATA-005].

## Fishing

- **SY-110** Cast, then reel by holding the rod button; bait with bee larvae or worms from a bottle. [S053 §9]
- **SY-111** The Fish Journal logs six species: Greengill, Hyrule Bass, Ordon Catfish, Hylian Pike, Reekfish, Hylian Loach. Skullfish and Bombfish are not logged, and lure-rod catches at Hena's go to her tank, not the journal. [S050 fishing-guide; S055 fishing]
- **SY-112** Reekfish needs the Coral Earring from Prince Ralis and is caught in Zora's Domain; it is also the story scent for Snowpeak. [S050 fishing-guide; S055 fishing]
- **SY-113** Sinking Lure: get bass, pike and catfish with the lure rod and the Coral Earring, then use the bobber along the cliff wall. S055 adds that every journal fish must be caught first (conflict **C-01**). Hena takes it back if you hire her guide. Settled (GameCube code, supports S050): the lure bites only on the bobber rod, cast near one of two fixed spots, once lure-fishing records of at least 10 exist for three species (record slots 0, 2 and 3), and only until it has been taken; no all-journal requirement [D01 `d_a_mg_rod.cpp` `check_kind`]. HD code not compared.
- **SY-114** The pond's season changes each entry; Hylian Loach is a summer fish per S050. **single**
- **SY-115** **HD** no confirmed fishing rule change beyond controls; the cat quest needs one fish (SY-055). [S051 whats-new]

## Rollgoal

- **SY-120** Rollgoal **is** in HD, in Hena's hut: 5 Rupees to play, 10 won per cleared board; 8 boards unlock the Frog Lure, 64 boards end with the wallet filled. Courses are mirrored and timed tighter in HD. [S050 mini-games; S055 fishing (Frog Lure)] The brief's "Wii/HD absence" premise is not supported; **data** to confirm (C-02). Settled: Hena's hut (stage R_SP127) holds the Hena actor that runs the shop game, whose decomp code contains Rollgoal, and the HD message bank has Rollgoal's level, price and frog-lure lines [D00 R_SP127, zel_07; D01 `d_a_mg_fshop.cpp`].

## Cave of Ordeals and Great Fairy's Tears

- **SY-130** Under the Gerudo Mesa, 50 floors, no checkpoints: leaving or dying restarts at floor 1. Needs the Spinner (floor 11), Ball and Chain (21), Dominion Rod (31), Double Clawshots (41). [S050 cave-of-ordeals; S051 cave-of-ordeals]
- **SY-131** Great Fairies on floors 10/20/30/40 release fairies into the Ordon / Faron / Eldin / Lanayru springs and offer an exit. Floor 50 fills an empty bottle with Great Fairy's Tears, and afterwards any of the four springs refills it. [S050; S051] S051 says only one bottle of Tears can be held at a time (**single**).
- **SY-132** Buried hearts sit on floors 3, 7, 18, 22, 27, 34 and 45; rupees on 14 (100) and 39 (200). Some enemy packs differ on repeat runs. [S050 cave-of-ordeals; S051] **data**

## STAR Game, minigames

- **SY-140** STAR Game tent in Castle Town: two tiers for the quiver upgrades (SY-052). Other optional games: goat herding, Plumm fruit, Flight-by-Fowl, Snowboarding, Rapid Ride, sumo, Talo archery, Rollgoal, fishing. [S050 mini-games-and-secrets]
- **SY-141** Plumm's fruit game pays a Piece of Heart for over 10,000 points and 200 Rupees near the top score. S050 gives different gates (needs the Master Sword / after Lanayru is freed); S051 says Master Sword (**C-03**).

## Malo Mart and donations

- **SY-150** After the Master Sword: donate 1,000 Rupees to Gor Ebizo in Kakariko (bridge), then deliver hot springwater to the Goron at Castle Town's east gate, which cuts the second donation from 2,000 to 200. This opens the Castle Town Malo Mart. [S050 malo-mart-magic-armor; S056]
- **SY-151** Magic Armor costs 598 Rupees after the delivery (998 if the delivery is skipped, per S050). With the 1,000 + 200 donations the cheapest total is 1,798, and the 500 wallet cannot hold 598, so the Big Wallet comes first. [S050; S051 items]
- **SY-152** Castle Town branch also sells arrows (10 for 5), red and blue potions, bombs, water bombs, bomblings and the Malo Mart stamp (50). [S050 shops-and-prices] **data**
- **SY-153** Magic Armor drains Rupees while worn and turns hits into rupee loss instead of heart loss. Drain per second and per hit are **unconfirmed for HD** (leads only, from search summaries of blocked wiki pages). **data** Partly settled (GameCube code): with Rupees, the armor takes 1 Rupee every 11 frames (about 2.7 per second at 30 fps; paused during events) and a hit costs 10 Rupees per damage unit instead of hearts; at 0 Rupees it becomes heavy [D01 `d_a_alink.cpp`]. HD values and the Hero Mode interaction are not checked: relay R01. Settled: owner pastes, no HD or Hero Mode figure in either. Zelda Wiki says 2 Rupees a second and 12 per attack [R01A Twilight Princess]; the Zelda Dungeon wiki says 1 a second plus an unstated amount per hit [R01B Twilight Princess]. They disagree with each other and with the code, so the code values stay the planning figure. Also: at 0 Rupees Link moves as in the Iron Boots, sinks in water and cannot ride Epona (riding when the money runs out throws him off) [R01A; R01B]. HD drain and Hero Mode hit cost still unconfirmed. **Settled (final pass, 2026-12-26)** from HD code: drain 1 Rupee per 11 frames (`Zelda.rpx` 0x020875D4), hit cost 10 Rupees per quarter heart after the Hero Mode ×2 (0x0201A3D0, multiplier 0x02905130) [D00]; see to-confirm.md Resolved.
- **SY-154** Other sinks: Charlo's donation total of 1,000 gives a Piece of Heart (30 or 50 at a time); sky cannon repair 300; Chudley's Magic Armor 400,000 (never affordable). [S050 heart-pieces, shops]

## Letters

- **SY-160** The Postman delivers letters as the story advances; they are read in the Letters menu. No captured source gives a full list or count (a blocked wiki suggests 16; lead only). The speedrun route needs at least one letter to make the icon appear. [S050 walkthrough; S056] **data**: count and triggers from the dump. Settled: 16 letters. The HD letter table (`Zelda.rpx` 0x1012469C) has the same 16 entries as the decomp's GameCube table: Renado, Ooccoo twice, the Postman, Kakariko Goods, Barnes twice, Barnes Bombs, Malo Mart, Telma, Purlo, one signed Jr., Agitha, Lanayru Tourism, Shad, Yeta. Each has its own trigger flag; triggers not decoded (relay R03) [D00; D01 `d_meter2_info.cpp`]. **Triggers settled (final pass)**: one save flag per letter, HD tables identical to the decomp; list in to-confirm.md Resolved → 44-final-sweep-letters [D00; D01].

## amiibo (excluded per intake)

- **SY-170** amiibo work once Faron's light returns, each once a day. Wolf Link: Cave of Shadows (40 wolf-only floors, saves your heart count there). Link/Toon Link: refills arrows. Zelda/Sheik: refills hearts. Ganondorf: doubles damage taken until the session ends (quadruple in Hero Mode). [S053 §18; S050 cave-of-shadows, versions; S051 cave-of-shadows; S054]
- **SY-171** What exclusion costs: Cave of Shadows (sections 1-5 after Faron, 6-20 after the Arbiter's execution scene, 21-40 after the Master Sword is lit) and its wallet reward, the next wallet tier or Colossal. Nothing else in the 100% lists depends on amiibo. [S050 cave-of-shadows; S051]

## Other HD differences that change play

- **SY-180** **HD** 12 Tears of Light per province instead of 16, and each tear can be picked up as soon as its insect dies. [S051 whats-new; S054; S058]
- **SY-181** **HD** Faster swimming and climbing, different swimming and Epona handling, the sword no longer bounces off walls, falling in lava costs 1 heart instead of 2 (**single**, S051), Darkhammer has an armored tail. [S051 whats-new; S057; S058]

## Conflicts

- **C-01** Sinking Lure prerequisite: S055 requires all journal fish first; S050 does not. Data or in-game check. Settled: S050 (SY-113).
- **C-02** Rollgoal: the task brief assumed it is absent in HD; S050 and S055 (the latter GameCube/Wii) place it in Hena's hut. Confirm from the dump. Settled: present in HD (SY-120).
- **C-03** Plumm piece gate (SY-141). Settled for routing: play after the Master Sword with Lanayru's light restored, which meets every stated gate. Not in the stage data.
