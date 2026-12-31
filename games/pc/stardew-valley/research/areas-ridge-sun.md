# Ridgeside and Sunberry: areas, unlock chains, special sources

Read from the installed mod files on 2026-12-30 (Ridgeside 2.5.17, Sunberry 1.1.2). Extends SPR-10/11 and MODV-09/11.
Marks: **data** = mod JSON or map, **code** = decompiled or source code, **unclear** = not settled.
Evidence short forms: `Ev` = `Data/Events/Events.json` (Ridgeside) or `Data/Events/EventData.json` (Sunberry), `SO` = special orders in `merged.json`, `Shops` / `Loc` / `Char` = those tables in `merged.json`, `TI` = `RidgesideVillage.TreasureItems.il`, `FTM` = `ftmitems.json`. Ridgeside scene ids are 75160xxx, written as `…xxx`. Sunberry scene ids are 20031xxx, written as `~xxx`. "+30" means 30 days after the first day with the mod. Coordinates are map tiles (column, row).

# RIDGESIDE

## 1. Areas

| ID | Area | How it opens | Evidence | Mark |
|---|---|---|---|---|
| RDG-01 | Cable car, village | No lock found. Station is past the north edge of the Bus Stop. Opening scene …086 needs sun, 6:00 to 19:00: go early, several later scenes check for it | Ev 75160086, MapWarps | data |
| RDG-02 | Sewer shortcut | Rusty Key opens a link in the cable car station | MapChanges RSVCableCar | data |
| RDG-03 | The Ridge | North edge of the village, columns 97 to 100. No gate | MapWarps | data |
| RDG-04 | Ridge Forest | North edge of the Ridge, columns 31 to 33. No gate, dangerous monsters | MapWarps, Ev …187 | data |
| RDG-05 | The Hike | East edge of the village, rows 112 to 114. No gate | MapWarps | data |
| RDG-06 | Ninja house | On the Ridge (89,19). No gate, but its scene needs …187 first | Ev …254 | data |
| RDG-07 | Ridge Falls | West bridge of the Ridge, after …259 (see 1b) | MapChanges, Ev …259 | data |
| RDG-08 | Ridge Pond | Spirit story done, LinkedFishes order done, then scene …382 at Ridge Falls. Entrance (21,61) | Ev …382, SO | data |
| RDG-09 | Summit Farm | North edge of Ridge Forest, columns 96 to 99, after …263 | MapChanges | data |
| RDG-10 | Aguar's lab, basement | Lab door 8:00 to 20:00, basement through the lab. No heart gate on the door | map LockedDoorWarp | data |
| RDG-11 | Aguar's cave | Aguar 6 hearts, scene …063 in the lab 9:00 to 15:00. Entrance near village (63,107) | Ev …063, MapChanges | data |
| RDG-12 | Abandoned house | …384 on the Hike in rain, 6:00 to 18:00, after +40. Then be on the Hike 23:00 to 1:50 on a clear night, enter the house, …385 | Ev …384, 385 | data |
| RDG-13 | Hotel | Always open. Room 500g a night, free after the HotelPower letter. Event hall and Malaya's café come with …250 | HotelMenu code, Ev | data |
| RDG-14 | Mystic Falls 1, 2, 3 (hidden) | Walk into Ridge Forest at (41,83), (136,54), (38,26). 2,000g quest each. Weapon stalls, 50 Spiritual Essence per weapon, each needs that villager's 8-heart scene and 8 or 10 hearts | MapWarps, quests 72860500 to 502, Shops RSVMysticFalls1 to 3 | data |
| RDG-15 | Village greenhouse | Lenny 8 hearts and 700,000g earned in total: …089 in Lenny's house. Bring 60 Hardwood, 100 Stone, 50 Iron Bar | Ev …089, SO FixGreenhouse | data |
| RDG-16 | Haunted greenhouse (Hike) | See RDG-32 | Ev …266 to 271 | data |

