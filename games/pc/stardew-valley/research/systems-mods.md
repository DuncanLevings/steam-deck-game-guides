# Mod systems: magic, druid, talents, cooking, flowers, tractor, elevator

Read 2026-12-30 from the owner's mod files; nothing was run in the game. Marks: **data** = read from the mod's tables, **code** = read from source or decompiled code, **doc** = the mod's own manual, **unclear** = not settled. Evidence paths start at `source-notes/data/`: `z/` = released files, `mods/` = readable source, `merged.json` = all tables combined. Prices assume 100% profit margins and Ferngill leaving shop prices alone.

## Traps for the route writer

1. **VPP-08**: refunding or switching off a recipe talent erases its recipes, and the craft counts with them. Hold all ten recipe talents when Perfection is counted.
2. **LOC-05**: two Mana dishes need the last frying pan (Iridium, 12,500g).
3. **MAG-10**: affinity scene needs an essence **in the bag** on entering the Wizard's basement; it teaches 22 of the 29 crafts.
4. **COR-05**: most rare flowers aren't sold by Pierre until Year 2.
5. **TRA-04**: the seeder can't start before 3 hearts with George.

## Ars Venefici

Evidence: `mods/ars/Ars Venefici/Framework` (code); `z/3-overhauls/ArsVenefici 1.15.0…/[CP] Ars Venifici/code` (data).

