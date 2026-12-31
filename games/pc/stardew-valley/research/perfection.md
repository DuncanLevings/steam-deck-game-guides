# What 100% means: Perfection and the full lists (COV)

**These are the unmodded counts.** The rules are the same with the mods; the modded counts are in [mod-coverage.md](mod-coverage.md).

Game 1.6.15 build 24356, solo. Lists between `gen` markers are written by `source-notes/tools/cov-tables.cjs` from the decoded data. The same lists feed `coverage.json` through `source-notes/tools/coverage.cjs`. Where to get each item is in [obtain.md](obtain.md); achievements are in [achievements.md](achievements.md); checks are in [cov-checks.md](source-notes/readers/cov-checks.md).

## The formula

**COV-01 (code: `Utility::percentGameComplete` and its lambdas `Utility/<>c::<percentGameComplete>b__158_0` to `_7`).** Eleven categories add up to 100 points.

| Category | Points | How it scores |
|---|---|---|
| Items shipped | 15 | share of 154 items shipped at least once |
| Slayer goals | 10 | all 12 done or nothing |
| Great friends | 11 | share of 34 villagers at their target hearts |
| Farmer level | 5 | level out of 25 |
| Stardrops | 10 | all found or nothing |
| Cooking | 10 | share of 81 recipes cooked |
| Crafting | 10 | share of 149 recipes crafted |
| Fish | 10 | share of 72 fish caught |
| Golden Walnuts | 5 | share of 130 |
| Obelisks | 4 | 1 point per type, 4 types |
| Gold Clock | 10 | built or not |

| Claim | Rule | Evidence |
|---|---|---|
| COV-02 | The game checks the total overnight. At 100% (waivers included) it sets the farm as perfect | code: `Game1::_newDayAfterFade` |
| COV-03 | The perfection scene the next morning also needs the Community Center or Joja route finished | code: `Utility` farm-event pick for perfection |
| COV-04 | The Summit gives the Perfection achievement only once the farm is perfect | code: `Summit::resetLocalState` |
| COV-05 | In solo play the total is yours alone. In co-op the best single farmer counts per category | code: `Utility::GetFarmCompletion` |

**Waivers (COV-06, code: `GameLocation::answerDialogueAction` `Fizz_Yes`, `NetWorldState::PerfectionWaivers`).** Fizz sells +1% for 500,000g each, with no purchase limit seen. He refuses once you are at 100%.

**Finding Fizz (COV-07, code: `GameLocation::ShowQiCat`, `GameLocation::MakeMapModifications`).** Read the perfection tracker in Qi's Walnut Room once. A letter comes the next day. Fizz then stands in the island mushroom cave (`IslandNorthCave1`, tile 6, 3). The Walnut Room opens at 100 walnuts (S020 and S022).

Waivers are an intended system, not an exploit. They are also a shortcut past real content: this guide counts 100% as every category filled, and treats a waiver as the owner's choice. The money compares as follows: 1% of shipping is about 10 items, 1% of cooking about 8 dishes, 1% of the walnut score 26 walnuts.

## Items shipped: 154

**COV-10 (code: `Object::isPotentialBasicShipped`, `Utility::getFarmerItemsShippedPercent`).** An item counts when all of these hold. Coffee Bean always counts.

- Type is not Arch, Fish, Minerals or Cooking.
- Category is none of -999, -103, -102, -96, -74, -29, -24, -22, -21, -20, -19, -14, -12, -8, -7, -2, 0.
- It isn't flagged `ExcludeFromShippingCollection`.

| Claim | Edge case | Evidence |
|---|---|---|
| COV-11 | Only the shipping bin counts. Selling to a shop doesn't | code: `ShippingMenu::parseItems`, `Farmer::shippedBasic` |
| COV-12 | White and brown eggs are separate, in both sizes: 4 items | data: `Objects` 174, 176, 180, 182 |
| COV-13 | One jar, bottle or dried bag of any flavour covers Jelly, Pickles, Wine, Juice, Dried Fruit and so on. Raisins are separate | data: `Objects`, `Machines` |
| COV-14 | Not needed: gems, cooked food, fish, seeds, Golden Egg, Qi Fruit | code: the rule above |

<!-- gen:ship -->
| Group | Count | Items (id) |
|---|---|---|
| Vegetables | 26 | Parsnip (24), Green Bean (188), Cauliflower (190), Potato (192), Garlic (248), Kale (250), Tomato (256), Fiddlehead Fern (259), Wheat (262), Radish (264), Red Cabbage (266), Corn (270), Unmilled Rice (271), Eggplant (272), Artichoke (274), Pumpkin (276), Bok Choy (278), Yam (280), Beet (284), Amaranth (300), Hops (304), Tea Leaves (815), Taro Root (830), Carrot (Carrot), Summer Squash (SummerSquash), Broccoli (Broccoli) |
| Fruit | 26 | Coconut (88), Cactus Fruit (90), Banana (91), Rhubarb (252), Melon (254), Blueberry (258), Hot Pepper (260), Starfruit (268), Cranberries (282), Salmonberry (296), Spice Berry (396), Grape (398), Strawberry (400), Wild Plum (406), Blackberry (410), Crystal Fruit (414), Ancient Fruit (454), Apple (613), Apricot (634), Orange (635), Peach (636), Pomegranate (637), Cherry (638), Pineapple (832), Mango (834), Powdermelon (Powdermelon) |
| Artisan goods | 23 | Pale Ale (303), Mayonnaise (306), Duck Mayonnaise (307), Void Mayonnaise (308), Honey (340), Pickles (342), Jelly (344), Beer (346), Wine (348), Juice (350), Cheese (424), Goat Cheese (426), Cloth (428), Truffle Oil (432), Caviar (445), Aged Roe (447), Mead (459), Green Tea (614), Dinosaur Mayonnaise (807), Raisins (Raisins), Dried Fruit (DriedFruit), Dried Mushrooms (DriedMushrooms), Smoked Fish (SmokedFish) |
| Greens and forage | 18 | Wild Horseradish (16), Daffodil (18), Leek (20), Dandelion (22), Cave Carrot (78), Sap (92), Morel (257), Chanterelle (281), Holly (283), Spring Onion (399), Common Mushroom (404), Hazelnut (408), Winter Root (412), Snow Yam (416), Red Mushroom (420), Purple Mushroom (422), Ginger (829), Magma Cap (851) |
| Metals and ores | 14 | Copper Bar (334), Iron Bar (335), Gold Bar (336), Iridium Bar (337), Refined Quartz (338), Copper Ore (378), Iron Ore (380), Coal (382), Gold Ore (384), Iridium Ore (386), Cinder Shard (848), Bone Fragment (881), Radioactive Ore (909), Radioactive Bar (910) |
| Flowers | 8 | Poppy (376), Sweet Pea (402), Crocus (418), Sunflower (421), Tulip (591), Summer Spangle (593), Fairy Rose (595), Blue Jazz (597) |
| Eggs | 7 | Large Egg (white) (174), Egg (white) (176), Egg (brown) (180), Large Egg (brown) (182), Ostrich Egg (289), Void Egg (305), Duck Egg (442) |
| Building resources | 7 | Clay (330), Wood (388), Stone (390), Hardwood (709), Fiber (771), Battery Pack (787), Moss (Moss) |
| Beach and other sellables | 6 | Nautilus Shell (392), Coral (393), Rainbow Shell (394), Sea Urchin (397), Roe (812), Squid Ink (814) |
| Monster loot | 5 | Bug Meat (684), Slime (766), Bat Wing (767), Solar Essence (768), Void Essence (769) |
| Milk | 4 | Milk (184), Large Milk (186), Goat Milk (436), L. Goat Milk (438) |
| Tapper syrups | 4 | Maple Syrup (724), Oak Resin (725), Pine Tar (726), Mystic Syrup (MysticSyrup) |
| Animal products | 3 | Wool (440), Duck Feather (444), Rabbit's Foot (446) |
| Rare sellables | 2 | Sweet Gem Berry (417), Truffle (430) |
| Seeds | 1 | Coffee Bean (433) |
<!-- /gen -->

