# Stages: the unlock chain in order

Stardew Valley 1.6.15 (build 24356), solo, vanilla. Evidence marks: **data** (decoded table), **code** (IL method), **2 sources**, **1 source**. "Earliest" is the first day the game allows it, not a recommended pace. Day 1 = Spring 1 Year 1; Summer 1 = day 29, Fall 1 = 57, Winter 1 = 85, Spring 1 Year 2 = 113.

## A. Chain at a glance

| # | Unlock | Exact condition | Earliest | ID |
|---|---|---|---|---|
| 1 | Willy's shop and first rod | Willy's letter (Spring 2), then the Beach event, 6:00–17:10 | Spring 2 | STG-01 |
| 2 | Mines, landslide cleared | 5th day played | Spring 5 | STG-02 |
| 3 | Community Center | Enter Town by its west road, 8:00–13:00, sunny, from the 5th day | Spring 5 | STG-03 |
| 4 | Wizard's Tower, reading the bundles | Touch the note in the center, get the letter next morning, visit the Wizard | Day after 3 | STG-04 |
| 5 | Adventurer's Guild | Mine floor 5, then kill 10 slimes for the guild letter | Spring 5–6 | STG-05 |
| 6 | Farm cave choice | 25,000g earned in total; wake on the farm 6:00–12:00 | Earnings | STG-06 |
| 7 | Railroad | Opens on day 31; trains can pass from day 32 | Summer 3 | STG-07 |
| 8 | Special Orders board | More than 57 days played | Fall 2 Y1 | STG-08 |
| 9 | Desert, Skull Cavern | Vault room (42,500g) or Joja bus (40,000g); Skull Key from Mine floor 120 | Player-paced | STG-09 |
| 10 | Sewer, Krobus | 60 items donated to the museum, then the next farm morning | Player-paced | STG-10 |
| 11 | Quarry | Crafts Room or Joja bridge | Player-paced | STG-11 |
| 12 | Greenhouse | Pantry or Joja greenhouse | Player-paced | STG-12 |
| 13 | Raccoons | Pantry done, then a 10% roll each night | After 12 | STG-13 |
| 14 | Magnifying Glass, secret notes | Any winter day from Winter 1 | Winter 1 Y1 | STG-14 |
| 15 | Wizard quest line, Mutant Bug Lair, Witch's Swamp | Center complete (or Joja route complete) | After 9–12 | STG-15 |
| 16 | Movie theater | Center: see section E. Joja: 500,000g | After ceremony | STG-16 |
| 17 | Ginger Island | Center or Joja route complete, then repair the boat | After ceremony | STG-17 |
| 18 | Qi's Walnut Room | 100 walnuts found | Player-paced | STG-18 |
| 19 | Mastery Cave | All five skills at level 10 | Player-paced | STG-19 |
| 20 | Grandpa's evaluation | Year 3 | Spring 1 Y3 | STG-20 |
| 21 | Summit | Perfection total of 100, plus either route finished | Player-paced | STG-21 |

## B. Spring to summer, Year 1

