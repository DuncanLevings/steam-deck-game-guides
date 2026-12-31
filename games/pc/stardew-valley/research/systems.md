# Systems — Stardew Valley 1.6.15

Handbook outline. Every claim was audited line by line (`source-notes/readers/sys-audit.md`) and carries what was checked: **data** (`Data/*.json`), **code** (`Type::Method` in the 1.6.15.24356 dll), **1 source**, **2 sources** or **unconfirmed**. "Efficient use" lines are advice, not facts. Numbers live in [rates.md](rates.md); this file holds rules. "Luck level" means the luck buff total, "daily luck" the hidden daily roll.

## 1. The day: time, energy, health

- **SYS-01** (code `Game1::shouldTimePass`, `Game1` minute constant, `MineShaft::.ctor`) A game minute is 0.7 s, so 10 minutes pass every 7 s. In the Skull Cavern, solo, 10 minutes take 9 s. A day runs 6:00 am to 2:00 am (20 hours, about 14 min). Menus, events and dialogue pause solo play.
- **SYS-02** (code `Farmer::dayupdate`) Bed by midnight refills energy completely. After midnight you lose up to half: 1:00 am gives 75%, 2:00 am gives 50%. Passing out at 2:00 is that same 50%, with no extra halving: the branch for it needs a time the clock never reaches. You never wake with less energy than you went to bed with, unless exhausted. Health always refills.
- **SYS-03** (code `Farmer::dayupdate`, `Game1::UpdateOther`; data `Objects` 351) Reaching 0 energy makes you exhausted: you can't run and wake at half energy + 1, unless Muscle Remedy (1,000g at the clinic) cures it that day. At -15 you pass out.
- **SYS-04** (data `LocationContexts` PassOutMail, code `Farmer::performPassoutWarp`) Passing out costs the smaller of 10% of your gold and 1,000g (2,500g on Ginger Island). After the Community Center is finished, a one-in-three roll makes the rescue free. On the island Leo, once met, rescues for free about **one time in four**: his letter is a candidate half the time and then competes with the paid one. Passing out inside your house, island house or cellar is free.
- **SYS-05** (code `Event/DefaultCommands::MineDeath`, `HospitalDeath`; data `LocationContexts` ReviveLocations) Dying in the Mines (floors 1-120) costs a random 1/40 to 1/8 of your gold (cap 15,000g). Dying in the **Skull Cavern** or anywhere else on the mainland uses the clinic: at most 1,000g. Either way each losable item has a 22% chance to go, at most 3, less with luck. You wake with almost no energy.
- **SYS-06** (code `Farmer`, `LevelUpMenu`, `MineShaft`) Start 270 energy, 100 health. Each of 7 Stardrops gives +34 energy: 508 is the unbuffed cap. Health: +5 at Combat 1-4 and 6-9, +15 Fighter, +25 Defender, +25 from Mr. Qi on Skull Cavern floor 100 (you must have read Secret Note 10 first): 205 maximum. Using 10 or fewer crafted staircases only changes his dialogue, not the reward.
- **SYS-07** (code `Object::staminaRecoveredOnConsumption`, `healthRecoveredOnConsumption`) Food gives edibility x 2.5 energy, plus edibility per quality step (1 silver, 2 gold, 4 iridium). Health is 45% of that energy (Bug Steak 68%). Iridium food restores 2.6 times base.
- **SYS-08** (code `Axe`, `Hoe`, `Pickaxe`, `WateringCan`, `FishingRod` `::DoFunction`) A swing costs 2 energy, a charged one 2 per charge step, a cast 8, milking or shearing 4. Each skill level takes off 0.1.

Efficient use: sleep before midnight unless a job must finish; carry cheap energy food; eat the food whose sale price per energy is lowest. S011 draws the line at 2g per energy, taken from Saloon Salad (1 source; data agrees: 220g for 113 energy).

## 2. Luck

