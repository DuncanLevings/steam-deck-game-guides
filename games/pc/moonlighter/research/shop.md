# Shop and town systems

Build: Steam 16760112 (1.15.8). Everything is **decoded** (class and method in brackets, from `data/il`, `data/text`) unless marked **written** or **unclear**. "Prefab" = value read from the game's asset files with `tools/shop-prefab.cjs` (base game) or `tools/dlc-mb.cjs` (DLC bundle). "Version 1" is the starting shop, "version 5" the last base one; the board calls them Shop Level 1-4 for versions 2-5.

## 1. Day and night

| Action | Effect on time |
|---|---|
| Arrive in town from a dungeon, by any exit or death | Half a day passes (`TimeManagerV2.OnTownLoaded`) |
| Choose to retry after death | Half a day passes too, with fresh bed benefits (`DungeonResultsPanel`) |
| Sleep | Half a day passes; allowed by day or night, not while the shop is open (`Bed.SleepInBed`) |
| Close the shop | Becomes night |

- The day number rises only when night turns to morning.
- Day only: opening the shop, Le Retailer, the Hawker, talking the assistant into working, and buying Le Retailer, Hawker or Banker on the board. Blacksmith and witch: no night block found.
- Night only: witch potions cost 5% less (`witchAfternoonGoldModifier` 0.95, `WitchPotionsPanel.CraftItem`). Enchanting and blacksmith get no discount.
- **Shop opening is 4 minutes at every version**, times (1 + 0.1 per Longer Days decoration). The table says 2.5/3/3/3/4, but the check in `ShopManager.OpenShop` is inverted and always takes the last entry. Confirmed in the raw method bytes (`bge.s` on length >= level). No written guide gives a time, so this rests on the code alone.
- Bed level 1/2/3: +50/100/250 absorbing health and 0/1/3 shields, given on waking and also when the shop closes (`GiveWillBedBenefits`).
- Popularity cycles advance on shop close and on every sleep.
- Night dungeon: champion rate and chest odds are the same; Empowering Crystal drops 65% instead of 55%.

## 2. Customers

Mix by weight (prefab, `VisitorGenerator`; ignores the no-duplicates rule):

| Shop version | Ordinary | Heroes | Rich |
|---|---|---|---|
| 1 | 95% | 5% | 0 |
| 2 | 87% | 11% | 2% |
| 3 | 83% | 12% | 5% |
| 4 | 82% | 12% | 6% |
| 5 | as 4, plus a small extra group (weight 0.12 against 1) that is mostly rich | | |

- A customer arrives every 3-8 s, up to 3/5/5/6/8 in the shop at versions 1-5, plus Overcapacity.
- **Ordinary and rich customers never buy equipment. Heroes buy only equipment, and potions count as equipment** (`ConsumableItemMaster : EquipmentItemMaster`). Weapons, armour, amulets and potions need heroes.
- Ordinary customers take the first suitable slot in shelf order; heroes and rich choose at random. Each makes 3-5 stops and buys the whole stack of one slot.
- Ordinary customers and tourists (the first kind of rich customer) try the sale box 40% of the time. Heroes and the later rich ones never do.
- Rich: perfect up to 1.25x, overpriced to 1.30x.
- After 3 "too expensive" looks a customer leaves.
- **Queue patience: 10 s** times Patient Customers. On timeout they walk out and leave 50% of the price (`visitorLeavePenalty`). At the register itself only one unit's price is counted.
- Customers in the queue at closing time are still served.
- Glass cases (`isCool`): version 3 has 2 slots, versions 4 and 5 have 4. An item in one counts one popularity step higher, and shelf thieves skip it.

**Thieves** (`ThiefVisitorMind`, constants)
- None in version 1. Chance 10% per spawn, +1 point per overpriced sale, capped at 20/30/40/40% for versions 2-5. At most 1 at once (2 in version 5).
- Shelf thieves from version 2; register thieves also from version 2. A register thief takes 5-8% of your gold, only while Will is 50+ units from the register.
- Catch: **roll into them** while they carry loot, before they reach the door. You get everything back. A caught-prompt shows when you are close.
- The assistant catches thieves for you on days you run the shop yourself.

**DLC (all need the DLC shop, or version 5 where noted)**
- Bird: version 5 up, 100% chance each opening once the shop is 60% full. It freezes customers and blocks the register and quest desk; roll into it to end it.
- Indecisive: DLC shop only. Stops only at perfect or overpriced items, waits 30 s for you to attend, tips 10%; leaves if you change the price.
- Hagglers: DLC shop only, up to 3 per opening, use the quest desk. Offers use about 6 units of your item (+/-2), one fewer per Golem Statue.

## 3. Shop achievements

