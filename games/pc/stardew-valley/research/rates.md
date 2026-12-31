# Rates — Stardew Valley 1.6.15

Computed by `source-notes/tools/rates-all.cjs` from the decoded tables. Basis is given per section: **data**, **code**, **sourced** or **Budget**. Normal profit margin. Audited: see `source-notes/readers/sys-audit.md`.

## Crops (SYS-110, data `Crops`, `Objects`, `Shops`; code `Crop::harvest`, `HoeDirt::applySpeedIncreases`, `Object::sellToStorePrice`)

The Farming 0 block was recomputed with a second, separately written day-by-day script: all 54 rows match.

Net gold per tile, planted on day 1 (27 growing days), replanted when it dies. Left block: Farming 0, no fertilizer. Right block ("L10 set"): Farming 10, Quality Fertilizer level quality, 35% speed (Deluxe Speed-Gro + Agriculturist) and Tiller prices.

Caution: the right block is a **ceiling**. One tile holds one treatment, so Quality Fertilizer and Speed-Gro can't share it, and Agriculturist replaces Artisan. Use it to compare crops, not as income. A "-" seed has no gold price (trade, find or gift) and counts as free.

#### Spring
| Crop | Sell | Seed | Days (+regrow) | Harvests | Yield | Season net | Net/day | Days (L10 set) | Harvests | Season net | Net/day |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Coffee Bean | 15 | - | 10+2 | 9 | 4 | 544 | 20.1 | 6 | 11 | 720 | 26.7 |
| Carrot | 35 | - | 3 | 9 | 1 | 318 | 11.8 | 1 | 27 | 1410 | 52.2 |
| Strawberry (planted day 13) | 120 | 100 | 8+4 | 2 | 1 | 147 | 9.8 | 5 | 3 | 454 | 30.3 |
| Rhubarb | 220 | 100 | 13 | 2 | 1 | 244 | 9.1 | 8 | 3 | 700 | 25.9 |
| Potato | 80 | 50 | 6 | 4 | 1.3 | 203 | 7.5 | 3 | 9 | 839 | 31.1 |
| Cauliflower | 175 | 80 | 12 | 2 | 1 | 193 | 7.2 | 7 | 3 | 553 | 20.5 |
| Green Bean | 40 | 60 | 10+3 | 6 | 1 | 182 | 6.8 | 6 | 8 | 425 | 15.7 |
| Kale | 110 | 70 | 6 | 4 | 1 | 164 | 6.1 | 3 | 9 | 865 | 32 |
| Wild Horseradish | 50 | - | 7 | 3 | 1 | 151 | 5.6 | 4 | 6 | 413 | 15.3 |
| Garlic | 60 | 40 | 4 | 6 | 1 | 124 | 4.6 | 2 | 13 | 661 | 24.5 |
| Parsnip | 35 | 20 | 4 | 6 | 1 | 92 | 3.4 | 2 | 13 | 419 | 15.5 |
| Blue Jazz | 50 | 30 | 7 | 3 | 1 | 61 | 2.3 | 4 | 6 | 272 | 10.1 |
| Tulip | 30 | 20 | 6 | 4 | 1 | 41 | 1.5 | 3 | 9 | 223 | 8.3 |
| Fiber | 1 | - | 7 | 3 | 5.5 | 17 | 0.6 | 4 | 6 | 33 | 1.2 |
| Ancient Fruit | 550 | - | 28+7 | 0 | 1 | 0 | 0 | 18 | 2 | 1666 | 61.7 |
| Unmilled Rice | 30 | 40 | 8 | 3 | 1.1 | -19 | -0.7 | 5 | 5 | 125 | 4.6 |