- **SYS-09** (code `Game1::_newDayAfterFade`, `Farmer::get_DailyLuck`, `TV::getFortuneForecast`) Daily luck is rolled nightly between -0.10 and +0.10. The Special Charm adds +0.025. The TV fortune shows the band: above 0.07 very good, above 0.02 good, below -0.02 poor, below -0.07 very poor.
- **SYS-10** (code `GameLocation::performAction` SpiritAltar; all shipped maps decoded) **There is no usable luck shrine.** The code has one (offer an item worth 60 or more for +0.12 luck), but no tile in any map of 1.6.15 triggers it. Do not route it. The TV's special +-0.12 texts belong to the same unused feature.
- **SYS-11** (data `Objects` Buffs, `Buffs`) Luck level comes from food (Magic Rock Candy +5, Lucky Lunch +3, Pumpkin Soup +2; Spicy Eel, Fried Eel, Shrimp Cocktail, Banana Pudding, Cave Jelly +1), drink (Ginger Ale +1), Lucky Ring +1 each, and the Statue Of Blessings (+1 on its luck day). Lengths in game minutes: Rock Candy 720, Lucky Lunch 960, Pumpkin Soup 660, Spicy Eel 600, Ginger Ale 430. Food and drink are separate slots.

## 3. Buffs: what stacks

- **SYS-12** (code `Object::TryCreateBuffsFromData`, `BuffManager`) Every food shares one buff slot and every drink another; a new one replaces the old. So the best plan is **one food + one drink**. Statue, ring, book and monster-item effects (Oil of Garlic, Monster Musk) have their own ids and add on top.
- **SYS-13** (code `Object::GetFoodOrDrinkBuffs`, `CraftingPage::clickCraftingRecipe`) Any quality above normal makes a buff last 1.5 times as long. Qi Seasoning makes a normal-quality dish gold, which gives the longer buff.
- **SYS-14** (data `Objects` Buffs) Useful pairs: Spicy Eel (luck +1, speed +1) + Triple Shot Espresso (speed +1, 6 in-game hours) for the Skull Cavern; Magic Rock Candy + Espresso for the hardest runs; Seafoam Pudding (+4 fishing, 5 hours) or Lobster Bisque (+3 fishing, +50 energy, 24 hours) for legendary fish; Farmer's Lunch (+3 farming) or Complete Breakfast (+2 farming, +50 energy) for harvest days. Coffee is speed +1 for 2 hours, Green Tea +0.5 speed and +30 energy.

## 4. Farming

- **SYS-15** (code `Crop::harvest`) Gold chance g = 0.02 x level + 0.2 x fertilizer x (level + 2)/12 + 0.01, with fertilizer 0 none, 1 Basic, 2 Quality, 3 Deluxe. Silver is twice that, capped 75%. Only Deluxe gives iridium (g/2) and never gives normal quality.
- **SYS-16** (code `HoeDirt::CanApplyFertilizer`) Basic and Quality Fertilizer must go down before the seed has grown past its first phase. Deluxe Fertilizer, Speed-Gro and Retaining Soil can go on later. One treatment per tile.
- **SYS-17** (code `HoeDirt::applySpeedIncreases`) Speed bonuses add: Speed-Gro 10%, Deluxe 25%, Hyper 33%, Agriculturist +10%, rice near water +25%. Days saved are rounded **up**, so short crops gain most.
- **SYS-18** (code `HoeDirt::GetFertilizerWaterRetentionChance`) Retaining soils keep soil wet 33%, 66% or 100%.
- **SYS-19** (code `Crop::harvest`) Only the first crop of a harvest rolls quality; extras are normal. Farming XP is paid once per harvest: round(16 x ln(0.018 x base price + 1)).
- **SYS-20** (data `GiantCrops`, code `Crop::TryGrowGiantCrop`) Giant crops: Cauliflower, Melon, Pumpkin, Powdermelon and Qi Fruit, 3x3 of the same crop, 1% per night, 15-21 crops (Qi Fruit 20-26). Only the triggering corner tile must be fully grown and watered. Farm map, or a map that allows it.
- **SYS-21** (code `Object::GetBaseRadiusForSprinkler`; data `CraftingRecipes`, `Shops` ShadowShop) Sprinklers water 4, 8 or 24 tiles (basic, quality, iridium); a Pressure Nozzle adds a ring. Recipes at Farming 2, 6 and 9; Krobus sells an Iridium Sprinkler on Fridays for 10,000g.
- **SYS-22** (code `Farm::addCrows`, `Object::GetRadiusForScarecrow`) A Scarecrow covers under 9 tiles, a Deluxe one under 17. Crows make at most 4 attempts a night (1 per 16 crops), 30% each, and ignore very young crops.
- **SYS-23** (code `GameLocation::SeedsIgnoreSeasonsHere`, `IslandLocation`, `GreenhouseBuilding`, `IslandSouth` and `IslandWest` parrot perches) Outdoor crops die when their season ends. The greenhouse and Ginger Island ignore seasons. Greenhouse: finish the Pantry, 120 soil tiles (map `Greenhouse`). Island farm: the turtle costs **10** walnuts, after the first parrot (1); then house 20, mailbox 5, farm obelisk 20.
- **SYS-24** (data `Crops` IsRaised) Trellis crops: Green Bean, Hops, Grape. You can't walk through them, so leave paths.
- **SYS-25** (code `Farmer::getMovementSpeed`) Horse speed is on foot + 4.6, +0.4 after a Carrot, +0.5 with the Horse book. The Wind books do nothing while riding.

