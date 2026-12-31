# Between Dimensions DLC — decoded

Build 16760112. **D** = decoded (file::method or asset), **W** = written source, **U** = unclear. Code floors are 0-based; floors below are as the player counts them. Class paths are short for `data/il/[Moonlighter.DLC.WandererDungeon.]<Class>.txt`. Difficulty multipliers on enemy health and strength are 1 / 1.25 / 2 (`constants difficultyMod`), read as Normal / Hard / Very Hard from the menu order.

## 1. Unlock, and what appears earlier

**D** WandererDLCController (Enable, OnTownLoadStarted, Bed_OnReturnToGame, LoadDLCContent):
1. Beat the fifth-door final boss (`culturesDefeated & 32`). No day count or date is involved.
2. After the ending, **use the bed once**. That plays the DLC intro in town and sets `hasPlayedDLCIntro`. An already finished save gets a pop-up telling you to do the same.
3. The Wanderer portal, DLC blacksmith/witch recipes and town DLC people load from then on.

**D** Before that, in the four normal dungeons (DungeonGenerator_PostprocessDungeonEvent, no story gate):
- Floors 1 and 2 (never 3) each get one hidden slime-portal room, attached to a random room whose floor has a pit. It is placed on every such floor if a suitable room exists, not rolled. Jump into the pit covered in slime.
- It leads to an "intermediate" dungeon: 4 rooms, 3 of them chest rooms, ending in a miniboss. The exit door after it leads to the **next floor of the same normal dungeon** (NextLevelDoor, HeroMerchant::LoadNextLevelDungeonScene), so the trip replaces the rest of the current floor and does not end the run.
- The miniboss room always gives one **finished** random trick weapon (uniform over all ten; `minLevelToAppear` is never read).

| Dungeon | Miniboss | HP (Normal / Very Hard) |
|---|---|---|
| Golem | Giant Slime (splits) | 300 / 600 |
| Forest | Dual Weapon Skeleton | 1,200 / 2,400 |
| Desert | Dimensional Wizard | 3,600 / 7,200 |
| Tech | Corrupt Dimensional Watcher | 6,800 / 13,600 |

(HP = table value x `enemyAutoScaleHealth`. The side dungeon is always generated as level 0, so floor 1 and floor 2 portals are equally hard; only the reward weapon is stronger from floor 2.)
- Gas Suits appear in the Golem and Forest intermediate rooms, so the **Gas Suit egg is possible before the final boss**.
- Catalyst/emblem portal cannot be used in the intermediate or Wanderer dungeons; pendant and mirror can (HeroMerchant::get_CanUseEmblem, get_IsPendantAvailable, get_CanUseMirror). Pendant out with the weapon if you only wanted the discovery.
- Haggling is not available before the DLC (needs Wanderer floors and shop level 5, see 8).

## 2. Wanderer Dungeon

**D** WandererDungeonData asset, WandererShopperSpawner::Generate, EnemyRandomSpawnerController. Ten floors; 7-8 rooms on floors 1-5, 8-10 on 6-10. The time-limit Wanderer does not hunt you here. Floors 1-9 each have a healing pool, a hologram (lore) room and a vendor room.

| Floor | Miniboss pool | Vendor room |
|---|---|---|
| 1 | none | exit portal only |
| 2 | Giant Slime, Dual Weapon Skeleton | potions, trick weapons, lift |
| 3, 5, 7, 9 | none | potions |
| 4 | Giant Slime, Dual Weapon Skeleton, Dimensional Wizard | potions, trick weapons, lift |
| 6 | Corrupt Dimensional Watcher, Dimensional Wizard | potions, trick weapons, lift |
| 8 | **Evil Will**, Corrupt Dimensional Watcher | potions, trick weapons, lift |
| 10 | The Wanderer, two phases | none |

- The exit portal in each vendor room **ends the run** (ReturnPortal `hasToRemoveDungeon = 1`). A save-and-return portal prefab exists but Generate never spawns it.
- **Evil Will is floor 8 only.** The spawner excludes just the last miniboss it spawned this session. So he is guaranteed if that was the Corrupt Dimensional Watcher (floor 6, or a failed floor-8 roll just before), else 50%. Killing him gives Improve Yourself (EvilWillBehaviour).
- If the Watcher shows up on 8, retry through the floor-8 lift without meeting another miniboss: next roll must be Evil Will.

