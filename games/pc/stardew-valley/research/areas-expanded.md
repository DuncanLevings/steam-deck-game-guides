# Stardew Valley Expanded: areas, people and special sources (EXP)

Expanded 1.15.11, Community Center route, Standard farm. Read from the mod's own files; nothing was run in the game. Morris counts only on the Joja route (MODV-03), so Joja content is listed only where it could mislead.

**How to read evidence.** File names are under `[CP] Stardew Valley Expanded/code/`; `ev N` is the event ID, and its conditions are in that file's event key. "Map X (a,b)" is a warp or action tile in the mod's map X. "Merged" is `source-notes/data/merged.json`. "FTM" is `[FTM] .../content.json`. Marks: **data** (stated in a file), **code** (needs the game's or mod's rule to read it), **unclear**.
**Earliest dates** marked "est." are my estimates from the gates, not data. "Day N" counts days played: `j 30` = Summer 3 Y1, `j 90` = Winter 7 Y1, `j 138` = Spring 27 Y2.

## 1. Areas

### Open from the start

| ID | Area | Walk there | Gate | Evidence |
|---|---|---|---|---|
| EXP-01 | Shearwater Bridge | East edge of Town, rows 72 to 76 | None | data: maps Town, ShearwaterBridge |
| EXP-02 | Blue Moon Vineyard | East edge of Cindersap Forest (rows 72 to 74), west edge of the Beach, or south edge of Town (columns 49 to 51) | None. Sophia's door 8:00 to 21:00 | data: map BlueMoonVineyard |
| EXP-03 | Garden | Town (115,92 to 95), or the south side of Shearwater Bridge | Outer part none. Inner part: ev 1011124, enter Town in Year 2+, sunny, 6:00 to 18:00 | data: map Garden, `GardenUnlocked.tbin` patch |
| EXP-04 | Adventurer Summit | North edge of the Mountain, columns 78 to 80. **The Mines entrance (19,14) and Adventurer's Guild (32,21) are here** | Landslide until day 5, as in the base game. A ladder and small bridge to the Railroad appear after ev 1000077 (farm, day 31+) | data: maps Mountain, AdventurerSummit; `MapPatches.json` |
| EXP-05 | Forest West | West edge of Cindersap Forest, rows 76 onward, or south edge of the Secret Woods (47 to 49,71) | None from Cindersap; steel axe through the woods | data: `MapPatches.json` warp added to `Maps/Forest` |
| EXP-06 | Grandpa's Shed (ruin) | Bus Stop (17,25) | Visible early; repair is EXP-70 | data: map GrandpasShedOutside |

### Mid game

| ID | Area | How it opens | Earliest | Evidence |
|---|---|---|---|---|
| EXP-07 | Junimo Woods | A magic warp appears at Cindersap (19,110) after the Community Center ceremony, ev 191393 | The day after the center | data: `EnchantedGrove.json`, `JunimoWoodsUnlocked` |
| EXP-08 | Aurora Vineyard | A derelict house in Forest West (58,17). You can walk in on day 1; it does nothing until EXP-20 | Quest from day 139 | data: map ForestWest; `SpecialOrder.json` |
| EXP-09 | Sprite Spring | Path in Forest West opens once you return the Magic Ink to the Wizard (ev 418172) | Est. Winter Y1 to Spring Y2 | data: `Other.json` ev 1091881, 1111200 |
| EXP-10 | Forbidden Maze (the marsh) | You always cross it between the Witch's cave and the Witch's Swamp, so it opens with the base Dark Talisman quest. Cave (4,5) → maze (39,147); maze (141,10) → swamp | Est. Winter Y1 | data: maps WitchWarpCave, ForbiddenMaze |
| EXP-11 | Grampleton Suburbs | Needs the center done and Sophia's 8-heart scene (ev 8185295), then enter Town for ev 3691371, then the farm for ev 3691372. Ride the kiosk at Railroad (38 to 39,40). Scarlett's house is at (36,16) | Est. Winter Y1 | data: `Scarlett.json` |
| EXP-12 | SVE Summit | Railroad north edge (48,0), after the boulder order (EXP-60) | Est. Fall Y1 | data: `MapPatches.json`, order Clint2 |
| EXP-13 | Henchman's backyard | North edge of the maze (115 to 116,-1). Opens after his 8-heart scene, on the farm 22:00 to 26:00 | Est. Year 2 | data: `Henchman.json` |