Efficient use: spring money from potatoes and Egg Festival strawberries, blueberries in summer, cranberries and pumpkins in fall, starfruit once the bus runs, then Ancient Fruit in the greenhouse and island. Tables in rates.md.

## 5. Fishing

- **SYS-26** (code `BobberBar::.ctor`, `update`) The bar is 96 + 8 per level pixels, Cork Bobber +24, Deluxe Bait +12. The catch meter fills at 0.002 a tick inside and drains at 0.003 outside (0.002 with the Training Rod). Trap Bobber cuts the drain to 0.002, two to 0.0015. Barbed Hook clings to the fish. Lead Bobber cuts the bounce to 10%; it does not remove it.
- **SYS-27** (code `BobberBar::.ctor`, `GameLocation::GetFishFromLocationData`) The Training Rod gives a level 5 bar but only normal quality, and can't catch fish of difficulty 50 or more. Good for the first days.
- **SYS-28** (code `FishingRod::calculateTimeUntilFishingBite`, `GameLocation::GetFishFromLocationData`) Bait halves the wait, Wild and Challenge Bait take a further quarter off, Deluxe a third. Any bait but plain also lowers trash.
- **SYS-29** (code `BobberBar::.ctor`, `FishingRod::doPullFishFromWater`) Quality comes from cast distance (water depth), level and Quality Bobber. A perfect catch raises silver to gold and gold to iridium.
- **SYS-30** (code `FishingRod::doPullFishFromWater`, `CrabPot::checkForAction`) XP = 3 x (quality + 1) + difficulty/3, x2.2 with a treasure, x2.4 if perfect, x5 for legendary fish. Crab pots give 5.
- **SYS-31** (code `FishingRod::startMinigameEndFunction`) Treasure chance = 15% + 15% Pirate + 15% Magnet + 5% per Treasure Hunter + daily luck/2 + 0.5% per luck level. Golden chests need Fishing mastery (25% + daily luck).
- **SYS-32** (code `SpawnFishData.GetChance`, `GameLocation::CheckGenericFishRequirements`; data `CraftingRecipes`) Catch chance falls off when you cast shorter than a fish's wanted depth and rises 2% per level (cap 90%). A Curiosity Lure helps rare fish. **Targeted bait** (Bait Maker, Fishing 6) multiplies the target's chance by 1.66 and rerolls two misses: use it for any one missing fish.
- **SYS-33** (code `GameLocation::CheckGenericFishRequirements`) Magic Bait ignores time, season and weather, but not the fishing area, level or depth.
- **SYS-34** (code `CrabPot::DayUpdate`, `NeedsBait`) Crab pots: 20% junk, halved by any bait but plain, none with Mariner. Luremaster needs no bait.
- **SYS-35** (data `FishPondData`, code `FishPond::dayUpdate`, `UpdateMaximumOccupancy`) A normal pond grows to 10. Output chance runs from 15% (empty) to 95% (10 fish). Several population steps ask for items: keep the asked item list in the route. **Legendary fish are the exception**: one per pond, no breeding, a flat 50% a day, and the best income of any pond. See rates.md.
- **SYS-36** (data `SpecialOrders` QiChallenge8, `Locations` Fish) Extended Family brings back five lesser legendaries for 3 days, at the original spots, with no season limit and no catch limit. Fishing 3 (Town), 5 (Beach), 6 (Forest), 10 (Mountain); the Sewer has none. The original five can be caught once each and are off while the order runs.

