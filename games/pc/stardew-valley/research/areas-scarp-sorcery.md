# East Scarp and Sword & Sorcery: unlock chains and special sources

Read from the mods' files, the merged tables and code dumps on 2026-12-30. Nothing was tried in the game. Marks: **data** = JSON or map file, **code** = decompiled code, **guidebook** = the mod's own in-game guidebook, **unclear** = not settled.

Evidence paths: `S:` = `[CP] Sword & Sorcery/Data/`; `Ch1` to `Ch5` = `S:Events/EventsData_ChN.json` (keys `SnS.ChN.<Name>.<n>`); `EC:` = `East Scarp Core/assets/`; `EN:` = `East Scarp NPCs/assets/`; `FTM` = `East Scarp FTM/content.json`; `M:` = `merged.json`; `IL:` = `modil/SwordAndSorcerySMAPI/`. Hearts are 250 points. ES = East Scarp village. "Wait" = the story delay in SNS-01.

# Sword & Sorcery

## 1. Main chain

- **SNS-01** (data, `S&S content.json` `VariableTimegate`) Default `TimegateConfig` is ThreeDays: about 3 days pass between most scenes. OneDay and OneWeek also exist. OneDay is the only setting that shortens the story.
- **SNS-02** (data) The chain is linear by friend: **Mateo, Hector, Cirrus, Roslin, Dandelion**. Hector's story proper needs Mateo's 10-heart scene. Cirrus needs Mateo 10 and Hector 10. Roslin needs Cirrus 10. Dandelion overlaps Roslin. No S&S romance is needed for the chain.
- **SNS-03** (data, `M:Characters`) All five count for the friends total. Mateo shows on the social page as unknown until met; the other four are hidden until met. Hector lives in his tower only after Hector.1, Cirrus and the two mages come later still, so their friendship cannot be raised early.

### Chapter 1, Mateo (`Ch1`)

| Scene | Hearts | Where, when | Result |
|---|---|---|---|
| .0 | 0 | Mines entrance 6:00-24:00, after the first Mines scene (`e 100162`) | Meet Mateo |
| .1 | 0 | Museum/library 8:00-18:00 | |
| .2 | 2 | Town 17:00-25:00, sun | |
| .3 | 4 | Beach 18:00-24:00, sun, wait | |
| .4 | 5 | Mines entrance 18:00-24:00, wait | Next day: Autumnal Stew recipe |
| **Ch1.Roslin** | - | Mayor's Manor 9:00-18:00, after .4 | **Needed later** (SNS-05) |
| .5 | 5 | Saloon 12:00-24:00 | |
| .6 | 5 | Adventurer's Guild 14:00-22:00, wait | |
| .7 | 6 | Town 10:00-18:00, sun | |
| .8 | 6 | Forest 18:00-24:00, rain, storm or snow | |
| .9 | 7 | Clinic 9:00-17:00, not Friday, Krobus met, wait | |
| .10 | 7 | Town 17:00-24:00, sun, not Friday | 4-day wait |
| .11 | 8 | ES 8:00-18:00, sun, wait | Order: 500 Wood, 300 Stone, 100 Hardwood in Robin's box, 5,000g. Next day: Salish Bourbon recipe |
| .12 | 8 | ES 8:00-18:00, sun, order done | **Coastal Guild** (8:00-22:00), ledger, monster board |
| .13 | 8 | Coastal Guild 8:00-22:00 | Optional Galaxy Sword scene, only if the desert is open and you have no Galaxy Sword |
| .14 | 10 | Railroad 17:00-24:00, not Friday, day after .12 | Romance or friendship choice |
| .18 | 8 | Coastal Guild 8:00-22:00, after .14 | **Artificer skill, Underforge, Adventure Bar** (key U) |

- **SNS-04** (data) The ledger at the Coastal Guild sells artifacts and minerals for 100 Bone Fragments each (`M:Shops DN.SnS_CAGArtifactLedger`, stock changes). Useful for the museum.

### Chapter 2, Hector (`Ch2`)

