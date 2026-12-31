# Where every collection item comes from (COV)

Game 1.6.15 build 24356. Tables are written by `source-notes/tools/obtain-md.cjs` from the decoded `Data/*` tables; rerun it after a data change. Text outside the tables is by hand. Category definitions and counts are in [perfection.md](perfection.md).

## How to read the tables

- **Numbers** are per roll from the data. Artifact spots roll each entry in turn, so a listed chance is before earlier entries take the spot.
- **Cart** "yes" means the Traveling Cart can roll it at random (**COV-60**). The pool is large: treat it as luck, never as a plan.
- **\*** after a fishing location: that entry ignores the fish's own time and weather limits (`IgnoreFishDataRequirements`).
- `lvl`: fishing level needed. `depth`: tiles from shore. `fixed spot`: only from certain tiles. `once`: can be caught one time.
- **code** marks a source that isn't in the data tables. Methods are listed under "Code-only sources".
- `m` for mine ponds = 1 + 0.4 x fishing level + 0.1 x water depth (more with a Curiosity Lure or targeted bait).
- `1 in 28` under Artifact Trove is one equal roll among 28 items.

## Route drivers

What to plan around, most binding first.

| Item(s) | Why it drives the route | Claim |
|---|---|---|
| Red Cabbage, Garlic, Artichoke, Unmilled Rice | Pierre sells the seeds from Year 2 only. The cart guarantees one Red Cabbage seed offer in Year 1. Red Cabbage blocks the Dye bundle | COV-61 |
| Sweet Gem Berry | Rare Seed from the cart (1,000g, spring and summer), 24 days in fall or the Greenhouse. You need two berries: one to ship, one for the Secret Woods Stardrop | COV-62 |
| Ancient Fruit | One Ancient Seed artifact at about 1% or less per source, then 28 days | COV-63 |
| Carrot, Summer Squash, Broccoli, Powdermelon | The raccoon's wife is the only shop found, so the raccoon chain must start early. One season each | COV-64 |
| Six fruit trees, Banana, Mango | 28 days to grow, then one fruiting season (Greenhouse and island ignore season). The fruit bat cave gives the first six at random | COV-65 |
| Caviar | Sturgeon (summer or winter, Mountain lake), a Fish Pond, then 6,000 minutes in a Preserves Jar | COV-66 |
| Dinosaur Mayonnaise | Dinosaur Egg: Pepper Rex 10%, or 1% digs. Donate the first, use the second. One hatched dinosaur solves both | COV-67 |
| Legend, Crimsonfish, Angler, Glacierfish | One season, one place and a fishing level each: 10, 5, 3, 6. Missing one costs a year. Legend also needs rain. The rest have no weather or time limit | COV-68 |
| Midnight Squid, Spook Fish, Blobfish | Night Market submarine (3 nights in winter), or Magic Bait at the Beach | COV-69 |
| Stonefish, Ice Pip, Lava Eel | Low chance per cast in Mines ponds; Lava Eel also at the volcano summit | COV-70 |
| Void Salmon, Slimejack, Mutant Carp | Witch's Swamp, Mutant Bug Lair, Sewer: each behind a late unlock | COV-71 |
| Stingray, Lionfish, Blue Discus | Ginger Island only. Stingray only in the Pirate Cove | COV-72 |
| Skeletal Tail | No artifact spot. Only Mines digging, island bone nodes and fishing treasure | COV-73 |
| Strange Dolls, Dwarf Gadget, Elvish Jewelry, Ancient Sword, Ornamental Fan, Dinosaur Egg | 1% or less per dig. Artifact Troves (1 in 28 each) are the plan for the ones in the trove list; the dolls and Dinosaur Egg are not in it | COV-74 |
| Golden Mask, Golden Relic | Desert artifact spots only (4%, 6%) or Troves | COV-75 |
| Radioactive Ore and Bar | Only with the danger modifier active (Qi quest or late game) | COV-76 |
| Mystic Syrup | Foraging mastery, so every skill at 10 first, then a grown Mystic Tree and 7 days | COV-77 |
| Squid Ink, Roe, Aged Roe, Bone Fragment, Tea Leaves, Moss | Easy but never sold by the cart: keep the first of each to ship | COV-60 |
| Book of Mysteries | No shop sells it. Only Mystery Boxes: 0.04% x boxes opened, per box | COV-78 |
| Animal Catalogue | Marnie, 5,000g, from Year 2 | COV-79 |

**Ship one of everything as you go (COV-80, code).** Only the shipping bin counts (`Farmer::shippedBasic` through `ShippingMenu::parseItems`). Selling to a shop does not.

## Shipped items grown from seed

Season is for outdoor soil on the farm. Days are without fertiliser.