## 6. Mines and combat

- **SYS-37** (code `MineShaft::checkStoneForItems`, `monsterDrop`; data `CraftingRecipes`, `Shops` DesertTrade) Ladder chance per stone: 2% + 1/(stones left) + luck level/100 + daily luck/5, +4% if no monsters remain. The last stone always has it. A kill has 15%. The Dwarf King statue's ladder day multiplies stones by 1.25 and adds 7% to kills. Staircases (99 stone, or 1 Jade on Sundays from the Desert Trader) always work.
- **SYS-38** (code `MineElevatorMenu::.ctor`, `MineShaft::createLadderDown`, `enterMineShaft`) Elevator every 5 floors in the Mines, up to 120; none in the Skull Cavern. Skull Cavern ladders are shafts 20% of the time: 3-8 floors, one in ten nearly double, 3 damage per floor.
- **SYS-39** (code `MineShaft::loadLevel`) Infested and dinosaur floors need every monster killed. Infested floors are 4.4% on eligible levels; past Skull Cavern floor 6 (internal level 126) half of them are dinosaur floors. Oil of Garlic stops infested floors in the Mines, not in the Skull Cavern. Treasure rooms start at Skull Cavern floor 10: 1% + daily luck/10 + luck level/100.
- **SYS-40** (code `MineShaft::addLevelChests`, `GetReplacementChestItem`) Fixed chests in the Mines: boots at 10, 50, 80, 110; weapons at 20, 60, 90; slingshots at 40, 70; Stardrop at 100; Skull Key at 120. Remixed mine rewards replace 10, 20, 50, 60, 80, 90, 110 with one of 4-6 items.
- **SYS-41** (code `GameLocation::explode`) Cherry Bomb, Bomb and Mega Bomb have radius 3, 5 and 7 and deal 6-8 x radius damage to monsters, 3 x radius to you. Bombs are the fast way down once stone floors get dense.
- **SYS-42** (code `GameLocation::damageMonster`, `Farmer::takeDamage`) Damage: roll, critical, + 3 x Attack, then Fighter x1.1 and Brute x1.15; Desperado doubles critical damage. Damage taken is reduced by defense, minimum 1.
- **SYS-43** (code `ForgeMenu`) Volcano forge (or Mini-Forge): 3 gem forges at 10, 15, 20 cinder shards; Prismatic Shard enchant 20; ring combine 20; Galaxy Soul 20, three needed. Ruby +10% base damage per forge, Emerald +5 weapon speed, Aquamarine +4.6 points critical chance, Jade +0.1 critical power, Topaz +1 defense, Amethyst knockback. A Diamond (10 shards) fills the free slots at random.
- **SYS-44** (code `BaseEnchantment::GetAvailableEnchantments`, `Tool::Forge`) Weapon enchants: Artful, Bug Killer, Vampiric, Crusader, Haymaker. Tools have their own sets. A re-enchant avoids the last two results.
- **SYS-45** (code `Ring::CanCombine`, `ForgeMenu`) Any two different rings combine once, keeping both effects.
- **SYS-46** (code `Trinket::TrySpawnTrinket`; `Object::OutputAnvil`; data `Machines`) Trinkets need Combat mastery for the slot. Monsters drop them at 0.4% + up to 2.5% for high health, plus luck. The Anvil rerolls their stats (not Magic Hair Dye or Basilisk Paw); its 3 Iridium Bar price is data `Machines` (BC)Anvil.
- **SYS-47** See [difficulty.md](difficulty.md).