### Late game

| ID | Area | How it opens | Evidence |
|---|---|---|---|
| EXP-14 | Highlands | Lance and Marlon chain, EXP-19. Boat at Adventurer Summit (53,30) | data: `Lance.json`, `AdventurerSummitHighlandsPatch` |
| EXP-15 | Highlands Cavern, Diamond Cavern | Doors in the Highlands at (49 to 50,36) and (30,26). No lock on either, only monsters. The prison is off the cavern's east side (135,0) | data: map Highlands |
| EXP-16 | Enchanted Grove, then Castle Village Outpost, Crimson Badlands, Iridium Quarry and Treasure Cave (this is all of Galdora you can visit) | EXP-21. Grove (40,10) → outpost → Desert Railway (24,35) → badlands (9,16). Quarry is the badlands' west edge (rows 79 to 81), Treasure Cave is (7,134). No locks after the outpost | data: `EnchantedGrove.json`, maps |
| EXP-17 | Fable Reef | Lance 8 hearts, the island farmhouse, and his crops order done: enter Ginger Island West for ev 65360191, then the farm for ev 65360192. A warp appears in the Wizard's basement (14,18). At 10 hearts (ev 65360194, island sunny) a second path opens on Island West | data: `Lance.json` |
| EXP-18 | Morris property, Joja Emporium | **Joja route only** | data: `Morris.json`, ev 5553210 |

- **EXP-19** (data `Lance.json`, `MarlonFay.json`, SpecialOrders) **Highlands chain**, one scene or order at a time:
  1. Reach the top of the volcano (Caldera): ev 6951319. Lance now exists.
  2. Farm, sunny, 6:00 to 10:00, one free slot: ev 6951321.
  3. Farm, 6:00 to 11:00: ev 65360182. Needs step 2 and Lance at 2+ hearts, **or** the Galaxy Sword, Skull Key and movie theater.
  4. Guild: Marlon's order, 100 Void Essence, 80 Solar Essence, 50 Slime, 40 Bat Wing, 30 Bug Meat.
  5. Farm (65360184), then Adventurer Summit (65360185), then the boat. First landing gives ev 65360186.
  6. Lance's order: one each of Monster Mushroom, Slime Berry, Monster Fruit, Void Root. Seeds in EXP-40. This also gates Fable Reef.
- Earliest for the Highlands: Ginger Island, so after the center and Willy's boat. Est. Winter Y1 for a fast save, Spring Y2 normally. **Slime Berry grows in spring, Monster Fruit in summer, Monster Mushroom in fall, Void Root in winter** (merged Crops), so without a greenhouse or island farm step 6 takes a year.
- **EXP-20** (data `SpecialOrder.json`) **Aurora Vineyard chain:** ceremony 191393 plus a first visit to the Junimo Woods (ev 1000037) plus day 139 → farmhouse ev 77759254 → vineyard ev 77759294 → Cindersap Forest ev 7775926 → order: **200 Starfruit** in the plaque at (20,7) → farmhouse ev 7775925 → vineyard ev 7775927, where you meet Apples. No money is needed. The 5,000,000g deed belongs to the Joja route.
- **EXP-21** (data `Magnus.json`, `EnchantedGrove.json`) **Galdora chain:**
  1. Farm, 6:00 to 9:00, not a festival or wedding day: ev 908070. Needs the Galaxy Sword, the boulder removed (8050109), the Caldera scene (6951319), and ev 7502582 (guild, day 91+, after 1000034).
  2. Wizard's house (908071), then Backwoods (908072). The Grove opens from the Backwoods' north side and you learn Warp Magic.
  3. Five portal scenes: guild (908073), farmhouse (908074), Aurora Vineyard (908075, needs Apples), Sprite Spring (908076), Junimo Woods (908077).
  4. Farm after ev 1337098 (enter the guild with the Galaxy Sword): ev 908078 opens the outpost. First outpost entry gives ev 908079, which opens its shops.
  - Fallback in the files: Year 3+, day 28, with 908072 seen.
  - The Apples step sets the pace: not before late Spring Y2, plus 200 Starfruit. Est. Summer Y2 or later.