<!-- gen:crops -->
| Item | Season | Days (regrow) | Seed and where | Other sources | Cart |
|---|---|---|---|---|---|
| Wild Horseradish | spring | 7 | Spring Seeds: Desert Trader (2x Summer Seeds, Saturday) | **forage** Mountain spring 50%; Forest spring 90%; Secret Woods spring 80%; Backwoods spring 50% | yes |
| Parsnip | spring | 4 | Parsnip Seeds: Pierre (spring) |  | yes |
| Cactus Fruit | spring/summer/fall/winter | 12 (+3) | Cactus Seeds: Oasis (150g) | **shop** Oasis (Tuesday). **forage** Desert 50% | yes |
| Green Bean | spring | 10 (+3) | Bean Starter: Pierre (spring) |  | yes |
| Cauliflower | spring | 12 | Cauliflower Seeds: Pierre (spring) |  | yes |
| Potato | spring | 6 | Potato Seeds: Pierre (spring) |  | yes |
| Garlic | spring | 4 | Garlic Seeds: Pierre (spring, Year 2+) | **shop** Feast Of The Winter Star Pierre (2500g, random) | yes |
| Kale | spring | 6 | Kale Seeds: Pierre (spring) |  | yes |
| Rhubarb | spring | 13 | Rhubarb Seeds: Oasis |  | yes |
| Melon | summer | 12 | Melon Seeds: Pierre (summer) |  | yes |
| Tomato | summer | 11 (+4) | Tomato Seeds: Pierre (summer) |  | yes |
| Blueberry | summer | 13 (+4) | Blueberry Seeds: Pierre (summer) |  | yes |
| Hot Pepper | summer | 5 (+3) | Pepper Seeds: Pierre (summer) |  | yes |
| Wheat | summer/fall | 4 | Wheat Seeds: Pierre (summer); Pierre (fall) |  | yes |
| Radish | summer | 6 | Radish Seeds: Pierre (summer) |  | yes |
| Red Cabbage | summer | 9 | Red Cabbage Seeds: Pierre (summer, Year 2+); Traveling Cart (guaranteed once in Year 1) |  | yes |
| Starfruit | summer | 13 | Starfruit Seeds: Oasis | **shop** Luau Pierre (3000g) | yes |
| Corn | summer/fall | 14 (+4) | Corn Seeds: Pierre (summer); Pierre (fall) |  | yes |
| Unmilled Rice | spring | 8 | Rice Shoot: Pierre (spring, Year 2+) |  | yes |
| Eggplant | fall | 5 (+5) | Eggplant Seeds: Pierre (fall) |  | yes |
| Artichoke | fall | 8 | Artichoke Seeds: Pierre (fall, Year 2+) |  | yes |
| Pumpkin | fall | 13 | Pumpkin Seeds: Pierre (fall) |  | yes |
| Bok Choy | fall | 4 | Bok Choy Seeds: Pierre (fall) |  | yes |
| Yam | fall | 10 | Yam Seeds: Pierre (fall) | **monster** Duggy 3% | yes |
| Cranberries | fall | 7 (+5) | Cranberry Seeds: Pierre (fall) |  | yes |
| Beet | fall | 6 | Beet Seeds: Oasis |  | yes |
| Amaranth | fall | 7 | Amaranth Seeds: Pierre (fall) |  | yes |
| Hops | summer | 11 (+1) | Hops Starter: Pierre (summer) |  | yes |
| Poppy | summer | 7 | Poppy Seeds: Pierre (summer) |  | yes |
| Spice Berry | summer | 7 | Summer Seeds: Desert Trader (2x Fall Seeds, Saturday) | **shop** Desert Festival Demetrius (10x Calico Egg). **forage** Mountain summer 50%; Forest summer 60%; BusStop summer 40%; Railroad summer 40%; Backwoods summer 50% | yes |
| Grape | fall | 10 (+3) | Grape Starter: Pierre (fall) | **forage** Mountain summer 80%; BusStop summer 40%; Railroad summer 40%; Backwoods summer 80% | yes |
| Strawberry | spring | 8 (+4) | Strawberry Seeds: Egg Festival Pierre (100g) |  | yes |
| Common Mushroom | fall | 7 | Fall Seeds: Desert Trader (2x Winter Seeds, Saturday) | **tapper** Mushroom, 2 d, not winter. **machine** Mushroom Box, 1 d. **forage** Mountain fall 40%; Forest fall 90%; Secret Woods spring 25%; Secret Woods fall 60%; Backwoods fall 40%; island mushroom cave 90% | yes |
| Winter Root | winter | 7 | Winter Seeds: Desert Trader (2x Spring Seeds, Saturday) | **shop** Feast Of The Winter Star Pierre (500g, random). **artifact spot** everywhere 50% [season Winter]. **monster** Frost Jelly 8%. **code** hoeing in winter | yes |
| Sweet Gem Berry | fall | 24 | Rare Seed: Traveling Cart (1000g, spring summer) |  |  |
| Sunflower | summer/fall | 8 | Sunflower Seeds: Pierre (100g, summer); Pierre (100g, fall) |  | yes |
| Coffee Bean | spring/summer | 10 (+2) | Coffee Bean: Traveling Cart (2500g, fall winter, 25% of days) | **shop** Traveling Cart (2500g, fall winter, 25% of days). **monster** Dust Spirit 1% | yes |
| Ancient Fruit | spring/summer/fall | 28 (+7) | Ancient Seeds: museum reward or Seed Maker |  |  |
| Tulip | spring | 6 | Tulip Bulb: Pierre (spring) |  | yes |
| Summer Spangle | summer | 8 | Spangle Seeds: Pierre (summer) |  | yes |
| Fairy Rose | fall | 12 | Fairy Seeds: Pierre (fall) |  | yes |
| Blue Jazz | spring | 7 | Jazz Seeds: Pierre (spring) |  | yes |
| Fiber | spring/summer/fall/winter | 7 | Fiber Seeds: see item | **shop** Desert Festival Vincent (1x Calico Egg); Desert Trader (5x Stone, Tuesday). **monster** Wilderness Golem 90%+50%; Iridium Golem 90%+50%. **code** weeds | yes |
| Taro Root | summer | 10 | Taro Tuber: Island Trader (2x Bone Fragment) |  |  |
| Pineapple | summer | 14 (+7) | Pineapple Seeds: Island Trader (1x Magma Cap) |  |  |
| Carrot | spring | 3 | Carrot Seeds: Raccoon wife (1x Maple Seed) |  |  |
| Summer Squash | summer | 6 (+3) | Summer Squash Seeds: Raccoon wife (15x Sap) |  |  |
| Broccoli | fall | 8 (+4) | Broccoli Seeds: Raccoon wife (5x Moss) |  |  |
| Powdermelon | winter | 7 | Powdermelon Seeds: Raccoon wife (2x Pine Cone) | **shop** Feast Of The Winter Star Pierre (2500g, random) |  |
<!-- /gen -->

## Other shipped items