| Scene | Hearts | Where, when | Result |
|---|---|---|---|
| .0 | - | Forest 6:00-18:00, no condition | First sight; can be done early |
| .1 | - | Railroad 8:00-22:00, after Mateo.14 | **Druid Tower** opens (Deep Mountains, door at 11,16) |
| .2 / .3 / .4 | 1 / 2 / 3 | Tower 8:00-22:00 | |
| .5 | 3 | Tower, sun, day after .4 | |
| .6 | 4 | ES 9:00-17:00 | |
| .7 | 5 | ES 9:00-17:00, Mateo 10 | |
| .8 | 5 | Vet House 15:00-21:00 | |
| **Ch2.Roslin** | - | ES Inn 9:00-18:00, after .8 and Ch1.Roslin | **Needed later** |
| .9 | 5 | Coastal Guild 17:00-22:00 | |
| .10 | 6 | Tower | Order River 1: 1 Prismatic Shard, 5 Ancient Fruit, 3 Nautilus Shell, 10 Fiddlehead Fern, 3 Squid Ink; altar in Deep Mountains (14,15) |
| .11 | 7 | ES 8:00-18:00, sun, Mateo 10 | |
| .12 | 7 | Tower, River 1 done | Order River 2: 100 Druidic Essence. **Druidic Essence drops start here** |
| .13 | 8 | Tower, River 2 done | |
| .14 | 9 | Coastal Guild 8:00-16:00 | |
| .15 | 10 | Vet House 15:00-22:00 | |
| .16 | 10 | Deep Mountains 8:00-22:00 | **Druidics skill, Druid's Grove** (touch warp in the Tower at 6,16), Hector's glade |

### Chapter 3, Cirrus (`Ch3`), all need sun

| Scene | Hearts | Where, when | Result |
|---|---|---|---|
| .1 | 0 | Saloon 12:00-22:00, after Hector.16, Mateo 10, Hector 10 | |
| .2 | 1 | Deep Mountains 18:00-22:00 | |
| .3 | 2 | Coastal Guild 12:00-22:00 | |
| .4 | 3 | ES 12:00-20:00 | Zuzu Pizza |
| .6 | 4 | ES 18:00-22:00 | Clam Chowder |
| .7 | 5 | Deep Mountains 18:00-22:00 | Bagel with Lox |
| .8 | 6 | Town 10:00-15:00 | Portfire Drake Sparkler |
| **Ch3.Roslin** | - | ES 9:00-18:00, after .8 and Ch2.Roslin | **Needed for chapter 4** |
| .9 | 7 | Coastal Guild 17:00-22:00 (no sun check) | Cheesecake, Forged D20 power |
| .10 | 7 | ES 8:00-17:00 | Order: 900 Wood, 500 Stone, 200 Hardwood, 25 Iron Bars, box at ES (54,4), 5,000g |
| .11 | 8 | Bus Stop 6:00-12:00 | |
| .12 | 8 | ES 8:00-17:00 | Flirt here if you want her romance |
| .13 | 9 | ES 8:00-17:00, order done | **Lion's Mane** opens (ES 57,4; 8:00-24:00, café 12:00-20:00) |
| .14 | 10 | Lion's Mane 12:00-20:00 | **Bardics skill** |

(.5 is an optional ES scene.)

### Chapter 4, Roslin and Dandelion (`Ch4`)

| Scene | Roslin / Dandelion | Where, when | Result |
|---|---|---|---|
| Roslin.1 | 0 / - | Coastal Guild 8:00-22:00, after Cirrus.14 and Ch3.Roslin, Cirrus 10, wait | Order: 50 each of Earth, Fire, Water, Air, Druidic, Void, Solar and Spiritual Essence (Ridgeside version), box in the Underforge (5,9). **Elemental Essences start dropping** |
| Roslin.2 | 1 / - | Mayor's Manor 8:00-22:00 | |
| Roslin.3 | 2 / - | Deep Mountains | |
| Cirrus.1 | - | Lion's Mane 8:00-22:00, after Roslin.3 | **Old-Fashioned Fermenter recipe** |
| Roslin.4 | 3 / - | Lion's Mane | |
| Roslin.5 | 4 / - | Coastal Guild | 10,000g |
| Roslin.6 | 5 / - | Coastal Guild, essence order done | Dandelion returns, **armory opens** (12:00-20:00), Dandelion Greens recipe |
| Dandelion.1 | - | Lion's Mane | |
| Dandelion.2 | 5 / 2 | Underforge | Order: Exquisite Aquamarine, 15 Iron, 15 Gold, 15 Iridium Bars, 25 Hardwood, 50 Solar Essence |
| Dandelion.3 | 6 / 4 | Underforge, order done | Ancient Sweet Tea dish and seed recipes |
| Dandelion.4 | 7 / 6 | Lion's Mane, rain, storm or snow | |
| Dandelion.5 | 8 / 8 | ES 8:00-16:00, sun | |
| Dandelion.6 | 9 / 9 | Lion's Mane 8:00-22:00 | **Sorcery skill, alchemy**, Magical Grimoire power |
| Dandelion.7 | 10 / 10 | Lion's Mane 18:00-24:00 | **Deep Dark opens**; last recipes go on sale |
| Finale | | Enter the Duskspire Lair | Boss |