HP and strength scale: HP x(1 + 0.7(L^0.8 - 0.5)), strength x(1 + 0.7(L - 0.5)), L = floor - 1 (EnemyStats::Init).

| Enemy | Base HP | HP on its floor Normal / Hard / Very Hard |
|---|---|---|
| Dual Weapon Skeleton, floor 2 | 20,000 | 27,000 / 33,750 / 54,000 |
| Dimensional Wizard, floor 4 | 20,000 | 46,715 / 58,394 / 93,430 |
| Corrupt Dimensional Watcher, floor 6 | 20,000 | 63,735 / 79,668 / 127,469 |
| Evil Will, floor 8 | 20,000 | 79,406 / 99,257 / 158,812 |
| Wanderer phase 1, floor 10 | 30,000 | 141,290 / 176,613 / 282,581 |
| Wanderer phase 2 (Enraged), floor 10 | 30,000 | the same again |

Greed Is Over fires on phase 2's death. Giant Slime is 10,000 base plus its splits (5,000 / 1,000 / 15).

## 3. Lifts

**D** WandererLift prefab `PaymentDescriptorPerFloor`; WandererDungeonLiftUnlock(Panel). **W** agrees: moonlighter.fandom.com/wiki/Wanderer_Dungeon.

| Lift | Gold | Slime Chunks | Items |
|---|---|---|---|
| Second Floor | 120,000 | 60 | 2 |
| Fourth Floor | 240,000 | 120 | 2 |
| Sixth Floor | 480,000 | 240 | 2 |
| Eight Floor | 960,000 | 480 | 2 |
| All | 1,800,000 | 900 | 8 |

- The two items must be **different** Wanderer items that **still carry a chest curse**. Do not cleanse or break the curses. Valid: Dimensional Resistant Metal, Dimensional Res. Mineral Ore, Coins, Golem Statue, Forest Wood Figure, Desert Lava Idol, Tech Recycled Metal Ball, Dimensional Resistant Glass, Ancient Sacred Volume, Jewels, Dimensional Garbage, Fossil Bone.
- Each lift is bought on its own floor, independently and in any order. It is a permanent save flag: death, leaving and time never remove it. Only New Game+ clears it (section 10).
- A lift run starts on that floor with full health; replay after death restarts there.
- Chunks do not carry between runs, so each lift's chunks must be earned in the run that buys it.

## 4. Slime Chunks

**D** Enemy::Start, TransformToChampion, ItemDrop, SlimeDrop, DungeonResultsPanel.
- One dropped blob is worth **5 chunks** (`ValuePerSlimeDrop`).
- Any enemy: 75% for one blob (3.75 chunks average), on every floor. Champions: a further 75% roll for 1-2 blobs. Minibosses: always 3-6 blobs (15-30 chunks). The 1.25 factor in the constants is applied once from floor 2 on, not per floor, and rounds away for normal enemies, so deep floors do not pay more.
- Tiny and normal slimes are filtered to drop no chunks. Luck-type amulet effects raise the 75%; the Black Cat effect lowers it. Thief Gauntlet can knock one extra drop of each kind from a living non-boss enemy, chunks included.
- Nothing drops in intermediate dungeons.
- Spent on potions, trick weapons and lifts. **Reset to 0 on every results screen**, win, leave or die. **W** agrees: wiki/Slime_Chunks.
- Average need: about 16 kills for lift 2, 32 for lift 4, 64 for lift 6, 128 for lift 8. The floor-8 lift is not affordable from one or two floors: start that run lower (for example lift 4) and buy nothing else.