## Fish: 72

**COV-20 (code).** Counts every object of type Fish without `ExcludeFromFishingCollection`. That includes 10 crab-pot catches, 3 algae and seaweed, 3 jellies and the Goby.

| Claim | Edge case | Evidence |
|---|---|---|
| COV-21 | The five Extended Family fish (ids 898-902) are not counted | data: `Objects` |
| COV-22 | Only a rod or crab pot catch registers. Fish pond output, bought fish and foraged shellfish don't | code: callers of `Farmer::caughtFish` |

<!-- gen:fish -->
| Kind | Count | Fish (id) |
|---|---|---|
| Rod | 62 | Pufferfish (128), Anchovy (129), Tuna (130), Sardine (131), Bream (132), Largemouth Bass (136), Smallmouth Bass (137), Rainbow Trout (138), Salmon (139), Walleye (140), Perch (141), Carp (142), Catfish (143), Pike (144), Sunfish (145), Red Mullet (146), Herring (147), Eel (148), Octopus (149), Red Snapper (150), Squid (151), Seaweed (152), Green Algae (153), Sea Cucumber (154), Super Cucumber (155), Ghostfish (156), White Algae (157), Stonefish (158), Crimsonfish (159), Angler (160), Ice Pip (161), Lava Eel (162), Legend (163), Sandfish (164), Scorpion Carp (165), Flounder (267), Midnight Carp (269), Mutant Carp (682), Sturgeon (698), Tiger Trout (699), Bullhead (700), Tilapia (701), Chub (702), Dorado (704), Albacore (705), Shad (706), Lingcod (707), Halibut (708), Woodskip (734), Glacierfish (775), Void Salmon (795), Slimejack (796), Midnight Squid (798), Spook Fish (799), Blobfish (800), Stingray (836), Lionfish (837), Blue Discus (838), Sea Jelly (SeaJelly), Cave Jelly (CaveJelly), River Jelly (RiverJelly), Goby (Goby) |
| Crab pot | 10 | Clam (372), Lobster (715), Crayfish (716), Crab (717), Cockle (718), Mussel (719), Shrimp (720), Snail (721), Periwinkle (722), Oyster (723) |
<!-- /gen -->

## Great friends: 34 villagers

**COV-30 (code: `Utility::getMaxedFriendshipPercent`; data: `Characters`).** The target is 8 hearts for the 12 you could marry and 10 for everyone else.

| Claim | Edge case | Evidence |
|---|---|---|
| COV-31 | You don't have to date anyone for Perfection. 8 hearts is the undated cap | code: `Utility::GetMaximumHeartsForCharacter` |
| COV-32 | The check reads current points, so hearts lost before the check count against you | code |
| COV-33 | Late arrivals count: Kent, Leo, Krobus, Dwarf, Sandy | data: `Characters` |
| COV-34 | Fizz, Marlon, Gil, Gunther, Morris, Birdie, Mister Qi and other non-social characters don't count | data: `Characters` `PerfectionScore`, `CanSocialize` |

<!-- gen:villagers -->
| Hearts | Count | Villagers |
|---|---|---|
| 8 (2,000 points) | 12 | Abigail, Elliott, Emily, Haley, Harvey, Alex, Leah, Maru, Penny, Sam, Sebastian, Shane |
| 10 (2,500 points) | 22 | Caroline, Clint, Demetrius, Willy, Evelyn, George, Gus, Jas, Jodi, Kent, Lewis, Linus, Marnie, Pam, Pierre, Robin, Vincent, Wizard, Dwarf, Sandy, Krobus, Leo |
<!-- /gen -->

## Slayer goals: 12, all needed

**COV-40 (code: `AdventureGuild::areAllMonsterSlayerQuestsComplete`, `Stats::checkForMonsterSlayerAchievement`; data: `MonsterSlayerQuests`).** Kill counts alone finish a goal. You don't need to collect the rewards.

<!-- gen:slayer -->
| Goal (id) | Kills | Monsters counted | Gil's reward |
|---|---|---|---|
| Slimes (Slimes) | 1000 | Green Slime, Frost Jelly, Sludge, Tiger Slime | Slime Charmer Ring |
| Void Spirits (Shadows) | 150 | Shadow Guy, Shadow Shaman, Shadow Brute, Shadow Sniper | Savage Ring |
| Bats (Bats) | 200 | Bat, Frost Bat, Lava Bat, Iridium Bat | Vampire Ring |
| Skeletons (Skeletons) | 50 | Skeleton, Skeleton Mage | Skeleton Mask |
| Cave Insects (Insects) | 80 | Grub, Fly, Bug | Insect Head |
| Duggies (Duggy) | 30 | Duggy, Magma Duggy | Hard Hat |
| Dust Sprites (DustSpirits) | 500 | Dust Spirit | Burglar's Ring |
| Rock Crabs (Crabs) | 60 | Rock Crab, Lava Crab, Iridium Crab | Crabshell Ring |
| Mummies (Mummies) | 100 | Mummy | Arcane Hat |
| Pepper Rex (Dinos) | 50 | Pepper Rex | Knight's Helmet |
| Serpents (Serpents) | 250 | Serpent, Royal Serpent | Napalm Ring |
| Magma Sprites (FlameSpirits) | 150 | Magma Sprite, Magma Sparker | none |
<!-- /gen -->

## Farmer level