## 7. Foraging, trees and tappers

- **SYS-48** (code `Farmer::gainExperience` callers in `GameLocation::checkAction`, `Tree`, `ResourceClump`, `Object::performToolAction`) Forage 7 XP, Gatherer 20% double; Botanist makes all forage iridium. Tree felled 14 XP + stump 2; large stump 25; artifact spot 15.
- **SYS-49** (data `WildTrees`, code `Tree::dayUpdate`) Trees grow a stage 20% of nights (Mahogany and Mystic 15%); every night with Tree Fertilizer, except Mahogany 66% and Mystic 40%. Unfertilized trees stop in winter. Tapping: Maple Syrup 9 days, Oak Resin 7, Pine Tar 5, Mystic Syrup 7. Heavy Tapper halves it.
- **SYS-50** (code `Farm::DayUpdate`) From fall 2, each fall night has a 5% chance to turn one untapped grown farm tree into a mushroom tree. The roll is for the whole farm, not per tree.

Efficient use: tap 6-10 oaks early; Oak Resin limits kegs.

## 8. Animals

- **SYS-51** (code `FarmAnimal::pet`, `dayUpdate`) Petting +15 friendship (+15 more with Coopmaster/Shepherd for its animals). Auto-Petter +8, and a hand pet still adds 7. Unpetted days lose 10, falling to 5 at full friendship. Unfed days lose 20 friendship and 100 of 255 mood.
- **SYS-52** (code `FarmAnimal::dayUpdate`; data `FarmAnimals`) From 200 friendship, large product chance = (friendship + 1.5 x mood)/1,200, plus luck. At full friendship and mood it is 100% for eggs and milk, 29% Duck Feather (4,750), 28% Rabbit's Foot (5,000, no friendship minimum).
- **SYS-53** (code `FarmAnimal::dayUpdate`) At full friendship and full mood the owner's level 10 animal profession makes products iridium **73%** of the time, gold 20%, silver 7%. Truffles ignore this and take foraging quality.
- **SYS-54** (data `Machines`, `FarmAnimals`; code `Object::OutputIncubator`) Incubators take 9,000 min (dinosaur 18,000); Coopmaster halves them. The ostrich rule says 15,000 in the table, but the output method sets the time itself and falls back to 9,000 for an animal with no hatch time of its own. A working day counts 1,600 minutes.
- **SYS-55** (code `MineShaft::getTreasureRoomItem`; data `Shops` Joja, `Objects`, `FarmAnimals`) Auto-Petter: 1 in 26 from a Skull Cavern treasure room, or 50,000g at Joja after its route finishes. Golden Animal Cracker (Farming mastery) doubles products, except pigs.
- **SYS-56** (data `Shops` QiGemShop, AnimalShop) Golden Egg needs 100% Perfection: 100 Qi Gems, or 100,000g from Marnie. Ostrich: hatch an Ostrich Egg from Ginger Island.

## 9. Machines

- **SYS-57** (data `Machines`, `CraftingRecipes`, `Shops`, `Objects`; code `FarmHouse` for the cask) Times in game minutes, 1,600 a day. Values are before Artisan (x1.4).