Potions (Slime Alchemist, floors 2-9 or the code's bands): HP V 10 chunks + 7,500 g; VI 20 + 9,750 (floors 3-4); VII 40 + 12,000 (5-6); VIII 80 + 15,000 (7-8); Hyper Potion 100 + 30,000 (9). Stock limit 5 per floor is **W** (wiki/Slime_Alchemist).

## 5. Trick weapons

| Name shown | Type | Effect while tricked | Max HP lost per main attack |
|---|---|---|---|
| Bone Sword | short sword | faster, stronger | 2.5% |
| Spore Sword | short sword | damaging spores | 2.5% |
| MorningStar | big sword | room-wide slam from the second combo hit | 2.5% |
| Mechanic Big Sword | big sword | faster, electric chain | 2.5% |
| Gas Spear | spear | poison gas | 2.5% |
| Staff Spear | spear | fireballs | 2.5% |
| Thief Gauntlet | gloves | knocks drops off non-bosses | 1% |
| Ghost Gloves | gloves | ghost projectiles | 2.5% |
| Explosive Bow | bow | exploding arrows | 2.5% |
| Composite Bow | bow | much faster shots | 1% |

- **D** percentages: component data in the install's `sharedassets0.assets` via `tools/dlc-effects.cjs`. Thief (75 and 1) and Composite (1 and 120) store two numbers; the 1 is assigned to health because the other reading would kill in one or two swings.
- The special attack toggles the effect on and off. The cost ignores armour, applies per attack used, hit or miss, and can kill you (patch notes mention recoil deaths, **W** raw/web-steam-news.txt).
- Strength: 620 (775 big swords, 465 bows) x floor multiplier 1 / 1.54 / 2.4 / 3.7 / 5.64 for floors 1 / 2-3 / 4-5 / 6-7 / 8-10. In intermediate dungeons x0.08-0.10 Golem, 0.16-0.24 Forest, 0.32-0.48 Desert, 0.64-0.80 Tech. Permanent versions: 3,500 (4,473 big, 2,683 bow).

Sources (**D**):
1. Intermediate miniboss: one finished weapon, always.
2. Wanderer miniboss (floors 2/4/6/8): take **no damage** in the room and both a weapon chest and an amulet chest appear, pick one. Take any damage, including the trick's own health cost, and it is 50/50. The weapon chest holds a **blueprint** if that weapon is not unlocked, else the finished weapon.
3. Slime Alchemist: turn a blueprint into the weapon for 45 (MorningStar, Spore), 75 (Thief, Ghost, Gas, both bows) or 145 chunks (Mechanic, Bone, Staff). That also unlocks buying it later for 50 / 110 / 180 / 360 chunks on floors 2 / 4 / 6 / 8.
4. Each Wanderer clear: one **permanent** weapon, random among those you do not currently own. Keep them all and ten clears give ten.

All non-permanent trick weapons and blueprints are destroyed on leaving or dying, equipped or not. The mirror and send-home curse cannot save them.

**Trick Weapon Collector.** The list is code-set (CultureManager .ctor, not an asset): the ten permanent versions. But CultureManager::DiscoverItem converts a temporary copy to its permanent version before recording it, so **picking up any temporary copy counts**. All ten can be found from intermediate dungeons with no Wanderer clear. Progress is per save slot and **is wiped by New Game+**.
- Contradiction: the achievement text and one Spanish guide (raw/sg-2003054203) say ten separate rewards or a bugged second set are needed. A later patch note says the achievement was fixed; this build's code matches the fix.
- Fastest reliable plan: Golem floor 1 portal, kill the 300 HP Giant Slime, pick up, go through the exit to floor 2, do the floor 2 portal the same way, then pendant out: two weapons a run. Random draws average about 29 weapons for all ten; mix in Alchemist blueprints and clears to fill the last ones.
- Strange Weapon: any one of the ten.

## 6. ICT gear

**D** dlc_dlcRecipes.txt, dlc_items.txt. Sold by the blacksmith once the DLC intro has played. No blueprint items: tier I is open, each tier unlocks the next and consumes the previous.

| Item | Stat I / II / III / IV / V |
|---|---|
| Ether Sable, Master Fists | 620 / 960 / 1,488 / 2,300 / 3,500 |
| Valkyrie Spear | 620 / 960 / 1,488 / 2,300 / **4,473** |
| Ragnarok (big sword, speed -10) | 775 / 1,200 / 1,860 / 2,886 / 4,473 |
| Runic Bow | 465 / 720 / 1,117 / 1,731 / 2,683 |
| Composite Helmet, Chestplate | HP 560 / 870 / 1,345 / 2,085 / 3,085, armour 10 |
| Composite Boots | HP 280 / 434 / 672 / 1,041 / 2,041, armour 10 |

Labour per tier: 456,000 / 506,000 / 556,000 / 606,000 / 656,000 (boots I 432,000).

| Item | I | II | III | IV | V |
|---|---|---|---|---|---|
| Ether Sable | 3 Garbage, 2 Metal, 5 Wolfram Rock | 3 Ore, 2 Metal | 3 Plasma, 3 Glass | 2 Crystal, 3 Metal | 2 Plasma, 2 Crystal |
| Ragnarok | 3 Fossil, 2 Plates, 5 Hardened Steel | 3 Garbage, 2 Plates | 3 Volume, 3 Plates | 2 Ghost, 3 Plates | 2 Obsidian, 2 Ghost |
| Valkyrie Spear | 3 Ore, 2 Carbon, 5 Desert Steel Sheet | 3 Ore, 2 Carbon | 3 Jewels, 3 Carbon | 2 Crystal, 3 Carbon | 2 Crystal, 2 Feather |
| Master Fists | 3 Garbage, 2 Metal, 5 Gold Strands | 3 Ore, 2 Metal | 3 Glass, 3 Metal | 2 Shock, 3 Metal | 2 Fabric, 2 Shock |
| Runic Bow | 3 Fossil, 2 Flame, 5 Ancient Wood | 3 Ore, 2 Flame | 3 Volume, 3 Flame | 2 Ghost, 3 Flame | 2 Ghost, 2 Feather |
| Helmet | 3 Garbage, 3 Metal, 5 Fireproof Cloth | 3 Garbage, 3 Metal | 3 Glass, 3 Metal | 2 Fabric, 5 Metal | 2 Fabric, 2 Crystal |
| Chestplate | 3 Garbage, 3 Carbon, 5 Plastic Film | 3 Ore, 3 Carbon | 3 Volume, 3 Carbon | 2 Fabric, 5 Carbon | 2 Fabric, 2 Shock |
| Boots | 2 Ore, 3 Garbage, 5 Fabric (base game) | 3 Ore, 3 Garbage | 3 Volume, 3 Garbage | 2 Fabric, 5 Garbage | 2 Fabric, 2 Garbage |

Short names: Garbage = Dimensional Garbage; Metal, Glass = Dimensional Resistant Metal, Glass; Ore = Dimensional Res. Mineral Ore; Volume = Ancient Sacred Volume; Plates = Heavy Metal Plates; Carbon = Carbon Fiber Plate; Flame = Small Spectral Flame; and the ICT goods Plasma Charge, Light Power Crystal, Ghost in a bottle, Obsidian Rock, Gold Feather, Shock Absorb Material, Dimensional Suit Fabric. "Fabric" in the IV and V columns is Dimensional Suit Fabric.
- ICT goods never appear in chests: **haggling is the only source**. Tiers IV-V of everything (and Ether Sable III) need them.
- All ICT gear has enchantments (armour: 200,000 g + 5 Empowering Crystal).
- **Inter-Dimensional Blacksmith** (FIRST_ICT_WEAPON): any tier I ICT **weapon** recorded. Armour does not count. Cheapest: any tier I, 456,000 g; the material sets are of similar effort. It does not need haggling.

## 7. Companions

**D** FamiliarsManager, Enemy::SpawnFamiliarEgg / CanSpawnEgg. Values 13 and 14 are **Spike Chain** and **Gas Suit**. A Bigger Family = both **hatched**; baby slimes and the rest belong to the base companion achievement.

| Companion | Kill 10 of | Where |
|---|---|---|
| Spike Chain | the armoured spike-chain enemy | Wanderer Dungeon only |
| Gas Suit | the gas-suited enemy | Wanderer Dungeon, plus Golem and Forest intermediate rooms |

- The egg is certain on the 10th kill, then 50% per later kill while you do not own one (bag, shop, floor, mimic, hatching or hatched). An egg lost by dying can be farmed again.
- The egg must get home, then takes 3 days to hatch.
- Contradiction: raw/sg-1712327712 says six DLC companions, including four slimes. The code needs only these two.

## 8. Haggling and shop

**D** HaggleManager, HaggleOffer, HagglePanel, HaggleVisitorMind, HaggleVisitorSpawner, DLCTownNPCUnlocker, dlc_town bundle values.

| System | Unlock | Price |
|---|---|---|
| Shop level 5 | base shop fully upgraded and Wanderer floor 2 reached; talk to the builder in town | 500,000 |
| Town haggler stand | Wanderer floor 4 reached; talk to his agent in town | 300,000 |
| Haggling customers | shop level 5 | up to 3 per shop day |

- **Customers** offer 1 ICT good (30%: 2), base value 50,000 each, for only **4-8** of one item (Golem Statue decoration: one fewer). The item is 85% from your own shop stock, 15% random, worth 1/60 to 1/6 of the ICT good (about 833-8,333 each).
- **Best payoff:** any offer above **50%** of the asked amount is always accepted from customers (their minimum is set below the insult line, so there is no middle zone). Asked 8, give 5; 7, give 4; 6, give 4; 5, give 3; 4, give 3. Exactly half is an insult.
- So before opening, keep several units of items worth 833 to about 2,000 in shop chests, and pull dear stock in the 2,000-8,333 band out. That trades a few thousand gold for a 50,000 item.
- **Town haggler** offers every ICT good, 2-3 of each, new list every 3 days. He asks full value plus one unit, in an item from your stock. Give just over **70%**. At 50-70% you lose one try, at 50% or less two; you have 2-3 tries. Buy only what recipes need.
- Undecided customers can be attended for a 10% tip.
- Shop level 5 is not part of the base shop achievements (those stop at level 4 internally, "last version").

## 9. Amulets, decorations, notes, Notebook, Decorative Mind

- 17 DLC amulets and rings, only from Wanderer miniboss amulet chests (**D** AmuletUtility). Useful numbers: Life Drain +15% damage, heals 10% of strength; elemental ones 25% chance; Insta Kill 5%; puddles every 2 s for 5 s; Emergency Damage +10% below 35% health; Familiar amulet companion +100%, you -25%; Spiked Roll 10% of strength.
- **Lost at run end:** Life Drain, Hero Ring and the four companion-summoning amulets (Golem Turret, Graaf Generator, Mother Golem, Wind Tree Sprout). The rest are kept.
- Town witch sells HP V-VIII and Hyper Potion (10,000 / 13,000 / 16,000 / 20,000 / 40,000 g) once the DLC is open.
- Eight decorations at 60,000 g (480,000 total): Dimensional Fungus Colony, Golem Statue, Forest Wood Figure, Desert Lava Idol, Tech Recycled Metal Ball, Monster Skull, Spectral Sconce, Dimensional Whole.
- **Scribe needs no DLC item** (CultureManager skips Wanderer and ICT). It also means the DLC cannot block it in this build; a Spanish guide's bug report is older.
- **Decorative Mind:** target = decorations not of the Wanderer culture. But the check is *equality* between that target and everything you have discovered (HawkerPanel::OnAcceptCraft), and it runs only on a purchase. DLC decorations go into the same discovered list (DecorativeItem::Consume), so owning even one makes the count overshoot and the achievement cannot fire in that save until New Game+ resets the list. **Buy every base decoration before any DLC one.** (Code reading only, not tested live.)
- Holograms: one lore message per floor, floors 1-9, no achievement or tracker (WandererNotes).

## 10. Missables and New Game+

No DLC achievement is permanently missable inside one save; every source repeats and the portal stays open after the clear. The DLC can block one **base** achievement (first row). The hazards:

| Risk | Detail |
|---|---|
| Decorative Mind | blocked if any DLC decoration is bought before the base set is complete (section 9) |
| New Game+ | `UpdateSlotToNewGamePlus` clears the whole DLC record (lifts, trick-weapon unlocks, haggler, floors, intro), discovered weapons, companions, eggs and decorations. Finish Trick Weapon Collector, the lifts and A Bigger Family first |
| All Expansion achievement | the controller checks base achievements first, then expansion ones |

**`wasDlcCompleted`** is set two ways (**D**):
1. Starting New Game+ on a slot that has beaten the Wanderer (`culturesDefeated & 128`): the entire New Game+ uses the harder set.
2. Playing the DLC intro inside a New Game+ slot: at that moment everything you own is raised to the + + level.

| Factor | New Game+ | After the DLC |
|---|---|---|
| Enemy HP / strength | x22.17 / x7.5 | x102.17 / x90.5 |
| Weapon strength | x20.07 | x80.5 |
| Armour HP | x10 | x102.17 |
| Potions | x8.5 | x202.17 |
| Prices and item values | x5.6 | x5.6 |

Relative to weapons, enemy HP goes from 1.10x to 1.27x normal; relative to armour, enemy strength goes from 0.75x to 0.89x. **For the New Game+ achievement, starting it before beating the Wanderer is the easier version**, but that wipes unfinished DLC progress and the DLC would then be done at New Game+ values.

## Not settled

- HP figures are calculated from the formula, not read on screen.
- Trick Weapon Collector was not tested live; the finding is from code only.