- **STG-01** (data) `Data/mail` `spring_2_1` gives the letter and quest 13; `Data/Events/Beach` 739330 gives the Bamboo Pole. If the letter was missed, a trigger resends it on Spring 3 (`Data/TriggerActions` `Mail_Willy_ResendSpring21`). If Fishing is still level 0 after 27 days, a farm event (980559) hands over a Training Rod and one Fishing level.
- **STG-02** (code) `Mountain::DayUpdate` clears the landslide at 5 days played. First entry to the Mines gives the Rusty Sword and quest 14 (`Data/Events/Mine` 100162).
- **STG-03** (data; 2 sources with S022) `Data/Events/Town` 611439: more than 4 days played, 8:00–13:00, sunny, at tile (0,54). The day itself counts, so Spring 5 is the first chance if it is sunny.
- **STG-04** (code) `Forest::isWizardHouseUnlocked`: the tower opens with the note's letter, Joja membership, or all six rooms done. The notes appear in this order (`CommunityCenter::shouldNoteAppearInArea`): Crafts Room at once; Pantry and Fish Tank after 1 finished bundle; Boiler Room after 2; Bulletin Board after 3; Vault after 4.
- **STG-05** (data) Quests 14, 15 and 16. `guildQuest` mail starts quest 15 after floor 5; ten Green Slimes finish it.
- **STG-06** (data, code) `Data/Events/Farm` 65. See `missables.md` for the choice.
- **STG-07** (code) `Mountain::resetSharedState` removes the block at 31 days played; an earthquake plays that night (`Utility::pickFarmEvent`). `isLocationAccessible("Railroad")` needs more than 31 days, so trains start Summer 4. S022 gives the same Summer 3 opening (2 sources).
- **STG-08** (code, data) `Data/Events/Town` 15389722 and the board check. New offers appear on days 1, 8, 15 and 22 of each season.

## C. House, tools, bags and buildings

- **STG-22** (code) House, Robin, 3 days each: level 1 (kitchen) 10,000g + 450 Wood; level 2 (nursery) 65,000g + 100 Hardwood; level 3 (cellar) 100,000g. Renovations need level 2.
- **STG-23** (code) Backpack 24 slots 2,000g, 36 slots 10,000g.
- **STG-24** (code) Axe, pickaxe, hoe and watering can: 2,000 / 5,000 / 10,000 / 25,000g for copper / iron / gold / iridium, each with 5 matching bars, 2 days each, one tool at a time (`ShopBuilder::GetToolUpgradeData`, `Tool::actionWhenPurchased`).
- **STG-25** (data) Trash can: 1,000 / 2,500 / 5,000 / 12,500g with 5 matching bars. The pan's later tiers use the same upgrade path, but their table price is -1 (see Open).
- **STG-26** (data) Rods at Willy: Training Rod 25g; Fiberglass 1,800g at Fishing 2; Iridium 7,500g at Fishing 6; Advanced Iridium 25,000g after Fishing Mastery (`mastery_1`).
- **STG-27** (code) Community upgrades from Robin need house level 3 and either the center finished or Joja membership: Pam's house 500,000g + 950 Wood, then the shortcuts 300,000g. Three days each.
- **STG-28** (data) Buildings (`Data/Buildings`):

| Building | Gold | Materials | Days |
|---|---|---|---|
| Coop / Big / Deluxe | 4,000 / 10,000 / 20,000 | 300 Wood, 100 Stone / 400, 150 / 500, 200 | 3 / 2 / 2 |
| Barn / Big / Deluxe | 6,000 / 12,000 / 25,000 | 350 Wood, 150 Stone / 450, 200 / 550, 300 | 3 / 2 / 2 |
| Silo | 100 | 100 Stone, 10 Clay, 5 Copper Bar | 2 |
| Well | 1,000 | 75 Stone | 2 |
| Mill | 2,500 | 150 Wood, 50 Stone, 4 Cloth | 2 |
| Shed / Big Shed | 15,000 / 20,000 | 300 Wood / 550 Wood, 300 Stone | 2 / 2 |
| Fish Pond | 5,000 | 200 Stone, 5 Seaweed, 5 Green Algae | 2 |
| Stable | 10,000 | 100 Hardwood, 5 Iron Bar | 2 |
| Slime Hutch | 10,000 | 500 Stone, 10 Refined Quartz, 1 Iridium Bar | 2 |
| Pet Bowl | 5,000 | 25 Hardwood | 0 |
| Shipping Bin | 250 | 150 Wood | 0 |