#### Summer
| Crop | Sell | Seed | Days (+regrow) | Harvests | Yield | Season net | Net/day | Days (L10 set) | Harvests | Season net | Net/day |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Starfruit | 750 | 400 | 13 | 2 | 1 | 715 | 26.5 | 8 | 3 | 2209 | 81.8 |
| Pineapple | 300 | - | 14+7 | 2 | 1 | 606 | 22.4 | 9 | 3 | 1364 | 50.5 |
| Coffee Bean | 15 | - | 10+2 | 9 | 4 | 544 | 20.1 | 6 | 11 | 720 | 26.7 |
| Blueberry | 50 | 80 | 13+4 | 4 | 3 | 526 | 19.5 | 8 | 5 | 852 | 31.6 |
| Red Cabbage | 260 | 100 | 9 | 3 | 1 | 488 | 18.1 | 5 | 5 | 1470 | 54.4 |
| Hops | 25 | 60 | 11+1 | 17 | 1 | 369 | 13.7 | 7 | 21 | 717 | 26.5 |
| Summer Squash | 45 | - | 6+3 | 8 | 1 | 364 | 13.5 | 3 | 9 | 604 | 22.4 |
| Melon | 250 | 80 | 12 | 2 | 1 | 345 | 12.8 | 7 | 3 | 895 | 33.2 |
| Hot Pepper | 40 | 40 | 5+3 | 8 | 1 | 293 | 10.9 | 3 | 9 | 518 | 19.2 |
| Tomato | 60 | 50 | 11+4 | 5 | 1.1 | 269 | 10 | 7 | 6 | 516 | 19.1 |
| Spice Berry | 80 | - | 7 | 3 | 1 | 242 | 9 | 4 | 6 | 728 | 27 |
| Radish | 90 | 40 | 6 | 4 | 1 | 204 | 7.5 | 3 | 9 | 863 | 32 |
| Taro Root | 100 | - | 10 | 2 | 1 | 202 | 7.5 | 6 | 4 | 606 | 22.4 |
| Poppy | 140 | 100 | 7 | 3 | 1 | 124 | 4.6 | 4 | 6 | 673 | 24.9 |
| Summer Spangle | 90 | 50 | 8 | 3 | 1 | 123 | 4.5 | 5 | 5 | 430 | 15.9 |
| Wheat | 25 | 10 | 4 | 6 | 1 | 91 | 3.4 | 2 | 13 | 351 | 13 |
| Corn | 50 | 150 | 14+4 | 4 | 1 | 52 | 1.9 | 9 | 5 | 226 | 8.4 |
| Fiber | 1 | - | 7 | 3 | 5.5 | 17 | 0.6 | 4 | 6 | 33 | 1.2 |
| Ancient Fruit | 550 | - | 28+7 | 0 | 1 | 0 | 0 | 18 | 2 | 1666 | 61.7 |
| Sunflower | 80 | 100 | 8 | 3 | 1 | -58 | -2.1 | 5 | 5 | 106 | 3.9 |

#### Fall
| Crop | Sell | Seed | Days (+regrow) | Harvests | Yield | Season net | Net/day | Days (L10 set) | Harvests | Season net | Net/day |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Sweet Gem Berry | 3000 | 1000 | 24 | 1 | 1 | 2030 | 75.2 | 15 | 1 | 3134 | 116.1 |
| Cranberries | 75 | 240 | 7+5 | 5 | 2.1 | 555 | 20.6 | 4 | 5 | 780 | 28.9 |
| Pumpkin | 320 | 100 | 13 | 2 | 1 | 446 | 16.5 | 8 | 3 | 1155 | 42.8 |
| Grape | 80 | 60 | 10+3 | 6 | 1 | 425 | 15.7 | 6 | 8 | 910 | 33.7 |
| Artichoke | 160 | 30 | 8 | 3 | 1 | 395 | 14.6 | 5 | 5 | 1063 | 39.4 |
| Broccoli | 70 | - | 8+4 | 5 | 1 | 353 | 13.1 | 5 | 6 | 633 | 23.4 |
| Beet | 100 | 20 | 6 | 4 | 1 | 324 | 12 | 3 | 9 | 1183 | 43.8 |
| Eggplant | 60 | 20 | 5+5 | 5 | 1 | 284 | 10.5 | 3 | 5 | 435 | 16.1 |
| Amaranth | 150 | 70 | 7 | 3 | 1 | 244 | 9.1 | 4 | 6 | 940 | 34.8 |
| Yam | 160 | 60 | 10 | 2 | 1 | 203 | 7.5 | 6 | 4 | 730 | 27 |
| Fairy Rose | 290 | 200 | 12 | 2 | 1 | 186 | 6.9 | 7 | 3 | 717 | 26.6 |
| Bok Choy | 80 | 50 | 4 | 6 | 1 | 185 | 6.8 | 2 | 13 | 927 | 34.3 |
| Common Mushroom | 40 | - | 7 | 3 | 1 | 121 | 4.5 | 4 | 6 | 331 | 12.3 |
| Wheat | 25 | 10 | 4 | 6 | 1 | 91 | 3.4 | 2 | 13 | 351 | 13 |
| Corn | 50 | 150 | 14+4 | 4 | 1 | 52 | 1.9 | 9 | 5 | 226 | 8.4 |
| Fiber | 1 | - | 7 | 3 | 5.5 | 17 | 0.6 | 4 | 6 | 33 | 1.2 |
| Ancient Fruit | 550 | - | 28+7 | 0 | 1 | 0 | 0 | 18 | 2 | 1666 | 61.7 |
| Sunflower | 80 | 100 | 8 | 3 | 1 | -58 | -2.1 | 5 | 5 | 106 | 3.9 |