- **RDG-17** (data) House doors open 8:00 to 20:00 (3 Bros shop and Jeric from 9:00). Two hearts needed for the homes of Pika, Carmen and Blair, Ezekiel, Maddie; 8 hearts with Lola for her shed. Evidence: village map LockedDoorWarp.
- **RDG-18** (data) Ridgeside minecarts: farm scene …189 (sunny, 6:00 to 19:00, after +20, seen …086, met Yuuma), then enter the village in sun (…190), then put 300 Wood, 10 Iron Bar, 5 Gold Bar in the box at village (67,15), then …191. Evidence: Ev, SO FixMinecart.
- **RDG-19** (data) Summit Farm upgrades, ordered at Ian and Sean's counter 9:00 to 17:00, not Sunday, 2 days each. House 150,000g + 500 Wood + 500 Hardwood + 250 Stone. Ore area 250,000g + 150 Hardwood + 50 Cherry Bomb + 10 Iridium Bar. Sprinklers 1,000,000g + 25 Iridium Sprinkler + 50 Quality Retaining Soil. Climate control 2,000,000g + 100 each of spring, summer and fall seeds. Evidence: `SummitUpgrades.json`.

## 1b. Ridge Forest and spirit chain, in order

- **RDG-20** (data) Enter Ridge Forest (…187), then the ninja house (…254). Opens Jio's shop (paid in Spiritual Essence) and the untimed order DaiaQuest.
- **RDG-21** (data) DaiaQuest: collect 25 Mountain Mistbloom, and put one each of nine relics in the ninja house box (13,3). Evidence: SO `RSV.UntimedSpecialOrder.DaiaQuest`.

| Relic | Source | Evidence |
|---|---|---|
| Silver Fish Bones, Inked Fossil, Nightblack Diamond | On the ground in Ridge Forest, 2 a day each | FTM |
| Shell Bracelet, Yellow Wood Sculpture | On the ground in Ridge Forest, only on rain, storm or snow days | FTM |
| Entombed Ring, Golden Skull Coral | Pepper Rex drops, Ridge Forest | FTM |
| Lover's Sorrow | Talk to the friendly spirit at Ridge Forest (60,69) on dates divisible by 3 | `Schedules/RelicSpirit.json`, `Dialogue/RelicSpirit.json` |
| Hollowed Bear | Talk to the child at Ridge Forest (162 to 163,40), only on rainy days | `Schedules/TreehouseGirl.json`, `Dialogue/TreehouseGirl.json` |

  Plan: one rainy trip on a date divisible by 3 covers both talkers, both weather relics and the Mistbloom. The two schedules do not clash: the spirit's file has only date lines, the child's only a rain line.
- **RDG-22** (data) Next clear evening, enter the Ridge 20:00 to 2:00: …255. Then Ridge Forest 6:00 to 19:00: …257 (quest text asks for sun). Starts seven untimed crystal orders.
- **RDG-23** (data) Crystals, 30 items of the colour each: red (84,124), orange (146,97), yellow (108,56), green (118,42), blue (58,9), purple (18,74), grey or white (37,94). Prismatic items count anywhere. Then wake on the farm for …258.
- **RDG-24** (data) Enter the Ridge 20:00 to 2:00, any weather: …259. Raeriyala is freed and **Ridge Falls opens**.
- **RDG-25** (code) From then on nine shrine relics can be found. A lost one can be found again the next day. Place them at Ridge Falls. Evidence: TI, `PedestalInfo.json`.

| Relic | Where and how | Pedestal |
|---|---|---|
| Moose Statue | Hoe the cliff, RSVCliff (80,22) | (13,47) |
| Elven Comb | Hoe the Hike (63,40) | (18,45) |
| Opal Halo | Hoe the cable car station (23,6) | (17,47) |
| Ancient Music Box | Axe, hotel third floor (14,3) | (13,41) |
| Everfrost Stone | Axe, Alissa's shed (5,3) | (15,41) |
| Pale Candelabrum | Watering can, inside the Hike greenhouse (11,7), so do RDG-32 first | (18,43) |
| Village Hero Sculpture | Cast a rod at village (145,69) | (17,41) |
| Relic Fox Mask | Stand within about 3 tiles of the Ridge (18,10) for 2 in-game hours | (12,45) |
| Sapphire Pearl | Fish in the village, float at (60 to 61, 54 to 55), certain catch | (12,43) |