- **STG-29** (data) Wizard buildings are instant and need the Magic Ink (section F): Junimo Hut 20,000g, 200 Stone, 9 Starfruit, 100 Fiber; Earth Obelisk 500,000g, 10 Iridium Bar, 10 Earth Crystal; Water Obelisk 500,000g, 5 Iridium Bar, 10 Clam, 10 Coral; Desert Obelisk 1,000,000g, 20 Iridium Bar, 10 Coconut, 10 Cactus Fruit; Island Obelisk 1,000,000g, 10 Iridium Bar, 10 Dragon Tooth, 10 Banana, after visiting the island; Gold Clock 10,000,000g. **Four obelisks and the clock are perfection items: 13,000,000g.**

## D. Mines and Skull Cavern

- **STG-30** (code) Standard Mine chests: floor 10 Leather Boots, 20 Steel Smallsword, 40 Slingshot, 50 Tundra Boots, 60 Crystal Dagger, 70 Master Slingshot, 80 Firewalker Boots, 90 Obsidian Edge, **100 Stardrop**, 110 Space Boots, **120 Skull Key** and the achievement The Bottom.
- **STG-31** (code) With the remixed mine rewards option, floors 10, 20, 50, 60, 80, 90 and 110 pick from lists; 40, 70, 100 and 120 do not change (`MineShaft::GetReplacementChestItem`).
- **STG-32** (data) The Guild's stock follows the deepest floor reached: 10, 15, 20, 25, 40, 45, 55, 60, 75, 80, 90, 110, 120. Lava Katana appears at 120 for 25,000g. The three Galaxy weapons appear after getting the Galaxy Sword.
- **STG-33** (code) Skull Cavern needs the Skull Key, except during the Desert Festival. Opening it starts quest 20: reach cavern floor 25 for 10,000g.
- **STG-34** (code) Cavern floor 100: a treasure chest, or Qi's scene if Secret Note 10 has been read (+25 maximum health, once). Floors 200 and 300 are treasure rooms with 2 and 3 chests.
- **STG-35** (code) The dangerous Mines version comes from the Qi order Danger in the Deep; reaching its floor 120 gives the achievement of that name.

## E. Community Center, bundle by bundle

- **STG-36** (code) A finished room's world change happens that night, one per night, so two rooms finished on one day take two nights.

| Room | What it opens |
|---|---|
| Crafts Room | Bridge to the Quarry |
| Pantry | Greenhouse; Garden Pot recipe next sunny morning; raccoon tree roll |
| Fish Tank | Glittering boulder removed; Copper Pan scene on the Mountain |
| Boiler Room | Minecarts (the Quarry stop also needs the bridge) |
| Vault | Bus to the Desert |
| Bulletin Board | 2 hearts (500 points) with every villager who cannot be dated |

- **STG-37** (code) Bulletin friendship: `LetterViewerMenu` adds 500 points to each non-dateable villager on reading the thank-you letter. **Read it after meeting everyone**: whether unmet villagers gain points is not confirmed.
- **STG-38** (data) Standard bundles. "Need" is how many of the listed items finish the bundle.