Notes:
- Strawberries bought at the Egg Festival (day 13) give 2 harvests that spring; saved seeds planted on day 1 next year give more.
- Cactus is left out: its seed refuses outdoor soil except on Ginger Island (data `Crops` 802, planting rule).
- Sunflowers return seeds, which this table ignores. Pierre sells Garlic, Red Cabbage, Artichoke and Rice seeds from year 2 only (data `Shops` SeedShop).
- Sweet Gem Berry: 24 days, one 1,000g Rare Seed from the Traveling Cart each (data `Shops` Traveler).
- Winter: Powdermelon (sells 60g; the raccoon trades one seed for 2 Pine Cones, data `Shops` Raccoon) is the only outdoor crop besides winter wild seeds.
- Ancient Fruit (28 days, then every 7) belongs in the greenhouse or island: 550g x 1 per tile per week raw, 1,650g as wine.

## Machines (SYS-111, data `Machines`; code `ObjectDataDefinition::CreateFlavored*`)

#### Keg, jar, dehydrator, cask (base quality input, no profession; Artisan x1.4 on every product)
| Item | Raw | Keg | Keg gain/day | Jar | Jar gain/day | Dehydrated per fruit | Dehydrator gain/day (5 used) |
|---|---|---|---|---|---|---|---|
| Ancient Fruit | 550 | 1650 | 176 | 1150 | 240 | 830 | 1400 |
| Starfruit | 750 | 2250 | 240 | 1550 | 320 | 1130 | 1900 |
| Melon | 250 | 750 | 80 | 550 | 120 | 380 | 650 |
| Pineapple | 300 | 900 | 96 | 650 | 140 | 455 | 775 |
| Sweet Gem Berry | 3000 | - | - | - | - | - | - |
| Grape | 80 | 240 | 25.6 | 210 | 52 | 120 | 200 |
| Blueberry | 50 | 150 | 16 | 150 | 40 | 80 | 150 |
| Strawberry | 120 | 360 | 38.4 | 290 | 68 | 185 | 325 |
| Cranberries | 75 | 225 | 24 | 200 | 50 | 117.4 | 212 |
| Wheat | 25 | 200 | 160 | 100 | 30 | - | - |
| Hops | 25 | 300 | 195.6 | 100 | 30 | - | - |
| Pumpkin | 320 | 720 | 106.7 | 690 | 148 | - | - |
| Red Cabbage | 260 | 585 | 86.7 | 570 | 124 | - | - |
| Corn | 50 | 112 | 16.5 | 150 | 40 | - | - |
| Qi Fruit | 1 | 3 | 0.3 | 52 | 20.4 | 6.4 | 27 |
| Mango | 130 | 390 | 41.6 | 310 | 72 | 200 | 350 |
| Banana | 150 | 450 | 48 | 350 | 80 | 230 | 400 |
| Apple | 100 | 300 | 32 | 250 | 60 | 155 | 275 |
| Peach | 140 | 420 | 44.8 | 330 | 76 | 215 | 375 |
| Chanterelle | 160 | - | - | - | - | 245 | 425 |
| Purple Mushroom | 250 | - | - | - | - | 380 | 650 |
| Morel | 150 | - | - | - | - | 230 | 400 |