- **SNS-05** (data) The three Roslin prologue scenes (Ch1, Ch2, Ch3) look optional but are chained. Skipping one blocks chapter 4. They can be seen late; nothing expires.
- **SNS-06** (data, `Ch5`) After the boss, with 8 hearts each and waits: Dandelion (Lion's Mane), Mateo (Coastal Guild), Hector (Vet House), Cirrus (Deep Mountains, sun), Roslin and the ending (Coastal Guild). No items; not needed for 100%.
- **SNS-07** (estimate) About 60 scenes with waits is roughly 5 to 6 months of game time at the default delay, before friendship. Four friendships of 2,500 points mostly in sequence (about 300 a week with two loved gifts and daily talk) take longer than the waits. Plan the boss for Year 3, not Year 2. Birthdays: Roslin Spring 26, Dandelion Summer 16, Cirrus Summer 18, Mateo Fall 25, Hector Winter 21.
- **SNS-08** (data, `M:NPCGiftTastes`) Easy loved gifts. Mateo: Pumpkin, Honey, Fairy Rose, Maple Bar, Crab Cakes. Hector: Fiddlehead Fern, Amaranth, plain Stone. Cirrus: Pizza, Green Tea, Salmon Dinner. Roslin: Solar and Void Essence. Dandelion: Dandelion, Starfruit, Green Tea.

## 2. Choices that lose something

- **SNS-09** (data, tokens `TenHeartRivalHeartsToggle`, `HectorAlreadyDating`, `CirrusAlreadyDating`) Choosing romance with Mateo, Hector or Cirrus removes the romance choice from the other two's 10-heart scenes. Each scene plays once. Friendship, skills and the story are unaffected.
- **SNS-10** (data, `M:Powers`) Six powers are listed: Forged D20 (Cirrus.9), Magical Grimoire (Dandelion.6), and one from marrying each of Mateo (Stygium Pendant, 14 hearts, rain, ES), Hector (Broken Circlet, 14 hearts, Tower) and Cirrus (Drake Scale, engagement). **At most 3 in one normal save.** Powers are not part of the Perfection score.
- **SNS-11** (unclear) The sixth, `DandelionShieldPower`, is defined in `S:Quests & Items/CustomPowers.json`; no event, letter or code that grants it was found. The guidebook lists only five powers. Treat as unobtainable until proved otherwise.
- **SNS-12** (data) East Scarp has a rival romance between Aideen and Mateo that would close Mateo's romance. It is **off by default** (`East Scarp NPCs/content.json` `RivalHearts` = RosaJuliet). Leave it off.
- **SNS-13** (data) S&S has `ExcludeFromPerfection`, default false: its items count.

## 3. The Deep Dark and the boss

- **SNS-14** (data, `S:Dungeon.json`) Entrance: UnderScarp cave (ESC-05), door at (9,11), after Dandelion.7. 30 floors plus the lair on 31. Elevator at 5, 10, 15, 20, 25, 30, 31. Rocks never drop ladders and there are no shafts: each floor has a fixed exit. Floors 1-9 dark, 10-19 mushroom, 20-30 lakes. 15 to 30 monsters a floor, then 20 to 35 lower down.
- **SNS-15** (data) Health / damage:

| Monster | HP / dmg | Monster | HP / dmg |
|---|---|---|---|
| Crab | 2,750 / 20 | False Mushroom | 3,125 / 25 |
| Skeleton | 3,250 / 20 | Miner Mage | 2,500 / 10 |
| Party Skeleton (rare) | 12,500 / 35 | Serpent | 2,250 / 33 |
| Rex | 4,250 / 25 | Leviathan (rare) | 4,500 / 45 |
| Golem | 2,500 / 15 | Squid | 2,250 / 20 |
| Bat | 3,250 / 35 | Droplet | 2,250 / 25 |
| Miner | 3,500 / 30 | Duskspire Behemoth | 10,000 / 35 |
| Head / Skull | 2,500 / 25, 4,000 / 40 | Duskspire Remnant | 6,500 / 25 |

- **SNS-16** (data) Weapons: Stygium Blade 80-100, Elysium Blade 100-125. The Stygium Blade is 10,000g at the armory after Dandelion.7, or from dungeon chests. The threat is long fights with high health, not damage: bring healing food, the best armor and shield, and an elevator plan.
- **SNS-17** (code, `IL:ModSnS NpcListChanged`) `MonsterHealthBuff` 1.75: from the moment the mod is installed, every monster on Mines floors 20 and below and in the Skull Cavern has **75% more health**. This applies on top of the figures in `summer-y1.md` SUM-06 unless those already include it.
- **SNS-18** (code, `IL:Framework.Finale.FinalePhase1Minigame`) Boss part 1 is a turn-based battle: Duskspire 1,000 HP, your party of six 100 HP each. Commands: Attack, Ability, Guard, Use Potion. A normal attack does 30 (10 or 50 for some shape-shifted or shadowed turns). The boss hits for 40 minus defence. You have **3 potions**, each restoring one fighter to 100; Cirrus's ability heals everyone 50. Guard with the weak, heal with Cirrus every few rounds.
- **SNS-19** (code) Between parts you are given a Paladin Shield (`(W)DN.SnS_PaladinShield`) and the Paladin skill. Part 2 is a normal fight against 10,000 HP. It swings when you stand close, after a short wind-up; at random it laughs and fires a ring of 16 shots that carry debuffs. Hit and step back; after the laugh, leave gaps between you and it.
- **SNS-20** (code) The first kill gives a Duskspire Heart. After that a Remnant waits in the lair. The "fought" flag clears on **Mondays**: one Heart a week. Hearts needed: 1 to ship, 1 Elysium Blade, 1 Elysium Armor.

## 4. Skills

| Skill | Unlock | Levels from | Matters for |
|---|---|---|---|
| Artificer | Mateo.18 | Half of Combat and Mining experience (`IL:FarmerArtificerExpInterceptPatch`) | Armor, bow, arrows; Pure ore at 2, Exquisite Gems at 4 |
| Druidics | Hector.16 | Half of Farming and Foraging experience (`IL:FarmerDruidExpInterceptPatch`) | Ancient seeds, four dishes |
| Bardics | Cirrus.14 | Friendship gains and songs | No recipes |
| Sorcery | Dandelion.6 | Casting spells | Teleport Circle at 4; alchemy at once |
| Paladin | Boss intermission | Orders (250), gifts, talking | No recipes |

- **SNS-21** (code) Only experience earned **after** the unlock counts. Save big harvests for after Hector.16 if they are due within days. Crafting and cooking totals need level 9 in Artificer and Druidics.
- **SNS-22** (data) Four Artificer books come from repeatable monster orders at the Coastal Guild board (5,000 to 15,000g each).
- **SNS-23** No monster-taming system was found; the nearest is the Sorcery spell Find Familiar (level 3, a day pet that raises luck).

## 5. Recipes

**SNS-24** (data `M:CraftingRecipes`, code for skill levels) Crafting, 44:

| Recipes | Source |
|---|---|
| Wooden, Copper, Iron, Gold, Iridium, Radioactive, Stygium Shield (7); Player's Pocket Handbook | Known from the start. Wooden: 10 Wood; each next: the previous shield + 10 bars. Handbook: Wood, Fiber, Sap |
| Artificer 1 | Cloth Armor (10 Cloth), Bow (10 Hardwood), Arrow (Wood, Stone) |
| Artificer 3 / 4 / 6 / 7 | Copper Armor, Firestorm and Icicle Arrow / Iron Armor / Windwaker Arrow / Gold Armor |
| Artificer 8 / 9 | Iridium Armor, Ricochet Arrow / Radioactive, Stygium, Elysium Armor, Lightbringer Arrow |
| Druidics 1 / 2 / 3 / 4 | Amaranth and Epiphytic Fern / Polypore / Fairy Rose / Elderberry seeds |
| Druidics 6 / 7 / 8 / 9 | Bottle Gourd / Giant Appleberry / Azure Detura / Glowing Huckleberry seeds |
| Dandelion.3 | Sweet Tea seeds |
| Ch4.Cirrus.1 | Old-Fashioned Fermenter (15 Hardwood, 30 Wood, Iron Bar) |
| Sorcery 4 | Teleport Circle (10 of each Elemental Essence, 25 Void Essence) |
| Armory after Dandelion.7 | Tainted Mushroom Tree Seed 1,000g; Elysium Blade 15,000g (Stygium Blade + Heart) |
| Lion's Mane after Dandelion.7 | Far Afield Snack 1,000g (Tainted Crocus, Corn, Grasses) |
| Bullet and five special bullets (6) | SNS-26 |

- **SNS-25** (data) Armor is a ladder: each piece uses up the one before plus 10 **Pure** ore of its metal. Stygium: 10 Stygium Bars; Elysium: a Heart. One full set of upgrades costs 10 of every Pure ore. Shield and armor ladders together use 20 Stygium Bars (100 ore). Pure ore smelts into 3 to 5 ordinary bars; do not smelt it by accident.
- **SNS-26** (code, `IL:ModSnS Input_ButtonPressed`) **Bullets are the hardest recipes.** They need the gun Long Live The King: 4 candles from Grandpa's evaluation (start of Year 3 or a later re-evaluation), an Infinity weapon (its achievement), then use Grandpa's shrine at the default Medium setting. That teaches Bullet; each special bullet follows its arrow recipe.

**SNS-27** (data `M:CookingRecipes`) Dishes, 18:

| Dish | Source | Ingredients |
|---|---|---|
| Scotch Egg, Steak on a Stake, Fruit Hand Pie, Jumbo Turkey Leg, Hand-Pressed Cider | One letter, morning after Day 3 (`S:Quests & Items/VioletMoon_FoodOnly.json`) | Flour, Bug Meat, egg; Bug Steak, Driftwood; fruit, Flour, egg; Coal, Bug Steak; 3 Apples |
| Autumnal Stew | Day after Mateo.4 | Pumpkin, milk, Eggplant, Chanterelle |
| Salish Sea Bourbon | Day after Mateo.11 | Cherry, Wheat, Orange |
| Zuzu Pizza / Chowder / Bagel / Cheesecake | Cirrus .4 / .6 / .7 / .9 | Bread, Tomato, Cheese; Clam, Tomato, Potato; Bread, Salmon, Cheese; Sugar, milk, egg, Strawberry |
| Portfire Drake Sparkler | Cirrus.8 | Joja Cola, Coconut, Orange |
| Dandelion Greens | After Roslin.6 | Dandelion, egg, Cheese |
| Ancient Sweet Tea | Dandelion.3 | 7 Sweet Tea Leaves |
| Lava Eel & Gourd / Polypore & Red Sauce / Fern Greens & Pineapple / Huckleberry Ice Cream | Druidics 6 / 7 / 8 / 9 | Lava Eel, Gourd; Polypore, Tomato, Eggplant; Fern, Pineapple, Fiddlehead; Huckleberry, 2 milk |

- **SNS-28** (data, `S:S&SMiscellaneous.json`) Secret Note **113** is an ordinary entry in the secret note list (a photo). It has no condition or fixed place, so it drops at random like base notes, once the Magnifying Glass is owned. It is not the statue named in `required.json`.

## 6. Shipped items (49)

- **SNS-29** (data, `M:Crops`) Ancient crops, 10. Every seed costs Druidic Essence:

| Crop | Essence | Seasons | Days, regrow |
|---|---|---|---|
| Amaranth | 4 | Summer, Fall | 7 |
| Epiphytic Fern | 6 | Spring, Summer | 14, 3 |
| Polypore | 6 | Fall, Winter | 28, 3 |
| Wild Fairy Rose | 6 | Spring to Fall | 28, 3 |
| Elderberry | 6 | Spring, Summer | 10, 3 |
| Bottle Gourd | 4 | Fall | 12 |
| Giant Appleberry | 6 | Spring to Fall | 10 |
| Azure Detura | 4 | Fall, Winter | 8 |
| Sweet Tea Leaves | 10 | Summer, Winter | 13, 4 |
| Glowing Huckleberry | 10 | **Fruit tree**, Summer | 28 to grow |

  Polypore and Fairy Rose need a full 28 days, so plant on day 1 of a season followed by another valid one, or in the greenhouse. A greenhouse suits all of them.
- **SNS-30** (code) Druidic Essence after Hector.12: farm tilling and watering 2.5% per newly wet tile, any crop harvest 1.25%, scything grass on the farm 5%, plus 0.1% per Druidics level. Needs: 100 (River 2), 50 (Roslin), 62 for one of each seed.
- **SNS-31** (code) Elemental Essences after Roslin.1. Earth: 15% per rock (2). Water: 35% per fish (2), 3 in treasure chests; also an ocean crab pot catch (20%). Air: 25% per flying monster. Fire: 25% per Volcano monster, and fishing in lava. After Sorcery, a spell converts one type to another.
- **SNS-32** (code) Pure Copper, Iron, Gold, Iridium and Radioactive Ore: at Artificer 2 or more, about 15% of ore dropped by broken nodes becomes Pure. Pure Radioactive needs the Dangerous Mines or a radioactive-node source.
- **SNS-33** (data, `S:ShopData.json` `LMArmory`) **Ten potions: buy them.** The armory (12:00-20:00, after Roslin.6) sells one of each per day at 2,500g, 25,000g for all. Alchemy is the cheap route after Dandelion.6: research each recipe, then 6 to 20 essences plus Solar and Void Essence.
- **SNS-34** (data, `GingerFermenter.json`) Ten ginger beers: Old-Fashioned Fermenter, 1 fruit + 1 **Ginger**, 2,250 minutes (about 1.5 days). Fruits: Orange, Blueberry, Pineapple, Rhubarb, Strawberry, Peach, Ancient Fruit, and the S&S Elderberry, Appleberry, Huckleberry.
- **SNS-35** (data, `S:Dungeon.json`) Stygium-tainted forage (Mushrooms A to D, Crocus, Corn, Grasses): Deep Dark floors only. The Tainted Mushroom Tree (3 of each mushroom per seed) then gives all four when chopped.
- **SNS-36** (data) Stygium Ore: Deep Dark nodes (1 to 3), big rocks (1 to 5), rare monsters; other monsters 3 to 5%. Bar: 5 ore, 720 minutes in a furnace; heavy furnace 25 ore for 5 to 6. Sale: ore 500g, bar 5,000g, Heart 2,500g.

## 7. Fish (6)

- **SNS-37** (data, `M:Fish`, `M:Locations EastScarp_DruidGrove`, `EastScarp_DruidTower`) All day, all in the **Druid's Grove** (after Hector.16; the Pocket Dimension spell also has them), except Goldie.

| Fish | Season | Weather | Difficulty | Level |
|---|---|---|---|---|
| Salmon of Knowledge | Spring, Summer | any | 50 | 3 |
| Fastitocalon | all | any | 45 | 2 |
| Pallid Sailfin | Spring, Winter | sun | 40 | 2 |
| Giant Dragonfish | Fall, Winter | rain | 45 | 2 |
| Five-Lined Constellation Fish | Summer, Fall | sun | 25 | 1 |
| Goldie | all | any | **95** | 5 |

  Goldie is in the **Druid Tower** pond, open from Hector.1. Giant Dragonfish: base winter has no rain, so plan it for Fall or use a Rain Totem.

# East Scarp

## 8. Areas

A walk test on the map files (all maps below) checked which warps can be reached on foot.

- **ESC-01** (data) Open from Day 1: the village, Fairy Pool, Hidden Cave, Deep Mountains, Mount Evermore, Meadow Farm path, Lore's Cove, UnderScarp and the Sea Cave.

| Area | Way in | Gate or danger |
|---|---|---|
| Lore's Cove | ES west edge, rows 100 to 102, and row 136; or Beach (103,4) | None. Keanu's house 9:00-22:00 |
| Meadow Farm | ES north edge, columns 73 to 75 | None |
| Deep Mountains | Through the Meadow Farm path; or the Adventurer's Summit (Expanded) | None. Minecart stop after the boiler room |
| Mount Evermore | North edge of Deep Mountains | None |
| Fairy Pool | ES east edge, row 19 | None |
| Hidden (secret) Cave | Doorway in the Fairy Pool (23,17) | None; scenery and fish only |
| Cherry Orchard | From the **Fairy Pool's south edge** | Slimes 6:00-18:00, up to 6 at once |
| UnderScarp ("deep dark" cave) | ES beach-side cave (44,84) | Rock crabs, golems, bats; from Combat 6 to 8 also frost and lava bats and a 300 HP bat. 12 at once |
| Sea Cave | Through UnderScarp, east side (47,59) | Same monsters on the way |
| Beach at night | | Rock and Lava Crabs from 18:00 |

- **ESC-02** (data, `EC:Patches/Orchard_NoBridge.tmx`) The orchard's front gate from ES (row 47 to 49) stops at a broken bridge. The rest is still reachable from the Fairy Pool side, so the bridge is only a shortcut. Repair: Rosa's 3-heart scene (ES, 10:00-16:00, sun, not Tue/Wed/Fri, event 57874002), next-day order: 200 Wood, 20 Hardwood in the box at the orchard gate.
- **ESC-03** (data, `EN:Rosa.json`) Smuggler's Den: only by the trapdoor in the Orchard House. Chain: Rosa 3 hearts (57874002); Rosa 6 hearts at the Inn a week later (57874004); Rosa 8 hearts at the museum, 10:00-16:00, sun, a week later (57874008); orchard 8:00-17:00 next day or after (57874009); Orchard House **carrying Oil** (57874010). Inside: up to 20 slimes, a one-time Vintage Ruby Ring, and Red Herring to catch. Taking the ring to Rosa at the Inn (57874012) opens the den's doors to the Mines, Farm Cave, UnderScarp, Sea Cave and shack. Nothing on the 100% list needs the den.
- **ESC-04** (data) The pirate ship and reef maps are used only inside scenes (57871300 on days the ship is in: Spring 23, Summer 10, 27, 28). They cannot be explored.
- **ESC-05** (data) The S&S dungeon door is inside UnderScarp (SNS-14).
- **ESC-06** (data) Meadow shed: Eyvinder 7 hearts, Meadow Farm 10:00-18:00, rain, starts an order for 500 Wood, 200 Stone, 20 Clay. Community greenhouse: Jessie 8 and Ethan 8 hearts, Crossing, sun, starts an order including 100 seeds, 50 Clay, 25 Refined Quartz.

## 9. Shops

- **ESC-07** (data, `EC:Data/Shops.json`, `EN:Characters/schedules/Jessie.json`) **Jessie's seeds: Wednesday and Friday, 11:00-14:00, at the ES stall (23,50).** She must be standing at the stall, so it is **closed when it rains** and on festival days. She keeps the stall in winter too.

| Seed | Price | Sold in | Grows in | Days |
|---|---|---|---|---|
| Biteback Melon | 140 | Spring | Spring | 9, 3 |
| Fire Pepper | 350 | Spring | Spring | 10, 7 |
| Yoho Fruit | 40 | Spring, Summer | same | 5 |
| ButterTuff | 80 | Spring, Summer | same | 6 |
| Puckerwort | 40 | Summer | Summer | 5 |
| Zinfazu | 400 | Summer | Summer | 10 |
| Cuccaroot | 60 | Fall | Fall | 8 |
| Fairy Cap | 120 | Fall | Fall | 8 |
| Chocofruit | 100 | Fall, Winter | same | 6, 4 |
| Paneeki | 200 | Fall, Winter | same | 7 |
| Frost Berry | 150 | Winter | Winter, **outdoors only** | 7, 4, 3 each |
| Deep Cave Fruit | 200 | all year | any season, **indoors but not the greenhouse** | 15 |

  Prices are twice the item value, the game's rule when a shop sets none (unclear only if a price setting changes it). Also Poppy and Rhubarb Seeds 60g, Garlic Seeds 40g from Year 2.
- **ESC-08** (data) **Buttonberry**: Jessie's summer stock lists the **fruit itself**, about 100g, not the seeds. Ship and cook the bought fruit. For seeds, put one in a Seed Maker (grows in Summer, 8 days, then 3).
- **ESC-09** (data) Aideen's flowers: same stall, 11:00-14:00, **Monday, Tuesday, Thursday**, and the 2nd and 16th; works unattended. **Cave Flower Seeds 50g all year**: 11 days, Fall or Winter, same indoor rule as Deep Cave Fruit. Bird of Paradise after her flower order; Azure Chrysanthemum and Serruria after Eyvinder's 9-heart town scene.
- **ESC-10** (data, tile action in `EastScarpeInn.tmx`) ES Inn 10:00-18:00: Warp Totem: East Scarp recipe 1,250g, Glass Tile recipe 750g, the totem itself 250g, baked goods. Rosa's beach stall also 10:00-18:00. Lexi trades sea finds for Strawberries and Melons after her 4-heart scene (Saturday).
- **ESC-11** (data) Special sources:

| Item | Source |
|---|---|
| Giggle Ficus Seed | **Artifact spots**: Fairy Pool Fall and Winter 50%; Orchard Fall and Winter 20%, Spring and Summer 10%. Not sold. Grows Fall and Winter, 8 days. Get two or more: one to ship, one for the smoothie |
| Frostberry Tea | 5 Frost Berries in a Keg, 180 minutes |
| Blue Jay Feather | ES ground, Spring and Fall, 1 to 3 a day |
| Pelican Feather | ES ground, Spring and Fall, 0 to 3 a day |
| Emperor Duck Feather | ES ground, Spring and Fall, 0 to 1 a day, **only after** Eloise 57870002: 2 hearts, ES 10:00-16:00, sun, not winter, not Tue/Wed/Fri |
| Seasonal seeds, free | UnderScarp crates and dig spots, that season's Biteback, Puckerwort, Cuccaroot or Frost Berry |
| Deep Sea Glass (Glass Tile) | ES beach, all year |

## 10. Recipes and fish

- **ESC-12** (data, `M:CookingRecipes`, `M:mail <Name>Cooking`) Letters at these hearts:

| Dish | Friend | Dish | Friend |
|---|---|---|---|
| Soothing Cure | Jessie 3 | Bitter Melon Curry | Beatrice 7 |
| Giggle Smoothie | Jasper 3 | Fairy Cap Ambrosia | Jade 7 |
| Hot Choco | Michael 5 | Choco Bun | Juliet 7 |
| Buttonberry Cake | Edith 5 | Frosty Bliss Balls | Tori 7 |
| Cheesy Jelly Toast | Eloise 7 | Rosa's Baklava | Rosa 7 |
| Candied Cuccaroot | Jacob 7 | **Zinfazu Ice Cream** | **Josephine 7** |
| Puckerwort Smoothie | Jessie 7 | **Yoho Hash** | **Corwin 7** |

- **ESC-13** (data) **Two of these need people outside the 17.** Josephine arrives on Summer 28 (farm scene, sun not required). Corwin arrives after Beatrice 2 and Eloise 2 hearts (57871301, ES 12:00-16:00, sun, not Tue/Wed/Fri), then ES 8:00-12:00, sun (57871500). Josephine can leave town only through scenes that start at her 10 hearts, so her recipe comes first. Loved: Josephine Jelly, Honey, Wine; Corwin Pale Ale, Purple Mushroom.
- **ESC-14** (data) Rosa's Spanakopita: Rosa 10 hearts **and** Juliet's 4-heart scene (86571101, Town, 16:00-18:00, sun, not Sat/Sun); letter in Spring to Fall; then ES 16:00-19:00, sun, not winter (57874015). Ingredients: Kale, Goat Cheese, Flour, 2 Spring Onion.
- **ESC-15** (data) Crafts: Warp Totem and Glass Tile from the Inn. **Bouquet**: Aideen 4 hearts, letter and quest; carry a **Sweet Pea, Tulip and Blue Jazz** into her house (57871006). Tulip and Blue Jazz are Spring, Sweet Pea Summer: keep one of each. Aideen's stall sells all three in season.
- **ESC-16** (data, `M:Fish`, `M:Locations`) Fish, 10:

| Fish | Where | When | Difficulty |
|---|---|---|---|
| Golden Trout | Deep Mountains | Spring to Fall, 6:00-12:00 | 80 |
| Kokanee Salmon | Deep Mountains | Spring to Fall, 11:00-20:00 | 75 |
| King Carp | Deep Mountains, **south end** (row 50 down), 3 tiles out | Spring to Fall, 10:00-18:00, **Fishing 8** | 90 |
| Fairy Betta | Orchard (from Fairy Pool); later Underforge | Spring to Fall, 6:00-20:00 | 75 |
| Obsidian Maw | Fairy Pool | any season, **rain**, 12:00-24:00 | 80 |
| Slime Barbel | Fairy Pool | any season, sun, 16:00-24:00 | 80 |
| Sunset Nudibranch | ES sea, Sea Cave | **Fall**, 10:00-18:00 | 85 |
| Ornate / Sea Bunny / Cerulean Nudibranch | Crab pot in the ES tide pools (rows 85 to 110), 5% each | any season | - |

- **ESC-17** (unclear) The three crab-pot nudibranchs are also on the ES rod list by season (Ornate Spring, Sea Bunny Summer, Cerulean Winter). Whether the rod really gives crab-pot species was not settled. Use several pots in the tide pools and treat the rod as a bonus.

## 11. Villagers not open on Day 1

- **ESC-18** (data, `M:Characters`) Of the 17, fifteen have no unlock condition. Dale, Keanu and Jade show as unknown until spoken to. Two are hidden:

| Villager | Unlock |
|---|---|
| **Eyvinder** | ES, 23:50-2:00, not winter, after about 22 days played (57877000); wait 2 days; ES 7:00-16:00, sun (57877001). His cave in Deep Mountains (110,12) then opens. See the first scene before Winter 1 or wait for Spring |
| **Leximonster** | In the Sea Cave from 7:00. Walk there through UnderScarp; no scene is required |

- **ESC-19** (data) Tori spends 10:00-12:00 and 14:00-17:00 in a basement that opens only at her 4-heart scene. Meet her outside 8:00-10:00 or 12:00-14:00, or at home (9:00-21:00).
- **ESC-20** (data) No permanent loss was found among the 17 or in ES items. Scenes and orders wait. Jasper goes away for about 10 days after his 6-heart farm scene and later returns.

# Open points

- `DandelionShieldPower` (SNS-11); rod-caught nudibranchs (ESC-17); the debuffs on the boss's shots.
- Whether part 1 of the boss can be retried the same day after a loss.
- The Sea Cave also has a swimming door on the east beach (ES 78,115); the walk test could not confirm a route to it. The UnderScarp way works.
- UnderScarp has a second exit at (21,15) that comes out at ES (35,38); no way in from ES was found there.