| Room | Bundle | Items | Need | Reward |
|---|---|---|---|---|
| Pantry | Spring Crops | Parsnip, Green Bean, Cauliflower, Potato | all | 20 Speed-Gro |
| Pantry | Summer Crops | Tomato, Hot Pepper, Blueberry, Melon | all | Quality Sprinkler |
| Pantry | Fall Crops | Corn, Eggplant, Pumpkin, Yam | all | Bee House |
| Pantry | Quality Crops | 5 Parsnip (gold+), 5 Melon (gold+), 5 Pumpkin (gold+), 5 Corn (gold+) | 3 | Preserves Jar |
| Pantry | Animal | Large Milk, Large Egg (brown), Large Egg (white), L. Goat Milk, Wool, Duck Egg | 5 | Cheese Press |
| Pantry | Artisan | Truffle Oil, Cloth, Goat Cheese, Cheese, Honey, Jelly, Apple, Apricot, Orange, Peach, Pomegranate, Cherry | 6 | Keg |
| Crafts Room | Spring Foraging | Wild Horseradish, Daffodil, Leek, Dandelion | all | 30 Spring Seeds |
| Crafts Room | Summer Foraging | Spice Berry, Grape, Sweet Pea | all | 30 Summer Seeds |
| Crafts Room | Fall Foraging | Common Mushroom, Wild Plum, Hazelnut, Blackberry | all | 30 Fall Seeds |
| Crafts Room | Winter Foraging | Winter Root, Crystal Fruit, Snow Yam, Crocus | all | 30 Winter Seeds |
| Crafts Room | Construction | 99 Wood, 99 Wood, 99 Stone, 10 Hardwood | all | Charcoal Kiln |
| Crafts Room | Exotic Foraging | Coconut, Cactus Fruit, Cave Carrot, Red Mushroom, Purple Mushroom, Maple Syrup, Oak Resin, Pine Tar, Morel | 5 | 5 Autumn's Bounty |
| Fish Tank | River Fish | Sunfish, Catfish, Shad, Tiger Trout | all | 30 Deluxe Bait |
| Fish Tank | Lake Fish | Largemouth Bass, Carp, Bullhead, Sturgeon | all | Dressed Spinner |
| Fish Tank | Ocean Fish | Sardine, Tuna, Red Snapper, Tilapia | all | 5 Warp Totem: Beach |
| Fish Tank | Night Fishing | Walleye, Bream, Eel | all | Glow Ring |
| Fish Tank | Specialty Fish | Pufferfish, Ghostfish, Sandfish, Woodskip | all | 5 Dish O' The Sea |
| Fish Tank | Crab Pot | Lobster, Crayfish, Crab, Cockle, Mussel, Shrimp, Snail, Periwinkle, Oyster, Clam | 5 | 3 Crab Pot |
| Boiler Room | Blacksmith's | Copper Bar, Iron Bar, Gold Bar | all | Furnace |
| Boiler Room | Geologist's | Quartz, Earth Crystal, Frozen Tear, Fire Quartz | all | 5 Omni Geode |
| Boiler Room | Adventurer's | 99 Slime, 10 Bat Wing, Solar Essence, Void Essence | 2 | Small Magnet Ring |
| Vault | 2,500g | 2,500g | all | 3 Chocolate Cake |
| Vault | 5,000g | 5,000g | all | 30 Quality Fertilizer |
| Vault | 10,000g | 10,000g | all | Lightning Rod |
| Vault | 25,000g | 25,000g | all | Crystalarium |
| Bulletin Board | Chef's | Maple Syrup, Fiddlehead Fern, Truffle, Poppy, Maki Roll, Fried Egg | all | 3 Pink Cake |
| Bulletin Board | Field Research | Purple Mushroom, Nautilus Shell, Chub, Frozen Geode | all | Recycling Machine |
| Bulletin Board | Enchanter's | Oak Resin, Wine, Rabbit's Foot, Pomegranate | all | 5 Gold Bar |
| Bulletin Board | Dye | Red Mushroom, Sea Urchin, Sunflower, Duck Feather, Aquamarine, Red Cabbage | all | Seed Maker |
| Bulletin Board | Fodder | 10 Wheat, 10 Hay, 3 Apple | all | Heater |
| Abandoned Joja Mart | The Missing | Wine (silver), Dinosaur Mayonnaise, Prismatic Shard, 5 Ancient Fruit (gold+), Void Salmon (gold+), Caviar | 5 | Theater |

- **STG-39** (data) Remixed bundles (`Data/RandomBundles`). "Pick" is how many of the listed items the game shows; "need" is how many must be given. Vault and The Missing Bundle do not change. In the Crafts Room, Pantry and Fish Tank, bundles sharing a slot are alternatives. The Boiler Room draws 3 of 5 and the Bulletin Board 5 of 11.