<!-- gen:other -->
| Item | Sources | Cart |
|---|---|---|
| Daffodil | **shop** Desert Festival Evelyn (15x Calico Egg); Flower Dance shop (50g). **forage** Town spring 90%; BusStop spring 90%; Railroad spring 90% | yes |
| Leek | **forage** Mountain spring 70%; BusStop spring 40%; Railroad spring 40%; Backwoods spring 70% | yes |
| Dandelion | **shop** Desert Festival Caroline (10x Calico Egg); Flower Dance shop (50g). **forage** Forest spring 90%; BusStop spring 70%; Railroad spring 70% | yes |
| Cave Carrot | **shop** Desert Festival Vincent (2x Calico Egg); Feast Of The Winter Star Pierre (500g, random). **code** hoeing and crates in the Mines | yes |
| Coconut | **shop** Oasis (200g, Monday). **forage** Desert 50% | yes |
| Banana | **fruit tree** summer, 28 d to grow, sapling Banana Sapling (Desert Festival Leo 100x Calico Egg); IslandTrade (5x Dragon Tooth). **fish pond** BlueDiscus, 9+ fish, 10%; BlueDiscus, 7+ fish, 5% (+1) |  |
| Sap | **shop** Desert Festival Vincent (1x Calico Egg). **tapper** Mahogany, 1 d. **monster** Green Slime 15%; Frost Jelly 50%; Sludge 50% (+1). **code** trees | yes |
| Large Egg (white) | **animal** White Chicken deluxe, friendship 200+; Blue Chicken deluxe, friendship 200+ | yes |
| Egg (white) | **shop** Desert Festival Shane (1x Calico Egg). **animal** White Chicken, every 1 d, matures 3 d; Blue Chicken, every 1 d, matures 3 d | yes |
| Egg (brown) | **animal** Brown Chicken, every 1 d, matures 3 d | yes |
| Large Egg (brown) | **animal** Brown Chicken deluxe, friendship 200+ | yes |
| Milk | **shop** Desert Festival Alex (10x Calico Egg). **animal** White Cow, every 1 d, matures 5 d; Brown Cow, every 1 d, matures 5 d | yes |
| Large Milk | **animal** White Cow deluxe, friendship 200+; Brown Cow deluxe, friendship 200+ | yes |
| Morel | **shop** Desert Festival George (30x Calico Egg). **machine** Mushroom Box, 1 d. **forage** Secret Woods spring 50% | yes |
| Fiddlehead Fern | **shop** Desert Festival Kent (10x Calico Egg). **tapper** Green rain 3, 2 d, not winter. **forage** Secret Woods summer 90% | yes |
| Chanterelle | **machine** Mushroom Box, 1 d. **forage** Secret Woods fall 50%; island mushroom cave 90% | yes |
| Holly | **forage** Town winter 50%; Mountain winter 50%; Forest winter 50%; BusStop winter 50%; Secret Woods winter 90%; Backwoods winter 50% | yes |
| Ostrich Egg | **animal** Ostrich, every 7 d, matures 7 d. **code** Volcano rare chest; journal scrap treasure |  |
| Salmonberry | **code** bushes, spring 15-18 | yes |
| Pale Ale | **shop** Desert Festival Pam (30x Calico Egg); island resort bar (1000g). **machine** Keg <- Hops, 2250 min | yes |
| Void Egg | **shop** Krobus (5000g). **animal** Void Chicken, every 1 d, matures 3 d. **fish pond** VoidSalmon, 9+ fish, 5%. **code** witch event over a coop |  |
| Mayonnaise | **machine** Mayonnaise Machine <- Ostrich Egg, 180 min; Mayonnaise Machine <- Golden Egg, 180 min; Mayonnaise Machine <- large_egg_item+egg_item, 180 min (+1) | yes |
| Duck Mayonnaise | **machine** Mayonnaise Machine <- Duck Egg, 180 min | yes |
| Void Mayonnaise | **machine** Mayonnaise Machine <- Void Egg, 180 min. **fish** Witch's Swamp [henchman still there, none held] |  |
| Clay | **shop** Desert Festival Vincent (1x Calico Egg). **artifact spot** everywhere 100%. **code** hoeing | yes |
| Copper Bar | **machine** Furnace <- Copper Ore x5, 30 min; Heavy Furnace <- Copper Ore x25, 30 min. **monster** Shadow Guy 4%; Shadow Brute 4%; Shadow Shaman 4% (+2) | yes |
| Iron Bar | **machine** Furnace <- Iron Ore x5, 120 min; Heavy Furnace <- Iron Ore x25, 120 min. **monster** Shadow Guy 2%; Shadow Brute 2%; Shadow Shaman 2% (+2). **craft** Transmute (Fe) | yes |
| Gold Bar | **machine** Furnace <- Gold Ore x5, 300 min; Heavy Furnace <- Gold Ore x25, 300 min. **monster** Dust Spirit 0.1%; Shadow Guy 1%; Squid Kid 5% (+5). **craft** Transmute (Au) | yes |
| Iridium Bar | **shop** Desert Festival Maru (50x Calico Egg). **machine** Furnace <- Iridium Ore x5, 480 min; Heavy Furnace <- Iridium Ore x25, 480 min. **monster** Iridium Bat 0.8%; Shadow Guy 0.2%; Shadow Brute 0.2% (+3) | yes |
| Refined Quartz | **machine** Furnace <- Quartz, 90 min; Furnace <- Fire Quartz, 90 min; Recycling Machine <- Broken Glasses, 60 min (+3). **monster** Ghost 8%; Carbon Ghost 10%. **fish pond** Ghostfish, 9+ fish, 5% | yes |
| Honey | **shop** Oasis (Friday). **machine** Bee House, 4 d | yes |
| Pickles | **machine** Preserves Jar <- category_vegetable or category_greens or preserves_pickle, 4000 min | yes |
| Jelly | **machine** Preserves Jar <- category_fruits or preserves_jelly, 4000 min | yes |
| Beer | **shop** Desert Festival Pam (20x Calico Egg); island resort bar (500g); Gus. **machine** Keg <- Wheat, 1750 min | yes |
| Wine | **machine** Keg <- category_fruits or keg_wine, 10000 min | yes |
| Juice | **machine** Keg <- category_vegetable or category_greens or keg_juice, 6000 min | yes |
| Copper Ore | **shop** Clint (75g, Year 1); Clint (150g, Year 2+); Desert Festival Clint (2x Calico Egg). **artifact spot** Town 20%; Mountain 10%; Forest 8%; BusStop 15%; Railroad 15% (+1). **monster** Metal Head 10%+10%; Spiker 10%+10%; Hot Head 10%+10%. **fish pond** Stonefish, 3+ fish, 10%. **code** nodes | yes |
| Iron Ore | **shop** Clint (150g, Year 1); Clint (250g, Year 2+); Desert Festival Clint (4x Calico Egg). **machine** Recycling Machine <- Trash, 60 min. **monster** Stone Golem 10%; Metal Head 10%+10%; Spiker 10%+10% (+1). **fish pond** IcePip, 3+ fish, 10%. **code** nodes | yes |
| Coal | **shop** Clint (150g, Year 1); Clint (250g, Year 2+); Bookseller trade (1x Mining Monthly) (+1). **machine** Charcoal Kiln <- Wood x10, 30 min; Recycling Machine <- Trash, 60 min; Recycling Machine <- Driftwood, 60 min. **artifact spot** Farm (standard) 50%; Farm (beach) 50%; Farm (forest) 50%; Farm (four corners) 50%; Farm (hill-top) 50% (+5). **monster** Dust Spirit 50%; Stone Golem 10%; Wilderness Golem 10% (+4). **code** nodes | yes |
| Gold Ore | **shop** Clint (400g, Year 1); Clint (750g, Year 2+). **artifact spot** Beach 8%. **fish pond** LavaEel, 3+ fish, 10%. **code** nodes | yes |
| Iridium Ore | **machine** Statue Of Perfection. **geode** Golden Coconut 1 in 7. **monster** Iridium Bat 90%+50%+25%+10%; Iridium Crab 50%+50%+50%. **fish pond** SuperCucumber, 9+ fish, 5%. **code** nodes | yes |
| Wood | **shop** Bookseller trade (1x Woodcutter's Weekly); Robin; Desert Festival Robin (1x Calico Egg). **machine** Recycling Machine <- Driftwood, 60 min; Wood Chipper <- Hardwood, 180 min; Wood Chipper <- Driftwood, 180 min. **fish** Town/Fountain *. **fish pond** Woodskip, 8+ fish, 8%; Woodskip, 0+ fish, 66%. **code** any tree | yes |
| Stone | **shop** Robin; Desert Festival Robin (1x Calico Egg). **machine** Recycling Machine <- Trash, 60 min. **artifact spot** Farm (standard) 25%; Farm (beach) 25%; Farm (forest) 25%; Farm (four corners) 25%; Farm (hill-top) 25% (+12). **fish** Town/Fountain *. **monster** Stone Golem 90%. **fish pond** Stonefish, 9+ fish, 7.5%. **code** any stone | yes |
| Nautilus Shell | **shop** Desert Festival Demetrius (50x Calico Egg). **forage** Beach winter 80%. **fish pond** OceanCrabPotFish, 9+ fish, 2% | yes |
| Coral | **fish** Farm (beach)/Ocean. **fish pond** OceanCrabPotFish, 5+ fish, 7.5%. **code** Beach tide pools past the broken bridge | yes |
| Rainbow Shell | **forage** Beach summer 50%. **fish pond** RainbowTrout, 9+ fish, 2% | yes |
| Sea Urchin | **shop** Desert Festival Emily (5x Calico Egg). **fish pond** OceanCrabPotFish, 5+ fish, 5%. **code** Beach tide pools past the broken bridge | yes |
| Spring Onion | **code** spring onion patch, south-east Forest, spring | yes |
| Sweet Pea | **forage** Town summer 90%; Forest summer 90%; BusStop summer 70%; Railroad summer 70% | yes |
| Wild Plum | **forage** Mountain fall 40%; BusStop fall 60%; Railroad fall 60%; Backwoods fall 40% | yes |
| Hazelnut | **shop** Desert Festival Kent (10x Calico Egg). **forage** Mountain fall 90%; BusStop fall 40%; Railroad fall 40%; Backwoods fall 90% | yes |
| Blackberry | **forage** Town fall 60%; Forest fall 90%; Railroad fall 60%. **code** bushes, fall 8-11 | yes |
| Crystal Fruit | **forage** Town winter 10%; Mountain winter 85%; Forest winter 90%; BusStop winter 33%; Railroad winter 80%; Backwoods winter 25%. **monster** Dust Spirit 2% | yes |
| Snow Yam | **artifact spot** everywhere 50% [season Winter]. **code** hoeing in winter | yes |
| Crocus | **forage** Town winter 70%; Mountain winter 90%; Forest winter 90%; BusStop winter 60%; Railroad winter 80%; Backwoods winter 40% | yes |
| Red Mushroom | **tapper** Mushroom, 1 d, fall; Mushroom, 1 d, not winter. **machine** Mushroom Box, 1 d. **forage** Secret Woods summer 25%; Secret Woods fall 20%; island mushroom cave spring 50%; island mushroom cave 90% [summer fall winter] | yes |
| Purple Mushroom | **tapper** Mushroom, 2 d, not winter, DAY_OF_MONTH 10 20. **machine** Mushroom Box, 1 d. **forage** island mushroom cave spring 50%; island mushroom cave 90% [summer fall winter] | yes |
| Cheese | **shop** Desert Trader (1x Emerald, Friday). **machine** Cheese Press <- Milk, 200 min; Cheese Press <- Large Milk, 200 min | yes |
| Goat Cheese | **machine** Cheese Press <- Goat Milk, 200 min; Cheese Press <- L. Goat Milk, 200 min | yes |
| Cloth | **shop** Desert Festival Emily (25x Calico Egg); Desert Trader (3x Aquamarine, Wednesday). **machine** Loom <- Wool, 240 min; Recycling Machine <- Soggy Newspaper, 60 min. **monster** Mummy 20%+5% | yes |
| Truffle | **animal** Pig, every 1 d, matures 10 d. **monster** Truffle Crab 99.9%+50%+10%. **code** pigs dig outdoors, not winter | yes |
| Truffle Oil | **shop** Desert Festival Marnie (50x Calico Egg). **machine** Oil Maker <- Truffle, 360 min. **monster** Truffle Crab 10% | yes |
| Goat Milk | **animal** Goat, every 2 d, matures 5 d | yes |
| L. Goat Milk | **animal** Goat deluxe, friendship 200+ | yes |
| Wool | **animal** Rabbit, every 4 d, matures 6 d; Sheep, every 3 d, matures 4 d | yes |
| Duck Egg | **shop** Feast Of The Winter Star Pierre (2500g, random). **animal** Duck, every 2 d, matures 5 d | yes |
| Duck Feather | **animal** Duck deluxe, friendship 200+ | yes |
| Caviar | **machine** Preserves Jar <- Roe+preserve_sheet_index_698, 6000 min | yes |
| Rabbit's Foot | **shop** Desert Festival Jas (100x Calico Egg). **animal** Rabbit deluxe, friendship 0+. **monster** Serpent 0.8%; Royal Serpent 0.8% | yes |
| Aged Roe | **machine** Preserves Jar <- Roe, 4000 min |  |
| Mead | **shop** Desert Festival Pam (20x Calico Egg); island resort bar (800g). **machine** Keg <- Honey, 600 min | yes |
| Apple | **fruit tree** fall, 28 d to grow, sapling Apple Sapling (Pierre 2000g). **code** fruit bat cave | yes |
| Green Tea | **shop** Desert Festival Caroline (10x Calico Egg). **machine** Keg <- Tea Leaves, 180 min | yes |
| Apricot | **fruit tree** spring, 28 d to grow, sapling Apricot Sapling (Pierre 1000g). **code** fruit bat cave | yes |
| Orange | **fruit tree** summer, 28 d to grow, sapling Orange Sapling (Pierre 2000g). **code** fruit bat cave | yes |
| Peach | **fruit tree** summer, 28 d to grow, sapling Peach Sapling (Pierre 3000g). **code** fruit bat cave | yes |
| Pomegranate | **fruit tree** fall, 28 d to grow, sapling Pomegranate Sapling (Pierre 3000g). **code** fruit bat cave | yes |
| Cherry | **fruit tree** spring, 28 d to grow, sapling Cherry Sapling (Pierre 1700g). **code** fruit bat cave | yes |
| Bug Meat | **shop** Desert Festival Vincent (1x Calico Egg). **monster** Grub 60%; Fly 90%; Bug 76%. **fish pond** CarnivorousFish, 9+ fish, 5% | yes |
| Hardwood | **shop** Bookseller trade (1x Woody's Secret, after reading Book_Woodcutting); Desert Festival Leah (3x Calico Egg). **fish pond** Woodskip, 6+ fish, 10%. **code** stumps and logs (steel axe for logs) | yes |
| Maple Syrup | **tapper** Maple, 9 d. **machine** Wood Chipper <- Hardwood, 180 min | yes |
| Oak Resin | **tapper** Oak, 7 d. **machine** Wood Chipper <- Hardwood, 180 min | yes |
| Pine Tar | **tapper** Pine, 5 d. **machine** Wood Chipper <- Hardwood, 180 min | yes |
| Slime | **shop** Krobus (10g, Monday). **monster** Green Slime 75%+5%; Frost Jelly 75%; Sludge 80% (+2). **fish pond** SlimeJack, 9+ fish, 7.5%; SlimeJack, 9+ fish, 12% (+1) | yes |
| Bat Wing | **shop** Krobus (30g, Sunday). **monster** Bat 90%+40%; Frost Bat 90%+55%; Lava Bat 90%+70% | yes |
| Solar Essence | **shop** Krobus (80g). **monster** Iridium Bat 50%; Ghost 95%+10%; Squid Kid 75% (+4). **fish pond** Sunfish, 10+ fish, 8% | yes |
| Void Essence | **shop** Krobus (100g). **monster** Shadow Guy 75%+10%; Skeleton Warrior 25%; Shadow Brute 75%+10% (+5). **fish pond** VoidSalmon, 8+ fish, 8% | yes |
| Battery Pack | **monster** Iridium Bat 5%. **fish pond** Stingray, 9+ fish, 10%. **code** Lightning Rod in a storm | yes |
| Dinosaur Mayonnaise | **machine** Mayonnaise Machine <- Dinosaur Egg, 180 min |  |
| Roe | **fish pond** Lionfish, 1+ fish, 100%; BlueDiscus, 1+ fish, 100% (+58) |  |
| Squid Ink | **shop** Desert Festival Elliott (30x Calico Egg). **monster** Squid Kid 20%; Blue Squid 20%. **fish pond** Squid, 7+ fish, 100%; Squid, 5+ fish, 60% (+7) |  |
| Tea Leaves | **code** tea bush (20 d old), last 7 days of spring/summer/fall, winter indoors only |  |
| Ginger | **code** hoe ginger plants on Ginger Island |  |
| Mango | **fruit tree** summer, 28 d to grow, sapling Mango Sapling (Island Trader 75x Mussel) |  |
| Cinder Shard | **monster** Magma Sprite 50%+20%; Magma Duggy 40%+15%; Magma Sparker 50%+20% (+1). **fish pond** Stingray, 7+ fish, 10% |  |
| Magma Cap | **monster** False Magma Cap 99%. **fish pond** Stingray, 4+ fish, 5% |  |
| Bone Fragment | **artifact spot** everywhere 20% [after Gunther order]; everywhere 20% [after Gunther order, during it]; Island N 25% [dig site bridge]. **monster** Skeleton 50%+40%+20%; Lava Lurk 50%+40%+20% |  |
| Radioactive Ore | **code** radioactive nodes (Mines/Skull Cavern with danger modifier) |  |
| Radioactive Bar | **machine** Furnace <- Radioactive Ore x5, 560 min; Heavy Furnace <- Radioactive Ore x25, 560 min |  |
| Moss | **code** mossy trees; green rain weeds 10% |  |
| Mystic Syrup | **tapper** Mystic, 7 d. **code** needs Foraging mastery |  |
| Raisins | **machine** Dehydrator <- Grape x5, 1 d |  |
| Dried Fruit | **machine** Dehydrator <- category_fruits x5, 1 d |  |
| Dried Mushrooms | **machine** Dehydrator <- edible_mushroom x5, 1 d |  |
| Smoked Fish | **machine** Fish Smoker <- category_fish, 50 min |  |
<!-- /gen -->

## Fish: rod

Season is set by the location entry, not the fish entry (**COV-81**, code). Magic Bait removes season, time and weather limits. "Town" is the river, "Mountain" the lake, "Forest/River" and "Forest/Lake" the two Cindersap waters.

<!-- gen:fish -->
| Fish | Where (season) | Time | Weather | Difficulty | Min level | Cart |
|---|---|---|---|---|---|---|
| Pufferfish | Beach summer; Island S; Island SE; Pirate Cove; Island W/Ocean | 1200-1600 | sunny | 80 floater | 0 | yes |
| Anchovy | Beach [spring fall] | 600-2600 | any | 30 dart | 0 | yes |
| Tuna | Beach [summer winter]; Island S; Island SE; Pirate Cove; Island W/Ocean | 600-1900 | any | 70 smooth | 0 | yes |
| Sardine | Beach [spring fall winter] | 600-1900 | any | 30 dart | 0 | yes |
| Bream | Town; Forest/River | 1800-2600 | any | 35 smooth | 0 | yes |
| Largemouth Bass | Mountain; Backwoods | 600-1900 | any | 50 mixed | 0 | yes |
| Smallmouth Bass | Town [spring fall]; Forest/Lake [spring fall] | 600-2600 | any | 28 mixed | 0 | yes |
| Rainbow Trout | Town summer; Mountain summer; Forest/River summer [TroutDerby] *; Forest/River summer; Backwoods summer | 600-1900 | sunny | 45 mixed | 0 | yes |
| Salmon | Town fall; Forest fall fixed spot *; Forest/River fall | 600-1900 | any | 50 mixed | 0 | yes |
| Walleye | Town [fall winter]; Mountain [fall winter]; Forest [fall winter]; Backwoods [fall winter] | 1200-2600 | rainy | 45 smooth | 0 | yes |
| Perch | Town winter; Mountain winter; Forest winter; Backwoods winter | 600-2600 | any | 35 dart | 0 | yes |
| Carp | Mountain [spring summer fall]; Sewer; Mutant Bug Lair; Secret Woods; Backwoods [spring summer fall] | 600-2600 | any | 15 mixed | 0 | yes |
| Catfish | Town [spring fall winter]; Forest/River [spring fall winter]; Secret Woods; Witch's Swamp | 600-2400 | rainy | 75 mixed | 0 | yes |
| Pike | Town [summer winter]; Forest [summer winter] | 600-2600 | any | 60 dart | 0 | yes |
| Sunfish | Town [spring summer]; Forest/River [spring summer] | 600-1900 | sunny | 30 mixed | 0 | yes |
| Red Mullet | Beach [summer winter] | 600-1900 | any | 55 smooth | 0 | yes |
| Herring | Beach [spring winter] | 600-2600 | any | 25 dart | 0 | yes |
| Eel | Beach [spring fall] | 1600-2600 | rainy | 70 smooth | 0 | yes |
| Octopus | Beach summer; Night Market submarine *; Island W/Ocean | 600-1300 | any | 95 sinker | 0 | yes |
| Red Snapper | Beach [summer fall winter] | 600-1900 | rainy | 40 mixed | 0 | yes |
| Squid | Beach winter; Beach [SquidFest, 6:00-18:00] *; Beach [SquidFest] * | 1800-2600 | any | 75 sinker | 0 | yes |
| Seaweed | Beach; Night Market submarine * | 600-2600 | any | 5 floater | 0 |  |
| Green Algae | Town; Mountain; Forest; Sewer; Mutant Bug Lair; Desert/TopPond; Witch's Swamp; Backwoods; Mines | 600-2600 | any | 5 floater | 0 |  |
| Sea Cucumber | Beach [fall winter]; Night Market submarine * | 600-1900 | any | 40 sinker | 0 | yes |
| Super Cucumber | Beach [summer fall]; Night Market submarine *; Island S; Island SE; Pirate Cove; Island W/Ocean | 1800-2600 | any | 80 sinker | 0 | yes |
| Ghostfish | Mines | 600-2600 | any | 50 mixed | 0 | yes |
| White Algae | Sewer; Mutant Bug Lair; Witch's Swamp; Mines | 600-2600 | any | 5 floater | 0 |  |
| Stonefish | Mines floor 20 pond, 2%+1% x m | 600-2600 | any | 65 sinker | 3 |  |
| Crimsonfish | Beach summer lvl 5+ depth 3+ once fixed spot * | any | any | 95 mixed | 5 |  |
| Angler | Town fall lvl 3+ once fixed spot * | any | any | 85 smooth | 3 |  |
| Ice Pip | Mines floor 60 pond, 1.5%+0.9% x m | 600-2600 | any | 85 dart | 5 |  |
| Lava Eel | Volcano summit lava (Caldera) *; Mines floor 100 lava, 1%+0.8% x m | any | any | 90 mixed | 0 |  |
| Legend | Mountain spring [rain] lvl 10+ depth 4+ once *; Backwoods spring | 600-2000 | rainy | 110 mixed | 10 |  |
| Sandfish | Desert/TopPond | 600-2000 | any | 65 mixed | 0 | yes |
| Scorpion Carp | Desert/TopPond | 600-2000 | any | 90 dart | 4 | yes |
| Flounder | Beach [spring summer]; Island S; Island SE; Pirate Cove; Island W/Ocean | 600-2000 | any | 50 sinker | 0 | yes |
| Midnight Carp | Mountain [fall winter]; Forest/Lake [fall winter]; Island W/Freshwater; Island N | 2200-2600 | any | 55 mixed | 0 | yes |
| Mutant Carp | Sewer once * | any | any | 80 dart | 0 |  |
| Sturgeon | Mountain [summer winter]; Backwoods [summer winter] | 600-1900 | any | 78 mixed | 0 | yes |
| Tiger Trout | Town [fall winter]; Forest/River [fall winter] | 600-1900 | any | 60 dart | 0 | yes |
| Bullhead | Mountain; Backwoods | 600-2600 | any | 46 smooth | 0 | yes |
| Tilapia | Beach [summer fall]; Island W/Freshwater; Island N | 600-1400 | any | 50 mixed | 0 | yes |
| Chub | Mountain; Forest/River; Backwoods | 600-2600 | any | 35 dart | 0 | yes |
| Dorado | Forest/River summer | 600-1900 | any | 78 mixed | 0 | yes |
| Albacore | Beach [fall winter] | 600-1100, 1800-2600 | any | 60 mixed | 0 | yes |
| Shad | Town [spring summer fall]; Forest/River [spring summer fall] | 900-2600 | rainy | 45 smooth | 0 | yes |
| Lingcod | Town winter; Mountain winter; Forest/River winter; Backwoods winter | 600-2600 | any | 85 mixed | 0 | yes |
| Halibut | Beach [spring summer winter] | 600-1100, 1900-2600 | any | 50 sinker | 0 | yes |
| Woodskip | Secret Woods | 600-2600 | any | 50 mixed | 0 | yes |
| Glacierfish | Forest winter lvl 6+ depth 3+ once fixed spot * | any | any | 100 mixed | 6 |  |
| Void Salmon | Witch's Swamp | 600-2600 | any | 80 mixed | 0 |  |
| Slimejack | Mutant Bug Lair | 600-2600 | any | 55 dart | 0 |  |
| Midnight Squid | Beach depth 3+ magic bait fixed spot *; Night Market submarine * | any | any | 55 sinker | 0 |  |
| Spook Fish | Beach depth 3+ magic bait fixed spot *; Night Market submarine * | any | any | 60 dart | 0 |  |
| Blobfish | Beach depth 3+ magic bait fixed spot *; Night Market submarine * | any | any | 75 floater | 0 |  |
| Stingray | Pirate Cove | 600-2600 | any | 80 sinker | 0 |  |
| Lionfish | Island S; Island SE; Island W/Ocean | 600-2600 | any | 50 smooth | 0 |  |
| Blue Discus | Island W/Freshwater; Island N | 600-2600 | any | 60 dart | 0 |  |
| Sea Jelly | Beach *; Night Market submarine *; Island S *; Island SE *; Pirate Cove *; Island W/Ocean * | any | any |  | 0 |  |
| Cave Jelly | Mines * | any | any |  | 0 |  |
| River Jelly | Town *; Mountain *; Forest *; Desert *; Secret Woods *; Island W/Freshwater *; Island N * | any | any |  | 0 |  |
| Goby | Forest fixed spot * | any | any | 55 dart | 0 |  |
<!-- /gen -->

## Fish: crab pots

Chance per pot per night, before bait and professions. Foraged shellfish do not count for the Fish category: the pot catch does (**COV-22**).

<!-- gen:traps -->
| Catch | Water | Chance | Cart |
|---|---|---|---|
| Clam | ocean | 15% | yes |
| Lobster | ocean | 5% | yes |
| Crayfish | freshwater | 35% | yes |
| Crab | ocean | 10% | yes |
| Cockle | ocean | 30% | yes |
| Mussel | ocean | 35% | yes |
| Shrimp | ocean | 20% | yes |
| Snail | freshwater | 25% | yes |
| Periwinkle | freshwater | 55% | yes |
| Oyster | ocean | 15% | yes |
<!-- /gen -->

## Museum: artifacts

<!-- gen:artifacts -->
| Artifact | Sources |
|---|---|
| Dwarf Scroll I | **monster** Green Slime 0.5%; Bat 0.5%; Stone Golem 0.5% (+5). **code** Mines hoeing |
| Dwarf Scroll II | **monster** Dust Spirit 0.5%; Frost Bat 0.5%; Frost Jelly 0.5% (+2). **code** Mines hoeing floors 1-39 |
| Dwarf Scroll III | **monster** Lava Bat 0.5%; Frost Jelly 1.5%; Sludge 0.5% (+11) |
| Dwarf Scroll IV | **monster** Green Slime 0.1%; Dust Spirit 0.1%; Bat 0.1% (+25). **code** Mines hoeing floors 80+ |
| Chipped Amphora | **shop** Desert Festival Vincent (1x Calico Egg). **artifact spot** Town 4%. **geode** Artifact Trove 1 in 28 |
| Arrowhead | **artifact spot** Mountain 2%; Forest 2%; BusStop 2%. **geode** Artifact Trove 1 in 28 |
| Ancient Doll | **shop** Desert Festival Jas (1x Calico Egg). **fish** Farm (four corners) [flag eric's_prank_1, flag cursed_doll] fixed spot *. **artifact spot** Mountain 4%; Forest 3%; BusStop 3%; Town 1%. **geode** Artifact Trove 1 in 28 |
| Elvish Jewelry | **artifact spot** Forest 1%. **geode** Artifact Trove 1 in 28 |
| Chewing Stick | **artifact spot** Mountain 2%; Town 1%; Forest 2%. **geode** Artifact Trove 1 in 28. **monster** Duggy 2%; Skeleton Warrior 3% |
| Ornamental Fan | **artifact spot** Beach 2%; Town 0.8%; Forest 1%. **geode** Artifact Trove 1 in 28. **monster** Skeleton Warrior 3% |
| Dinosaur Egg | **animal** Dinosaur, every 7 d, matures 0 d. **artifact spot** Mine 1%; Mountain 0.8%. **code** Pepper Rex 10% |
| Rare Disc | **artifact spot** Mines 1%. **geode** Artifact Trove 1 in 28. **monster** Bat 0.1%; Frost Bat 0.1%; Lava Bat 0.1% (+5) |
| Ancient Sword | **artifact spot** Forest 1%; Mountain 0.8%. **geode** Artifact Trove 1 in 28 |
| Rusty Spoon | **artifact spot** Town 20%; Town 5%. **geode** Artifact Trove 1 in 28. **code** Mines hoeing |
| Rusty Spur | **artifact spot** Farm 10%. **geode** Artifact Trove 1 in 28 |
| Rusty Cog | **artifact spot** Mountain 5%. **geode** Artifact Trove 1 in 28. **code** Mines hoeing |
| Chicken Statue | **artifact spot** Farm 10%. **geode** Artifact Trove 1 in 28 |
| Ancient Seed | **artifact spot** Forest 1%; Mountain 1%. **geode** Artifact Trove 1 in 28. **monster** Grub 0.5%; Fly 0.5%; Bug 0.5% |
| Prehistoric Tool | **artifact spot** Mountain 3%; Forest 3%; BusStop 4%. **geode** Artifact Trove 1 in 28 |
| Dried Starfish | **artifact spot** Beach 10%. **geode** Artifact Trove 1 in 28 |
| Anchor | **artifact spot** Beach 5%. **geode** Artifact Trove 1 in 28 |
| Glass Shards | **artifact spot** Beach 10%. **geode** Artifact Trove 1 in 28 |
| Bone Flute | **artifact spot** Mountain 1%; Forest 1%; Mines 2%; Town 0.5%. **geode** Artifact Trove 1 in 28 |
| Prehistoric Handaxe | **artifact spot** Mountain 5%; Forest 5%; BusStop 5%. **geode** Artifact Trove 1 in 28 |
| Dwarvish Helm | **artifact spot** Mines 1%. **geode** Artifact Trove 1 in 28; Geode 1 in 16 (x50%); Omni Geode 1 in 44 (x50%). **code** Mines hoeing floors 1-39 |
| Dwarf Gadget | **artifact spot** Mines 0.1%. **geode** Artifact Trove 1 in 28; Magma Geode 1 in 13 (x50%); Omni Geode 1 in 44 (x50%). **code** Mines hoeing floors 40-79 |
| Ancient Drum | **artifact spot** BusStop 1%; Forest 1%; Mines 2%; Town 0.5%. **geode** Artifact Trove 1 in 28; Frozen Geode 1 in 15 (x50%); Omni Geode 1 in 44 (x50%) |
| Golden Mask | **artifact spot** Desert 4%. **geode** Artifact Trove 1 in 28 |
| Golden Relic | **artifact spot** Desert 6%. **geode** Artifact Trove 1 in 28 |
| Strange Doll (green) | **artifact spot** Farm 0.1%; Town 0.1%; Mountain 0.1%; Forest 0.1%; BusStop 0.1% (+2). **code** Mines hoeing (rare) |
| Strange Doll (yellow) | **artifact spot** Farm 0.1%; Town 0.1%; Mountain 0.1%; Forest 0.1%; BusStop 0.1% (+2). **code** Mines hoeing (rare) |
| Prehistoric Scapula | **artifact spot** Forest 10%. **monster** Skeleton 0.5%. **code** bone nodes |
| Prehistoric Tibia | **artifact spot** Railroad 10%. **code** Pepper Rex; bone nodes |
| Prehistoric Skull | **artifact spot** Mountain 10%. **code** haunted skulls; bone nodes |
| Skeletal Hand | **shop** Desert Festival Vincent (2x Calico Egg). **artifact spot** Backwoods 10%. **code** haunted skulls; bone nodes |
| Prehistoric Rib | **artifact spot** Town 10%. **code** Pepper Rex; bone nodes |
| Prehistoric Vertebra | **artifact spot** BusStop 8%. **code** Pepper Rex; bone nodes |
| Skeletal Tail | **code** Mines hoeing 7%x75%x1 in 5 per 15% dig; bone nodes 10%x1 in 11; fishing treasure |
| Nautilus Fossil | **artifact spot** Beach 3%. **code** bone nodes; fishing treasure |
| Amphibian Fossil | **artifact spot** Forest 1%; Mountain 1%. **code** bone nodes; fishing treasure |
| Palm Fossil | **artifact spot** Forest 1%; Desert 10%; Beach 1% |
| Trilobite | **artifact spot** Beach 3%; Mountain 3%; Forest 3% |
<!-- /gen -->

## Museum: gems and floor minerals

<!-- gen:minerals -->
| Mineral | Sources |
|---|---|
| Emerald | **monster** Skeleton Warrior 4%; Dwarvish Sentry 10%. **code** gem nodes; crates; panning |
| Aquamarine | **monster** Dwarvish Sentry 10%. **code** gem nodes; crates; panning |
| Ruby | **monster** Dwarvish Sentry 10%. **code** gem nodes; crates; panning |
| Amethyst | **monster** Green Slime 1.5%; Dwarvish Sentry 10%. **fish pond** SuperCucumber, 9+ fish, 5%. **code** gem nodes; crates; panning |
| Topaz | **monster** Dwarvish Sentry 10%. **code** gem nodes; crates; panning |
| Jade | **monster** Frost Jelly 2%; Dwarvish Sentry 10%. **code** gem nodes; crates; panning |
| Diamond | **monster** Wilderness Golem 0.1%; Iridium Golem 0.1%; Sludge 1% (+4). **fish pond** Stonefish, 9+ fish, 1%; IcePip, 9+ fish, 1%. **code** diamond nodes; crates; panning |
| Prismatic Shard | **shop** Desert Festival Emily (500x Calico Egg). **machine** Statue Of True Perfection. **geode** Omni Geode 0.8%. **monster** Skeleton Warrior 1%; Shadow Brute 0.05%; Shadow Shaman 0.05% (+5). **fish pond** RainbowTrout, 9+ fish, 0.1%. **code** iridium and mystic nodes |
| Quartz | **monster** Stone Golem 10%. **fish pond** Ghostfish, 9+ fish, 12%; Ghostfish, 3+ fish, 8%. **code** Mines floor pickup |
| Fire Quartz | **shop** Feast Of The Winter Star Pierre (2500g, random). **code** Mines floor pickup 80+ |
| Frozen Tear | **shop** Feast Of The Winter Star Pierre (2500g, random). **monster** Dust Spirit 2%. **fish pond** IcePip, 9+ fish, 7.5%. **code** Mines floor pickup 40-79 |
| Earth Crystal | **monster** Wilderness Golem 0.5%; Iridium Golem 0.5%; Duggy 10%. **code** Mines floor pickup 1-39 |
<!-- /gen -->

## Museum: geode minerals

Each geode drops a mineral on half its rolls. An Omni Geode holds nearly all of them at 1 in 88 each, so use the three plain geodes for the last few.

<!-- gen:geodes -->
| Geode | Minerals |
|---|---|
| Geode (1 in 32 each) | 15: Alamite, Calcite, Jamborite, Jagoite, Malachite, Nekoite, Orpiment, Petrified Slime, Thunder Egg, Celestine, Sandstone, Granite, Limestone, Mudstone, Slate |
| Magma Geode (1 in 26 each) | 12: Bixite, Baryte, Dolomite, Helvite, Neptunite, Lemon Stone, Tigerseye, Jasper, Fire Opal, Basalt, Obsidian, Star Shards |
| Frozen Geode (1 in 30 each) | 14: Aerinite, Esperite, Fluorapatite, Geminite, Kyanite, Lunarite, Pyrite, Ocean Stone, Ghost Crystal, Opal, Marble, Soapstone, Hematite, Fairy Stone |
<!-- /gen -->

## Books

<!-- gen:books -->
| Book | Sources | Counts for Well-read |
|---|---|---|
| The Alleyway Buffet | **shop** Bookseller (20000g, random, Year 3+). **code** gift box in Town at tile 123, 58 | yes |
| The Art O' Crabbing | **shop** Bookseller (20000g, random, Year 3+). **code** SquidFest prize | yes |
| Dwarvish Safety Manual | **shop** Bookseller (20000g, random, Year 3+); Dwarf (4000g) | yes |
| Jewels Of The Sea | **shop** Bookseller (20000g, random, Year 3+). **code** fishing treasure chests: 0.1% x chests opened | yes |
| Raccoon Journal | **shop** Bookseller (20000g, random, Year 3+); Raccoon wife (999x Fiber, after 2 raccoon bundles). **code** second raccoon bundle | yes |
| Woody's Secret | **shop** Bookseller (20000g, random, Year 3+). **code** chopping trees: 0.001% x trees chopped | yes |
| Jack Be Nimble, Jack Be Thick | **shop** Bookseller (20000g, random, Year 3+). **code** digging artifact spots: +0.2% x spots dug | yes |
| Friendship 101 | **shop** Bookseller (20000g, random, Year 3+). **code** Prize Machine (tickets) | yes |
| Monster Compendium | **shop** Bookseller (20000g, random, Year 3+). **code** monster kills: 0.0015% x kills | yes |
| Way Of The Wind pt. 1 | **shop** Bookseller (15000g) | yes |
| Mapping Cave Systems | **shop** Bookseller (20000g, random, Year 3+). **code** gift box in the Adventurer's Guild | yes |
| Price Catalogue | **shop** Bookseller (3000g) | yes |
| Queen Of Sauce Cookbook | **shop** Bookseller (50000g, 100 walnuts found) | no (recipe book) |
| The Diamond Hunter | **shop** Volcano Dwarf (floor 5) (10x Diamond) | yes |
| Book of Mysteries | **code** Mystery Boxes: 0.04% x opened | yes |
| Animal Catalogue | **shop** Marnie (5000g, Year 2+) | yes |
| Way Of The Wind pt. 2 | **shop** Bookseller (35000g, after reading Book_Speed) | yes |
| Treasure Appraisal Guide | **shop** Bookseller (20000g, random, Year 3+). **geode** Artifact Trove 1 in 28. **code** Artifact Trove | yes |
| Horse: The Book | **shop** Bookseller (25000g) | yes |
| Ol' Slitherlegs | **shop** Bookseller (25000g) | yes |
<!-- /gen -->

The Bookseller's random slot (20,000g, from Year 3) is the safety net for 11 books. The others come from the listed sources only.

## Code-only sources

| Claim | Fact | Evidence |
|---|---|---|
| COV-82 | Salmonberry bushes on spring 15-18, Blackberry bushes on fall 8-11, tea bushes in the last week of the month | code: `Bush::GetShakeOffItem`, bloom checks in `Bush` |
| COV-83 | Stonefish, Ice Pip and Lava Eel chances and floors; none with a Training Rod | code: `MineShaft::getFish` |
| COV-84 | Mines digging table by floor band; not in the Quarry mine | code: `MineShaft::checkForBuriedItem` |
| COV-85 | Bone nodes: 10% Fossilized Leg, then 1.5% ribs, then 10% one of ids 579-589 | code: `GameLocation::breakStone` (stones 816, 817) |
| COV-86 | Fishing treasure can hold ids 103-119 and 585-587 once you have found an artifact and are above fishing level 1 | code: `FishingRod::openTreasureMenuEndFunction` |
| COV-87 | Pepper Rex: Dinosaur Egg 10%, else a chance of three fossils. Haunted skulls: Prehistoric Skull or Skeletal Hand | code: `DinoMonster::getExtraDropItems`, `Bat::getExtraDropItems` |
| COV-88 | Moss from mossy trees and 10% of green rain weeds; Radioactive Ore from radioactive nodes | code: `Tree::CreateMossItem`, `Object::cutWeed`, `GameLocation::breakStone` |
| COV-89 | Coral and Sea Urchin spawn daily in one Beach area (tiles x 65-89, y 11-22). On summer 12-14 more appear over the whole Beach | code: `Beach::DayUpdate`. That the area is past the broken bridge: 1 source, S020 |
| COV-90 | Witch event leaves a Void Egg | code: `WitchEvent` |
| COV-91 | One-time gift boxes: The Alleyway Buffet in Town (tile 123, 58), Mapping Cave Systems in the Adventurer's Guild on entry | code: `Town`, `AdventureGuild::resetLocalState` |

## Open

- **Conflict:** S020 says the Mapping Cave Systems box needs 1,000 kills. The code adds the box when the guild loads, with no kill check seen.
- **Conflict:** S020 lists Price Catalogue also from chests and boxes. Not found in code; the Bookseller sells it for 3,000g anyway.
- Backwoods has fish entries in the data (Legend included). Whether it has reachable water was not checked.
- Gem sources marked "panning": gem nodes and crates are code, panning for gems is 1 source (S020).
- Shop prices left blank are the item's standard price, not worked out here.