v = base value; v is 75% when popularity is low. High popularity or a glass case adds 0.25, a rich customer 0.15, to the 1.10 and 1.15 limits only.

| Achievement | Counts | Price | Fast way |
|---|---|---|---|
| Good Merchant (20) | +1 per completed register sale | 0.9v to 1.1v | Normal play |
| Evil Merchant (20) | +1 per completed register sale | just over 1.1v, up to 1.15v | Cheap single items at 1.13v. Each sale lowers popularity at once, so rotate items |
| Naive Merchant (40) | +1 per completed register sale | under 0.9v | Junk singles at 1 gold |
| Scammer (60) | +1 each time a customer **looks**; no sale | over 1.15v up to 2.0v. **Over 2.0v gives nothing** | Price 3+ slots at 1.6v. Up to 3 per customer, so about 20 customers |
| Distracted Merchant (20) | +1 per customer who **runs out of patience in the queue** | any price they accept | Cheap singles, stand away from the register 10 s. Leaving over price, closing time or theft does not count |

- **A sale counts once however big the stack** (`CashPoint.TryToSellItem`). Use stacks of one.
- Price Scammer slots at 1.6x the normal value. If the item has dropped to low popularity (v is 75%), use 1.3x the normal value: 1.6x would pass the 2.0v limit.
- Written: a TrueAchievements comment (`raw/web-ta-stillbug.txt`) confirms Scammer needs the sad face, not the angry one.

## 4. Shop and board upgrades

| Shop version | Cost | Shelf slots | Glass slots | Chests | Decoration slots (wall + table) | Adds | Unlock |
|---|---|---|---|---|---|---|---|
| 1 | - | 4 | 0 | 1 | 0 | | |
| 2 | 8,000 | 8 | 0 | 2 | 1 + 1 | Decorations, Hawker | Start |
| 3 | 60,000 | 8 | 2 | 3 | 2 + 2 | Quest desk | Golem King |
| 4 | 120,000 | 8 | 4 | 4 | 4 + 4 | Shop assistant | Carnivorous Mutae |
| 5 | 250,000 | 14 | 4 | 5 | 4 + 4 | Biggest shop | Naja |

| Track | Costs | Gives |
|---|---|---|
| Sale box | 2,000 / 20,000 / 70,000 | Pays 25/40/50% of value; whatever is left sells at closing |
| Cash register | 4,000 / 20,000 / 70,000 | Tip +10/20/40% |
| Bed | 4,000 / 20,000 / 70,000 | See section 1 |
| Bed chest | 4,000 / 20,000 / 70,000 | 28 slots to 56/84/112 |
| Blacksmith, witch | 500 each | Open from the start |
| Le Retailer | 5,500 | After reaching Golem Dungeon floor 2 |
| Hawker | 20,000 | After shop version 2 |
| Banker | 70,000 | After the Carnivorous Mutae |

Second and third levels of the four tracks need shop versions 2 and 3.

**Rynoka's Major!: 908,500 gold for everything** (`TownBoardShopPanel`, `TownBoardStaffPanel`).
- The check runs on each purchase. Bought last on the shop tab, it tests Le Retailer but not the bed. Bought last on the town tab, it tests the bed but **not Le Retailer**. Buy everything and either works.
- **Both checks need the shop at exactly version 5.** The DLC worker's 500,000 shop upgrade moves it to 6, so finish the board first. If you don't, no later board purchase can pass the check.
- Moving to version 2 fills its slots with the two starting pots. Later moves leave the slots empty: place decorations again.

## 5. Decorations

Placed only while the shop is closed. Best stat is Generous Customers: it adds straight to the tip, on top of the cash register.

| Decoration | Price | Place | Effect | Needs |
|---|---|---|---|---|
| Two starting pots | owned | W / T | Tip +10% each | |
| Golem Fountain | 2,000 | W | Patience +10% | |
| Golem Banner | 2,000 | W | +1 customer | |
| Golem Books | 2,000 | T | Shop time +10% | |
| Golem Crystals | 2,000 | T | **Tip +20%** | Golem King |
| Forest Flowers | 2,000 | W | Walk speed +20% | |
| Forest Ivy | 2,000 | W | +1 customer | |
| Fruit Bowl | 2,000 | T | **Tip +20%** | |
| Carnivorous Mutae Miniature | 2,000 | T | Thieves -25% | Carnivorous Mutae |
| Desert Cloth | 8,000 | W | Quest deadline +1 day | |
| Lava Fountain | 8,000 | W | Thieves -25% | |
| Lava Clock | 8,000 | T | Shop time +10% | |
| Naja Miniature | 8,000 | T | Luxury | Naja |
| Tech Shelf | 16,000 | W | Patience +10% | |
| Electric Device | 16,000 | W | **Tip +10%** | |
| Shock Valve | 16,000 | T | Walk speed +10% | |
| Energy Flux Miniature | 16,000 | T | Luxury | Energy Flux |