| Room | Slot | Bundle | Items | Pick / need | Reward |
|---|---|---|---|---|---|
| Crafts Room | 1 | Spring Foraging | Wild Horseradish, Daffodil, Leek, Dandelion, Spring Onion | 4 / 4 | 30 Spring Seeds |
| Crafts Room | 2 | Summer Foraging | Grape, Spice Berry, Sweet Pea | 3 / 3 | 30 Summer Seeds |
| Crafts Room | 3 | Fall Foraging | Common Mushroom, Wild Plum, Hazelnut, Blackberry | 4 / 4 | 30 Fall Seeds |
| Crafts Room | 4 | Winter Foraging | Winter Root, Crystal Fruit, Snow Yam, Crocus, Holly | 4 / 4 | 30 Winter Seeds |
| Crafts Room | 5 | Construction | 99 Wood, 99 Wood, 99 Stone, 10 Hardwood | 4 / 4 | 1 Charcoal Kiln |
| Crafts Room | 5 | Sticky | 500 Sap | 1 / 1 | 1 Charcoal Kiln |
| Crafts Room | 5 | Forest | 10 Moss, 200 Fiber, 10 Acorn, 10 Maple Seed | 3 / 3 | 1 Charcoal Kiln |
| Crafts Room | 6 | Exotic Foraging | Coconut, Cactus Fruit, Cave Carrot, Red Mushroom, Purple Mushroom, Maple Syrup, Oak Resin, Pine Tar, Morel | 9 / 5 | 5 Autumn's Bounty |
| Crafts Room | 6 | Wild Medicine | 5 Purple Mushroom, 5 Fiddlehead Fern, 5 White Algae, 5 Hops | 4 / 3 | 2 Cookout Kit |
| Pantry | 1 | Spring Crops | Parsnip, Green Bean, Cauliflower, Potato, Kale, Carrot | 4 / 4 | 20 Speed-Gro |
| Pantry | 2 | Summer Crops | Tomato, Hot Pepper, Blueberry, Melon, Summer Squash | 4 / 4 | 1 Quality Sprinkler |
| Pantry | 3 | Fall Crops | Corn, Eggplant, Pumpkin, Yam, Broccoli | 4 / 4 | 1 Bee House |
| Pantry | 4 | Quality Crops | [5 gold Parsnip or 5 gold Green Bean or 5 gold Cauliflower or 5 gold Potato], [5 gold Melon or 5 gold Hot Pepper or 5 gold Blueberry], [5 gold Pumpkin or 5 gold Eggplant or 5 gold Yam], [5 gold Corn] | 4 / 3 | 1 Preserves Jar |
| Pantry | 4 | Rare Crops | Ancient Fruit, Sweet Gem Berry | 2 / 1 | 1 Preserves Jar |
| Pantry | 5 | Animal | Large Milk, Large Egg (brown), Large Egg (white), L. Goat Milk, Wool, Duck Egg | 6 / 5 | 1 Cheese Press |
| Pantry | 5 | Fish Farmer's | 15 Roe, 15 Aged Roe, Squid Ink | 3 / 2 | 1 Worm Bin |
| Pantry | 5 | Garden | Tulip, Summer Spangle, Fairy Rose, Blue Jazz, Sunflower | 5 / 4 | 1 Quality Sprinkler |
| Pantry | 6 | Artisan | Truffle Oil, Cloth, Goat Cheese, Cheese, Honey, Jelly, Apple, Apricot, Orange, Peach, Pomegranate, Cherry | 12 / 6 | 1 Keg |
| Pantry | 6 | Brewer's | Mead, Wine, Juice, Pale Ale, Green Tea | 5 / 4 | 1 Keg |
| Fish Tank | 1 | River Fish | Sunfish, Catfish, Shad, Tiger Trout | 4 / 4 | 30 Deluxe Bait |
| Fish Tank | 2 | Lake Fish | Largemouth Bass, Carp, Bullhead, Sturgeon | 4 / 4 | 1 Dressed Spinner |
| Fish Tank | 3 | Ocean Fish | Sardine, Tuna, Red Snapper, Tilapia | 4 / 4 | 5 Warp Totem: Beach |
| Fish Tank | 4 | Night Fishing | Walleye, Bream, Eel | 3 / 3 | 1 Glow Ring |
| Fish Tank | 5 | Crab Pot | Lobster, Crayfish, Crab, Cockle, Mussel, Shrimp, Snail, Periwinkle, Oyster, Clam | 10 / 5 | 3 Crab Pot |
| Fish Tank | 6 | Specialty Fish | Pufferfish, Ghostfish, Sandfish, Woodskip | 4 / 4 | 5 Dish O' The Sea |
| Fish Tank | 6 | Quality Fish | gold Largemouth Bass, gold Shad, gold Tuna, gold Walleye | 4 / 4 | 5 Dish O' The Sea |
| Fish Tank | 6 | Master Fisher's | Lava Eel, Scorpion Carp, Octopus, Blobfish | 4 / 2 | 5 Dish O' The Sea |
| Boiler Room | random | Blacksmith's | Copper Bar, Iron Bar, Gold Bar | 3 / 3 | 1 Furnace |
| Boiler Room | random | Geologist's | Quartz, Earth Crystal, Frozen Tear, Fire Quartz | 4 / 4 | 5 Omni Geode |
| Boiler Room | random | Adventurer's | 99 Slime, 10 Bat Wing, Solar Essence, Void Essence, 10 Bone Fragment | 4 / 2 | 1 Small Magnet Ring |
| Boiler Room | random | Treasure Hunter's | Amethyst, Topaz, Emerald, Diamond, Ruby, Aquamarine | 6 / 5 | 1 Lucky Lunch |
| Boiler Room | random | Engineer's | Iridium Ore, Battery, 5 Refined Quartz | 3 / 3 | 2 Furnace |
| Bulletin Board | random | Chef's | Maple Syrup, Fiddlehead Fern, Truffle, Poppy, Maki Roll, Fried Egg | 6 / 6 | 1 Pink Cake |
| Bulletin Board | random | Dye | [Red Mushroom or Beet], [Sea Urchin or Amaranth], [Sunflower or Starfruit], [Duck Feather or Cactus Fruit], [Aquamarine or Blueberry], [Red Cabbage or Iridium Bar] | 6 / 6 | 1 Seed Maker |
| Bulletin Board | random | Field Research | Purple Mushroom, Nautilus Shell, Chub, Frozen Geode | 4 / 4 | 1 Recycling Machine |
| Bulletin Board | random | Fodder | 10 Wheat, 10 Hay, 3 Apple | 3 / 3 | 1 Heater |
| Bulletin Board | random | Enchanter's | Oak Resin, Wine, Rabbit's Foot, Pomegranate | 4 / 4 | 5 Gold Bar |
| Bulletin Board | random | Children's | Ancient Doll, Ice Cream, Cookie, 10 Salmonberry | 4 / 3 | 3 Battery |
| Bulletin Board | random | Forager's | 50 Salmonberry, 50 Blackberry, 15 Wild Plum | 3 / 2 | 3 Tapper |
| Bulletin Board | random | Home Cook's | 10 eggs of any kind, 10 milk of any kind, 100 Wheat Flour | 3 / 3 | 5 Complete Breakfast |
| Bulletin Board | random | Helper's | Prize Ticket, 5 Mystery Box | 2 / 2 | 1 Stardrop Tea |
| Bulletin Board | random | Spirit's Eve | Jack-O-Lantern, 10 Corn, 10 Bat Wing | 3 / 3 | 5 Complete Breakfast |
| Bulletin Board | random | Winter Star | 5 Holly, Plum Pudding, Stuffing, 5 Powdermelon | 4 / 2 | 3 Mystery Box |