**COV-41 (code: `Farmer::get_Level`).** Level is the sum of all skills divided by 2, rounded down. 25 needs all five skills at 10. Mastery is not part of Perfection by itself, but eight crafting recipes need it (**COV-55**).

## Stardrops: 7

**COV-42 (code: `Utility::foundAllStardrops`; data: `Shops`).** All seven flags, or maximum energy of 508, count as done.

<!-- gen:stardrops -->
| Flag | Source | Constraint |
|---|---|---|
| `CF_Fair` | Stardew Valley Fair shop, 2,000 star tokens | fall 16, any year |
| `CF_Fish` | Willy's letter the day after catching all 72 fish | late game |
| `CF_Mines` | chest on Mines floor 100 | from about year 1 |
| `CF_Sewer` | Krobus shop, 20,000g | needs the Rusty Key (60 museum donations) |
| `museumComplete` | museum reward for all 95 donations | luck-bound |
| `CF_Spouse` | talk to your spouse at 12.5 hearts (3,125 points) | needs marriage |
| `CF_Statue` | give a Sweet Gem Berry to the statue in the Secret Woods | Rare Seed from the cart, 24 days |
<!-- /gen -->

## Golden Walnuts: 130

**COV-45 (code: `IslandHut::ShowNutHint`, plus each source's own method).** The sources below add up to exactly 130, which is also the cap in the formula.

<!-- gen:walnutsum -->
| Area | Walnuts |
|---|---|
| Island North | 17 |
| Island Field Office | 13 |
| Island West | 52 |
| Volcano | 19 |
| Island South East | 11 |
| Island East | 11 |
| Island South | 1 |
| Anywhere on the island | 6 |
| **Total** | 130 |
<!-- /gen -->

| Claim | Fact | Evidence |
|---|---|---|
| COV-46 | 30 walnuts come from random rolls, capped at 5 per source: mussel nodes, island crops, island fishing, volcano barrels, stones and monsters. Work them into normal play | code: `RequestLimitedNutDrops` callers |
| COV-47 | The Golden Parrot sells every remaining walnut at 10,000g each, overnight. An intended system, and another shortcut for the owner to rule on | code: `ParrotUpgradePerch` |
| COV-48 | The two Field Office surveys: 22 purple flowers, 18 purple starfish | 2 sources: `IslandFieldOffice` and S022 |
| COV-49 | The buried walnut at Island North 19, 39 needs the dig site bridge | code |
| COV-50 | Pirates (darts) are in on even days from 20:00 when it isn't raining | 2 sources: `IslandSouthEastCave::isPirateNight` and S022 |

Coordinates are map tiles, x then y.

<!-- gen:walnuts -->
| Area | Count | Tracking key | How |
|---|---|---|---|
| Island North | 1 | `Bush_IslandNorth_13_33` | shake bush at 13, 33 |
| Island North | 1 | `Bush_IslandNorth_5_30` | shake bush at 5, 30 |
| Island North | 1 | `Bush_IslandNorth_4_42` | shake bush at 4, 42 |
| Island North | 1 | `Bush_IslandNorth_45_38` | shake bush at 45, 38 |
| Island North | 1 | `Bush_IslandNorth_47_40` | shake bush at 47, 40 |
| Island North | 1 | `Bush_IslandNorth_20_26` | shake bush at 20, 26 |
| Island North | 1 | `Bush_IslandNorth_9_84` | shake bush at 9, 84 |
| Island North | 1 | `Bush_IslandNorth_56_27` | shake bush at 56, 27 |
| Island North | 1 | `Buried_IslandNorth_19_39` | dig at 19, 39 |
| Island North | 1 | `Buried_IslandNorth_19_13` | dig at 19, 13 |
| Island North | 1 | `Buried_IslandNorth_57_79` | dig at 57, 79 |
| Island North | 1 | `Buried_IslandNorth_54_21` | dig at 54, 21 |
| Island North | 1 | `Buried_IslandNorth_42_77` | dig at 42, 77 |
| Island North | 1 | `Buried_IslandNorth_62_54` | dig at 62, 54 |
| Island North | 1 | `Buried_IslandNorth_26_81` | dig at 26, 81 |
| Island North | 1 | `Island_N_BuriedTreasureNut` | journal scrap treasure |
| Island North | 1 | `TreeNutShot` | slingshot shot at the nut in the tree (tiles 57-60, 9) |
| Island Field Office | 1 | `IslandLeftPlantRestored` | purple flower survey, answer 22 |
| Island Field Office | 1 | `IslandRightPlantRestored` | purple starfish survey, answer 18 |
| Island Field Office | 1 | `IslandBatRestored` | donate Mummified Bat |
| Island Field Office | 1 | `IslandFrogRestored` | donate Mummified Frog |
| Island Field Office | 6 | `IslandCenterSkeletonRestored` | donate skull, spine, tail, 2 legs, ribs |
| Island Field Office | 3 | `IslandSnakeRestored` | donate snake skull and 2 vertebrae |
| Island West | 1 | `Bush_IslandWest_104_3` | shake bush at 104, 3 |
| Island West | 1 | `Bush_IslandWest_31_24` | shake bush at 31, 24 |
| Island West | 1 | `Bush_IslandWest_38_56` | shake bush at 38, 56 |
| Island West | 1 | `Bush_IslandWest_75_29` | shake bush at 75, 29 |
| Island West | 1 | `Bush_IslandWest_64_30` | shake bush at 64, 30 |
| Island West | 1 | `Bush_IslandWest_54_18` | shake bush at 54, 18 |
| Island West | 1 | `Bush_IslandWest_25_30` | shake bush at 25, 30 |
| Island West | 1 | `Bush_IslandWest_15_3` | shake bush at 15, 3 |
| Island West | 1 | `Buried_IslandWest_21_81` | dig at 21, 81 |
| Island West | 1 | `Buried_IslandWest_62_76` | dig at 62, 76 |
| Island West | 1 | `Buried_IslandWest_39_24` | dig at 39, 24 |
| Island West | 1 | `Buried_IslandWest_88_14` | dig at 88, 14 |
| Island West | 1 | `Buried_IslandWest_43_74` | dig at 43, 74 |
| Island West | 1 | `Buried_IslandWest_30_75` | dig at 30, 75 |
| Island West | 3 | `IslandWestCavePuzzle` | crystal memory cave |
| Island West | 1 | `SandDuggy` | Sand Duggy whack-a-mole |
| Island West | 1 | `TigerSlimeNut` | Tiger Slime kill |
| Island West | 5 | `MusselStone` | mussel nodes, 10% each |
| Island West | 5 | `IslandFarming` | harvesting crops on the island, 5% each |
| Island West | 1 | `Island_W_BuriedTreasureNut` | journal scrap treasure |
| Island West | 1 | `Island_W_BuriedTreasureNut2` | journal scrap treasure |
| Island West | 1 | `Bush_CaptainRoom_2_4` | bush inside the shipwreck at 2, 4 |
| Island West | 5 | `IslandGourmand1` | Gourmand Frog: Melon grown on the island farm |
| Island West | 5 | `IslandGourmand2` | Gourmand Frog: Wheat |
| Island West | 5 | `IslandGourmand3` | Gourmand Frog: Garlic |
| Island West | 5 | `gotBirdieReward` | Birdie trade quest |
| Volcano | 1 | `VolcanoNormalChest` | open a common dungeon chest |
| Volcano | 1 | `VolcanoRareChest` | open a rare dungeon chest |
| Volcano | 5 | `VolcanoBarrel` | barrels, 10% each |
| Volcano | 5 | `VolcanoMining` | stones, 3% each |
| Volcano | 5 | `VolcanoMonsterDrop` | monsters, 5% each |
| Volcano | 1 | `Bush_Caldera_28_36` | shake bush at 28, 36 |
| Volcano | 1 | `Bush_Caldera_9_34` | shake bush at 9, 34 |
| Island South East | 5 | `Mermaid` | rainy-day flute block puzzle |
| Island South East | 1 | `StardropPool` | fish in the star pool (tiles 18-20, 20-22) |
| Island South East | 1 | `Buried_IslandSouthEast_25_17` | dig at 25, 17 |
| Island South East | 1 | `Buried_IslandSouthEastCave_36_26` | dig at 36, 26 |
| Island South East | 3 | `Darts` | Pirate Cove darts: 20, then 15, then 10 darts |
| Island East | 1 | `TreeNut` | shake the tree beside Leo's hut |
| Island East | 1 | `Bush_IslandEast_17_37` | shake bush at 17, 37 |
| Island East | 3 | `BananaShrine` | Banana on the shrine |
| Island East | 5 | `IslandShrinePuzzle` | four gem birds puzzle |
| Island East | 1 | `Bush_IslandShrine_23_34` | shake bush at 23, 34 |
| Island South | 1 | `Bush_IslandSouth_31_5` | shake bush at 31, 5 |
| Anywhere on the island | 5 | `IslandFishing` | fishing on the island, 15% each catch |
| Anywhere on the island | 1 | `GoldenCoconutCracked` | first Golden Coconut cracked at Clint |
<!-- /gen -->

## Obelisks and Gold Clock: 13,000,000g

**COV-51 (data: `Buildings`; code: `Utility::GetObeliskTypesBuilt`).** Two of the same obelisk count once.

<!-- gen:buildings -->
| Building | Gold | Materials | Condition |
|---|---|---|---|
| Water Obelisk | 500,000g | 5 Iridium Bar, 10 Clam, 10 Coral | none |
| Earth Obelisk | 500,000g | 10 Iridium Bar, 10 Earth Crystal | none |
| Desert Obelisk | 1,000,000g | 20 Iridium Bar, 10 Coconut, 10 Cactus Fruit | none |
| Island Obelisk | 1,000,000g | 10 Iridium Bar, 10 Dragon Tooth, 10 Banana | PLAYER_HAS_MAIL Any Visited_Island |
| Gold Clock | 10,000,000g | none | none |
<!-- /gen -->

## Cooking: 81

**COV-52 (code: `Utility::getCookedRecipesPercent`).** A dish counts when you know the recipe and have cooked it yourself. Buying or being given the dish doesn't count. Cooking needs the first house upgrade or a Cookout Kit.

| Claim | Fact | Evidence |
|---|---|---|
| COV-53 | 32 recipes air on TV on Sundays in a fixed two-year cycle. Wednesday reruns favour one you haven't learned | data: `TV/CookingChannel`; code: `TV::getWeeklyRecipe`, `getRerunWeek`. S020 agrees on all 32 dates |
| COV-54 | The Queen of Sauce Cookbook (Bookseller, 50,000g, at 100 walnuts) teaches every TV recipe you are missing | code: `Object::readBook`; data: `Shops` |

"any fish", "any egg", "any milk" and "any wild seeds" are category ingredients.

<!-- gen:cook -->
| # | Recipe | Ingredients | Learned from |
|---|---|---|---|
| 1 | Fried Egg | 1 any egg | known from start |
| 2 | Omelet | 1 any egg, 1 any milk | TV Year 1 Spring 28; Gus 100g |
| 3 | Salad | 1 Leek, 1 Dandelion, 1 Vinegar | Emily 3 hearts (mail) |
| 4 | Cheese Cauliflower (key Cheese Cauli.) | 1 Cauliflower, 1 Cheese | Pam 3 hearts (mail) |
| 5 | Baked Fish | 1 Sunfish, 1 Bream, 1 Wheat Flour | TV Year 1 Summer 7 |
| 6 | Parsnip Soup | 1 Parsnip, 1 any milk, 1 Vinegar | Caroline 3 hearts (mail) |
| 7 | Vegetable Medley (key Vegetable Stew) | 1 Tomato, 1 Beet | Caroline 7 hearts (mail) |
| 8 | Complete Breakfast | 1 Fried Egg, 1 any milk, 1 Hashbrowns, 1 Pancakes | TV Year 2 Spring 21 |
| 9 | Fried Calamari | 1 Squid, 1 Wheat Flour, 1 Oil | Jodi 3 hearts (mail) |
| 10 | Strange Bun | 1 Wheat Flour, 1 Periwinkle, 1 Void Mayonnaise | Shane 7 hearts (mail) |
| 11 | Lucky Lunch | 1 Sea Cucumber, 1 Tortilla, 1 Blue Jazz | TV Year 2 Spring 28 |
| 12 | Fried Mushroom | 1 Common Mushroom, 1 Morel, 1 Oil | Demetrius 3 hearts (mail) |
| 13 | Pizza | 1 Wheat Flour, 1 Tomato, 1 Cheese | TV Year 2 Spring 7; Gus 150g |
| 14 | Bean Hotpot | 2 Green Bean | Clint 7 hearts (mail) |
| 15 | Glazed Yams | 1 Yam, 1 Sugar | TV Year 1 Fall 21 |
| 16 | Carp Surprise | 4 Carp | TV Year 2 Summer 7 |
| 17 | Hashbrowns | 1 Potato, 1 Oil | TV Year 2 Spring 14; Gus 50g |
| 18 | Pancakes | 1 Wheat Flour, 1 any egg | TV Year 1 Summer 14; Gus 100g |
| 19 | Salmon Dinner | 1 Salmon, 1 Amaranth, 1 Kale | Gus 3 hearts (mail) |
| 20 | Fish Taco | 1 Tuna, 1 Tortilla, 1 Red Cabbage, 1 Mayonnaise | Linus 7 hearts (mail) |
| 21 | Crispy Bass | 1 Largemouth Bass, 1 Wheat Flour, 1 Oil | Kent 3 hearts (mail) |
| 22 | Pepper Poppers | 1 Hot Pepper, 1 Cheese | Shane 3 hearts (mail) |
| 23 | Bread | 1 Wheat Flour | TV Year 1 Summer 28; Gus 100g |
| 24 | Tom Kha Soup | 1 Coconut, 1 Shrimp, 1 Common Mushroom | Sandy 7 hearts (mail) |
| 25 | Trout Soup | 1 Rainbow Trout, 1 Green Algae | TV Year 1 Fall 14 |
| 26 | Chocolate Cake | 1 Wheat Flour, 1 Sugar, 1 any egg | TV Year 1 Winter 14 |
| 27 | Pink Cake | 1 Melon, 1 Wheat Flour, 1 Sugar, 1 any egg | TV Year 2 Summer 21 |
| 28 | Rhubarb Pie | 1 Rhubarb, 1 Wheat Flour, 1 Sugar | Marnie 7 hearts (mail) |
| 29 | Cookies | 1 Wheat Flour, 1 Sugar, 1 any egg | event 19 (Evelyn 4 hearts); Gus 300g; sold after event 19 |
| 30 | Spaghetti | 1 Wheat Flour, 1 Tomato | Lewis 3 hearts (mail) |
| 31 | Fried Eel | 1 Eel, 1 Oil | George 3 hearts (mail) |
| 32 | Spicy Eel | 1 Eel, 1 Hot Pepper | George 7 hearts (mail) |
| 33 | Sashimi | 1 any fish | Linus 3 hearts (mail) |
| 34 | Maki Roll | 1 any fish, 1 Seaweed, 1 Rice | TV Year 1 Summer 21; Gus 300g |
| 35 | Tortilla | 1 Corn | TV Year 1 Fall 7; Gus 100g |
| 36 | Red Plate | 1 Red Cabbage, 1 Radish | Emily 7 hearts (mail) |
| 37 | Eggplant Parmesan (key Eggplant Parm.) | 1 Eggplant, 1 Tomato | Lewis 7 hearts (mail) |
| 38 | Rice Pudding | 1 any milk, 1 Sugar, 1 Rice | Evelyn 7 hearts (mail) |
| 39 | Ice Cream | 1 any milk, 1 Sugar | Jodi 7 hearts (mail) |
| 40 | Blueberry Tart | 1 Blueberry, 1 Wheat Flour, 1 Sugar, 1 any egg | Pierre 3 hearts (mail) |
| 41 | Autumn's Bounty | 1 Yam, 1 Pumpkin | Demetrius 7 hearts (mail) |
| 42 | Pumpkin Soup | 1 Pumpkin, 1 any milk | Robin 7 hearts (mail) |
| 43 | Super Meal | 1 Bok Choy, 1 Cranberries, 1 Artichoke | Kent 7 hearts (mail) |
| 44 | Cranberry Sauce (key Cran. Sauce) | 1 Cranberries, 1 Sugar | Gus 7 hearts (mail) |
| 45 | Stuffing | 1 Bread, 1 Cranberries, 1 Hazelnut | Pam 7 hearts (mail) |
| 46 | Farmer's Lunch | 1 Omelet, 1 Parsnip | Farming 3 |
| 47 | Survival Burger | 1 Bread, 1 Cave Carrot, 1 Eggplant | Foraging 8 |
| 48 | Dish O' The Sea (key Dish o' The Sea) | 2 Sardine, 1 Hashbrowns | Fishing 3 |
| 49 | Miner's Treat | 2 Cave Carrot, 1 Sugar, 1 any milk | Mining 3 |
| 50 | Roots Platter | 1 Cave Carrot, 1 Winter Root | Combat 3 |
| 51 | Algae Soup | 4 Green Algae | Clint 3 hearts (mail) |
| 52 | Pale Broth | 2 White Algae | Marnie 3 hearts (mail) |
| 53 | Plum Pudding | 2 Wild Plum, 1 Wheat Flour, 1 Sugar | TV Year 1 Winter 7 |
| 54 | Artichoke Dip | 1 Artichoke, 1 any milk | TV Year 1 Fall 28 |
| 55 | Stir Fry | 1 Cave Carrot, 1 Common Mushroom, 1 Kale, 1 Oil | TV Year 1 Spring 7 |
| 56 | Roasted Hazelnuts | 3 Hazelnut | TV Year 2 Summer 28 |
| 57 | Pumpkin Pie | 1 Pumpkin, 1 Wheat Flour, 1 any milk, 1 Sugar | TV Year 1 Winter 21 |
| 58 | Radish Salad | 1 Oil, 1 Vinegar, 1 Radish | TV Year 1 Spring 21 |
| 59 | Fruit Salad | 1 Blueberry, 1 Melon, 1 Apricot | TV Year 2 Fall 7 |
| 60 | Blackberry Cobbler | 2 Blackberry, 1 Sugar, 1 Wheat Flour | TV Year 2 Fall 14 |
| 61 | Cranberry Candy | 1 Cranberries, 1 Apple, 1 Sugar | TV Year 1 Winter 28 |
| 62 | Bruschetta | 1 Bread, 1 Oil, 1 Tomato | TV Year 2 Winter 21 |
| 63 | Coleslaw | 1 Red Cabbage, 1 Vinegar, 1 Mayonnaise | TV Year 1 Spring 14 |
| 64 | Fiddlehead Risotto | 1 Oil, 1 Fiddlehead Fern, 1 Garlic | TV Year 2 Fall 28 |
| 65 | Poppyseed Muffin | 1 Poppy, 1 Wheat Flour, 1 Sugar | TV Year 2 Winter 7 |
| 66 | Chowder | 1 Clam, 1 any milk | Willy 3 hearts (mail) |
| 67 | Lobster Bisque | 1 Lobster, 1 any milk | Willy 9 hearts (mail); TV Year 2 Winter 14 |
| 68 | Fish Stew | 1 Crayfish, 1 Mussel, 1 Periwinkle, 1 Tomato | Willy 7 hearts (mail) |
| 69 | Escargot | 1 Snail, 1 Garlic | Willy 5 hearts (mail) |
| 70 | Maple Bar | 1 Maple Syrup, 1 Sugar, 1 Wheat Flour | TV Year 2 Summer 14 |
| 71 | Crab Cakes | 1 Crab, 1 Wheat Flour, 1 any egg, 1 Oil | TV Year 2 Fall 21 |
| 72 | Triple Shot Espresso | 3 Coffee | Gus 5000g |
| 73 | Shrimp Cocktail | 1 Shrimp, 1 Tomato, 1 Wild Horseradish | TV Year 2 Winter 28 |
| 74 | Seafoam Pudding | 1 Flounder, 1 Midnight Carp, 1 Squid Ink | Fishing 9 |
| 75 | Ginger Ale | 3 Ginger, 1 Sugar | Volcano Dwarf (floor 5) 1000g |
| 76 | Banana Pudding | 1 Banana, 1 any milk, 1 Sugar | Island Trader 30 Bone Fragment |
| 77 | Mango Sticky Rice | 1 Mango, 1 Coconut, 1 Rice | Leo 7 hearts (mail) |
| 78 | Poi | 4 Taro Root | Leo 3 hearts (mail) |
| 79 | Tropical Curry | 1 Coconut, 1 Pineapple, 1 Hot Pepper | island resort bar 2000g |
| 80 | Squid Ink Ravioli | 1 Squid Ink, 1 Wheat Flour, 1 Tomato | Combat 9 |
| 81 | Moss Soup | 20 Moss | Foraging 3 |
<!-- /gen -->