- **RDG-26** (code) Carrying a relic stops some Ridge Forest spawns: Candelabrum ghosts, Everfrost putrid ghosts, Music Box Pepper Rex and Royal Serpents, Hero Sculpture shadow brutes.
- **RDG-27** (data) All nine placed: …256 plays, then …262 at Ridge Falls opens the portal. In the Spirit Realm, crystals teleport you. Cleanse five purple fires at (5,67), (15,23), (48,19), (96,23), (94,65). Then …263, and …264 and …265 at Ridge Falls.
- **RDG-28** (data) Gained at …263: Jio and Daia can be befriended, Summit Farm entrance, teleport stones (village to the Ridge side to the Hike and back). After …264: the ninja order board.
- **RDG-29** (data) Ninja board: SlayViperial (50 Pepper Rex, 50,000g, Mountain Mistblade at Jio's on rainy days for 500 essence). LinkedFishes (one of each of ten magic fish, 69,000g, opens Ridge Pond). MythFlower (Foxbloom to Belinda, 90,000g, then …381 and two rings at Jio's, 250 essence each).
- **RDG-30** (code) Foxbloom: one Sunday a season, no rain, with the Relic Fox Mask on you, at one of 7 spots in Ridge Forest. The puzzle book in the ninja house, after …263, gives the day. It can also grow in Aguar's cave if you chose flowers.
- **RDG-31** (data) Monsters. Nearly all drop Spiritual Essence.

| Monster | Ridge Forest, health / damage | Spirit Realm (until …263) |
|---|---|---|
| Ghost | 60 / 40 | 100 / 30 |
| Putrid Ghost | 200 / 10 | 200 / 10 |
| Shadow Brute, three sizes | 400/25, 550/45, 700/60 | 400/15, 550/35, 700/50 |
| Royal Serpent | 1,500 / 20 | 1,500 / 20 |
| Pepper Rex | 3,000 / 30 | 2,000 / 20 |
| Golems, green slimes | game default | none |

- **RDG-32** (data) Haunted Hike greenhouse, after …255: scene …266 on the Hike. The door then opens only 0:00 to 2:00. First visit (…267) ends your day. Next …268 on the Hike, then after midnight …269 inside starts HauntedGH: collect 25 Mistbloom, 10 Sweet Gem Berry, 5 Ruby. Then …270 inside, …271 on the Hike, and it is open all day.

## 2. Order board and shops

- **RDG-33** (data) Village order board at (119,40): enter the village on a sunny day after the Pelican Town board scene 15389722. That puts it around Fall 2 Y1 at the earliest (RTE-09). Ev …207.
- **RDG-34** (code) Two orders are offered at a time. Month-long orders are not offered from day 16. Evidence: RSVSpecialOrderBoard.

| Order | Needs | Pays |
|---|---|---|
| PikaDeliver | Zesty Tuna to Richard, Arugula Roll to Ezekiel, Fried Fish a la Ridge to Lorenzo, Fried Mountain Greens to Maive, Ridge Fruity Plate to Olga | 3,000g letter |
| MorningDrinks (Olga) | 100 Coffee Bean, 50 Tea Leaves | 30,000g, **Matcha Latte** recipe |
| AguarGeodes | Seen …061; 30 of one geode type | 20,000g, **totem** recipe |
| CrabPot (Carmen) | 25 freshwater crab-pot fish | 5,000g, starts **Rivera Family Secret** |
| HotelPower | 30 Battery Pack, 50 Copper Bar | 15,000g, free room |
| CleanUp | 120 trash | 10,000g |
| MaiveCharity | 50 Egg, 50 Wool, 50 Milk | 80,000g, loan phone |
| EzekielArtifact | Museum complete | 20,000g, boots |
| LolaRings | Seen …093; Thorns, Iridium Band, Protection and Soul Sapper rings | 10,000g, Glove of the Assassin |

- **RDG-35** (data) **Pika's recipe flags.** One ExoticIngredients order per season on that board, two weeks, 12,000g, box inside Pika's house (2 hearts for the door). Finishing it adds that season's recipe and dish. Evidence: SO ExoticIngredients, Shops RSVPikaRecipes.