- **STG-40** (code) The new-game option that guarantees Year 1 completion makes the Traveling Cart sell Red Cabbage Seeds on one visit, drawn between the 2nd and 30th (`Game1::loadForNewGame`). Night Market days also count down the visits (`Game1` new-day code, `NightMarket` check), so the 30th visit is Winter 16 and the option does not promise a seed before summer ends. With it off, the seed is only a random cart item in Year 1; Pierre sells it from Year 2.
- **STG-41** (1 source, S010 appendix D) A min-max run can finish the standard center by Fall 14 Year 1. Its bottlenecks are Snow Yam, Crocus and Nautilus Shell. A first-time player should plan on Year 2. Budget.
- **STG-42** (data) The finishing ceremony is Town event 191393: enter Town on a sunny day after all six rooms, with no Joja purchase and no membership. **Seeing it grants Local Legend.**
- **STG-43** (code) Movie theater, center route: after the ceremony, a rainy or stormy night opens the abandoned JojaMart; the Missing Bundle there builds the theater the next day. Winter weather is snow, so **a winter finish usually delays the theater to spring**.

### Joja alternative

- **STG-44** (code) Membership 5,000g from Morris, once event 611439 has been seen and the center is not complete. Joining ends bundle work.
- **STG-45** (code) Bus 40,000g, minecarts 15,000g, bridge 25,000g, greenhouse 35,000g, panning 20,000g: 135,000g plus membership, one order at a time. Then a sunny Town visit (event 502261) grants the Joja achievement. The theater costs 500,000g more.
- **STG-46** (code) What each route loses:

| | Community Center | Joja |
|---|---|---|
| Achievement | Local Legend | Joja Co. Member of the Year |
| Grandpa points | Up to 3 | None of those 3 |
| Auto-Petter for sale at JojaMart (50,000g) | No | Yes |
| Bundle rewards, Bulletin friendship | Yes | Only bundles done before joining |
| Theater, island, Wizard quests, Summit, raccoons | Yes | Yes |

- **STG-47** (code, 2 sources) **The two achievements exclude each other on one save.** Bundles and Joja purchases can be mixed, but any Joja purchase or membership blocks 191393. All achievements therefore need a second save for the other route. Nothing else in the achievement list or in Perfection depends on the route.

## F. Desert to the Witch

- **STG-48** (data, code) Sewer: 60 donations flag event 295672; the next farm morning (6:00–7:00) Gunther brings the Rusty Key.
- **STG-49** (data, code) Wizard chain, in order: Railroad event 529952 once either route is complete gives quest 28; talk to Krobus, which opens the Mutant Bug Lair inside the Sewer; take the talisman from its chest; use it at the Railroad cave to reach the Witch's Swamp; give the Henchman one Void Mayonnaise (quest 27; it can be fished in the swamp if you carry none); pick up the Magic Ink in the Witch's Hut. This enables the obelisks and the Gold Clock.
- **STG-50** (code) The Wizard's basement needs 1,000 points (4 hearts). Changing appearance costs 500g.
- **STG-51** (code) Mr. Qi chain: Battery Pack in the bus tunnel box, Rainbow Shell at the Railroad box, 10 Beets in the mayor's fridge, Solar Essence to the desert sand dragon, then the lumber pile beside the farmhouse for the Club Card and the casino.

## G. Ginger Island

- **STG-52** (data, code) Willy's back-room letter comes after either route completes. Repair the boat with 200 Hardwood, 5 Iridium Bars and 5 Battery Packs; it sails the next day. Tickets cost 1,000g. Arriving grants A Distant Shore.
- **STG-53** (code) Walnuts spent:

| Unlock | Cost | Needs |
|---|---|---|
| Leo's hut, first parrot | 1 | – |
| West side (turtle) | 10 | First parrot |
| Farmhouse | 20 | West |
| Mailbox | 5 | Farmhouse |
| Farm obelisk | 20 | Mailbox |
| Resort | 20 | Farmhouse |
| Dig site bridge | 10 | West |
| Island Trader | 10 | Farmhouse |
| Parrot Express | 10 | – |
| Volcano bridge | 5 | Caldera reached, west |
| Volcano shortcut | 5 | West |
| **Total** | **116** | of 130 |