## Crafting: 149

**COV-55 (code: `Utility::getCraftedRecipesPercent`; data: `CraftingRecipes`).** The table holds 150 recipes. The Wedding Ring is skipped by name and the total is reduced by one. Each recipe must be crafted once, floors and paths included.

| Claim | Fact | Evidence |
|---|---|---|
| COV-56 | 9 recipes are special order rewards. Orders are drawn at random for the board, so start them early. Three more come by letter: Deluxe Scarecrow, Dark Sign, Tea Sapling | data: `SpecialOrders`, `mail` |
| COV-57 | Six recipes cost Qi Gems, 180 in total | data: `Shops` `QiGemShop` |
| COV-58 | Deluxe Scarecrow needs all 8 rarecrows owned at the same time, then a 9.5% roll each night | code: `Farmer::dayupdate` |
| COV-59 | Tub o' Flowers and Jack-O-Lantern recipes are sold only at the Flower Dance and Spirit's Eve | data: `Shops` |

<!-- gen:craft -->
| # | Recipe | Ingredients | Learned from |
|---|---|---|---|
| 1 | Wood Fence | 2 Wood | known from start |
| 2 | Stone Fence | 2 Stone | Farming 2 |
| 3 | Iron Fence | 1 Iron Bar (makes 10) | Farming 4 |
| 4 | Hardwood Fence | 1 Hardwood | Farming 6 |
| 5 | Grass Starter | 10 Fiber | Pierre 1000g |
| 6 | Blue Grass Starter | 25 Fiber, 10 Moss, 1 Mystic Syrup | Qi's Walnut Room 40 Qi Gem |
| 7 | Gate | 10 Wood | known from start |
| 8 | Chest | 50 Wood | known from start |
| 9 | Big Chest | 120 Wood, 2 Copper Bar | Robin 5000g |
| 10 | Stone Chest | 50 Stone | special order Robin2 |
| 11 | Big Stone Chest | 250 Stone | Dwarf 5000g; sold once you know Stone Chest |
| 12 | Torch | 1 Wood, 2 Sap | known from start |
| 13 | Scarecrow | 50 Wood, 1 Coal, 20 Fiber | Farming 1 |
| 14 | Deluxe Scarecrow | 50 Wood, 1 Iridium Ore, 40 Fiber | mail after placing/owning all 8 rarecrows (9.5% per night) |
| 15 | Bee House | 40 Wood, 8 Coal, 1 Iron Bar, 1 Maple Syrup | Farming 3 |
| 16 | Keg | 30 Wood, 1 Copper Bar, 1 Iron Bar, 1 Oak Resin | Farming 8 |
| 17 | Cask | 20 Wood, 1 Hardwood | house upgrade 3 (cellar) |
| 18 | Dehydrator | 30 Wood, 2 Clay, 1 Fire Quartz | Pierre 5000g |
| 19 | Furnace | 20 Copper Ore, 25 Stone | Clint visit, event 992553 (after first copper ore) |
| 20 | Heavy Furnace | 2 Furnace, 3 Iron Bar, 50 Stone | Mining mastery |
| 21 | Anvil | 50 Iron Bar | Combat mastery |
| 22 | Mini-Forge | 5 Dragon Tooth, 10 Iron Bar, 10 Gold Bar, 5 Iridium Bar | Combat mastery |
| 23 | Garden Pot | 1 Clay, 10 Stone, 1 Refined Quartz | event 900553 (Greenhouse restored, sunny) |
| 24 | Wood Sign | 25 Wood | known from start |
| 25 | Stone Sign | 25 Stone | known from start |
| 26 | Dark Sign | 5 Bat Wing, 5 Bone Fragment | Krobus 3 hearts (mail) |
| 27 | Text Sign | 25 Wood | known from start |
| 28 | Cheese Press | 45 Wood, 45 Stone, 10 Hardwood, 1 Copper Bar | Farming 6 |
| 29 | Mayonnaise Machine | 15 Wood, 15 Stone, 1 Earth Crystal, 1 Copper Bar | Farming 2 |
| 30 | Seed Maker | 25 Wood, 10 Coal, 1 Gold Bar | Farming 9 |
| 31 | Loom | 60 Wood, 30 Fiber, 1 Pine Tar | Farming 7 |
| 32 | Oil Maker | 50 Slime, 20 Hardwood, 1 Gold Bar | Farming 8 |
| 33 | Recycling Machine | 25 Wood, 25 Stone, 1 Iron Bar | Fishing 4 |
| 34 | Worm Bin | 15 Hardwood, 1 Gold Bar, 1 Iron Bar, 50 Fiber | Fishing 4 |
| 35 | Deluxe Worm Bin | 1 Worm Bin, 30 Moss | Fishing 8 |
| 36 | Bait Maker | 3 Iron Bar, 3 Coral, 1 Sea Urchin | Fishing 6 |
| 37 | Fish Smoker | 10 Hardwood, 1 Sea Jelly, 1 River Jelly, 1 Cave Jelly | Willy 10000g |
| 38 | Preserves Jar | 50 Wood, 40 Stone, 8 Coal | Farming 4 |
| 39 | Charcoal Kiln | 20 Wood, 2 Copper Bar | Foraging 2 |
| 40 | Tapper | 40 Wood, 2 Copper Bar | Foraging 4 |
| 41 | Mushroom Log | 10 Hardwood, 10 Moss | Foraging 4 |
| 42 | Lightning Rod | 1 Iron Bar, 1 Refined Quartz, 5 Bat Wing | Foraging 6 |
| 43 | Slime Incubator | 2 Iridium Bar, 100 Slime | Combat 8 |
| 44 | Slime Egg-Press | 25 Coal, 1 Fire Quartz, 1 Battery Pack | Combat 6 |
| 45 | Crystalarium | 99 Stone, 5 Gold Bar, 2 Iridium Bar, 1 Battery Pack | Mining 9 |
| 46 | Mini-Jukebox | 2 Iron Bar, 1 Battery Pack | event 980558 (Gus 5 hearts, sunny) |
| 47 | Sprinkler | 1 Copper Bar, 1 Iron Bar | Farming 2 |
| 48 | Quality Sprinkler | 1 Iron Bar, 1 Gold Bar, 1 Refined Quartz | Farming 6 |
| 49 | Iridium Sprinkler | 1 Gold Bar, 1 Iridium Bar, 1 Battery Pack | Farming 9 |
| 50 | Staircase | 99 Stone | Mining 2 |
| 51 | Flute Block | 10 Wood, 2 Copper Ore, 20 Fiber | event 33 (Robin 6 hearts) |
| 52 | Drum Block | 10 Stone, 2 Copper Ore, 20 Fiber | event 33 (Robin 6 hearts) |
| 53 | Basic Fertilizer | 2 Sap | Farming 1 |
| 54 | Tree Fertilizer | 5 Fiber, 5 Stone | Foraging 7 |
| 55 | Mystic Tree Seed | 5 Acorn, 5 Maple Seed, 5 Pine Cone, 5 Mahogany Seed | Foraging mastery |
| 56 | Quality Fertilizer | 4 Sap, 1 any fish (makes 2) | Farming 9 |
| 57 | Basic Retaining Soil | 2 Stone | Farming 4 |
| 58 | Quality Retaining Soil | 3 Stone, 1 Clay (makes 2) | Farming 7 |
| 59 | Speed-Gro | 1 Pine Tar, 5 Moss (makes 5) | Farming 3 |
| 60 | Deluxe Speed-Gro | 1 Oak Resin, 5 Bone Fragment (makes 5) | Farming 8 |
| 61 | Hyper Speed-Gro | 1 Radioactive Ore, 3 Bone Fragment, 1 Solar Essence | Qi's Walnut Room 30 Qi Gem |
| 62 | Deluxe Fertilizer | 1 Iridium Bar, 40 Sap (makes 5) | Qi's Walnut Room 20 Qi Gem |
| 63 | Deluxe Retaining Soil | 5 Stone, 3 Fiber, 1 Clay | Island Trader 50 Cinder Shard |
| 64 | Cherry Bomb | 4 Copper Ore, 1 Coal | Mining 1 |
| 65 | Bomb | 4 Iron Ore, 1 Coal | Mining 6 |
| 66 | Mega Bomb | 4 Gold Ore, 1 Solar Essence, 1 Void Essence | Mining 8 |
| 67 | Explosive Ammo | 1 Iron Bar, 2 Coal (makes 5) | Combat 8 |
| 68 | Iron Bar | 3 Copper Bar | Mining 4 |
| 69 | Gold Bar | 2 Iron Bar | Mining 7 |
| 70 | Ancient Seeds | 1 Ancient Seed | museum: donate Ancient Seed (114) |
| 71 | Spring Seeds | 1 Wild Horseradish, 1 Daffodil, 1 Leek, 1 Dandelion (makes 10) | Foraging 1 |
| 72 | Summer Seeds | 1 Spice Berry, 1 Grape, 1 Sweet Pea (makes 10) | Foraging 4 |
| 73 | Fall Seeds | 1 Common Mushroom, 1 Wild Plum, 1 Hazelnut, 1 Blackberry (makes 10) | Foraging 6 |
| 74 | Winter Seeds | 1 Winter Root, 1 Crystal Fruit, 1 Snow Yam, 1 Crocus (makes 10) | Foraging 7 |
| 75 | Fiber Seeds | 1 Mixed Seeds, 5 Sap, 1 Clay (makes 4) | special order Linus |
| 76 | Tea Sapling | 2 any wild seeds, 5 Fiber, 5 Wood | mail after Caroline sunroom event 719926 (2 hearts) |
| 77 | Warp Totem: Farm | 1 Hardwood, 1 Honey, 20 Fiber | Foraging 8 |
| 78 | Warp Totem: Mountains | 1 Hardwood, 1 Iron Bar, 25 Stone | Foraging 7 |
| 79 | Warp Totem: Beach | 1 Hardwood, 2 Coral, 10 Fiber | Foraging 6 |
| 80 | Warp Totem: Desert | 2 Hardwood, 1 Coconut, 4 Iridium Ore | Desert Trader 10 Iridium Bar |
| 81 | Warp Totem: Island | 5 Hardwood, 1 Dragon Tooth, 1 Ginger | Volcano Dwarf (floor 5) 10000g |
| 82 | Rain Totem | 1 Hardwood, 1 Truffle Oil, 5 Pine Tar | Foraging 9 |
| 83 | Treasure Totem | 5 Hardwood, 1 Mystic Syrup, 10 Moss | Foraging mastery |
| 84 | Cookout Kit | 15 Wood, 10 Fiber, 3 Coal | Foraging 3 |
| 85 | Tent Kit | 10 Hardwood, 25 Fiber, 1 Cloth | Foraging 8 |
| 86 | Field Snack | 1 Acorn, 1 Maple Seed, 1 Pine Cone | Foraging 1 |
| 87 | Statue Of Blessings | 999 Stone, 999 Fiber, 999 Sap, 333 Moss | Farming mastery |
| 88 | Statue Of The Dwarf King | 20 Iridium Bar | Mining mastery |
| 89 | Jack-O-Lantern | 1 Pumpkin, 1 Torch | Spirit's Eve shop 2000g |
| 90 | Wood Floor | 1 Wood | Robin 100g |
| 91 | Straw Floor | 1 Wood, 1 Fiber | Robin 200g |
| 92 | Weathered Floor | 1 Wood | Dwarf 500g |
| 93 | Rustic Plank Floor | 1 Wood | Robin 200g |
| 94 | Crystal Floor | 1 Refined Quartz (makes 5) | Krobus 500g |
| 95 | Stone Floor | 1 Stone | Robin 100g |
| 96 | Stone Walkway Floor | 1 Stone | Robin 200g |
| 97 | Brick Floor | 2 Clay, 5 Stone (makes 5) | Robin 500g |
| 98 | Wood Path | 1 Wood | known from start |
| 99 | Gravel Path | 1 Stone | known from start |
| 100 | Cobblestone Path | 1 Stone | known from start |
| 101 | Stepping Stone Path | 1 Stone | Robin 100g |
| 102 | Crystal Path | 1 Refined Quartz (makes 5) | Robin 200g |
| 103 | Bait | 1 Bug Meat (makes 5) | Fishing 2 |
| 104 | Deluxe Bait | 5 Bait, 2 Moss (makes 5) | Fishing 4 |
| 105 | Wild Bait | 10 Fiber, 5 Bug Meat, 5 Slime (makes 5) | event 26 (Linus 4 hearts, night, sunny) |
| 106 | Challenge Bait | 5 Bone Fragment, 2 Moss (makes 5) | Fishing mastery |
| 107 | Magnet | 1 Iron Bar (makes 3) | Fishing 9 |
| 108 | Spinner | 2 Iron Bar | Fishing 6 |
| 109 | Dressed Spinner | 2 Iron Bar, 1 Cloth | Fishing 8 |
| 110 | Trap Bobber | 1 Copper Bar, 10 Sap | Fishing 6 |
| 111 | Sonar Bobber | 1 Iron Bar, 2 Refined Quartz | Fishing 6 |
| 112 | Cork Bobber | 10 Wood, 5 Hardwood, 10 Slime | Fishing 7 |
| 113 | Treasure Hunter | 2 Gold Bar | Fishing 7 |
| 114 | Barbed Hook | 1 Copper Bar, 1 Iron Bar, 1 Gold Bar | Fishing 8 |
| 115 | Oil of Garlic | 10 Garlic, 1 Oil | Combat 6 |
| 116 | Life Elixir | 1 Red Mushroom, 1 Purple Mushroom, 1 Morel, 1 Chanterelle | Combat 2 |
| 117 | Crab Pot | 40 Wood, 3 Iron Bar | Fishing 3 |
| 118 | Iridium Band | 5 Iridium Bar, 50 Solar Essence, 50 Void Essence | Combat 9 |
| 119 | Wedding Ring | 5 Iridium Bar, 1 Prismatic Shard | Traveling Cart, multiplayer only (NOT counted); Traveling Cart 500g |
| 120 | Ring of Yoba | 5 Gold Bar, 5 Iron Bar, 1 Diamond | Combat 7 |
| 121 | Sturdy Ring | 2 Copper Bar, 25 Bug Meat, 25 Slime | Combat 1 |
| 122 | Warrior Ring | 10 Iron Bar, 25 Coal, 10 Frozen Tear | Combat 4 |
| 123 | Tub o' Flowers | 15 Wood, 1 Tulip Bulb, 1 Jazz Seeds, 1 Poppy Seeds, 1 Spangle Seeds | Flower Dance shop 1000g |
| 124 | Wooden Brazier | 10 Wood, 1 Coal, 5 Fiber | Robin 250g |
| 125 | Wicked Statue | 5 Coal, 25 Stone | Krobus 1000g |
| 126 | Stone Brazier | 10 Stone, 1 Coal, 5 Fiber | Robin 400g |
| 127 | Gold Brazier | 1 Gold Bar, 1 Coal, 5 Fiber | Robin 1000g |
| 128 | Campfire | 10 Stone, 10 Wood, 10 Fiber | known from start |
| 129 | Stump Brazier | 5 Hardwood, 1 Coal | Robin 800g |
| 130 | Carved Brazier | 10 Hardwood, 1 Coal | Robin 2000g |
| 131 | Skull Brazier | 10 Bone Fragment | Robin 3000g |
| 132 | Barrel Brazier | 50 Wood, 1 Solar Essence, 1 Coal | Robin 800g |
| 133 | Marble Brazier | 1 Marble, 1 Aquamarine, 100 Stone | Robin 5000g |
| 134 | Wood Lamp-post | 50 Wood, 1 Battery Pack | Robin 500g |
| 135 | Iron Lamp-post | 1 Iron Bar, 1 Battery Pack | Robin 1000g |
| 136 | Fairy Dust | 1 Diamond, 1 Fairy Rose | Birdie quest reward (Island West) |
| 137 | Bug Steak | 10 Bug Meat | Combat 1 |
| 138 | Quality Bobber | 1 Copper Bar, 20 Sap, 5 Solar Essence | special order Willy, then Beach event 3131209 |
| 139 | Monster Musk | 30 Bat Wing, 30 Slime | special order Wizard2 |
| 140 | Mini-Obelisk | 30 Hardwood, 20 Solar Essence, 3 Gold Bar | special order Wizard |
| 141 | Farm Computer | 1 Dwarf Gadget, 1 Battery Pack, 10 Refined Quartz | special order Demetrius or Demetrius2 |
| 142 | Ostrich Incubator | 50 Bone Fragment, 50 Hardwood, 20 Cinder Shard | Field Office: all 11 pieces and both surveys |
| 143 | Geode Crusher | 2 Gold Bar, 50 Stone, 1 Diamond | special order Clint |
| 144 | Solar Panel | 10 Refined Quartz, 5 Iron Bar, 5 Gold Bar | special order Caroline (needs island) |
| 145 | Bone Mill | 10 Bone Fragment, 3 Clay, 20 Stone | special order Gunther |
| 146 | Thorns Ring | 50 Bone Fragment, 50 Stone, 1 Gold Bar | Combat 7 |
| 147 | Glowstone Ring | 5 Solar Essence, 5 Iron Bar | Mining 4 |
| 148 | Heavy Tapper | 30 Hardwood, 1 Radioactive Bar | Qi's Walnut Room 20 Qi Gem |
| 149 | Hopper | 10 Hardwood, 1 Iridium Bar, 1 Radioactive Bar | Qi's Walnut Room 50 Qi Gem |
| 150 | Magic Bait | 1 Radioactive Ore, 3 Bug Meat (makes 5) | Qi's Walnut Room 20 Qi Gem |
<!-- /gen -->

## Not part of Perfection but in this guide's 100%

| List | Count | Evidence |
|---|---|---|
| Museum | 95 = 42 artifacts + 53 minerals. The last one gives a Stardrop, so it is required anyway | **COV-43** code: `LibraryMuseum`; S022 and S020 agree |
| Books and powers | 36 entries in the Powers tab. 19 are the books Well-read needs | **COV-44** data: `Powers`; code: `Stats::checkForBooksReadAchievement` |
| Secret Notes, Journal Scraps | 27 and 11 | data: `SecretNotes` |
| Community Center | 30 bundles in 6 rooms, plus The Missing Bundle at the abandoned JojaMart | data: `Bundles` |

`coverage.json` lists the **standard** bundles. With remixed bundles chosen at farm creation the names and items differ (`RandomBundles`).

## Open

- Whether waivers and the Golden Parrot are acceptable for this guide's 100% is an owner decision.
- "The Walnut Room opens at 100 walnuts" rests on two guides, not on code read here.
- Fizz's purchase limit: none seen in the code path read. Not tested.
- Remixed bundles: not enumerated.