| Season (flag) | Bring | Recipe |
|---|---|---|
| Spring (RSV.PikaSpring) | 1 Crimson Spiked Clam, 10 Cherry Pluot, 10 Mountain Plumcot, 20 Mountain Arugula | Springtime Primetime |
| Summer | 1 Bladetail Sturgeon, 10 Paradise Rangpur, 10 Tropi Ugli Fruit, 20 Mountain Chico | Summer Mountain Blessing |
| Fall | 1 Fixer Eel, 10 Northern Limequat, 10 Highland Jostaberry, 20 Lava Lily | Autumnal Serenity |
| Winter | 1 Cardia Septal Jellyfish, 5 Mountain Whitefish, 20 Sierra Wintergreen, 20 Frost Clump Berry | Winter Night Feast |

  The spring, summer and fall fruits come from Kimpoi's saplings, so plant one of each of the six about a month before that season.
- **RDG-36** (data) Pika's stall, village (90,39) recipes and (98,39) food. No unlock. Pika stands there about 9:00 to 23:00, not on rainy days. Recipe price = dish base price × 6, × 5 from 8 hearts. Evidence: `Schedules/Pika.json`, Shops. How close Pika must be: unclear.
- **RDG-37** (data) Malaya's café, hotel lobby (39,14) food and (44,15) recipes. Needs …249 (+111), then wake on the farm for …250 (6:00 to 9:00). Malaya is there about 9:00 to 20:30, on Saturday from 16:00. **RSVMalayaRecipes has no flag per recipe**: all 10 are on sale once the café is open.
- **RDG-38** (data) Kimpoi's saplings, Alissa's shed. Needs …251 (+30, Bus Stop, sunny, 6:00 to 16:00), then …252 on the farm, 6:00 to 16:00. Kimpoi is there about 8:00 to 16:00 (14:30 in rain). **6,000g each, 1,200g each from 8 hearts.** Year 1: Cherry Pluot, Highland Jostaberry, Mountain Plumcot, Northern Limequat, Paradise Rangpur, Tropi Ugli Fruit. Year 2 adds Desert Tangelo and Ember Blood Lime. Evidence: Shops RSVKimpoiShop.

## 3. Dishes, totem, power, notes

| ID | Source | Dishes (46) |
|---|---|---|
| RDG-39 | Pika's stall, always (15) | Arugula Roll, Autumn Dew Drop Juice, Cherry Berry Shakey, Fried Fish a la Ridge, Fried Mountain Greens, Ginger Arugula Fried Rice, Highland Ice Cream, Honey Ginger Whitefish, Honey Glazed Salad, Ridge Fruity Plate, Ridgeside Shaketini, Snow Bowl Surprise, Snowball Slurpee, Summit Iced Tea, Zesty Tuna |
| RDG-40 | Pika's stall after the season order (4) | See RDG-35 |
| RDG-41 | Malaya's café (10) | Apricot Juice, Clementine Juice, Wild Apple Juice, Ginger Rangpur Meringue, Hundred Flavor Doughnut, Kedi Delight, Kek's Style Shortcake, Kek's Small Dream, Pillowsoft Cheezy Sandwich, Pink Frosted Sprinkled Doughnut |
| RDG-42 | Olga's MorningDrinks order (1) | Matcha Latte |
| RDG-43 | Letter at 8 hearts (16) | Clementine Cake (Shanice), Crunchy Bagel (Paula), Fluffy Apple Crumble (Blair), Forage Souffle (Lorenzo), Forest Halva (Louie), Highland Blueberry Pie (Malaya), Highland Revani (Sonny), Holiday Ice (Sean), Jumpy Coffee Cake (Kiarra), Mistbloom Syrup (Lola), Pumpkin Darling Slice (Kimpoi), Ridge Apple Cake (Carmen), Ridge Mosaic Cake (Naomi), Strawberry Lover Pie (Irene), Sweet Cranberry Cheesecake (Faye), Tropic Mango Cake (Maive) |

  Evidence: Shops, CookingRecipes, mail (data).