- **STG-54** (code) Qi's Walnut Room counts walnuts **found**, not held: 100. Leo's event 1039573 needs 10 found.
- **STG-55** (code) Any walnuts still missing can be bought from the Golden Parrot for 10,000g each; it gives all remaining ones at once, overnight. Its perch is on Island North, asks for no other unlock, and is there while fewer than 130 are found.
- **STG-56** (data) Leo moves to the valley after his 2, 4 and 6 heart events (6497423, 6497421, 6497428).

## H. Endgame

- **STG-57** (code) Raccoons: with the Pantry done, each night has a 10% chance of the wind event. Repair the stump with 100 Hardwood (quest 134). Bundles are then 7 days apart. Every bundle asks for items from one theme; the first five run through the themes in order, later ones are random:

| Theme | Asks for |
|---|---|
| 1 | 5 of one shore or crab-pot catch, and a Smoked Fish |
| 2 | Dried Fruit and a Jelly |
| 3 | Dried Mushrooms and 5 Cave Carrot or White Algae |
| 4 | Juice and a Pickle made from seasonal vegetables |
| 5 | Monster loot, minerals or shore items, for example 99 Slime or 1 Diamond |

  Item season is the season when you first open the bundle, or the next one after day 21. Rewards: 25 seasonal seeds, Raccoon Journal, Raccoon Hat, 5 Fairy Dust, Jungle Tank, then a random pool.
- **STG-58** (code) **Good Neighbors needs nine bundles, not eight.** `Forest::resetLocalState` counts babies as bundles minus 1, and takes off another one during the 7 days after a bundle. Eight babies means nine bundles plus 7 days, or ten. At 7 days apart that is at least 63 days after the first bundle. S020 says eight; the code wins.
- **STG-59** (code) Mastery Cave: 10,000 / 25,000 / 45,000 / 70,000 / 100,000 mastery experience in total for the five claims.
- **STG-60** (code) Grandpa: event 558291 plays in the farmhouse from Year 3. Points out of 21: money earned 50k, 100k, 200k, 300k, 500k (1 each), 1M (2); museum complete, Skull Key, Rusty Key, Master Angler, Full Shipment (1 each); center 3; married with house level 2, 1; five villagers at 1,975 points, 1, ten, 1; skill total 15 and 25 as farmer level, 1 each; pet at full love 1. Four candles need 12 and give the Statue of Perfection. Below four, a Diamond at the shrine calls a new evaluation. **Nothing is lost by scoring late.**
- **STG-61** (code) Perfection weights: shipping 15, obelisks 4, Gold Clock 10, monster goals 10, great friends 11, farmer level 5, stardrops 10, cooking 10, crafting 10, fish 10, walnuts 5. Dateable villagers count at 8 hearts, others at 10. The Wedding Ring recipe is not counted.
- **STG-62** (code) The Summit opens the morning after the total reaches 100, if either route is finished. Entering it grants the achievement.
- **STG-63** (code) Fizz sells perfection waivers at 500,000g for 1 point each, and the Summit check adds them. This is an intended shop, not an exploit, but it skips real completion: recommend against it for a 100% guide.
- **STG-64** (code) Stardrops, 7: Fair, Mine floor 100, Krobus 20,000g, museum complete, spouse at 12.5 hearts (3,125 points), Master Angler letter, Old Master Cannoli (Sweet Gem Berry).

## Open

- Event precondition letters were matched to code handlers by name and by data behaviour; the alias table itself is not in the dump.
- Pan upgrades beyond copper: the table price is -1. The conventional path gives 2,000g-style prices for tool levels 1–4, so the real price for iron, gold and iridium pans is unconfirmed. Check Clint's menu.
- Whether a Rain Totem used in winter can trigger the JojaMart lightning.
- Whether the Bulletin friendship reaches villagers you have not met.