Cask (days to iridium from base quality; gain/day over the fresh product)
| Product | Fresh | Iridium | Days | Gain/day |
|---|---|---|---|---|
| Ancient Fruit wine | 1650 | 3300 | 56 | 29.5 |
| Starfruit wine | 2250 | 4500 | 56 | 40.2 |
| Pale Ale | 300 | 600 | 34 | 8.8 |
| Mead (plain) | 300 | 600 | 28 | 10.7 |
| Beer | 200 | 400 | 28 | 7.1 |
| Cheese | 230 | 460 | 14 | 16.4 |
| Goat Cheese | 400 | 800 | 14 | 28.6 |

- Per machine-day the jar beats the keg for most fruit. The keg wins per **fruit**, and for Hops and Wheat. When crops are the limit use kegs; when machines are the limit use jars and dehydrators.
- Dehydrated Grapes become Raisins, a separate 600g item (data `Objects` Raisins), not the 7.5x formula.
- Qi Fruit's low price is real: it is for the order, not for sale.

## Animals (SYS-112, data `FarmAnimals`; code `FarmAnimal::dayUpdate`, `behaviors`, `DigUpProduce`)

#### Animals at 1,000 friendship, full mood, with the level 10 quality profession (Coopmaster/Shepherd)
| Animal | Buy | Days | Product | Raw per day | Processed per day (no Artisan) |
|---|---|---|---|---|---|
| White Chicken | 800 | 1 | Egg / Large Egg 100% | 175.5 | 285 |
| Duck | 1200 | 2 | Duck Egg / Duck Feather 29% | 129.5 | 200.2 |
| Rabbit | 8000 | 4 | Wool / Rabbit's Foot 28% | 185.8 | 157.2 |
| Void Chicken | - | 1 | Void Egg | 120.1 | 275 |
| Golden Chicken | - | 1 | Golden Egg | 923.9 | 855 |
| Dinosaur | - | 7 | Dinosaur Egg | 92.4 | 114.3 |
| White Cow | 1500 | 1 | Milk / Large Milk 100% | 351.1 | 345 |
| Goat | 4000 | 2 | Goat Milk / L. Goat Milk 100% | 318.8 | 300 |
| Sheep | 8000 | 1 | Wool | 628.3 | 470 |
| Pig | 16000 | 1 | Truffle, about 2.5 a dry day | 3159.2 | 2691.6 |
| Ostrich | - | 7 | Ostrich Egg | 158.4 | 271.4 |

- Buy prices are the shop price (table value x 2). Rancher adds 20% raw, Artisan 40% processed. Pigs find nothing in winter or rain.
- Quality at full friendship, full mood and the profession: 73% iridium, 20% gold, 7% silver.
- **Pigs dig more than once.** After each truffle a pig keeps going with chance friendship/1,500 (two in three at full hearts). At about 5.5 digging chances between 6:00 and 17:00 that averages 2.5 truffles. It is a ceiling: blocked tiles and late starts lower it. Truffles take **foraging** quality, so the raw column assumes Botanist (1,250g each); the animal professions do nothing for them.
- Rabbits: sell the feet raw. Sheep: 3 days, minus one for 900 friendship and one for Shepherd, so daily wool needs both (data `FarmAnimals` Sheep).

## Fish ponds (SYS-113, data `FishPondData`; code `FishPond::dayUpdate`, `GetFishProduce`)