| Machine | Unlock | Input -> output | Time | Value |
|---|---|---|---|---|
| Keg | Farming 8 | fruit -> Wine | 10,000 (6.25 d) | 3 x fruit |
| Keg | | vegetable -> Juice | 6,000 (3.75 d) | 2.25 x |
| Keg | | Hops / Wheat / Honey / 5 Coffee Bean / Tea | 2,250 / 1,750 / 600 / 120 / 180 | 300 / 200 / 300 / 150 / 100 |
| Preserves Jar | Farming 4 | fruit or vegetable | 4,000 (2.5 d) | 2 x + 50 |
| Preserves Jar | | Roe / Sturgeon Roe | 4,000 / 6,000 | 2 x / 500 |
| Dehydrator | Pierre 5,000g | 5 fruit or mushrooms | overnight | 7.5 x + 25; Grapes make Raisins, 600 |
| Cask | third house upgrade | wine, cheese, mead, beer, pale ale | 14-56 d to iridium | 2 x |
| Cheese Press | Farming 6 | milk | 200 | 230 / goat 400 |
| Mayonnaise Machine | Farming 2 | eggs | 180 | 190, duck 375, dinosaur 800 |
| Loom | Farming 7 | wool | 240 | 470 |
| Oil Maker | Farming 8 | Truffle | 360 | 1,065 |
| Bee House | Farming 3 | - | 4 d, not winter | 100 + 2 x flower within 5 tiles |
| Fish Smoker | Willy 10,000g | fish + coal | 50 | 2 x, keeps quality |
| Crystalarium | Mining 9 | gem | Diamond 7,200, Jade 2,400, Ruby 3,000 | copies gem |
| Furnace | Clint | 5 ore + coal | Cu 30, Fe 120, Au 300, Ir 480 | bar |
| Heavy Furnace | Mining mastery | 25 ore + 3 coal | same | 5-6 bars |
| Seed Maker | Farming 9 | crop | 20 | 1-3 seeds, 0.5% Ancient |
| Solar Panel | order reward | - | 7 days, fewer when sunny | Battery Pack |

- **SYS-58** (code `ObjectDataDefinition::CreateFlavored*`) Wine and juice ignore input quality; jelly, pickles and dried goods too. The Fish Smoker keeps quality. So sell or smoke high quality raw goods, and put normal quality in machines.
- **SYS-59** (data `Machines` Cask, code `Cask`) Value added per cask-day: Starfruit Wine 40g, Ancient Fruit Wine 30g, Goat Cheese 29g, Cheese 16g. Wine needs 56 days for iridium, cheese only 14, so **Starfruit Wine is best per cask** and Goat Cheese the best quick filler.

## 10. People

- **SYS-60** (code `NPC::receiveGift`, `NPC::grantConversationFriendship`, `Farmer::updateFriendshipGifts`) 250 points per heart. Talk +20 a day. Gifts: loved 80, liked 45, neutral 20, disliked -20, hated -40, times quality (1.1, 1.25, 1.5) for loved and liked. Birthday x8. Two gifts a week (one a day), birthdays exempt; both gifts in a week add 10.
- **SYS-61** (code `Farmer::resetFriendshipsForNewDay`) Not talking: -2 a day; if dating -10 until 10 hearts, then -8; spouse -22 until 10 hearts, then -20. It stops at 2,500 points, or 2,000 for singles you don't date.
- **SYS-62** (code `NPC::tryToReceiveActiveObject`) Stardrop Tea +250 for anyone (750 on a birthday), outside the weekly limit.
- **SYS-63** (code `NPC::tryToReceiveActiveObject`, `Utility::getMaxedFriendshipPercent`; data `Shops` SeedShop) Singles stop at 8 hearts until a Bouquet (sold by Pierre once someone is at 8). Marriage: 10 hearts, first house upgrade, Mermaid's Pendant. For Perfection the 12 singles only need 8 hearts, the other 22 need 10; no dating is required.
- **SYS-64** (code `Farmer::changeFriendship`) The Friendship book adds 10% to gains. Spouse gains are cut by a third.

Efficient use: talk on your way, give two gifts each week, save iridium loved gifts for birthdays.

## 11. Skills, mastery, books