- A culture's tab opens after discovering one non-amulet item from it.
- **Decorative Mind: 112,000 gold, 16 purchases.** It compares the number owned (including both pots) with the number of base decorations (18), after each purchase. DLC decorations raise the first number too. The match must be exact, so buy the 16 before any DLC one.
- DLC set, 60,000 each: Spectral Sconce (W, tip +20%), Dimensional Whole (W, patience), Dimensional Fungus Colony and Monster Skull (T, shop time), Golem Statue (T, hagglers), Forest Wood Figure (T, luxury), Desert Lava Idol (T, deadline +1), Tech Recycled Metal Ball (T, thieves -10%).
- Luxury is weak: it only raises the floor that rich customers' weight can fall to after overpriced sales (`VisitorGenerator`).
- Best tip set: Golem Crystals, Fruit Bowl and the table pot; Electric Device and the wall pot. That is +70%, so with the gold register a sale pays **2.1x the marked price** (2.3x with the Sconce). In version 3 (2 + 2 slots) drop the table pot: +60%.

## 6. Le Retailer

- Stock: every item you have discovered, by culture, with no limit. Never sold: Empowering Crystal, the four jellies, generated items, familiar eggs, broken weapons except Broken Sword, equipment. The last tab holds weapons you lost, and the Broom Spear if you own none (`RivalPanel`).
- Price: 4.5x value x quantity, using the 75% value when popularity is low.
- **Wasteful Merchant counts units and needs 10.** One purchase of ten Teethstone or Vine completes it. The text says "more than 10"; the requirement is 10.

## 7. Blacksmith and witch

**Unlocking:** a recipe shows once you have discovered **one** of its ingredients. A "no ingredients" potion shows when its crafted version does.

**Real price = labour + full value of every ingredient, and the ingredients are used up too** (`Recipe.Init`). Reproduced exactly against the item values in the Steam price guides.

| Tier | Weapon | Armour piece | Enchant weapon, per level | Enchant armour |
|---|---|---|---|---|
| Training / I | 1,000 | 4,000 | 1,000 | 2,000 |
| 2 (Golem) | 4,000 | - | 16,000 | - |
| 3 / II (Forest) | 64,000 | 44,000 | 32,000 | 32,000 |
| 4 / III (Desert) | 256,000 | 96,000 | 64,000 | 64,000 |
| 5 / IV (Tech) | 512,000 | 192,000 | 128,000 | 128,000 |

- One weapon to the top: 837,000. One armour piece: 336,000 (set of three 1,008,000).
- Enchanting: **weapons 3 levels, armour 1**, each 3 Empowering Crystals. Gain per weapon level: 7/24/25/26/31 (bows 5/18/19/20/24). Armour gains 20 on chestplates, 15 on helmets, 5 on boots (Iron Boots I gets 15). Broom Spear: +5 speed for 2,000.
- Crafting the next tier makes a fresh item, so **enchantments are lost**. Enchant only what you will keep a while.
- Crafting and enchanting take materials from the bag and chests.

| Potion | Crafted | Jellies | Bought without jellies | Heals |
|---|---|---|---|---|
| I | 125 | Rich | 400 | 40 |
| II | 800 | Rich + Venom | 2,500 | 75 |
| III | 3,000 | Rich + Fire | 8,000 | 200 |
| IV | 8,000 | Rich + Electric | 16,000 | 500 |
| Hyper | 20,520 | Fire + Electric + Venom | - | Full (written: wiki) |

Take 5% off all of these at night. Always keep jellies.

## 8. Quests

- Start with shop **version 3**: up to 2/4/6 proposals a day at versions 3-5. Each shows up with chance 80%, falling to 10% as total deaths rise. One is guaranteed if you have no active quest.
- Up to 3 active, never two due the same day. Only cultures you have beaten, floors you have visited.
- **Deadline:** 3 days, or 5 for hero gear; +1 per Desert Cloth. The giver returns only on the due day, so **open the shop that morning** with the items in the bag or chests. When that day turns to night the quest fails (`CheckQuestsCompletion`).
- Failing costs no gold; it only removes kill trophies.

| After boss | 10-kill quest | 5 items | Hero gear |
|---|---|---|---|
| None (still offered later) | 6,000 (12,000-18,000 for 5 of a rarer enemy) | 3,000-20,000 | Training weapon 6,000 |
| Golem King | 24,000 | 10,000-35,000 | Tier 2 weapon 15,000 |
| Carnivorous Mutae | 40,000 | 40,000-80,000 | Tier 3 weapon 40,000 |
| Naja | 90,000 | 90,000-110,000 | Tier 5 weapon 100,000 |