- **EXP-22** (data, map patches) Outpost shops by day of month: Isaac 1, 8, 12, 19, 24. Alesia 3, 4, 13, 21, 23, 25. Camilla 7, 22, 28.
- **EXP-23** (data FTM) Danger: the Pepper Rex on the Highlands peak, near (47,12), 13,000 HP / 135 damage. Highlands Cavern shadow monsters 300 to 400 HP / 45 to 60. Badlands scorpions 80 HP but 100 damage. Maze golems 220 HP / 33, maze Pepper Rex 1,000 HP / 120.
- **EXP-24** (data) `Custom_TreasureCave` (10,7) trades one Prismatic Shard for a Galaxy Slingshot. First entry gives ev 1925178, which EXP-25 needs.

## 2. The legendary monsters (ev 1337930)

- **EXP-25** (data `MarlonFay.json`) First ev 1337932 on the farm, any time, once **all four** are seen: 1925178 (Treasure Cave), 55134263 (Highlands dwarf freed), 1337731 (Henchman's house repaired), 1004200 (Railroad council: bottom of the Mines reached, Marlon 4 hearts; rain any time, or sun 6:00 to 18:00). Then enter the guild **23:00 to 26:00** for ev 1337930. From the next morning one of each appears daily at 6:00.

| Monster | Where | HP | Damage | Drops of note |
|---|---|---|---|---|
| Purple Mushroom Crab | Anywhere in the Forbidden Maze | 6,000 | 60 | Mega Purple Mushroom, Life Elixir, Gold Carrot Seeds |
| Diamond Sand Scorpion | Crimson Badlands, in the scorpion dens: near (165,113), (173,148), (179,68), (194,32), (221,46), (137,131), (146,85) | 12,000 | 100 | Magic Lamp, Galdoran Gem, Ornate Treasure Chest |
| Gold Slime | Highlands | 10,000 | 80 | Gold Slime Egg, several slime eggs |

- **EXP-26** (data FTM; code for the reading) All three ignore stuns and have 25 dodge. No spawn rule stops after a kill, so a missed drop can be tried again next day. The drop lists carry no percentage; whether each kill gives every item is **unclear**.
- **EXP-27** (data) Marlon then runs order LegendaryTrio: hand him one of each trophy item (Mega Purple Mushroom, Magic Lamp, Gold Slime Egg). **Ship one of each first or farm a second:** all three are shipping-collection items.
- **EXP-28** (**unclear**) These stats are set per spawn, so Stronger Monsters probably does not raise them. Not confirmed.

## 3. Villagers

Scored villagers, with the condition from merged `Characters` plus event files.

| ID | Villager | Where and when | Gate |
|---|---|---|---|
| EXP-29 | Olivia, Victor | Jenkins House, Town (59,51), 9:00 to 22:00 | None |
| EXP-30 | Sophia | Blue Moon Vineyard | None |
| EXP-31 | Andy | House in Cindersap (62,66), 8:00 to 22:00 | None |
| EXP-32 | Claire, Martin | JojaMart; after the center closes it, the movie theater | None. Between center and theater Claire is out of work |
| EXP-33 | Marlon (`MarlonFay`) | Adventurer's Guild | Guild open. Story starts with ev 1000034: member, day 11+ |
| EXP-34 | Susan | Emerald Farm, Railroad (38,50), 7:00 to 21:00 | Ev 1000077: farm, day 31+ |
| EXP-35 | Gunther (`GuntherSilvian`) | Museum | **60 donations**, then ev 103042015 next morning, farm 6:00 to 7:00 (it replaces the Rusty Key scene) |
| EXP-36 | Scarlett | Grampleton, visits Town | EXP-11 |
| EXP-37a | Lance | Appears after the Caldera scene | Ev 6951319 |
| EXP-37b | Apples | Aurora Vineyard | EXP-20 |
| EXP-37c | Henchman (Expanded's own) | His house in the maze (116,9) | EXP-62 |
| EXP-37d | Morgan | Wizard's house | **Year 3**, not Monday or Tuesday. Chain in EXP-38 |

- The Wizard is the base villager with extra scenes. **Not giftable** (data, `CanSocialize` false): Peaches, Highlands dwarf, Hank, Treyvon, Brianna, Isaac, Alesia, Camilla, Jadu, Jolyne, base Marlon and base Gunther.
- **EXP-38** (data `Mail.json`, `Magnus.json`, `Morgan.json`) **Morgan chain:** basement scene 1000035 → Wizard 4 hearts → letter → Wizard's house ev 1724095 → farm ev 5978924 in Year 3. The basement scene plays only in Year 1, but a trigger marks it as seen from Year 2, or after the Magic Ink quest, so **Morgan cannot be lost**. Only the scene can.
- **EXP-39** (data) **Nothing found permanently removes a villager.** What can be lost:

| What | Detail |
|---|---|
| Year 1-only scenes | Andy 5000000 (Spring, half a heart, Cindersap 7:00 to 17:00, sunny, day 4+) and its follow-up 1111101; Sophia 8185290 (Spring or Summer, 50 points, vineyard 6:00 to 15:00, sunny); Claire 3219870 (Spring or Summer, 50 points, JojaMart); Wizard 1000035; Leah 1000010 (Spring 21 to 28); Lewis 1001234 and 1000036 (Spring 25 to 28). No later unlock depends on them |
| Short-window scene | Claire 3219890: Town, sunny, 8:00 to 15:00, 1 heart, only between finishing the center and building the theater |
| Joja-only scenes | Everything with Morris |
| Friendship losses | Sophia 8185294: "get over this soon" -750. Olivia 8982805: calling it off -750. Victor 2000003: telling him to listen to his mother -1,250. Apples 7776003: refusing to play -125. Dating both Victor and Olivia -1,250 each |
| One-way choice | Ev 7776011 (after 908075 and 7776010): refurbish the vineyard, which adds a cellar and farmable ground in Forest West, or leave it as Apples' home. Refurbishing moves Apples to the Junimo Woods, still reachable. Do it only after his 10-heart scenes |
| Peace with the shadow people | Ev 1090508, EXP-66: ends the normal Void Seed drops |

## 4. Special sources

- **EXP-40** Seeds. Data: `ftmitems.json`, merged Crops.

| Seed | Source | Season and crop |
|---|---|---|
| Ancient Fern | Secret Woods, hoe 1 to 2 buried spots on days 1, 3, 6, 10, 15, 24, 28 | Summer, 12 days, Ancient Fiber |
| Shrub | Same, days 2, 4, 8, 12, 14, 17, 21, 26 | Spring and summer, 13 days then every 4, Salal Berry |
| Stalk | Highlands ruins area, golem of 525 HP / 45 damage | Summer, 25 days, Monster Fruit |
| Fungus | Same area, Dust Spirit of 250 HP / 40 damage | Fall, 13 days, Monster Mushroom |
| Slime | Same area, slime of 350 HP / 30 damage. After ev 55134263 more Highlands slimes drop it | Spring, 13 days then every 4, Slime Berry |
| Void | Highlands Cavern, shadow monsters of 300 to 400 HP, 15 to 35 a day | Winter, 8 days, Void Root |

  None is sold in a shop.
- **EXP-41** (data `WildTrees.json`, map files) **Tap for these; the shop is a backup.** Fir Wax: tapper on a Fir Tree, 11 days. Birch Water: tapper on a Birch Tree, 3 days. Both trees stand on day 1 in Cindersap Forest (about 38 fir, 21 birch) and Town. Firs also grow at the Mountain, Railroad, Backwoods and Forest West (about 146). Seeds are Fir Cones and Birch Seeds.
- **EXP-42** (data `Bear.json`, Shops) **Bear shop**, Forest West near (10,4). Opens after ev 2120303: Secret Note 23, then Maple Syrup in the Secret Woods, 6:00 to 19:00. Fir Wax 2,000g (3), Birch Water 1,000g (3), and recipes for Baked Berry Oatmeal 12,500g and Flower Cookie 8,750g.
- **EXP-43** (data `FarmAnimals.json`, `Buildings`, Machines) Animal goods. Animal prices are the file value doubled, as the base game does (chicken 400 in the file, 800 at Marnie's): **code**.

| Good | Animal | Building | Price | Output |
|---|---|---|---|---|
| Goose Egg | Goose, 7 days to mature | Premium Coop | 12,000g | Every 2 days, collect in the coop |
| Golden Goose Egg | Goose | same | | 1% of the time. Keep several geese |
| Goose Mayonnaise | Goose Egg in the Mayonnaise Machine | | | 3 hours |
| Camel Wool | Camel | Premium Barn | 24,000g | Every 2 days |
| Yarn | Camel Wool in a Yarn Spooler (EXP-52) | | | 2 hours |
| Honey Jar | Bear | Premium Barn | 28,000g | Overnight. Marnie sells bears only after ev 8402751 |

- **EXP-44** (data `Buildings`) From Robin, base costs: **Premium Coop** 200,000g, 20 Fir Wax, 125 Hardwood, 600 Stone, needs a Deluxe Coop. **Premium Barn** 250,000g, 30 Fir Wax, 200 Hardwood, 950 Stone, needs a Deluxe Barn. Both take 4 days and are separate buildings, not upgrades. **Start tapping firs in Year 1: that is 50 wax, and one tap gives one every 11 days.**
- **EXP-45** (data `Other.json`) Ev 8402751: enter Cindersap, 6:00 to 17:00, with the center done, the bear met (2120303) and **5,000,000g earned in total**.
- **EXP-46** (data) **Butter:** Cornucopia Artisan Machines removes Expanded's churner and butter and swaps in its own (MODF-03). Ignore the Butter Churner recipe. The six Expanded dishes that use butter take Cornucopia's. The Artisan bundle still lists Expanded butter but needs only 8 of 12, so choose others.
- **EXP-47** (data maps, Shops) **Red Junimo shop**, Junimo Woods (39,97), open as soon as you can enter the woods (EXP-07); no hours or condition found. One each of 29 museum items: every item in Jace's list of artifacts. Useful: Dwarf Scroll I to IV 4,000 to 20,000g, Dinosaur Egg 40,000g, Golden Mask and Golden Relic 50,000g, Ancient Drum 10,000g, plus Expanded's Fossilized Apple 4,000g, Rusty Shield 6,000g, Faded Button 3,000g, Boomerang 5,000g, Old Coin 2,500g, Amber 10,000g, Stone of Yoba 60,000g.
- Nearby: Yellow (38,93) seeds, Grey (43,94) gems and a Prismatic Shard for 100,000g, Blue (46,98) fish including the base legendaries, Purple (22,102) fertilizer.
- **EXP-48** (data) **Jace's shop is in the Joja Emporium, so it never opens on this route.** The Red Junimo sells the same artifacts and the Grey Junimo most of the gems. Only seven base minerals are Jace's alone: Ocean Stone, Tigerseye, Opal, Marble, Kyanite, Lunarite, Petrified Slime. Those come from geodes.

## 5. Recipes and powers

**EXP-49** (data: CookingRecipes, Shops) **Cooking, 26:**

| Recipe | Source |
|---|---|
| Fish Dumpling | Olivia 3 hearts, letter |
| Ramen | Victor 3 |
| Baked Potato | Gunther 3 |
| Grilled Cheese Sandwich | Martin 3 |
| Pineapple Custard Crepe | Lance 3 |
| Nectarine Fruit Bread | Claire 3 |
| Glazed Pear | Morgan 3 (Year 3) |
| Stuffed Persimmon | Andy 3 |
| Cheese Charcuterie | Scarlett 3 |
| Gingerbread Man | Susan 3, letter in **winter only** |
| Frog Legs, Mushroom Berry Rice | Guild shop, 2,000g and 1,500g |
| Big Bark Burger, Mixed Berry Pie, Glazed Butterfish, Candy | Saloon, 3,000g, 5,000g, 6,000g, 10,000g |
| Seaweed Salad | Willy, 1,250g |
| Birch Syrup | Pierre, 2,500g |
| Vegan Cone | Sandy, 3,000g |
| Void Salmon Sushi | Krobus, 5,000g |
| Void Delight | Krobus, 5,000g, at Krobus 10 hearts |
| Baked Berry Oatmeal, Flower Cookie | Bear shop (EXP-42) |
| Ice Cream Sundae | **Luau**, Pierre's stall, 2,000g |
| Prismatic Pop | **Stardew Valley Fair**, 3,000 star tokens, **Year 2+** |
| Chocolate Truffle Bar | **Festival of Ice**, travelling merchant, 12,000g |

**EXP-50** (data) The last three are sold one day a year. Missing one costs a full year.

**Crafting, 12** (data: CraftingRecipes):

| ID | Recipe | Source |
|---|---|---|
| EXP-51a | Seed Cookie | Foraging 3 |
| EXP-51b | Hedge Fence | Farming 6 |
| EXP-51c | Armor Elixir | Combat 7; Void Souls |
| EXP-51d | Haste Elixir | Combat 8; Void Souls |
| EXP-51e | Hero Elixir, Bombardier Elixir | Combat 9; Void Souls and Void Pebbles |
| EXP-51f | Sun Totem, Wind Totem | Foraging 9 |
| EXP-52 | Yarn Spooler | Farming 9; 25 Hardwood, Battery Pack, Fir Wax, Pine Tar |
| EXP-51g | Butter Churner | Removed, EXP-46 |
| EXP-51h | Small Hardwood Fence | Robin, 7,000g |
| EXP-51i | Marsh Tonic | Henchman's 4-heart scene |

Void Souls (7 to 14 lie on the ground each day) and Void Pebbles (mummies, skeleton mages, serpents) come from the badlands (EXP-21), so four elixirs wait for Galdora.

**EXP-53** (data `Powers`, event files) **Powers, 8:**

| Power | Source |
|---|---|
| Cheese Mastery | Marnie 8 hearts, Marnie's shed at Cindersap (87,7), 9:00 to 20:00: ev 1000026 |
| Strawberry Mastery | Andy's order after the center: 500 Wood, 75 Hardwood, 500 Stone, 15 Iron Bars; then ev 5404269 and 5407915 |
| Brewing Mastery | Susan's order: 50 Quality Fertilizer, not in winter; then the Railroad, sunny, spring to fall, 6:00 to 17:00: ev 5407917 |
| Craft Mastery | Susan 10 hearts, her house: ev 1000083 |
| Starfruit Mastery | Apples 10 hearts, end of his scene chain: ev 7776009 |
| Animal Mastery | Morgan 10 hearts, Forest West, sunny: ev 5978939. Year 3 |
| Warp Magic | EXP-21 step 2: ev 908072 |
| **Grape Mastery** | **Only while married to Sophia,** 14 hearts, fall: ev 8185299, 8185300 |

## 6. Gated fish

**EXP-54** (data: merged Fish and Locations) Fish in open areas are left out.

| Fish | Where | Gate or limit |
|---|---|---|
| King Salmon | Forest West, spring and summer, 6:00 to 20:00 | Fishing 8. Willy's talk (ev 1054933) is only a hint |
| Butterfish | Shearwater Bridge spring and summer, Forest West summer; sunny | None |
| **Kittyfish** | Shearwater Bridge, fall and winter | Fishing 8, plus ev 69069247: enter Town **in fall** after Willy's farm visit (1054932, Fishing 5) and either 7775926 (EXP-20) or 908079 (EXP-21). Earliest Fall Y2 |
| Gar | Cindersap or Forest West, summer and fall, rain, 6:00 to 20:00 | Fishing 5 |
| Water Grub, Snatcher Worm | Mutant Bug Lair | Base Dark Talisman quest |
| Radioactive Bass | Sewer | Rusty Key, Fishing 10 |
| Swamp Crab, Alligator | Forbidden Maze or Henchman's backyard | EXP-10 |
| Void Eel | Witch's Swamp | EXP-10, Fishing 8 |
| Glowfish (`Goldenfish`), Meteor Carp | Junimo Woods or Sprite Spring | EXP-07 or EXP-09 |
| Clownfish, Seahorse, Sea Sponge, Lunaloo (17:00+), Baby and Shiny Lunaloo, Barred Knifejaw, Blue Tang, Shark, Ocean Sunfish | Ginger Island south, south-east, west | Island. Shiny Lunaloo needs Fishing 8 |
| Highlands Bass, Fiber Goby | Highlands | EXP-19 |
| Gemfish | Highlands Cavern | EXP-19 |
| Diamond Carp | Diamond Cavern | EXP-19 |
| Bonefish, Undeadfish | Crimson Badlands. Isaac (6,000g) and Alesia (4,000g) also sell one | EXP-21, Fishing 5 |
| Torpedo Trout, Daggerfish, Viper Eel, Arrowhead Shark | Fable Reef | EXP-17 |
| **Wolf Snapper** (one catch) | Shearwater Bridge, spring to fall | Fishing 10. Blue Junimo sells one, 40,000g |
| **Turretfish** (one catch) | Fable Reef | Fishing 10. Blue Junimo sells one, 60,000g |

- **EXP-55** (data) **Razor Trout is Joja-only** and is left out of both the fishing and shipping collections. Ignore it.
- **EXP-56** (code) Buying a Wolf Snapper or Turretfish does not count as a catch. After the single catch, buy or keep one for shipping, since both are shipping items.

## 7. Orders and quests that unlock something

Expanded puts these in the journal after a scene and gives them no time limit (code: `AddSpecialOrdersAfterEvents`, `HarmonyPatch_UntimedSpecialOrders`). Items from merged SpecialOrders.

| ID | Order | Start | Hand in | Unlocks |
|---|---|---|---|---|
| EXP-60 | Clint: boulder | Railroad, 6:00 to 15:00, with the Skull Key (8050107), then the Blacksmith (8050108) | 20 Iridium Ore, 20 Coal | SVE Summit; needed for Galdora |
| EXP-61 | Apples | EXP-20 | 200 Starfruit | Apples; needed for Galdora and the Starfruit power |
| EXP-62 | Henchman's house | After Magic Ink: farmhouse 1105729, then the maze (1337730, 1337729) | 50 Swamp Flower, 12 each of Red Mushroom, Purple Mushroom, Morel, Chanterelle | Henchman; needed for the legendary monsters |
| EXP-63 | Marlon: boat | EXP-19 step 4 | listed there | Highlands |
| EXP-64 | Lance: crops | EXP-19 step 6 | listed there | Fable Reef |
| EXP-65 | Highlands dwarf | Golden Key from the peak's Pepper Rex (13,000 HP), then enter the Highlands holding it (ev 55134261), then the cavern prison (ev 55134259). Both dwarf scenes need the Dwarvish guide. Last, the Highlands again (55134263) | Golden Key | His shop near (115,134); needed for the legendary monsters |
| EXP-66 | Krobus | Krobus 10 hearts, 908079, Lance's crops, not winter | 60 Void Souls | Shadow people turn peaceful |
| EXP-67 | Andy, Susan | EXP-53 | listed there | Strawberry and Brewing powers |
| EXP-68 | Olivia | Not winter | 20 Wine, 10 Cheese, 10 Goat Cheese | 80,000g and a scene |
| EXP-69 | Sophia | Fall | 50 Fairy Seeds, 5 Fairy Stone, 10 Fairy Dust | 35,000g; she sells Iridium Sprinklers at 15,000g |
| EXP-70 | Robin: Grandpa's Shed | Ruin scenes 2554901 to 2554903 | 150 Hardwood, 600 Stone, 50 Iron Bars, 20 Battery Packs | Shed and an extra greenhouse |
| EXP-71 | Marlon: bombs | 1,000 monsters killed (5555295) | 30 Cherry Bomb, 20 Bomb, 10 Mega Bomb | 8,000g and a decoration shop |
| EXP-72 | Legendary trio | EXP-25 | EXP-27 | Closing scene |

**EXP-73** Take-aways for the route:
1. Three jobs start long before they pay: tapping firs (50 wax), growing 200 Starfruit by Spring Y2, and friendship with Sophia (8 hearts).
2. **Before doing Krobus' order, bank Void Seeds**, because Void Root is both Lance's delivery and a shipping item.
3. Year 3 is a hard floor: Morgan arrives then, and with Morgan the Glazed Pear recipe and Animal Mastery.

## Open points

- EXP-26 drop odds, EXP-28 Stronger Monsters on fixed spawns.
- Doubled animal prices (EXP-43) are read from the base rule, not seen in a shop.
- No condition was found on the Highlands Cavern, Diamond Cavern or badlands doors. An absence in the files, not a play test.