#### Fish ponds at population 10 (95% daily output; legendary fish: 1 per pond, 50%)
| Fish | Price | Pond rule | Roe price | Roe/day | Raw/day | Aged/day (no Artisan) |
|---|---|---|---|---|---|---|
| Legend | 5000 | LegendaryFish | 2530 | 1.3 | 3399.3 | 6798.5 |
| Legend II | 5000 | LegendaryFish | 2530 | 1.3 | 3399.3 | 6798.5 |
| Crimsonfish | 1500 | LegendaryFish | 780 | 1.3 | 1048 | 2096 |
| Son of Crimsonfish | 1500 | LegendaryFish | 780 | 1.3 | 1048 | 2096 |
| Mutant Carp | 1000 | LegendaryFish | 530 | 1.3 | 712.1 | 1424.2 |
| Glacierfish | 1000 | LegendaryFish | 530 | 1.3 | 712.1 | 1424.2 |
| Radioactive Carp | 1000 | LegendaryFish | 530 | 1.3 | 712.1 | 1424.2 |
| Glacierfish Jr. | 1000 | LegendaryFish | 530 | 1.3 | 712.1 | 1424.2 |
| Angler | 900 | LegendaryFish | 480 | 1.3 | 644.9 | 1289.8 |
| Ms. Angler | 900 | LegendaryFish | 480 | 1.3 | 644.9 | 1289.8 |
| Lava Eel | 700 | LavaEel | 380 | 1.1 | 540 | 956.6 |
| Blobfish | 500 | Blobfish | 280 | 1.6 | 496.4 | 943.5 |
| Sturgeon | 200 | Sturgeon | 130 | 1.4 | 185.3 | 712.5 |
| Tiger Trout | 150 | TigerTrout | 105 | 2 | 212.5 | 424.9 |
| Void Salmon | 150 | VoidSalmon | 105 | 1.7 | 211.5 | 392.8 |
| Scorpion Carp | 150 | DesertFish | 105 | 1.8 | 190.3 | 380.5 |
| Ice Pip | 500 | IcePip | 280 | 0.5 | 211.5 | 354.7 |
| Super Cucumber | 250 | SuperCucumber | 155 | 1.1 | 184.6 | 350.8 |
| Spook Fish | 220 | SemiRareFish | 140 | 1.2 | 180 | 345.8 |
| Pufferfish | 200 | OceanFish | 130 | 1.2 | 154.4 | 308.8 |
| Catfish | 200 | Catfish | 130 | 1.2 | 154.4 | 308.8 |
| Stingray | 180 | Stingray | 120 | 0.9 | 204.8 | 307.8 |

- **A legendary pond holds exactly one fish** (data `LegendaryFish`, population 1) and still has a 50% chance of output each day, in stacks of 1-4 roe. One Legend earns about 3,400g a day raw and 6,800g aged, far more than any normal pond at 10. Every legendary, extended family included, deserves its own pond.
- Best normal ponds: Lava Eel, Blobfish, Sturgeon, Tiger Trout.
- Each roe harvest gets +1 again and again at 20% (average +0.25).
- Golden Animal Cracker doubles output (code `GetFishProduce`).

## XP (SYS-114, code `Farmer::checkForLevelGain`, `GameLocation::breakStone`, `MasteryTrackerMenu`)

| Level | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Total XP | 100 | 380 | 770 | 1,300 | 2,150 | 3,300 | 4,800 | 6,900 | 10,000 | 15,000 |

All five skills: 75,000. Mastery: 100,000 more, counted only from the moment all five are at 10; farming XP counts half.

| Skill | Action | XP |
|---|---|---|
| Farming | Harvest: Parsnip 8, Potato 14, Cauliflower 23, Blueberry 10, Melon 27, Starfruit 43, Ancient Fruit 38 | once each |
| Farming | Pet, milk, shear, pick up an animal product | 5 |
| Fishing | Normal catch at difficulty 50 | 19-28, x2.4 perfect |
| Fishing | Crab pot / pond collection | 5 / 10 + 4% of value |
| Foraging | Forage / tree / large stump / artifact spot | 7 / 14 + 2 / 25 / 15 |
| Mining | Stone 1, copper 5, iron 12, gold 18, iridium 50, radioactive 18, diamond 150, omni geode node 64 | each |
| Combat | Monster value: Slime 3, Dust Sprite 2, Shadow Brute 15, Mummy and Serpent 20, Iridium Bat 22 | each; a third on the farm |

Mastery budget: 1,000 iridium nodes is 50,000 XP (arithmetic). That Skull Cavern runs and fishing fill it fastest is a "Budget" judgement.

## Friendship (SYS-115, code `NPC::receiveGift`, `NPC::grantConversationFriendship`; days are arithmetic)