- **Take:** every kill quest (trophies are worth nothing else); hero quests for Training (cost 1,000) and tier 2 weapons (cost 4,000); early item quests, which pay about 4x value.
- **Refuse:** hero quests for tier 3 (costs 64,000) and tier 5 weapons (costs 512,000).
- Late item quests pay only 1.4-3.5x value. With full tips a normal sale already pays about 2.3x, so skip AC Adapter, Power Supply, Argon Bottle, Welding Gun, Inflamable Liquid, Resistant Glass and Thermo Magnetic Engine.
- No quest achievement was found.

## 9. Shop assistant

- Comes with shop **version 4**. No hiring fee; she keeps **30%**.
- Talk to her by day and fill her chest. You can't open the shop yourself that day. Collect the gold from her after the next time change.
- Her sales don't lower popularity, and she adds no tips. She is worth it for a day spent in the dungeon; running the shop yourself earns more per item (1.1x value with tips against 0.7x).
- **Unclear:** the code holds a 20,000 guard contract, with placeholder text and no caller found. Treat it as unused.

## 10. Trees and the witch's slime

- **Trees:** +1 per coin **drop**, whatever the number of coins (1-5). 10% chance per hit, one valid hit per 0.95 s per tree. A tree drops **once**, then nothing until the time of day changes or the town reloads (`TreeBehaviour`).
- Rynoka has **3 trees** (scene data), so at most 3 per half-day: about 34 half-days for 100. Average 10 hits a tree. The first drop also gives the one-time achievement.
- Fast way: hit all three every time you are in town from early on. To finish, hit all three, sleep, repeat. A Christmas tree (20-31 December) counts as a fourth.
- Written: an old Xbox report says the first-drop achievement needs the coin picked up. In this build it is counted when the coin drops.
- **Slime:** 42 weapon hits, one per 0.5 s, any weapon or arrow, all in one visit (about 21 s). It is behind the witch's hut.

## 11. Gold and dates

Sale = marked price x (1 + register + tip decorations). So the best early buys are the cash register and tip decorations.

| Stage | Best stacks (base value x stack) |
|---|---|
| Golem | Rune Tool, Blueprints I-III 1,500x5; Golem Chisel 500x5; boss-floor designs and crystal 2,500x5 |
| Forest | Old Bulb, Speed Powder 2,000x5; Forest fruits 1,800x5; Nutritive Water 1,750x5; Fluid Vessel 1,550x5 |
| Desert | Thermo Magnetic Engine 9,200x5; Desert Steel Ingot 7,500x5; Magnetic Tool 6,500x5; Desert Steel Sheet 2,500x10 |
| Tech | AC Adapter 15,550x5; Power Supply 14,550x5; Argon Bottle 12,050x5; Welding Gun 11,650x5; Tesla Coil Engine 5,000x10 |

- An item drops to low popularity after 10 units. Rotate stacks and put the best in glass cases, where the perfect limit is 1.35x at normal popularity.
- **Crafted gear and potions sell for more than they cost.** Value equals the crafting price, so at 1.1x and full tips each returns about 2.3x the gold spent. A tier 5 weapon costs 512,000 on top of the tier 4 weapon and sells for about 1.18 million; counting the whole chain (837,000) the profit is about 345,000. Potion IV costs 8,000 and pays about 18,500. The limit is heroes, only about 1 customer in 8: stock one or two gear or potion slots a day. This is an intended system, computed from the code and not timed in play.
- Le Retailer resale loses money (4.5x against 2.3x at best).
- Banker: settled elsewhere.
- **Seasons** use the real clock: Halloween 24 October-7 November, Christmas 20-31 December (scene data, `SeasonManager`). They change scenery and birds, and add the Christmas tree. No date-locked item or achievement found.
- In-game calendar: 12 months, 336 days, 7-day weeks. Only quests and the banker use it.

## Contradictions with written guides

- Wiki Beginner's guide: first shop upgrade 6,000. This build: 8,000.
- Steam guide 1712327712: Scammer means "upset sixty customers". It is 60 looks, and prices over 2x don't count.
- Same guide: "more than 10" at Le Retailer. It is 10 units.
- Wiki Achievements: Distracted Merchant counts customers who "abandon the shop". Only running out of patience in the queue counts.

## Gaps

- Shop opening time and customers per opening were not timed in play.
- Whether a glass case also protects against register thieves is not relevant (they take gold); robbery of a customer (thief type 1) exists in code, but no such thief is in the base spawn list.