- **SYS-65** (code `Farmer::checkForLevelGain`, `gainExperience`, `LevelUpMenu`) Level totals: 100, 380, 770, 1,300, 2,150, 3,300, 4,800, 6,900, 10,000, 15,000 XP. The level itself counts at once; its recipes, profession choice and health come with the overnight screen.
- **SYS-66** (code `GameLocation::performAction` DogStatue, `canRespec`; map `Sewer` tile 7,20) Professions can be changed at the Sewer statue for 10,000g per skill, from level 5. The new choice comes overnight. This is the only profession shrine.
- **SYS-67** (**unconfirmed**, advice) Professions worth taking for 100%: Tiller -> Artisan; Fisher -> Angler (or Trapper -> Luremaster if using pots); Gatherer -> Botanist; Geologist -> Gemologist or Miner -> Prospector; Fighter -> Brute.
- **SYS-68** (code `Farmer::gainExperience`, `MasteryTrackerMenu`, `Utility::getCraftedRecipesPercent`; data `CraftingRecipes`) Mastery starts when all five skills are 10. All later XP feeds it (farming counts half): 10,000, 25,000, 45,000, 70,000, 100,000 in total. Rewards: Farming Statue Of Blessings, Iridium Scythe and Golden Animal Crackers; Fishing Advanced Iridium Rod, Challenge Bait and golden chests; Foraging Mystic Tree Seed, Treasure Totem and golden mystery boxes; Mining Statue Of The Dwarf King, Heavy Furnace and double gems; Combat Anvil, Mini-Forge and the trinket slot. The crafting score counts every recipe but the Wedding Ring, and each mastery holds at least one, so **all five are needed**.
- **SYS-69** (code `Object::readBook`; data `Shops` Bookseller) Each power book is permanent. Re-reading one gives 100 XP to its skill, or 20 to each if it has none. The bookseller always has Way Of The Wind 1 (15,000g; part 2 is 35,000g after it), Horse and Grass (25,000g each) and Price Catalogue (3,000g), and from year 3 one random rare book (20,000g).
- **SYS-70** (code `Object::readBook`; data `Shops` Bookseller) Skill books give +250 XP to a skill (5,000-10,000g); Book Of Stars +250 to all (15,000g, 25% of visits).

## 12. Museum, tailoring, currencies, travel

- **SYS-71** (data `MuseumRewards`, `Events/Farm` 295672) Rewards at 5, 10, 15 (Starfruit Seeds), 20, 25, 30, 35, 40, 50, 60, 70, 80, 90 (Magic Rock Candy) and all items (Stardrop). At 60, Gunther brings the **Rusty Key** to your farm the next morning, which opens the Sewer. Ancient Seed gives plantable seeds and the recipe.
- **SYS-72** (data `Achievements`, code `Utility::percentGameComplete`) No achievement needs tailoring, and Perfection has no tailoring part. Only do it if a quest asks.
- **SYS-73** (data `SpecialOrders`, `Shops` QiGemShop, `PassiveFestivals`; code `GameLocation::monsterDrop`, `PrizeTicketMenu::getPrizeItem`, `Quest::questComplete`) **Qi Gems**: Qi orders 20-100 each, hard-mode drops. Main spends: Galaxy Soul 40, Pressure Nozzle 20, Heavy Tapper recipe 20, Hyper Speed-Gro recipe 30, Deluxe Fertilizer recipe 20, Magic Bait recipe 20, Hopper recipe 50 (or a Hopper 10), Blue Grass Starter recipe 40, Horse Flute 50. **Golden Walnuts**: 130 for Perfection; leftovers trade 1:1 for gems. **Cinder Shards**: volcano nodes, chests and magma monsters. **Calico Eggs**: Desert Festival, spring 15-17. **Prize Tickets**: every third Help Wanted quest, special orders, a few festivals; the ladder includes Stardrop Tea, 5 Diamonds and Magic Rock Candy, then loops every 9. **Qi Coins**: 1,000g buys 100.
- **SYS-74** (data `CraftingRecipes`, `Shops` DesertTrade, VolcanoShop; code `BoatTunnel`) Warp totems: Foraging 6 (beach), 7 (mountain), 8 (farm). Desert totem recipe 10 Iridium Bars, island recipe 10,000g. Obelisks are the permanent version and count for Perfection. The island boat costs 1,000g a trip.
- **SYS-75** (code `Object::checkForAction` (BC)238) Mini-Obelisks link in pairs: only the first two placed on a map work.