- **MAG-01** (code, `GameloopEvents`, `PlayerEvents`) **Start:** 4 hearts with the Wizard. A letter comes next morning. Read it, then enter his basement (Expanded's `Custom_WizardBasement`). The scene gives Wizardry level 1, the spell book and four recipes.
- **MAG-02** (code) **Wizardry caps at 10.** Total experience: 100, 380, 770, 1,300, 2,150, 3,300, 4,800, 6,900, 10,000, 15,000. Each successful cast gives 1 per shape or modifier plus 2 per effect; held spells give half.
- **MAG-03** (code) **Professions:** level 5 Mana Efficiency (costs a third less) or Mana Regen; level 10 Efficiency II (half cost) or Conservation (a quarter of casts free); on the other side Regen II or Reserve (+500 mana). Pick Efficiency, then Efficiency II.
- **MAG-04** (code) **Mana:** 200 per level, 2,000 at most. Refills 2 x level about every 7 seconds. Spell cost = effects added up x shape x 1.25 per modifier. Self costs x0.5, Touch and Projectile x1, Area x2.
- **MAG-05** (code) **Making a spell:** craft and place the Magic Altar, buy parts there with items (each needs the part before it), then open the spell book, drag shapes into a group and effects into the row below, name it and close. Both menus are mouse-drag menus: use a trackpad on the Deck.
- **MAG-06** (code) **Controller:** hold left stick click, then B = book, X / Y = next / previous spell, right trigger = cast, left trigger = tutorial. Clash with Star Control: MSET-03, still unclear.
- **MAG-07** (code + data) **Practical spells:**

| Spell | Parts to buy | Use |
|---|---|---|
| Self + Haste | Self: 1 Vinteum Dust, 1 Aum. Haste: 1 Coffee | +2 speed for 30 s, 15 mana. Best everyday spell |
| Self + Heal | 1 Life Elixir, 1 Aum | 15 health, about 12 mana |
| Touch + Dig | 5 Clay; 1 Stone | Mines without energy, 5 mana, 3 experience. Best early levelling |
| Self + Light | 1 Torch, after Dig | Drops a torch on a free tile, about 3 mana, 3 experience |
| Touch + Grow | 3 Speed-Gro and 1 of each magic plant, after Light | Crop gains a day; two casts a day, then a sickness debuff |

- **MAG-08** (code) **Skip:** area watering (needs the attack branch, a Bone Sword and a Quality Sprinkler), Blink (a Prismatic Shard).
- **MAG-09** **The 29 crafts** (data `CraftingRecipes`, code):

| When | Recipes |
|---|---|
| First scene | Magic Altar (10 Stone, 5 Solar Essence, 1 Amethyst); Arcane Compound (Solar Essence, Void Essence, Stone); Purified Vinteum Dust (Arcane Ash, Cerublossom, Desert Nova, Vinteum Dust); Blank Rune (6 Stone) |
| Letter the next day | Mana Cake (Wheat Flour, Sugar, Cerublossom) |
| Wizardry 1 | Magic Seeds (1 of each of the five plants, makes 10) |
| Wizardry 3 | Rune Table (10 Stone, 5 Solar Essence, Amethyst, Blank Rune) |
| Affinity scene: 10 doublings | 4 Arcane Ash + 1 essence + extras makes 2. Extras: Earth 2 Clay, 2 Stone. Water 2 Wakebloom, 2 fish. Air 2 Duck Feather, 2 Tarma Root. Fire 2 Coal, 2 Fire Quartz. Nature 2 Cactus Fruit, 2 forage. Ice 2 Frozen Tear, 2 Frozen Geode. Lightning 2 Dwarf Gadget, 2 Topaz. Life 2 white Egg, 2 Apple. Darkness 2 Void Essence, 2 Bat Wing. Arcane: 8 ash, no extras |
| Affinity scene: 2 shortcuts | Water Essence (8 ash, any fish); Lightning Essence (8 ash, Battery Pack, 2 Dwarf Gadget, 2 Topaz) |
| Affinity scene: 10 tomes | 10 matching essence + 5 runes: Earth brown, Water blue, Air white, Fire orange, Nature green, Ice light blue, Lightning yellow, Life red, Arcane cyan, Darkness black |

- **MAG-10** (code) **Affinity scene:** Wizardry 3, pick up any essence once, read the letter that comes next morning, then enter the basement carrying an essence.
- **MAG-11** (code, `Extentions.cs`) **Essences drop only from Wizardry 3.** Each monster has an 8% chance of its own type; 30% of those also give Life. So don't grind before level 3.

| Essence | Hunt |
|---|---|
| Earth | Duggy, Rock Crab, Skeleton, Mummy, Stone Golem |
| Air | Cave Fly, Bat, Ghost, Carbon Ghost |
| Fire | Lava Crab, Lava Bat, Metal Head, Hot Head, red slimes, Magma Sprite |
| Nature | Green slimes, Bug, Grub, Serpent, Pepper Rex |
| Ice | Dust Sprite, Frost Bat, frost slimes |
| Arcane | Iridium Bat, Iridium Crab, Skeleton Mage, purple slimes |
| Darkness | Shadow Brute, Shadow Shaman, Shadow Sniper, Squid Kid, Haunted Skull |
| Lightning | Yellow and white slimes only: use the battery recipe |
| Water | Blue Squid only: use the fish recipe |

- **MAG-12** (data) **Tome shopping list:** about 10 of each essence and 50 coloured runes. Arcane Ash = Arcane Compound in a Furnace, 20 minutes. Coloured rune = Blank Rune + an item of that colour in the Rune Table, 50 minutes.
- **MAG-13** (data `Shops`) **The 3 dishes**, sold after the first scene (event 9918172): Mana Elixir, Adventurer's Guild, 3,000g (Purple Mushroom, Cerublossom, Tarma Root, Wakebloom, Purified Vinteum Dust). Mana Martini, Saloon, 5,000g (Potato, Sugar, Wood, Wine, Mana Elixir). Mana Juice, Saloon, 2,000g (any fruit, Sugar, Mana Elixir). Cook 2 Elixirs: one goes into each of the other two.
- **MAG-14** (data, Item Extensions) **Museum stones:** nodes, any pickaxe. **Moonstone:** any mine floor, 1% per stone. **Sunstone:** floor 80 and deeper, 1%. **Vinteum Dust:** any floor, 3%.
- **MAG-15** (data `forageDefault.json`) **Plants**, all four seasons. The five also count for shipping.

| Plant | Where |
|---|---|
| Aum | Forest, Secret Woods, Backwoods, Bus Stop, Mountain, Railroad |
| Cerublossom | Forest, Secret Woods (best); Bus Stop, Mountain, Railroad, Backwoods |
| Tarma Root | Backwoods, Mountain, Railroad |
| Wakebloom | Mountain, Beach |
| Desert Nova | Calico Desert only, so after the bus |

- **MAG-16** (data) **Magic Seeds** grow in any season in 7 days, need water, and give one random plant of the five.

## Stardew Druid

Evidence: `mods/druid/StardewDruid` (source 4.0.5; the owner's build is 4.0.4). Nothing here counts for 100%.

- **DRU-01** (code `QuestData`) **Start:** the farm cave. Hold a tool or melee weapon and press the rite button at the marker, then again at the standing stones in the grove west of the cave. SPR-13 has the controls.
- **DRU-02** (code `QuestHandle`, pace setting 1) New lessons come from the Effigy in the grove, one a day at most.
- **DRU-03** **Main chain** (code, i18n):

| Part | Do | Gives |
|---|---|---|
| Weald, lessons 1-5 | 100 clearings; 20 touches; 2 cultivations on the farm; 5 wild growths off the farm; 20 stone from rockfalls; throw 10 bombs; 10 charge-ups | 500g each |
| Weald boss | Sacred Spring: use the Creepy Teapot relic on Mines floor 20, cast there. Bat king | 2,000g |
| Mists | Far east beach, dinghy to the atoll. Lessons: 10 boulders or stumps, 10 artifice, 10 fishing spots, 20 smites | 1,000g each |
| Mists scenes | Beach (5-6 hours); town graveyard, 7 pm to midnight, shadow raiders | 1,000g; 3,000g |
| Stars | Star Chapel: Guardian Lantern on Mines floor 60. Lessons: 20 meteor hits, 10 gravity wells, one captured monster to level 3 | 1,000g each |
| Stars bosses | Slime king (clearing east of Arrowhead Island); ghost captain (atoll); dragon (Mines floor 100) | 5,000g each |
| Fates | Jester by the guild bridge; quarry tunnel; lessons; town scene after noon; court fight after 5 pm | up to 10,000g |
| Ether, Bones, Final | Tomb at the Skull Cavern entrance (dragon form); orchard scene (crows); Crow Gate (recruits) | up to 15,000g each |

- **DRU-04** (code `Boss.SetMode`, `CombatDifficulty`) **Boss health on medium:** a base per monster x 11 for a lone boss x a stage number (6 in Weald, 9 in Mists, 12 in Stars, 15 in Fates, 18 after). So the bat king has about 990 and the dragon about 5,280. Bosses grow with your druid progress, not your combat level.
- **DRU-05** (code `Glimmer.cs`) **Best effect for this guide: Gentle Touch**, lesson 2. One cast near people you have met gives each +25 friendship once a day and counts as talking to them. It also pets farm animals and grows trees by a day. The lesson text says the +25 needs lesson 2 finished; the code gives it from the moment the lesson starts (`Rite.cs`). It works in the Saloon, so cast it there on Friday evenings.
- **DRU-06** (code/i18n) **Other useful rites:**

| Rite | Effect |
|---|---|
| Clearance (first) | Breaks weeds, twigs and small stones around you, 2 energy each. Clears the farm in Spring |
| Cultivate (lesson 3) | Hold still 2-3 s on the farm: fertilises and grows crops. 2 energy a crop, halved at Farming 6 |
| Artifice: scarecrow (Mists) | Waters a circle of 2 tiles x druid level; costs 32 minus 3 x Farming level energy |
| Artifice: warp statue (Mists) | Free warp totem from each statue, once a day |
| Sunder (Mists) | Breaks boulders, stumps and logs without upgraded tools. Opens the Secret Woods early |
| Fishing spots (Mists) | Rarer fish at the spot |
| Tricks (Fates) | -25 to +75 friendship, random |

- **DRU-07** (code `ModData`) **Controls:** LB is the rite button by default (moved in our settings). It also listens to X and Y, so X swings the tool as usual while a rite is active. Its journal, relic and potion pages have keyboard keys only (K, I, O, L, P): map them to Star Control or a Steam Input menu.
- **DRU-08** (code) Relic quests can finish Community Center rooms. Skip them: bundles come first (MODF-11).
- **DRU-09** (unclear) Whether Sunder on the Secret Woods log counts the same as an axe for other mods' checks; whether its warps clash with other mods' maps.

## Vanilla Plus Professions

Evidence: `mods/vpp/C# Code`, `mods/vpp/features.md` (doc), `z/3-overhauls/Vanilla Plus Professions 1.1.1…` (data).

- **VPP-01** (data `levelExperiences.json`) **Levels 11-20** come from the same work as before; there is nothing to unlock. Total experience: 11 = 21,000; 12 = 28,000; 13 = 36,000; 14 = 45,000; 15 = 55,000; 16 = 66,000; 17 = 78,000; 18 = 91,000; 19 = 105,000; 20 = 120,000. (Level 10 = 15,000.)
- **VPP-02** (code `CorePatcher`, `ModEntry::OnLevelChanged`) **Mastery:** with the setting at 20, mastery experience only counts while all five base skills are 20, and the cave opens then too. The two skill achievements (Singular Talent, Master of the Five Ways) also move to 20. Modded skills don't matter.
- **VPP-03** (code `AddTalentPoint` calls) **Points:** 1 per level in the five base skills (100), 1 per achievement, 1 per finished Qi order, 10 for Perfection. Cooking, Wizardry and other modded skills give none.
- **VPP-04** (code) A gain that jumps two levels at once gives no point for the jump. Before using a big experience book, check it won't skip a level.
- **VPP-05** (code `TalentSelectionMenu`, data `talents.json`) **Spending:** the talent menu opens from the Skills page. Every talent costs 1 point. There are 141 in 6 trees; most need the one before. Locked ones stay hidden until reachable.
- **VPP-06** (code) **Refunds:** 1 Stardrop Tea resets the open tree, 1 Prismatic Shard resets all. No limit. No talent locks a recipe out for good.
- **VPP-07** **Recipe talents, 25 points in all** (data `talents.json`):

| Tree | Path, in order | Points | Recipes |
|---|---|---|---|
| Mining | Straight Run, Detonation Dampener, Everyone's Best Friend, Crystal Cavern, **Over the Rainbow** | 5 | Prismatic Shard |
| Mining | then Volatility, **Alchemic Reversal** | 2 | Transmute (Ir), Transmute (Au) 2 |
| Farming | Wild Growth, **Overcrowding** | 2 | Box Trough |
| Farming | Cycle of Life, Fine Grind, Drift Fencing, **Upcycling**, **Fertigation** | 5 | VPP Quality and Iridium Sprinkler; Fertigator |
| Foraging | Reforestation, Sap Sipper, **Spring Thaw** | 3 | Large Maple Syrup, Oak Resin, Pine Tar |
| Foraging | Clear as Mud, Sleep Under the Stars, Camp Spirit, **Survival Cooking** | 4 | 10 dishes |
| Combat | **Accessorise**, Consolidation, **Hidden Benefits** | 3 | Trinket Workbench; Parrot Perch |
| Fishing | **Take It Slow** | 1 | Snail Tackle |

- **VPP-08** (data `TriggerActions.json` `_RecipeTalentUpdates`; code `SetSimpleFlagRequest`, `Utility::getCraftedRecipesPercent`) Every morning the mod removes each recipe whose talent you don't hold. The game stores the craft count on the known recipe, so the count goes too: buy the talent back and craft it again. Dishes keep their count, but only count while known.
- **VPP-09** **The 30 crafts** (data):

| Needs | Recipe |
|---|---|
| Take It Slow | Snail Tackle (Iron Bar, Snail) |
| Over the Rainbow | Prismatic Shard (one of each of the 7 gems) |
| Accessorise | Trinket Workbench (50 Hardwood, 3 Iron Bar) |
| Hidden Benefits | Parrot Perch (10 Hardwood) |
| Overcrowding | Box Trough (50 Wood) |
| Fertigation | Fertigator (Pressure Nozzle, Enricher: Qi items) |
| Alchemic Reversal | Transmute (Ir) (2 Radioactive Bar); Transmute (Au) 2 (2 Iridium Bar) |
| Upcycling, Farming 6 | VPP Quality Sprinkler (Refined Quartz, Coal, Sprinkler) |
| Upcycling, Farming 9 | VPP Iridium Sprinkler (Iridium Bar, Battery Pack, Quality Sprinkler) |
| Spring Thaw | Large Maple Syrup, Large Oak Resin, Large Pine Tar (1 large makes 3 normal) |
| Mining 11 | Glowing Crystal (35 Quartz, 30 Stone, Coal) |
| Mining 12 | Programmable Drill (Dwarf Gadget, 10 Copper Bar, 5 Iron Bar) |
| Mining 13 | Thermal Reactor (45 Fire Quartz, Hematite, 3 Frozen Tear) |
| Mining 14 | Node Maker (Rusty Spur, 15 Iron Bar, 15 Gold Bar); Node Lifter (2 Iron Bar, 2 Gold Bar) |
| Mining 16 + Spring Thaw | Minecart Chest (25 Hardwood, 16 Stone, Large Oak Resin) |
| Mining 17 | Machinery Collector (Dwarf Gadget, 20 Copper Bar) |
| Foraging 11 | Bird Feeder (20 Wood, 2 Iron Bar) |
| Foraging 12 | Mossy Fertilizer (20 Sap, 20 Fiber) |
| Foraging 13 | Sun Totem (2 Hardwood, 5 Solar Essence); Snow Totem (2 Hardwood, 2 Frozen Tear); Wild Totem (2 Hardwood, 30 Moss) |
| Foraging 14 | Deluxe Spring, Summer, Fall, Winter Seeds (5 of that season's wild seeds each) |
| Foraging 17 | Seed Sifter (50 Wood, 3 Iron Bar) |

- **VPP-10** **The 12 dishes** (data `CookingRecipes`; code `ForagingPatcher`). Survival Cooking teaches ten, shown only at a **Cookout Kit**: Grilled Leek, Seaweed Salad (2 Seaweed), Trail Mix (Hazelnut, Spice Berry), Roasted Fiddleheads, Wild Fruit Salad (Blackberry, Salmonberry), Grilled Fish, Baked Tubers (Snow Yam, Winter Root), Mushroom Kebab (2 Common Mushroom), Fried Bug Steak (Bug Steak), Steamed Clams (2 Clam). **Mining 19:** Miner's Meal (Cranberry Sauce, Miner's Treat, Vegetable Medley). **Foraging 19 + Spring Thaw:** Forager's Bowl (2 Salmonberry, 2 Grape, 2 Blackberry, 5 Crystal Fruit, Large Maple Syrup).
- **VPP-11** (unclear) Love of Cooking swaps the kitchen menu for its own list of every known recipe, so the ten may also show in a kitchen. Write the step for a Cookout Kit, which works either way.
- **VPP-12** **Other talents worth points** (doc):

| Talent | Points needed | Why |
|---|---|---|
| Down in the Depths | 1 | A ladder is certain after 8 broken stones |
| Mate's Rates | 1 | 20% off in shops whose owner has 6 hearts with you |
| Monumental Discount | +1 | Base-game obelisks cost 100,000g each. Take before the obelisks |
| Museum Piece | 1 | Double chance of undonated finds from geodes and troves |
| Synthesis | +2 after Museum Piece | Crystalariums copy geodes |
| Straight Run | 0 (on the path) | Robin sells staircases, 2,000g |
| Everyone's Best Friend | 0 (on the path) | Diamond, Opal, Jasper and others become loved gifts for most people |
| Local Knowledge | 4 (via Primrose Path) | Forage resets daily; Primrose Path adds friendship to flower gifts |
| Vast Domain | 4 after Take It Slow | Legendary fish bite over a wider area |
| Bookclub Bargains | 2 | Cheaper bookseller, for the power books |
| Haute Cuisine | 1 | Cooked dishes sell for double |
| Shared Focus | 4 after Down in the Depths | Time runs slower in mines |
| Gift of the Talented | after 15 in Misc | An extra Stardrop; not counted |

  Skip Admiration: friendship decay is already off.
- **VPP-13** Suggested order (reasoning): Down in the Depths, Mate's Rates, Museum Piece, then the recipe paths, Monumental Discount before the first obelisk.

### Professions (doc `features.md`, data `professions.json`)

- **VPP-14** Level 15 depends on the level 10 pick. Level 20 is one of two for each skill, whatever came before. The Sewers statue clears the mod's professions together with that skill's base ones (code `answerDialogueAction_Postfix`), so nothing is final. It refuses while a level 15 or 20 choice is still waiting.

| Skill | 5 / 10 | 15 choices | For 100% | For money |
|---|---|---|---|---|
| Farming | Tiller / Artisan | Machinist (Keg, Jar and Oil Maker 25% faster) or Connoisseur (most people love artisan goods; not alcohol) | Connoisseur | Machinist |
| Farming | Tiller / Agriculturist | Horticulturist (iridium greenhouse fruit) or Agronomist (30% fertiliser kept) | - | - |
| Farming | Rancher / Coopmaster or Shepherd | Double coop goods or dearer coop animals; faster barn machines or free milking | - | - |
| Fishing | Fisher / Angler | Oceanologist (no trash with bait) or Artificer (tackle lasts double) | Oceanologist | Angler itself (+50% fish price) |
| Fishing | Fisher / Pirate | Plunderer (treasure on every cast) or Buccaneer (better treasure) | Plunderer, for artifacts | - |
| Fishing | Trapper / Mariner or Luremaster | Double roe, better pots, tackle from trash, double pots | - | Aquaculturalist, with many ponds |
| Foraging | Gatherer / Botanist | Ranger or Adventurer (forest or other forage x2 price) | Botanist | Ranger |
| Foraging | Gatherer / Tracker | Gleaner or Wayfarer (out-of-season forage) | Wayfarer, if forage is missing | - |
| Foraging | Forester / Tapper | Sapper (20% faster) or Orchardist (double) | - | Orchardist |
| Mining | Miner / Blacksmith or Prospector | 20% less ore, dearer ore, faster furnaces, or Crafter (staircase 66 Stone) | Crafter, for deep runs | - |
| Mining | Geologist / Excavator | Archeologist (recycle artifacts) or **Mineralogist** (every geode gives omni loot) | Mineralogist | Gemologist / either |
| Combat | Fighter / Brute | **Warrior** (hurts armoured monsters) or Berserker | Warrior | - |
| Combat | Scout / Desperado | Assassin (sure crits on armoured) or Assailant | - | - |

- **VPP-15** **Level 20 picks:** Farming-Foraging (tap fruit trees and giant crops), Fishing-Farming or Fishing-Mining (gems as tackle), Foraging either, Mining-Foraging (15% mushroom floors), Combat-Farming (dearer slime goods). None unlocks a counted recipe. If Yet Another Fishing Mod's treasure chance stays at 1 (MSET-01), Plunderer adds nothing.

## Love of Cooking

Evidence: `mods/loc/LoveOfCooking` (2.0.9, the owner's version): definitions data and code.

- **LOC-01** (code `Utils.IsCookbookMailDateMet`) **Cookbook:** by letter on Spring 14 Year 1, or once you own a kitchen if sooner. It comes with the Frying Pan. Both sit in the powers tab and take no bag space. Without the book the cooking menu won't open. Kitchens in town work at 6 hearts with someone who lives there.
- **LOC-02** (code) **Cooking skill** caps at 10 with the base curve (100 to 15,000). A dish never cooked before gives far more than repeats: about 104 for a new two-ingredient dish. Cook each new recipe once, spread over days.
- **LOC-03** (data) **Professions:** level 5 Sous Chef (seasoning counts double) or Big Eater (+5% healing). Level 10 after Sous Chef: Head Chef (+10 friendship on gifted dishes) or Five Star Cook (dishes +30%). After Big Eater: Gourmet (12.5% chance of an extra portion) or Glutton (longer buffs). **100%:** Sous Chef, Head Chef. **Money:** Sous Chef, Five Star Cook.
- **LOC-04** **The 35 dishes** come by level (data):

| Level | Dishes |
|---|---|
| 1 | Baked Potato, Burrito, Quiche Provençale |
| 2 | Quick Breakfast, Crêpes Suzette, Hot Cocoa, Berry Waffles |
| 3 | Arancini, Cray Mornay, Braised Leeks, Baked Lobster |
| 4 | Carrot Cake, Hazelnut Bakewell, Plum Parfait, Profiteroles |
| 6 | Coconut Cocktail, Sherry Syllabub, Kebab, Roe Roll, Eel Sushi |
| 7 | Beet Burger, Cherry Pie, Egg Sandwich, Lasagna Ricotta, Summer Salad |
| 8 | Apple Pie, Curry Diablo, Hunter's Plate, Hot Pot Roast, Salad Sandwich |
| 9 | Admiral Pie, Ocean Platter (needs a Baked Lobster), Paella, Mushroom Pilaf, Seafood Sandwich |

- **LOC-05** (data, code) **Frying pan**, at Clint, 2 days each, using his one upgrade slot. The tier limits how many **different** ingredients a recipe may have, for every recipe in the game:

| Pan | Cost | Ingredient kinds |
|---|---|---|
| Basic | with the book | 1 |
| Copper | 1,000g, 3 Copper Bar | 2 |
| Steel | 2,500g, 3 Iron Bar | 3 |
| Gold | 5,000g, 3 Gold Bar | 4 |
| Iridium | 12,500g, 3 Iridium Bar | Any |

- **LOC-06** (data) **Seasonings:** Simple (Spring Onion, Common Mushroom, makes 5) by letter after the Cook achievement (10 recipes). Super (Garlic, Ginger, makes 5) after Sous Chef (25 recipes).
- **LOC-07** (data) Pierre and Joja sell the Chocolate some dishes need.

## Cornucopia

Evidence: `z/4-new-content/Cornucopia…` (data), `merged.json` `Shops`, `Crops`, `Objects`, `SpecialOrders`; `Object::salePrice` for prices.

- **COR-01** **The 11 machines** (data):

| Machine | Learned from | Materials |
|---|---|---|
| Drying Rack | Farming 2 | 20 Wood, 15 Fiber |
| Butter Churn | Farming 3 | 40 Wood, 2 Iron Bar, Pine Tar |
| Extruder | Farming 4 | 5 Hardwood, 2 Iron Bar |
| Compact Mill | Foraging 4 | Refined Quartz, 2 Iron Bar, 10 Stone |
| Vinegar Keg | Farming 6 | 20 Wood, Iron Bar, Oak Resin |
| Juicer | Farming 7 | Iron Bar, 20 Stone |
| Dehydrator (second recipe) | Pierre's letter, the day after you know the normal Dehydrator recipe (Pierre, 5,000g) | Drying Rack, 2 Clay, Fire Quartz |
| Yogurt Jar | Marnie's order | 40 Stone, Kyanite |
| Alembic | Emily's order | 10 Wood, 50 Slime, 5 Copper Bar |
| Deluxe Smoker | Gus's order | Fish Smoker, 2 Iron Bar |
| Wax Barrel | George's order | 5 Hardwood, 20 Fiber, 5 Beeswax (Honey in an Extruder) |

- **COR-02** (data `SpecialOrders`) **Orders**, on the town board from Fall 2 Year 1 (stages.md), drawn at random, so take each when it shows:

| Order | Needs | Time |
|---|---|---|
| Marnie | 50 milk of any kind | 14 days |
| Emily (not winter) | 15 of one flower for the season: spring Tulip, Blue Jazz, Pansy or Pink Cat; summer Summer Spangle, Poppy, Blue Mist or Lily; fall Sunflower, Fairy Rose, Chrysanthemum or Iris | 14 days |
| Gus | **Ship** 25 smoked fish | 7 days |
| George (not winter) | 10 roses (Fairy Rose counts), 10 herbs (Spring Onion counts), 20 berries. Only after his scene at home, which follows Evelyn's spring order, so not before spring of Year 2 | 28 days |

- **COR-03** (data `events.json`) After Marnie's, Emily's and George's orders, enter their house for a scene; the recipe letter comes next morning. Gus's letter comes directly. All pay 3,000g.
- **COR-04** (code, unclear) `letters.json` repeats one field name, so the Dehydrator letter depends on Content Patcher joining the repeats. Its typed loader should. If the letter is missing two days after learning the Dehydrator, that is why.
- **COR-05** **Seeds for the counted goods** (data). Pierre sells "common" seeds in season in Year 1 and all of his from Year 2. Prices are what you pay.

| Where | Seeds (season, days to grow, price) |
|---|---|
| Pierre, Year 1, spring | Morning Glory (10, 240g), Pansy (6, 30g), Bluebonnet (7, 20g), Chamomile (5, 20g), Peony (9, 50g), Violet (6, 20g) |
| Pierre, Year 1, summer | Blue Mist (7, 20g), Lily (9, 50g), Daisy (4, 10g), Hydrangea (10, 40g), Lavender (6, 20g), Lupine (7, 30g), Petunia (6, 30g) |
| Pierre, Year 1, fall | Chrysanthemum (9, 40g), Iris (10, 50g), Dahlia (6, 30g), Freesia (8, 40g) |
| Pierre, Year 2, spring | Hyacinth (7, 40g), Larkspur (9, 50g), Spring Rose (12, 200g) |
| Pierre, Year 2, spring or summer | Carnation (7, 40g) |
| Pierre, Year 2, spring to fall | Rose (12, 200g) |
| Pierre, Year 2, summer | Clary Sage (8, 20g), Summer Rose (12, 200g) |
| Pierre, Year 2, summer or fall | Orchid (10, 200g) |
| Pierre, Year 2, fall | Clematis (10, 90g), Geranium (9, 40g), Purple Coneflower (9, 30g), Fall Rose (12, 200g) |
| Pierre, Year 2, winter | Winter Rose (12, 200g): grows outside in winter |
| Marnie, any day | Pink Cat (spring, 5, 20g), Buttercup (summer, 6, 20g), Honeysuckle (spring or summer, 16, 240g), Wolfsbane (summer, 13, 50g), Bee Balm (fall, 8, 20g) |
| Sandy | Lotus (summer, 11, 60g), Fairy Duster (fall, 7, 20g) |
| Island Trader | Pitcher Plant (fall, 15) for 1 Magma Cap; Prismatic Rose (spring to fall, 20) for 1 Prismatic Shard; Gem Rafflesia (any season, 34) for 8 Cinder Shard |

- **COR-06** (data) Joja sells Pierre's list too, 10% cheaper. The Traveling Cart has a random flower seed on about 60% of its days, a way to get Year 2 seeds in Year 1. Out-of-season flowers grow in the greenhouse.
- **COR-07** **Bushes** (data `teabushes.json`):

| Bush | Bought | Grows | Flowers |
|---|---|---|---|
| Calico Rose | Sandy, 1,400g | 20 days | Summer, on 5, 10, 15, 20, 25 |
| Camellia | Pierre, 1,100g | 12 days | Spring, every third day. Pierre also sells the flower at the Flower Dance |
| Lilac | Pierre, 800g | 12 days | Spring and summer, every third day |

- **COR-08** **Saplings** (data; Pierre's doubled markup applies):

| Tree | Bought | Price | Fruits in |
|---|---|---|---|
| Avocado | Pierre | 8,000g | Summer |
| Cocoa Pod | Pierre | 5,000g | Spring |
| Pistachio | Pierre | 3,748g | Fall |
| Jasmine | Pierre | 3,000g | Fall |
| Magnolia | Pierre | 2,500g | Spring |
| Wisteria | Pierre | 2,500g | Spring |
| Hibiscus | Sandy | 3,000g | Summer |
| Ylang Ylang | Sandy | 3,000g | Summer |

- **COR-09** (reasoning) Eight saplings cost about 30,700g. The greenhouse or Ginger Island fruits them all year. Only one of each has to be shipped.
- **COR-10** (data `shop_festivals.json`) The Flower Dance shop also sells Pansy and Violet flowers.

## Questable Tractor

Evidence: `mods/qtractor/QuestableTractor/*Quest.cs` and `*QuestController.cs` (code). The tractor itself is SUM-10. "Show" means talk to them holding the broken part. Finish each part by carrying the fixed one **into the tractor garage**.

- **TRA-01** **Loader** (axe and pickaxe on the tractor). Needs 2 hearts with Linus only for the faster of two ways.
  1. Break the most southern boulder on the farm (Steel Pickaxe or a bomb) and pick up the part.
  2. Clint. He wants shoes.
  3. Alex, who has thrown a pair away.
  4. Get the shoes, one way: pick them up on the entrance level of the Mines beside the Dwarf (they lie there from the next morning; needs the rock to his room broken); or search Evelyn's bin, about 30% a day; or ask Linus (2 hearts) and get them by letter four mornings later.
  5. Sam or Sebastian lends the polish.
  6. Clint, with shoes and loader. Free. Ready after 2 nights.
  7. Clint, collect it, then the garage.
- **TRA-02** **Waterer** (watering can).
  1. Fish in water on the farm until something heavy snags. The chance starts near 1%, plus half a percent per day played once the tractor works, and rises 15% with each cast.
  2. Willy, inside his shop, lends a harpoon.
  3. Fish the farm again with the harpoon: 1 in 3 per cast.
  4. Return the harpoon to Willy (+120 friendship).
  5. Clint, Pierre or another villager, then Robin, then Maru. Going straight to Maru works. **Don't show Demetrius:** -60 friendship.
  6. Give Maru **10 Gold Bar** and the part. It comes by letter after 2 nights. Garage.
- **TRA-03** **Harvester** (scythe).
  1. Chop the most southern hollow log on the farm (Steel Axe) for the part.
  2. Jas and Vincent: talk to both. Asking others first isn't needed.
  3. Jas: 1 Quartz, Fire Quartz, Topaz, Amethyst, Aquamarine, Emerald or Jade. She takes the first one she finds in your bag, Quartz first; no Ruby or Diamond.
  4. Vincent: 3 Crayfish together, from crab pots in fresh water.
  5. **Craft** the harvester from the broken harvester and the two parts. No other materials. Garage.
- **TRA-04** **Seeder** (seeds, fertiliser, grass starter). Needs the tractor finished, **George 3**, **Evelyn 3** and **Alex 2** hearts.
  1. The morning George is at 3 hearts, his letter brings the part.
  2. Lewis. Skip showing George: -120 friendship.
  3. Evelyn (3 hearts). Her letter comes next morning.
  4. Alex (2 hearts), then Haley. Next morning, Alex again.
  5. Give Alex **10 Iron Bar** and the part. After 2 nights he writes.
  6. George hands it over: +240 with George, Evelyn and Alex, +120 with Lewis. Garage.
- **TRA-05** (code) No step has a fixed weekday or costs gold. The Wizard's Friday and Saturday hint for the harvester is optional.
- **TRA-06** (code `SetConfig`) With all four done, the tractor also works with weapons, milk pail and shears.
- **TRA-07** (code `CraftingRecipes` edit) The harvester recipe is known from the start and should **count** as a craft (`TractorMod.ScytheAttachment`): the crafting total reads the live table. It is missing from `required.json`, so add it to the coverage list. Its parts are one-off quest items, so craft it by hand and never sell or lose them.
- **TRA-08** (code) If the farm has no log or boulder left, the part goes under the most southern clump, or on a random free tile. Take the parts before clearing with bombs.

## Skull Cavern Elevator

Evidence: `modil/SkullCavernElevator` (code); there is no other config.

- **ELV-01** (code `ModConfig`) Settings: Elevator Step 5, Difficulty 1, First Level Elevator on, Cost Per Step 0 (free).
- **ELV-02** (code `MyElevatorMenu`) An elevator stands in the Skull Cavern entrance and on floors. It offers every fifth floor down to the deepest you have reached (25, 30, ...). It never opens a floor you haven't reached, so the first descent is on foot.
- **ELV-03** (code) Difficulty above 1 would divide the list, so fewer floors unlock for the same depth. Leave it at 1.
- **ELV-04** (code `MineShaft`) **Quests are safe.** Qi's floor 25 challenge checks your deepest floor, and floor 100 has to be reached the normal way first.
- **ELV-05** (code `MineShaft::numberOfCraftedStairsUsedThisRun`) Mr. Qi's floor 100 scene has a different line if you used crafted staircases. The elevator isn't counted as one.
- **ELV-06** (reasoning) Save progress in fives: stop at a floor ending in 0 or 5, not one above it.

## Not settled

- Whether the left stick click + right trigger cast also opens Star Control's wheel (MAG-06).
- Whether the ten survival dishes show in a Love of Cooking kitchen (VPP-11).
- Whether the second Dehydrator letter arrives (COR-04).
- The harvester recipe's place in the crafting total (TRA-07) follows from code; check it in the collection count while playing.
- Whether Ferngill's economy changes shop prices for these goods.