- **RDG-44** (data) Ridgeside totem recipe: letter after AguarGeodes. 2 Hardwood, 1 Mountain Mistbloom, 10 Spiritual Essence. Jio sells the totem itself for 30 essence.
- **RDG-45** (data) Rivera Family Secret: CrabPot order, next-day letter, then enter Carmen's house (2 hearts, 8:00 to 20:00) for …380. Ridgeside fish then sell for double. Evidence: `Powers.json`, WalletItem code.
- **RDG-46** (code) The 3 Ridgeside notes (ids -75160, -75161, -75162: two miner's diary pages, one letter) have no source of their own. The game's secret-note picker takes every id below 1000, so they should drop as ordinary secret notes, anywhere, once you own the Magnifying Glass. Evidence: `Utility::GetUnseenSecretNotes`. Not seen in play. Torts' 10-heart scene …287 (the 28th, sunny, 6:00 to 18:00) needs all three read.

## 4. Fish

| ID | Fish (19) | Gate, place, season, time |
|---|---|---|
| RDG-47 | **Deep Ridge Angler**, once | Ridge Forest, winter, Fishing 7, float (67 to 71, 30 to 35), 10% |
| RDG-48 | **Waterfall Snakehead**, once | Ridge Falls (needs …259), spring or summer, Fishing 7, float (53 to 56, 11 to 14), 10% |
| RDG-49 | **Sockeye Salmon**, once | Village, fall, rain, Fishing 7, float (71 to 73, 93 to 95), 10% |
| RDG-50 | Falls only (needs …259) | Fairytale Lionfish 11 to 20, not winter. Golden Rose Fin 7 to 19, not summer. Lullaby Carp 15 to 1, not fall |
| RDG-51 | Ridge Forest | Pebble Back Crab 15 to 22, not fall. Cardia Septal Jellyfish 20 to 2, not summer. Crimson Spiked Clam 10 to 16, not fall |
| RDG-52 | Village and Summit Farm | Harvester Trout 8 to 16, not summer. Fixer Eel 14 to 19, not spring |
| RDG-53 | The Ridge | Mountain Whitefish 6 to 19, all year. Caped Tree Frog 7 to 12, not winter. Bladetail Sturgeon 12 to 16, not spring (also Falls) |
| RDG-54 | Several waters | Ridgeside Bass 6 to 1. Mountain Redbelly Dace 6 to 19. Cutthroat Trout 6 to 21, not winter. Skulpin 6 to 20, not spring. Ridge Bluegill 6 to 19, not summer (Forest, Falls) |

- **RDG-55** (data) Ridge Pond (RDG-08) holds the ten magic fish with no season check: a late catch-up, not a first source. Evidence: Loc, Fish. The three "once" fish have a catch limit of 1.

## 5. Villagers

| ID | Villager | Unlock | Mark |
|---|---|---|---|
| RDG-56 | Malaya, Kimpoi | …251: Bus Stop, sunny, 6:00 to 16:00, +30, seen …086 | data |
| RDG-57 | Naomi | …249: Bus Stop, sunny, 6:00 to 18:00, +111, seen …086 | data |
| RDG-58 | Bryle | …375: village, sunny, 9:00 to 18:00, +111. The key does not list …086, which SPR-11 says it does | data |
| RDG-59 | Zayne | Maive 2 hearts, …337 (village, sunny, 7:00 to 16:00), then Maive 4 hearts, …338 in the mansion | data |
| RDG-60 | Jio, Daia | …263, end of the Spirit Realm | data |
| RDG-61 | Undreya | …384, …385 (RDG-12), then …386 on the Hike, sunny, 6:00 to 14:00, **Thursday only** | data |
| RDG-62 | Torts | No lock on friendship. First scene …280: village, weekend, 12:00 to 16:00, sunny, not winter, after meeting Philip, Shiro and Yuuma | data |
| RDG-63 | Lenny | From day one | data |
| RDG-64 | Kiwi, June | Kiwi: …188 at the cliff. June: scene 94620000 on the farm in fall or winter, not counted for perfection | data |
| RDG-65 | Never friends | Belinda, Raeriyala, Sari, Acorn, Pipo, Helen, Bliss, Althea, Lorraine, Nadaline, Zachary. Set to never social | data |

  Evidence: Ev keys, Char CanSocialize.
- **RDG-66** (code) **Choices that cannot be undone.** Certain answers in the scenes of Anton (…304), Irene (…324), Paula (…352) and Zayne (…440), and the …319 choice that pairs Faye with Bryle, end romance with that villager. Friendship stays, so hearts for perfection are safe. Their Mystic Falls weapon moves to stall 1 at 10 hearts. Evidence: Dateables code.
- **RDG-67** (data) Aguar 8 hearts (…064, farm, 6:00 to 10:00, sunny, one free slot): cave gives **flowers** (Mistbloom, chance of Foxbloom) or **fruit**, for good. Flowers serve this guide better. No scene was found that removes a villager.

## 6. One of each to ship

- **RDG-68** (data) Mountain Mistbloom (50g): walk into Ridge Forest on a rain or storm day. 10 to 20 lie on the ground, no fight needed. Keep 25 for Daia, 25 for the greenhouse, 1 for the totem.
- **RDG-69** (data) Spiritual Essence (75g): the 60-health ghosts or the slimes near the Ridge Forest entrance. One trip can give both. Evidence: FTM.

# SUNBERRY

## 7. Areas and mines

| ID | Area | How it opens | Mark |
|---|---|---|---|
| SBR-01 | Sunberry Road, village | South edge of Town, columns 86 to 88. No gate | data |
| SBR-02 | Mountain, Forest | North edge of the village (57 to 61), south edge (37 and on). No gate | data |
| SBR-03 | Secret Forest 1 and 2 | No gate. West edge of Sunberry Forest (row 54 and on), then step on (25,7) in the first to reach the second | data |
| SBR-04 | Secret Cave | Sunberry Forest (67,28). No gate. Mushrooms on the ground | data |
| SBR-05 | Sunberry Farm | **150,000g**, estates catalog in Serenity Inn (10,7). Ophelia shows it first. Usable the next day, with a small house | data, code |
| SBR-06 | Sunberry Mines | Crystal Cave (Mountain (29,25)). The ladder opens once you have seen 100162, the first visit to the normal Mines | data |
| SBR-07 | Minecarts | Village, Forest, Mountain, Farm. Need the Boiler Room (or Joja) repair | data |
| SBR-08 | Aicha and Reihana's house | After ~427 (see SBR-37) | data |

  Evidence: MapWarps, Minecarts, `MapManager.cs`.
- **SBR-09** (data) The mine has **15 fixed floors plus a final cave**, no elevator. Each up-ladder offers one floor up or straight out. After the seedling scene, Crystal Cave (7 to 8, 9) links directly to the final cave and back, so later runs can start from the bottom and climb.
- **SBR-10** (data) No boss was found. The final cave holds the seedling scene, the Aberrant fish and a travelling stall.

| Floors | Monsters, health / damage | Worth taking |
|---|---|---|
| 1 to 3 | Slimes 40/10 to 205/16, special slime 250/18, bugs | Cinder Leaf, Twilight Feather, Sunrise Orb |
| 4 to 6 | Slime 215/16, False Magma Cap, Dust Sprite 70/10 | Serpentine nodes, Sunset Orb |
| 7 to 8 | Slime 230/18, golem 283/15, Metal Head 70/10 and 190/15 | Midnight Orb |
| 10 to 12 | Slime 410/19, golem 283/15, Pepper Rex 700/20, Metal Head 190/15 | Moonberry (Pepper Rex), Eclipse Orb |
| 13 to 15 | Slime 460/20, Big Slime 600/20, special slime 700/19, Pepper Rex 700/20 | Moonberry, Prismatic Orb |
| Secret Forest 2 | Haunted Skull 150/17 | Sunberries in summer |

  Evidence: FTM. No spawn entry was found for floor 9 or the final cave.
- **SBR-11** (data) Travelling stall in the final cave on days 6, 10 and 22 with above-neutral luck, after ~448. It can stock the Mineral Grinder, Sunberry Geodes and museum artifacts.

## 8. Special goods

| ID | Item | Source | Mark |
|---|---|---|---|
| SBR-12 | **Golden Sunberry Seeds** | End of the seedling quest gives 2 Golden Sunberries. Put one in a Seed Maker: 1 to 2 seeds, certain, 20 minutes (one more after shipping 10). After ~457, normal Sunberries also have a 4% chance. A giant Sunberry crop has a small chance of 1 to 2 berries | data |
| SBR-13 | Golden Sunberry crop | Spring, summer, fall. 35 days, then every 7. Plant on Spring 1, or indoors. Berry base price 750g | data |
| SBR-14 | **Lunar Bean** | Moonberry Seeds, fall and winter, 22 days, one harvest. Seeds: 1 Moonberry each at the village seed maker (38,49), 15 a day, after scene ~458 (carry a Moonberry into the village after vanilla scene 112) | data |
| SBR-15 | Moonberry | Pepper Rex, mine floors 10 to 15, or a small chance from Sunberry Geodes (Silas sells 2 a day) | data |
| SBR-16 | Lunar Bean Juice | 1 Lunar Bean in a Keg, 4,320 minutes. 450g | data |
| SBR-17 | Marigold Tea | 1 Marigold in a Keg, 200 minutes. 100g. Marigold: summer forage in Sunberry Forest, Mountain, Farm and Cindersap Forest | data |
| SBR-18 | **Alpaca Wool** | Alpaca: Big Barn, grows up in 4 days, shears every 3 days. 520g. Price at Marnie's 9,000g (data 4,500, which the shop doubles). Locked until ~489, see SBR-19 | data, code |
| SBR-19 | Alpaca unlock | Iman 2 hearts ~459 (Sunberry Forest, sunny, 6:00 to 18:00); 4 hearts ~486 (village, sunny, 8:00 to 19:00); 6 hearts, letter on a sunny day, ~487 (village, sunny, 7:00 to 19:00); 8 hearts and 6 days later ~488 (Town, sunny, 9:00 to 19:00). Pick one order: 500 Wood, 350 Stone, or 30 red or pink items, into the box at Sunberry Forest (20,46), one month. Then ~489 (Sunberry Forest, sunny, 6:00 to 19:00) | data |
| SBR-20 | Alpaca Fabric | 1 Alpaca Wool in a Loom, 300 minutes. 720g | data |
| SBR-21 | Cinder Leaf | Slimes on every mine floor from 1, and most other monsters. Also 5 by letter after 5 uses of the Alchemy Table | data |
| SBR-22 | Carob | Carob Sapling, 5,000g at Ari's Market. Fruits in fall | data |
| SBR-23 | Sunberries | Seeds 110g at Ari's in summer, plus 5 by letter in summer. Also forage in Secret Forest 2 and Sunberry Farm | data |

- **SBR-24** (data) Shops. The till works while the owner stands at it.

| Shop | Owner | Hours at the till | Building |
|---|---|---|---|
| Ari's Market, village (87,49) | Ari | 9:00 to 16:00 (15:00 Wed) | 9:00 to 22:00 |
| Flower shop, Maia's house (31,48) | Jumana | About 9:00 to 15:00 | 9:00 to 20:00 |
| Blacksmith, Mountain (16,22) | Silas | About 9:00 to 16:00 on weekdays, to about 19:00 on weekends and rain | 9:00 to 22:00 |
| Weapons, same building | Maia | About 9:00 to 16:00 | same |
| D&D Café, village (49,25) | Derya, Diala | Varies by day | 9:00 to 22:00 |
| Clothes, village (49,13) | Ezra | 9:00 to about 16:00 (15:00 Sat in most seasons, 11:00 Wed) | 9:00 to 20:00 |
| Twilight Festival, Fall 26 from 16:00 | several | Paid in Twilight Feathers | village |

  Evidence: map OpenShop tiles, `Data/Schedules`, `FestivalData.json`. Travel time makes hours approximate.
- **SBR-25** (data) Order board at village (68,12): scene ~434, not in rain, after the Pelican Town board scene 15389722 (default setting). Maia's weapon orders 1 to 4 each add one weapon to her shop.

## 9. Dishes, crafts, fish

| ID | Recipe | Source | Ingredients |
|---|---|---|---|
| SBR-26 | Diala's Hot Chocolate | Letter, Diala 4 hearts | Milk, Sugar, Carob |
| SBR-27 | Ice Cream Bowl | Letter, Derya 5 hearts | Milk, Mango, Strawberry, Blueberry |
| SBR-28 | Chocolate Chip Cookies | Letter, Moon 6 hearts | Egg, Sugar, Wheat Flour, 3 Carob |
| SBR-29 | Cloudberry Pie | Letter, Miyoung 6 hearts | Milk, Sugar, Wheat Flour, 3 Cloudberry (summer forage) |
| SBR-30 | Mineral Grinder | Letter, Silas 4 hearts | 50 Stone, 3 Iridium Bar, 5 Refined Quartz |
| SBR-31 | Alchemy Table | Letter, Diala 4 hearts and seen ~427 | 60 Wood, 3 Cloth, 5 Refined Quartz |
| SBR-32 | Sunberry totem | Scene on Sunberry Road once you have travelled it on **30 days**. Build this into the route early | 1 Hardwood, 5 Fiber, 1 Sunberries |

  Evidence: CookingRecipes, CraftingRecipes, `TriggerActions/Mail.json`, Ev WarpTotemEvent (data). Mango needs Ginger Island, the travelling cart or similar.

| ID | Fish (13) | Where and when |
|---|---|---|
| SBR-33 | **Angler Jr**, once | Secret Forest 2, fall, Fishing 5, float (29 to 34, 18 to 19) |
| SBR-34 | **Aberrant**, once | Final mine cave, any season, Fishing 7, float (26 to 33, 26 to 28) |
| SBR-35 | Village | Firetail Guppy: fall, sun, 17:00 to 2:00. Emerald Snapper: rain, 6:00 to 19:00, not spring. Sea Cow: summer, 6:00 to 18:00 |
| SBR-36 | Forest | Eeltailed Catfish: spring or summer, rain, 6:00 to 11:00 or 19:00 to 2:00. Chartreuse Tilapia: summer or fall, 6:00 to 14:00. Bubbly Betta: spring or winter. Barkfish: always. Sea Cow: spring or fall |
| SBR-44 | Mountain, Farm | Bonbon Fish: always. Najelfish: 6:00 to 22:00. Azurean Carp: not winter |
| SBR-45 | **Mothfish**: **crab pot in Sunberry Forest only** |

  Evidence: Fish, Loc (data). Mothfish area: `Custom_SBV_SunberryForest` FishAreas. Showing new fish to Elias fills his book: rewards at 5, 8 and 13 species, legendary hint at 11.

## 10. Villagers and the seedling

- **SBR-37** (data) No Sunberry villager is locked by a friendship flag. Seventeen count for perfection. Most are out and about from day one, including Silas, Amina, Derya and Diala. Three are hidden until a scene:

| Villager | Unlock |
|---|---|
| Moon | ~402: enter Town on a sunny day after vanilla scene 112 (the wizard's first scene) |
| Aicha, Reihana | ~401 at the café (letter comes by day 2), wait for its topic to end, Diala and Derya at 2 hearts each, then ~427 in the village, sunny |
| Not friends for perfection | Nadia, Pan, the raccoon |

  Evidence: Char, `Data/Schedules`, Ev.
- **SBR-38** (data) No scene was found that removes a Sunberry villager. One answer to Moon in ~415 (8 hearts) costs 250 friendship.
- **SBR-39** (code) **The seedling quest.** Evidence: Ev ~445 to ~457, `GoldenSunberryStageToken.cs`.
  1. Reach the final cave: ~445 starts, then ~446 gives the quest.
  2. About 7 days later a letter arrives. Enter the village, sunny, 6:00 to 18:00: ~448.
  3. The plant then has six stages. Each needs at least **7 nights after you saw the last village scene**, and a total number of hearts across all residents: **10, 25, 50, 80, 120, 120**.
  4. Enter the village after each stage: ~451 or ~452 (sunny, 6:00 to 18:00), ~453, ~454, ~455, ~456, and ~457, which gives 2 Golden Sunberries.
- **SBR-40** (code) Good or bad branch depends only on having 10 total hearts by the first check. The bad branch costs time, nothing else.
- **SBR-41** (code) 120 hearts over the 17 residents is about 7 each. The fastest finish is about 50 days after the final cave, longer with rain. Clear the mine early, then see each village scene on the day it appears.
- **SBR-42** (data) **Do not sell or gift the first 2 berries.** Seed Maker first, then ship from the crop.
- **SBR-43** (data) Museum chain, needs Elias met: enter the Sunberry Museum (~474). Three one-month orders: 6 minerals (Annabergite, Blue Aura Quartz, Citrine, Moonberry, Purpurite, Serpentine; 20,000g), 6 artifacts (30,000g), 5 artifacts (40,000g). The finale (~477) gives 2 hearts with Elias and 1 heart with 13 others, a cheap push toward the 120.

## Not settled

- RDG-46 in play; how near Pika must stand (RDG-36).
- Source of The Ring of the Ridge Deities. Old Lucky Foxtail Charm: Lorenzo 1 heart scene …333, and the roaming spirit fox.
- How scene 100162 and the ladder behave if you visit Crystal Cave first (map data says the ladder still opens afterwards).