## 13. Farm types

- **SYS-76** (code `Farm::DayUpdate`, `onNewGame`, `FarmHouse::AddStarterFurniture`; data `Locations`; maps) Soil counts are diggable tiles in the decoded farm maps.

| Farm | Soil tiles | Difference | For 100% |
|---|---|---|---|
| Standard | 3,680 | Most plain land | Fine |
| Riverland | 1,737 | Lots of water, start with a Fish Smoker; forest and town fish | Little land |
| Forest | 1,632 | Hardwood stumps return daily, seasonal forage, Woodskip (5%) | **Best helper**: hardwood and Woodskip at home, least soil |
| Hill-top | 2,120 | Small daily ore and geode patch | Fine |
| Wilderness | 2,565 | Monsters at night on by default, more golems, mountain fish | Combat XP, but farm kills give a third |
| Four Corners | 3,576 | Small quarry, forest corner with one daily stump, four plots | Good all-rounder |
| Beach | 2,776 | Only 239 soil tiles accept sprinklers; supply crates wash up | Hardest for crops |
| Meadowlands | 2,087 | Starts with a Coop and 2 chickens; blue grass gives double grazing friendship (16, not 8) | Fast animals |


- **SYS-77** (code `Item::actionWhenPurchased`, `ItemQueryResolver` ITEMS_LOST_ON_DEATH) Marlon sells back **one** lost item (or stack) per death, at its sale price, half with the Marlon book. Buying it wipes the rest of the list, and it arrives by mail the next day.
- **SYS-78** (code `FarmAnimal::behaviors`, `DigUpProduce`) A pig keeps digging: after each truffle it goes again with chance friendship/1,500, so full hearts average up to 2.5 truffles a dry day.

## 14. Exploits, bugs and grey methods

| Method | Verdict | Why |
|---|---|---|
| Item spawning through the character or animal name | Exclude | Debug leftover (S010) |
| Item duplication (sewing machine, menu ring moves, stack button) | Exclude | Fixed as bugs in patch notes; the sewing machine case is reported on phones |
| Hammer slam click-spam damage | Exclude | S010 calls it a bug |
| Animation cancelling | Exclude | Input trick (S010) |
| RNG manipulation: clay, Seed Maker, casino totems, step counting | Exclude | Unintended prediction (S010) |
| Save predictors, set seeds | Exclude | Outside information |
| Buying from a shopkeeper who is only walking past | Exclude | S010 lists it as unfair |
| Quitting to replay a day | Owner question | Not used until answered |
| Pausing with menus, waiting out shop hours | Intended | Normal solo behaviour |
| Staircases from Jade, bomb descents, food + drink stacking | Intended | Shop and item design |
| Crystalarium gem copies, Ancient Fruit seed making | Intended | Machine design |
| Selling at the profession that fits, then changing profession | Intended | The statue sells it |
| Farming slimes, dust sprites or Shadow Brutes for drops | Intended | Slow but normal |

## Open

- **Unconfirmed**: which professions are best (SYS-67) is advice, not a measured result.
- Conflict: the ostrich egg time is 15,000 minutes in data `Machines` and 9,000 by code (SYS-54). Code decides, but check one hatch while playing.
- Whether the hammer bug still works in 1.6.15 is unknown; it is excluded either way. S010 and the official 1.6 changelog list no fix.
- **Unconfirmed**: the item duplication row rests on search summaries of forum threads and patch lists that were not opened.
- The exploit verdicts are project judgements; S010 supports the rows that name it.