| Weekly plan | Points | 8 hearts (2,000) | 10 hearts (2,500) |
|---|---|---|---|
| Talk only | 140 | 100 days | 125 days |
| Talk + 2 liked | 240 | 59 days | 73 days |
| Talk + 2 loved | 310 | 46 days | 57 days |
| Talk + 2 loved iridium | 390 | 36 days | 45 days |

One loved birthday gift adds 640 (iridium 960). The Friendship book adds 10%. Quests and events add more.

## Drop odds (SYS-116, data `Monsters`, `Objects` GeodeDrops, `Locations`; code `GameLocation::monsterDrop`, `breakStone`, `MineShaft::getTreasureRoomItem`)

#### Drop attempts
| Drop | Chance per try | Average tries | 50% by | 90% by |
|---|---|---|---|---|
| Prismatic Shard, Omni Geode | 0.40% | 250 | 173 | 575 |
| Prismatic Shard, Iridium node | 3.50% | 29 | 20 | 65 |
| Prismatic Shard, Mystic Stone | 25.00% | 4 | 3 | 9 |
| Prismatic Shard, Serpent or Mummy | 0.10% | 1000 | 693 | 2302 |
| Dinosaur Egg, artifact spot on the Mountain | 0.56% | 179 | 124 | 411 |
| Dwarf Scroll I, one floor 1-39 monster | 0.50% | 200 | 139 | 460 |
| Dwarf Scroll IV, any listed monster | 0.10% | 1000 | 693 | 2302 |
| Rare Disc, Shadow Brute/Shaman | 0.30% | 333 | 231 | 767 |
| Rare Disc, bats | 0.10% | 1000 | 693 | 2302 |
| Ancient Seed, Bug/Fly/Grub | 0.50% | 200 | 139 | 460 |
| Auto-Petter, one treasure floor | 3.85% | 26 | 18 | 59 |
| Galaxy Soul, hard-mode monster, luck 0 | 0.10% | 1000 | 693 | 2302 |
| Qi Gem, hard-mode monster, luck 0 | 0.80% | 125 | 87 | 287 |
| Skeleton: Prehistoric Scapula | 0.50% | 200 | 139 | 460 |
| Iridium Bat: Iridium Bar | 0.80% | 125 | 87 | 287 |
| Golden Coconut hat | 5.00% | 20 | 14 | 45 |

Notes: the Omni Geode shard needs 16 geodes cracked first. Galaxy Soul and Qi Gem need 100 walnuts, and the Soul also more than 50 hard-mode kills; each luck level adds 0.02 and 0.2 points. The Auto-Petter roll is made only after the Golden Animal Cracker (2%, Farming mastery) and trinket (4.5%, Combat mastery) rolls fail.

Other sources: Dinosaur Egg 10% from each Pepper Rex (code `DinoMonster::getExtraDropItems`), the best way. Artifact Trove gives one of 28 artifacts (data `Objects` 275).

Rare books, first copy (code): Monster Compendium 0.01% + 0.0015% per kill so far, after 10 kills; Woodcutting 0.03% + 0.001% per tree, after 20; Defense 0.8% + 0.2% per artifact spot dug, after 2; Roe 2% + 0.1% per fishing treasure, after 2 and Fishing 5; Mystery 1% + 0.04% per box, after 10. From year 3 the bookseller also has one of 11 at random for 20,000g (data `Shops` Bookseller).

Ordinary geodes (data `Objects` GeodeDrops, code `Utility::getTreasureFromGeode`): half the time a mineral (evenly from the list: 16 in a Geode, 15 Frozen, 13 Magma, 44 Omni), else ore, stone, clay or a small gem.

#### Artifact spot odds per dig (non-winter, no Archaeologist enchantment)
| Artifact | Best places (chance per spot) |
|---|---|
| Chipped Amphora | Town 3.04% |
| Ancient Doll | Mountain 2.98%, Forest 2.23%, BusStop 2.23%, Town 0.73% |
| Chewing Stick | Forest 1.43%, Mountain 1.43%, Town 0.72% |
| Ornamental Fan | Beach 1.52%, Forest 0.70%, Town 0.57% |
| Rusty Spoon | Town 14.20% |
| Bone Flute | Forest 0.66%, Mountain 0.63%, Town 0.34% |
| Ancient Drum | BusStop 0.66%, Forest 0.62%, Town 0.34% |
| Strange Doll | Farm 0.15%, Town 0.13%, BusStop 0.13%, Forest 0.12%, Mountain 0.12%, Beach 0.11% |
| Prehistoric Rib | Town 4.26% |
| Dried Starfish | Beach 7.45% |
| Anchor | Beach 3.35% |
| Glass Shards | Beach 6.37% |
| Nautilus Fossil | Beach 1.72% |
| Palm Fossil | Desert 6.86%, Beach 0.55%, Forest 0.49% |
| Trilobite | Forest 1.82%, Mountain 1.75%, Beach 1.52% |
| Arrowhead | Mountain 1.52%, Forest 1.52%, BusStop 1.52% |
| Dinosaur Egg | Mountain 0.56% |
| Ancient Sword | Forest 0.69%, Mountain 0.56% |
| Rusty Cog | Mountain 3.45% |
| Ancient Seed | Forest 0.69%, Mountain 0.66% |
| Prehistoric Tool | BusStop 2.89%, Forest 2.04%, Mountain 1.95% |
| Prehistoric Handaxe | BusStop 3.47%, Forest 3.27%, Mountain 3.11% |
| Amphibian Fossil | Forest 0.61%, Mountain 0.59% |
| Prehistoric Skull | Mountain 2.27% |
| Elvish Jewelry | Forest 0.72% |
| Prehistoric Scapula | Forest 5.42% |
| Prehistoric Vertebra | BusStop 5.21% |
| Skeletal Hand | Backwoods 3.04% |
| Prehistoric Tibia | Railroad 7.60% |
| Golden Mask | Desert 3.04% |
| Golden Relic | Desert 4.38% |
| Rusty Spur | Farm 9.50% |
| Chicken Statue | Farm 8.55% |
| Snake Skull | IslandNorth 9.50%, IslandWest 9.50% |
| Snake Vertebrae | IslandWest 21.38% |
| Fossilized Ribs | IslandSouth 23.75% |

Code `GameLocation::digUpArtifactSpot`. Two separate rolls in one place are already added. Rows assume Mystery Boxes have started (they take 5%) and no spring rice roll. Snake and rib rows need the island dig site open; those rolls come before everything else. An Archaeologist hoe doubles the random-artifact part.

## Gold needed for Perfection (SYS-117, data `Buildings`, `Shops`, `Bundles`, `Tools`; code `GameLocation::houseUpgradeAccept`, `Utility::percentGameComplete`)

| Item | Gold |
|---|---|
| Gold Clock | 10,000,000 |
| Earth + Water Obelisk | 1,000,000 |
| Desert + Island Obelisk | 2,000,000 |
| House upgrades 1-3 (cask recipe) | 175,000 |
| Four tools to iridium (axe, pickaxe, hoe, can) | 168,000 |
| Crafting recipes sold for gold | 57,350 |
| Cooking recipes sold for gold | 9,200 |
| Vault bundles | 42,500 |
| Krobus Stardrop | 20,000 |
| Backpacks (2,000 + 10,000) | 12,000 |
| Coop and Barn chains | 77,000 |
| **Fixed total** | **13,561,050** |
| Volcano, boat, seeds, animals | Budget 100,000 |
| **Working total** | **about 13,660,000** |
| Extra for the Well-read achievement: Way Of The Wind 1 and 2, Horse, Grass, Price Catalogue | 103,000 |

Also 45 Iridium Bars, 10 Bananas, 10 Dragon Teeth and more for the obelisks (data `Buildings`). Crafting-recipe total leaves out trades and the Wedding Ring (multiplayer only). Well-read needs 19 power books (code `Stats::checkForBooksReadAchievement`); the bookseller's random 20,000g slot (year 3) draws from 11 books.

## Open

- Season tables use flat seed prices and ignore giant crops, crows and Joja prices.
- **Unconfirmed**: truffles a day in real play (the 2.5 is a computed ceiling), and which activity fills mastery fastest.
- S010 gives fishing about 660g an hour at the mountain lake and 840g in the river when it rains (1 source, older version).
