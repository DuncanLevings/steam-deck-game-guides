# Achievement methods

Valheim 1.0.32, solo, Very Hard combat, one new character and world, normal death penalty. Covers the 52 in-scope achievements. `multiplayer-boss` (Stronger Together) is out of scope: it needs a second player.

How to read this file:

- Facts come from the decoded game data and code (A1) unless another source is given. **D** numbers point to `data.md`.
- **(J)** is a judgment or a calculation from the data. **(U)** is unsettled; all of these are collected in the last section but one.
- Counts and lists are for the vanilla game. The loadout keeps them vanilla only if AchievementEnabler works as described in `loadout.md` section 5.
- List tables give the **earliest biome** in which every ingredient and station can exist. A Black Forest entry may need a Meadows item too.

## 1. How the game counts

- **Progress sits on the character, not the world.** A second world adds to the same totals. This is the safety net for anything finite.
- **Difficulty** is stored with each kill. A Very Hard kill also counts for Hard, Normal and Any. Lowering combat difficulty for even one first kill leaves a gap in the Hard lists.
- **One hit is enough for a creature.** The Hunter lists count a creature once you have damaged it and it dies, whoever finishes it.
- **Rare drops have a guarantee.** For any drop of 30% or less the game keeps a counter instead of rolling each time. A 10% trophy arrives within about 20 kills, a 5% trophy within about 40, on average in half that. All 69 trophies together average about 700 kills, 1,400 at worst (J). The counter is saved with the character. It is an intended rule of the game, not a trick (`CharacterDrop.GenerateDropList`, `Player.Save`).
- Starred creatures double the chance per star but use a separate counter, so mixing them with plain ones does not shorten the guarantee.
- **Never** use the console, spawn commands, or item spawners. They flag the character (D3). The developers' bypass command is different: it only lifts the block and sets no flag (D4).

## 2. What shapes the route

| Achievement | Why it matters early |
|---|---|
| The Carpenter, and through it Kings and Queens | Seven of its pieces can be built only in three calendar windows: 1 June to 6 July, 1 October to 6 November, 1 December to 6 January |
| The Survivor | 30 mornings in a row with no death at all. Must not overlap with the deliberate deaths |
| Are You Alright? | 16 causes of death. The last ones need Ashlands. Early deaths cost the least skill |
| Explorer, Pathfinder, Sailor, Captain, The Legends Are True | One lap around the world edge serves all five. It needs a Drakkar |
| Toughest Viking, Master Hunter, Child of Odin | Combat difficulty must be Hard or above at every first kill |
| The Artisan and The Blacksmith | 414 and 145 different items. Craft one of each as soon as it unlocks |
| The Hunter lists | Rare or easy to miss: Root, T.W.I.G., young animals, own summons, the seven Aspects, Summoned Charred Warrior, Frost Blob |
| The Chosen One | One set of Dyrnwyn fragments per world |

## 3. Bosses

| Achievement | Requirement | Stage | Notes |
|---|---|---|---|
| Eikthyr `boss-1-eikthyr` | Eikthyr dead | Meadows | 2 Deer Trophies |
| The Elder `boss-2-elder` | The Elder dead | Black Forest | 3 Ancient Seeds. Hit one **Root** during the fight for The Hunter |
| Bonemass `boss-3-bonemass` | Bonemass dead | Swamp | Drops the Wishbone, which finds buried chests |
| Moder `boss-4-moder` | Moder dead | Mountain | Her power gives a tailwind, best for all sailing |
| Yagluth `boss-5-yagluth` | Yagluth dead | Plains | Opens eggs at Haldor |
| The Seeker Queen `boss-6-queen` | The Queen dead | Mistlands | Opens the Mistlands feast spice |
| Fader `boss-7-fader` | Fader dead | Ashlands | Hit one **Summoned Charred Warrior** during the fight |
| Kall Fimbulbringer `boss-8-frozen-king` | Kall's **third phase** dead | Deep North | Hit all seven Aspects in phase two before moving on |

Offerings, altars and strategy are in `stages.md`. Altars can be used again with new offerings, so a missed Root or Aspect only costs another fight.

### The Viking `all-bosses`, The Tough Viking `all-bosses-normal`, The Toughest Viking `all-bosses-hard`

- **Requirement:** all eight bosses dead; at Normal or above; at Hard or above.
- **Method:** kill each once on Very Hard. All three unlock with Kall.
- **Pitfall:** changing the combat setting for one boss. That boss must then be fought again on Hard or higher.

### Lone Wolf `solo-boss`

- **Requirement:** one boss killed with exactly one player among its attackers. Any boss, any difficulty.
- **Method:** kill Eikthyr. It unlocks with the first boss.
- **Pitfall:** none in a solo world.

### Odin is Pleased `all-mini-bosses`

- **Requirement:** Brenna, Geirrhafa, Thungr (listed as Zil & Thungr), Zil and Lord Reto dead. Five names.
- **Method:** find Hildir, read her map table, then clear the Smouldering Tomb (Black Forest), Howling Cavern (Mountain) and Sealed Tower (Plains). Lord Reto is in a Place of Mystery in Ashlands.
- **Earliest and best:** Ashlands. Do each when its biome's gear is ready.
- **Combine:** five trophies, Hildir's stock, the Dyrnwyn hilt.
- **Pitfall:** Zil and Thungr are two names in one fight; damage both. Each Hildir site exists three times per world and its boss does not respawn there. After each chest is returned, a raid can bring that mini-boss back; it drops the trophy again. Lord Reto exists once per world.

## 4. Kill and trophy lists

### The Hunter `kill-all-creatures` and The Master Hunter `kill-all-creatures-hard`

- **Requirement:** 108 list entries, once each. The Master Hunter needs each at Hard or above. On Very Hard they finish together.
- **Best stage:** work the list in every biome; it ends in the Deep North.
- **Your own summons are on the list (6):** Skelett (Dead Raiser), Summoned Troll (Trollstav), and the four Spirit Caller animals.
  - Switch PvP on in the inventory after 10 seconds out of combat. Your melee and area attacks then hurt your own summons. Hit it once and let it die or finish it.
  - The Butcher Knife (2 Wood, 4 Tin) hits tamed creatures without PvP. The Skelett and the spirit animals start tamed. The Summoned Troll does not, so use PvP for it.
  - Both are normal game features, so this is an intended system. Read from code, not tested in play (U).
- **Young animals (6 from breeding or hatching, plus Baby Seal):** Piggy, Wolf Cub, Lox Calf, Asksvin Hatchling, Moose Calf, Chicken. Keep a pair of each tame animal, feed them, and hit the young before it grows.
- **Summons of others:** Summoned Twitcher (let a Charred Warlock cast), Summoned Charred Warrior (Fader's roar), Root (The Elder).
- **Pitfall:** killing the Aspects is not required to win, so a fast phase two can leave gaps. Kall can be called again for 3 Malicious Blood.

**Meadows** (6)

| Creature | Health | Where or how |
|---|---|---|
| Boar | 10 | Common |
| Piggy | 10 | Breed two tamed Boars, or find a young one. Hit it before it grows up |
| Deer | 10 | Common, flees |
| Neck | 5 | Shores |
| Greyling | 20 | Common |
| Eikthyr | 500 | Boss |

**Black Forest** (11)

| Creature | Health | Where or how |
|---|---|---|
| Greydwarf | 40 to 100 | Common |
| Greydwarf Brute | 150 | With Greydwarf groups |
| Greydwarf Shaman | 60 to 120 | With Greydwarf groups |
| Skeleton | 30 to 100 | Ruins, burial chambers |
| Rancid Remains | 100 | Burial chambers |
| Ghost | 60 | Burial chambers; later also a raid |
| Troll | 600 | Troll caves, open forest |
| Bear | 500 | Caves and open forest |
| The Elder | 2500 | Boss |
| Root | 20 | The Elder's roots during his fight, 20 health |
| Brenna | 600 to 1200 | Smouldering Tomb, marked by Hildir |

**Ocean** (1)

| Creature | Health | Where or how |
|---|---|---|
| Serpent | 400 | Open water, night and storms |

**Swamp** (13)

| Creature | Health | Where or how |
|---|---|---|
| Blob | 50 | Common |
| Oozer | 150 | Common |
| Draugr | 100 | Common, villages, sunken crypts |
| Draugr Elite | 200 | Sunken crypts, night |
| Leech | 60 | Any swamp water |
| Wraith | 100 | Night |
| Abomination | 800 | Looks like a dead tree until close |
| Surtling | 20 | Fire geysers |
| Writhan | 400 | Swamp. Killing one opens the Crown of Roots at the Bog Witch |
| Kvastur | 700 | The living broom at the Bog Witch's hut. Spawner returns in 60 minutes |
| Bat | 10 | Sunken crypts; also frost caves |
| Bonemass | 5000 | Boss |
| T.W.I.G. | 2500 | The training dummy you build: 5 Finewood, 10 Bronze Nails, 5 Ectoplasm. Hitting a placed one is enough |

**Mountain** (9)

| Creature | Health | Where or how |
|---|---|---|
| Wolf | 80 | Common, night packs |
| Wolf Cub | 10 | Breed two tamed Wolves |
| Drake | 100 | Common |
| Stone Golem | 800 | Common |
| Fenring | 300 | Night |
| Ulv | 50 | Frost caves |
| Cultist | 200 | Frost caves |
| Moder | 7500 | Boss |
| Geirrhafa | 1850 to 3700 | Howling Cavern, marked by Hildir |

**Plains** (13)

| Creature | Health | Where or how |
|---|---|---|
| Deathsquito | 10 | Common |
| Fuling | 175 | Camps |
| Fuling Shaman | 100 | Camps |
| Fuling Berserker | 800 | Camps |
| Lox | 1000 | Herds |
| Lox Calf | 100 | Breed two tamed Lox |
| Growth | 100 | Tar pits |
| Vile | 1200 | Undead bear, night |
| Hen | 10 | Hatch an egg near a fire. Eggs from Haldor, 1,500 coins after Yagluth |
| Chicken | 10 | The chick, before it grows into a Hen |
| Yagluth | 10000 | Boss |
| Zil & Thungr | 2100 to 4200 | Thungr, in the Sealed Tower marked by Hildir. His own name in the list is this pair name |
| Zil | 1200 to 2400 | Sealed Tower, same fight |

**Mistlands** (10)

| Creature | Health | Where or how |
|---|---|---|
| Seeker | 200 | Common |
| Seeker Soldier | 1500 | Common, Infested Mines |
| Seeker Brood | 20 | Infested Mines |
| Tick | 50 | Infested Mines, on Gjall |
| Gjall | 1500 | Open sky |
| Hare | 10 | Common, flees |
| Dvergr Rogue | 350 to 1000 | Dvergr camps. The whole camp turns hostile |
| Dvergr Mage | 350 | Dvergr camps |
| Skelett | 400 | Your own Dead Raiser summon. See notes |
| The Queen | 12500 | Boss |

**Ashlands** (16)

| Creature | Health | Where or how |
|---|---|---|
| Charred Warrior | 600 | Common, fortresses |
| Charred Marksman | 200 | Common |
| Charred Warlock | 600 | Common |
| Charred Twitcher | 220 | Common |
| Summoned Twitcher | 50 | Called by a Charred Warlock. Let him cast first |
| Morgen | 1600 | Putrid holes |
| Volture | 200 | Open sky |
| Asksvin | 800 | Herds |
| Asksvin Hatchling | 400 | Breed two tamed Asksvin |
| Fallen Valkyrie | 1500 | Open sky |
| Lava Blob | 300 | On lava |
| Bonemaw | 1100 | Ashlands sea |
| Summoned Troll | 2000 | Your own Trollstav summon. See notes |
| Lord Reto | 2500 | Place of Mystery, one per world |
| Summoned Charred Warrior | 50 | Called by Fader's roar. Hit one during that fight |
| Fader | 25000 | Boss |

**Deep North** (29)

| Creature | Health | Where or how |
|---|---|---|
| Krigen | 1300 | Villages, camps |
| Hexen | 800 | Villages, camps |
| Moose | 1000 | Common |
| Moose Calf | 1000 | Breed two tamed Moose |
| Seal | 400 | Shores and ice |
| Baby Seal | 200 | With seals |
| Barka | 2200 | Common |
| Elaking | 350 | Tunnels, mines |
| Eyeless One | 1400 | Tunnels, mines |
| Gammeltroll | 3000 | 3,000 health |
| Fallen Warrior | 750 | Offer 3 Memorial Coal at a memorial site |
| Frost Blob | 50 | No natural spawn found in the data. Throw a Blob Bomb: Frost and kill what comes out |
| Shapeless Pulp | 150 | Mörkhalla |
| Tiny Pulp | 50 | From a Shapeless Pulp in Mörkhalla |
| Captive Fuling | 250 | Mörkhalla. They do not respawn |
| Imprisoned Dvergr | 1500 | Mörkhalla. They do not respawn |
| Spirit wolf | 800 | Your own Spirit Caller summon. See notes |
| Spirit boar | 1000 | Your own Spirit Caller summon |
| Spirit bear | 1500 | Your own Spirit Caller summon |
| Spirit moose | 1100 | Your own Spirit Caller summon |
| Aspect of the Lightning Stag | 3000 | Kall's second phase |
| Aspect of the Living Forest | 1600 | Kall's second phase |
| Aspect of the Writhing Dead | 1600 | Kall's second phase |
| Aspect of the Dragon Mother | 1500 | Kall's second phase |
| Aspect of the Twisted Soul | 1700 | Kall's second phase |
| Aspect of the Crawling Matriarch | 1700 | Kall's second phase |
| Aspect of the Emerald Flame | 1700 | Kall's second phase |
| Kall Fimbulbringer | 7000 to 10000 | Phases one and two |
| Kall Fimbulbringer (third phase) | 30000 | Its own list entry; the killing blow of the whole fight |

### The Trophy Collector `find-all-trophies`

- **Requirement:** pick up all 69 different trophies. (The raw list has 70 entries; two share the name Draugr Trophy and the game keeps one per name.)
- **Method:** kill each creature until its trophy drops, before leaving its biome for good.
- **Best stage:** ends in the Deep North, normally with the Frost Blob or a 5% Mistlands or Ashlands trophy.
- **Frost Blob:** no spawn point, raid or location for it was found in the data. The craftable **Blob Bomb: Frost** (1 Corked Vial from the Bog Witch, 1 Drake Trophy, 3 Resin, at the Workbench) releases one per throw. Budget up to 20 bombs, which means up to 20 Drake Trophies. Keep every Drake Trophy from the Mountain on. A trophy database gives the same 10% and lists it under Mountain (A11).
- **Combine:** The Hunter; fishing baits and several weapons use trophies, so **pick up first, spend later**.
- **Pitfall:** the first copy counts on pickup. Do not hold back crafting for this achievement.

**Meadows** (4)

| Trophy | Drops from | First one within |
|---|---|---|
| Boar Trophy | Boar 15% | 13 kills at most |
| Deer Trophy | Deer 50% | about 2 kills on average, no cap |
| Eikthyr Trophy | Eikthyr 100% | 1 kill |
| Neck Trophy | Neck 5% | 40 kills at most |

**Black Forest** (10)

| Trophy | Drops from | First one within |
|---|---|---|
| Bear Trophy | Bear 10% | 20 kills at most |
| Troll Trophy | Troll 50% | about 2 kills on average, no cap |
| Ghost Trophy | Ghost 10% | 20 kills at most |
| Greydwarf Trophy | Greydwarf 5% | 40 kills at most |
| Greydwarf Brute Trophy | Greydwarf Brute 10% | 20 kills at most |
| Greydwarf Shaman Trophy | Greydwarf Shaman 10% | 20 kills at most |
| Skeleton Trophy | Skeleton 10% | 20 kills at most |
| Brenna Trophy | Brenna 100% | 1 kill |
| Rancid Remains Trophy | Rancid Remains 10% | 20 kills at most |
| The Elder Trophy | The Elder 100% | 1 kill |

**Ocean** (1)

| Trophy | Drops from | First one within |
|---|---|---|
| Serpent Trophy | Serpent 33% | about 3 kills on average, no cap |

**Swamp** (10)

| Trophy | Drops from | First one within |
|---|---|---|
| Abomination Trophy | Abomination 50% | about 2 kills on average, no cap |
| Blob Trophy | Oozer 10%, Blob 10% | 20 kills at most |
| Bonemass Trophy | Bonemass 100% | 1 kill |
| Draugr Trophy | Draugr 10% | 20 kills at most |
| Draugr Elite Trophy | Draugr Elite 10% | 20 kills at most |
| Kvastur | Kvastur 100% | 1 kill |
| Leech Trophy | Leech 10% | 20 kills at most |
| Surtling Trophy | Surtling 5% | 40 kills at most |
| Wraith Trophy | Wraith 5% | 40 kills at most |
| Writhan Trophy | Writhan 10% | 20 kills at most |

**Mountain** (8)

| Trophy | Drops from | First one within |
|---|---|---|
| Cultist Trophy | Cultist 10% | 20 kills at most |
| Geirrhafa Trophy | Geirrhafa 100% | 1 kill |
| Moder Trophy | Moder 100% | 1 kill |
| Fenring Trophy | Fenring 10% | 20 kills at most |
| Drake Trophy | Drake 10% | 20 kills at most |
| Stone Golem Trophy | Stone Golem 5% | 40 kills at most |
| Ulv Trophy | Ulv 10% | 20 kills at most |
| Wolf Trophy | Wolf 10% | 20 kills at most |

**Plains** (10)

| Trophy | Drops from | First one within |
|---|---|---|
| Vile Trophy | Vile 10% | 20 kills at most |
| Deathsquito Trophy | Deathsquito 5% | 40 kills at most |
| Fuling Trophy | Fuling 10% | 20 kills at most |
| Fuling Berserker Trophy | Fuling Berserker 5% | 40 kills at most |
| Thungr Trophy | Zil & Thungr 100% | 1 kill |
| Zil Trophy | Zil 100% | 1 kill |
| Yagluth Trophy | Yagluth 100% | 1 kill |
| Fuling Shaman Trophy | Fuling Shaman 10% | 20 kills at most |
| Growth Trophy | Growth 10% | 20 kills at most |
| Lox Trophy | Lox 10% | 20 kills at most |

**Mistlands** (7)

| Trophy | Drops from | First one within |
|---|---|---|
| Dvergr Trophy | Dvergr Mage 5%, Dvergr Rogue 5%, Imprisoned Dvergr 5% | 40 kills at most |
| Gjall Trophy | Gjall 30% | 6 kills at most |
| Hare Trophy | Hare 5% | 40 kills at most |
| Seeker Trophy | Seeker 5% | 40 kills at most |
| Seeker Soldier Trophy | Seeker Soldier 5% | 40 kills at most |
| The Queen Trophy | The Queen 100% | 1 kill |
| Tick Trophy | Tick 5% | 40 kills at most |

**Ashlands** (10)

| Trophy | Drops from | First one within |
|---|---|---|
| Asksvin Trophy | Asksvin 10% | 20 kills at most |
| Lava Blob Trophy | Lava Blob 10% | 20 kills at most |
| Bonemaw Trophy | Bonemaw 33% | about 3 kills on average, no cap |
| Marksman Trophy | Charred Marksman 5% | 40 kills at most |
| Warlock Trophy | Charred Warlock 5% | 40 kills at most |
| Warrior Trophy | Charred Warrior 5% | 40 kills at most |
| Fader Trophy | Fader 100% | 1 kill |
| Fallen Valkyrie Trophy | Fallen Valkyrie 5% | 40 kills at most |
| Morgen Trophy | Morgen 5% | 40 kills at most |
| Volture Trophy | Volture 10% | 20 kills at most |

**Deep North** (9)

| Trophy | Drops from | First one within |
|---|---|---|
| Barka Trophy | Barka 10% | 20 kills at most |
| Frost Blob Trophy | Frost Blob 10% | 20 kills at most |
| Pulp Trophy | Shapeless Pulp 10% | 20 kills at most |
| Elaking Trophy | Elaking 10% | 20 kills at most |
| Krigen Trophy | Krigen 10% | 20 kills at most |
| Hexen Trophy | Hexen 10% | 20 kills at most |
| Eyeless One Trophy | Eyeless One 10% | 20 kills at most |
| Moose Trophy | Moose 10% | 20 kills at most |
| Seal Trophy | Seal 10% | 20 kills at most |

## 5. Crafting lists

### The Artisan `all-item-craft`

- **Requirement:** craft 414 different items once each at quality 1. Seasonal hats are not on the list.
- **Method:** at every new material or station level, open each station and craft everything new, even if it is useless. Break leftovers in the Obliterator or keep them in a chest.
- **Stage:** ends in the Deep North, which holds 108 of the entries.
- **Nord gear counts twice.** Each cast at the Artisan Table or Black Forge and each finished piece from the Frost Foundry is its own entry.
- **Moulds** decide the finish. Vanguard and Protector armour moulds drop from Krigen (3%), Caller moulds from Hexen (5%). Others come from Deep North containers. The guarantee in section 1 caps the drops at about 67 and 40 kills each (J).
- **Combine:** The Blacksmith, The Cook, The Master Chef.
- **Pitfalls:**
  - Unique ingredients: 1 Curious and 1 Mysterious Axe Head (Early Axes; chests in two kinds of abandoned Meadows house), the Dyrnwyn fragments, the Scythe Handle, the Grappling Hook's Hook (Infested Mine and Dvergr tower chests).
  - The Crown of Valheim needs the Crown Jewel from Kall, and the last feast needs a spice sold after him. **This list cannot be completed before the final boss.**
  - Warfare hides some vanilla weapon recipes. See The Blacksmith.

**Meadows** (17)

| Station | Item | Weapon | Recipe |
|---|---|---|---|
| Workbench 1 | Crude Bow | W | 10 Wood, 8 Leather Scraps |
| Workbench 1 | Early Axes | W | 4 Wood, 1 Curious Axe Head, 1 Mysterious Axe Head |
| Workbench 1 | Flint Axe | W | 4 Wood, 6 Flint |
| Workbench 1 | Flint Knife | W | 2 Wood, 4 Flint, 2 Leather Scraps |
| Workbench 1 | Flint Spear | W | 5 Wood, 10 Flint, 2 Leather Scraps |
| Workbench 1 | Hoe |  | 5 Wood, 2 Stone |
| Workbench 1 | Rag Trousers |  | 5 Leather Scraps |
| Workbench 1 | Rag Tunic |  | 5 Leather Scraps |
| Workbench 1 | Wood Arrow |  | 8 Wood |
| Workbench 1 | Wood Shield |  | 10 Wood, 4 Resin, 4 Leather Scraps |
| Workbench 1 | Wood Tower Shield |  | 10 Wood, 6 Leather Scraps |
| Workbench 2 | Deer Hide Cape |  | 4 Deer Hide, 5 Bone Fragments |
| Workbench 2 | Fire Arrow |  | 8 Wood, 8 Resin, 2 Feathers |
| Workbench 2 | Flinthead Arrow |  | 8 Wood, 2 Flint, 2 Feathers |
| Workbench 2 | Leather Helmet |  | 6 Deer Hide |
| Workbench 2 | Leather Trousers |  | 6 Deer Hide |
| Workbench 2 | Leather Tunic |  | 6 Deer Hide |

**Black Forest** (45)

| Station | Item | Weapon | Recipe |
|---|---|---|---|
| Cauldron 1 | Boar Jerky |  | 1 Boar Meat, 1 Honey |
| Cauldron 1 | Carrot Soup |  | 1 Mushroom, 3 Carrot |
| Cauldron 1 | Deer Stew |  | 1 Cooked Deer Meat, 1 Blueberries, 1 Carrot |
| Cauldron 1 | Minced Meat Sauce |  | 1 Boar Meat, 1 Neck Tail, 1 Carrot |
| Cauldron 1 | Pulled Bear |  | 1 Cooked Bear Meat, 2 Carrot, 1 Blueberries |
| Cauldron 1 | Queen's Jam |  | 8 Raspberries, 6 Blueberries |
| Forge 1 | Bronze Atgeir | W | 10 Wood, 8 Bronze, 2 Leather Scraps |
| Forge 1 | Bronze Axe | W | 4 Wood, 8 Bronze, 2 Leather Scraps |
| Forge 1 | Bronze Buckler |  | 10 Bronze, 4 Wood |
| Forge 1 | Bronze Helmet |  | 5 Bronze, 2 Deer Hide |
| Forge 1 | Bronze Mace | W | 4 Wood, 8 Bronze, 3 Leather Scraps |
| Forge 1 | Bronze Nails |  | 1 Bronze |
| Forge 1 | Bronze Pendant |  | 5 Bronze, 1 Bear Trophy, 3 Ruby |
| Forge 1 | Bronze Pickaxe | W | 3 Corewood, 10 Bronze |
| Forge 1 | Bronze Plate Leggings |  | 5 Bronze, 2 Deer Hide |
| Forge 1 | Bronze Plate Tunic |  | 5 Bronze, 2 Deer Hide |
| Forge 1 | Bronze Spear | W | 5 Wood, 6 Bronze, 2 Deer Hide |
| Forge 1 | Bronze Sword | W | 2 Wood, 8 Bronze, 2 Leather Scraps |
| Forge 1 | Bronze |  | 2 Copper, 1 Tin |
| Forge 1 | Bronzehead Arrow |  | 8 Wood, 1 Bronze, 2 Feathers |
| Forge 1 | Butcher Knife | W | 2 Wood, 4 Tin |
| Forge 1 | Copper Knife | W | 2 Wood, 8 Copper |
| Forge 1 | Cultivator |  | 5 Corewood, 5 Bronze |
| Forge 1 | Heart of the Forest |  | 5 Bronze, 5 Ancient Seed, 1 Greydwarf Shaman Trophy |
| Mead Ketill 1 | Mead Base: Minor Healing |  | 10 Honey, 5 Blueberries, 10 Raspberries, 1 Dandelion |
| Mead Ketill 1 | Mead Base: Minor Stamina |  | 10 Honey, 10 Raspberries, 10 Yellow Mushroom |
| Mead Ketill 1 | Mead Base: Poison Resistance |  | 10 Honey, 5 Thistle, 1 Neck Tail, 10 Coal |
| Mead Ketill 1 | Mead Base: Tasty |  | 10 Honey, 10 Raspberries, 5 Blueberries |
| Mead Ketill 1 | Mead Base: Troll Endurance |  | 2 Trollfish, 10 Honey, 1 Powdered Dragon Eggshells |
| Mead Ketill 1 | Mead Base: Vananidir |  | 10 Dandelion, 2 Perch, 1 Fresh Seaweed |
| Mead Ketill 1 | Mead base: Ratatosk |  | 10 Honey, 10 Blueberries, 1 Cured Squirrel Hamstring |
| Workbench 1 | Antler Pickaxe | W | 10 Wood, 1 Hard Antler |
| Workbench 1 | Finewood Bow | W | 10 Finewood, 10 Corewood, 2 Deer Hide |
| Workbench 1 | Wooden Sword | W | 5 Wood, 3 Finewood, 2 Corewood |
| Workbench 2 | Celebratory Cap |  | 2 Deer Hide, 1 Bronze, 1 Bear Hide, 1 Amber Pearl |
| Workbench 2 | Headdress of the Bear |  | 5 Bear Hide, 1 Bear Trophy |
| Workbench 2 | Loincloth of the Bear |  | 5 Bear Hide, 4 Blueberries |
| Workbench 2 | Patterns of the Bear |  | 5 Bear Hide, 2 Bear Paw, 4 Blueberries |
| Workbench 2 | Paws of the Bear | W | 2 Bear Hide, 2 Bear Paw, 4 Leather Scraps |
| Workbench 2 | Stagbreaker | W | 20 Corewood, 5 Deer Trophy, 2 Leather Scraps |
| Workbench 2 | Troll Hide Cape |  | 10 Troll Hide, 10 Bone Fragments |
| Workbench 2 | Troll Leather Hood |  | 5 Troll Hide, 3 Bone Fragments |
| Workbench 2 | Troll Leather Trousers |  | 5 Troll Hide |
| Workbench 2 | Troll Leather Tunic |  | 5 Troll Hide |
| Workbench 3 | Bone Tower Shield |  | 10 Wood, 10 Bone Fragments, 3 Skeleton Trophy |

**Ocean** (3)

| Station | Item | Weapon | Recipe |
|---|---|---|---|
| Forge 1 | Fins of Destiny |  | 5 Chitin, 5 Serpent Scale, 1 Serpent Trophy |
| Workbench 2 | Abyssal Harpoon | W | 8 Finewood, 30 Chitin, 3 Leather Scraps |
| Workbench 2 | Abyssal Razor | W | 4 Finewood, 20 Chitin, 2 Leather Scraps |

**Swamp** (42)

| Station | Item | Weapon | Recipe |
|---|---|---|---|
| Cauldron 2 | Black Soup |  | 1 Bloodbag, 1 Honey, 1 Turnip |
| Cauldron 2 | Muckshake |  | 1 Ooze, 2 Raspberries, 2 Blueberries |
| Cauldron 2 | Sausages |  | 4 Entrails, 1 Boar Meat, 1 Thistle |
| Cauldron 2 | Serpent Stew |  | 1 Mushroom, 1 Cooked Serpent Meat, 2 Honey |
| Cauldron 2 | Turnip Stew |  | 1 Boar Meat, 3 Turnip |
| Food Preparation Table 1 | Black Forest Buffet Platter |  | 3 Deer Stew, 5 Thistle, 4 Queen's Jam, 1 Woodland Herb Blend |
| Food Preparation Table 1 | Heavy Fishing Bait |  | 20 Fishing Bait, 1 Serpent Trophy |
| Food Preparation Table 1 | Mossy Fishing Bait |  | 20 Fishing Bait, 1 Troll Trophy |
| Food Preparation Table 1 | Sailor's Bounty |  | 5 Cooked Fish, 4 Thistle, 2 Cooked Serpent Meat, 1 Seafarer's Herbs |
| Food Preparation Table 1 | Sticky Fishing Bait |  | 20 Fishing Bait, 1 Abomination Trophy |
| Food Preparation Table 1 | Swamp Dweller's Delight |  | 8 Sausages, 4 Bloodbag, 2 Turnip Stew, 1 Woodland Herb Blend |
| Food Preparation Table 1 | Whole Roasted Meadow Boar |  | 2 Cooked Deer Meat, 5 Cooked Boar Meat, 4 Dandelion, 1 Woodland Herb Blend |
| Forge 1 | Huntsman Bow | W | 10 Finewood, 20 Iron, 10 Feathers, 2 Deer Hide |
| Forge 1 | Iron Brooch |  | 5 Iron, 5 Ancient Bark, 1 Leech Trophy |
| Forge 1 | Iron Helmet |  | 20 Iron, 2 Deer Hide |
| Forge 1 | Iron Nails |  | 1 Iron |
| Forge 1 | Nimble Anklet |  | 5 Iron, 5 Withered Bone, 1 Surtling Trophy |
| Forge 2 | Banded Shield |  | 10 Finewood, 8 Iron |
| Forge 2 | Battleaxe | W | 30 Ancient Bark, 35 Iron, 4 Leather Scraps |
| Forge 2 | Iron Atgeir | W | 10 Wood, 30 Iron, 2 Leather Scraps |
| Forge 2 | Iron Axe | W | 4 Wood, 20 Iron, 2 Leather Scraps |
| Forge 2 | Iron Buckler |  | 10 Iron, 4 Ancient Bark |
| Forge 2 | Iron Greaves |  | 20 Iron, 2 Deer Hide |
| Forge 2 | Iron Mace | W | 4 Wood, 20 Iron, 3 Leather Scraps |
| Forge 2 | Iron Pickaxe | W | 3 Corewood, 20 Iron |
| Forge 2 | Iron Scale Mail |  | 20 Iron, 2 Deer Hide |
| Forge 2 | Iron Sledge | W | 10 Ancient Bark, 30 Iron, 4 Ymir Flesh, 1 Draugr Elite Trophy |
| Forge 2 | Iron Sword | W | 2 Wood, 20 Iron, 3 Leather Scraps |
| Forge 2 | Iron Tower Shield |  | 15 Finewood, 10 Iron |
| Forge 2 | Ironhead Arrow |  | 8 Wood, 1 Iron, 2 Feathers |
| Forge 3 | Ancient Bark Spear | W | 4 Troll Hide, 10 Iron, 10 Ancient Bark |
| Forge 3 | Serpent Scale Shield |  | 10 Finewood, 4 Iron, 8 Serpent Scale |
| Mead Ketill 1 | Mead Base: Frost Resistance |  | 10 Honey, 5 Thistle, 2 Bloodbag, 1 Greydwarf Eye |
| Mead Ketill 1 | Mead Base: Medium Healing |  | 10 Honey, 4 Bloodbag, 10 Raspberries, 1 Dandelion |
| Stonecutter 1 | Sharpening Stone |  | 5 Stone |
| Workbench 1 | Blob Bomb: Elite Poison | W | 1 Corked Vial, 3 Blob Trophy, 3 Resin |
| Workbench 1 | Blob Bomb: Poison | W | 1 Corked Vial, 1 Blob Trophy, 3 Resin |
| Workbench 1 | Ooze Bomb | W | 5 Leather Scraps, 5 Ooze, 3 Resin |
| Workbench 2 | Root Harnesk |  | 10 Root, 10 Ancient Bark, 2 Deer Hide |
| Workbench 2 | Root Leggings |  | 10 Root, 10 Ancient Bark, 2 Deer Hide |
| Workbench 2 | Root Mask |  | 10 Root, 10 Ancient Bark, 4 Leather Scraps |
| Workbench 2 | Shield of Roots |  | 10 Finewood, 1 Writhan Roots |

**Mountain** (33)

| Station | Item | Weapon | Recipe |
|---|---|---|---|
| Artisan Table 1 | Wooden Missile |  | 5 Corewood, 2 Feathers |
| Cauldron 2 | Onion Soup |  | 3 Onion |
| Cauldron 3 | Eyescream |  | 3 Greydwarf Eye, 1 Freeze Gland |
| Cauldron 3 | Wolf Jerky |  | 1 Wolf Meat, 1 Honey |
| Cauldron 3 | Wolf Skewer |  | 1 Wolf Meat, 2 Mushroom, 1 Onion |
| Food Preparation Table 1 | Cold Fishing Bait |  | 20 Fishing Bait, 1 Fenring Trophy |
| Food Preparation Table 1 | Frosty Fishing Bait |  | 20 Fishing Bait, 1 Drake Trophy |
| Food Preparation Table 1 | Hearty Mountain Logger's Stew |  | 2 Wolf Skewer, 3 Onion Soup, 4 Carrot, 1 Mountain Peak Pepper Powder |
| Forge 1 | Crystal Heart |  | 5 Silver, 5 Crystal, 1 Stone Golem Trophy |
| Forge 1 | Drake Helmet |  | 20 Silver, 2 Wolf Pelt, 2 Drake Trophy |
| Forge 1 | Wolf Sight |  | 5 Silver, 5 Wolf Fang, 1 Fenring Trophy |
| Forge 2 | Draugr Fang | W | 10 Ancient Bark, 20 Silver, 2 Deer Hide, 10 Guck |
| Forge 2 | Scythe | W | 1 Scythe Handle, 6 Silver |
| Forge 2 | Wolf Hide Chestpiece |  | 20 Silver, 5 Wolf Pelt, 1 Chain |
| Forge 2 | Wolf Hide Trousers |  | 20 Silver, 5 Wolf Pelt, 4 Wolf Fang |
| Forge 3 | Crystal Battleaxe | W | 40 Ancient Bark, 30 Silver, 10 Crystal |
| Forge 3 | Fang Spear | W | 10 Ancient Bark, 4 Wolf Fang, 2 Leather Scraps, 2 Silver |
| Forge 3 | Flesh Rippers | W | 10 Fenris Hair, 6 Fenris Claw, 10 Silver |
| Forge 3 | Frostner | W | 10 Ancient Bark, 30 Silver, 5 Ymir Flesh, 5 Freeze Gland |
| Forge 3 | Silver Arrow |  | 8 Wood, 1 Silver, 2 Feathers |
| Forge 3 | Silver Knife | W | 2 Wood, 10 Silver, 3 Leather Scraps, 2 Iron |
| Forge 3 | Silver Shield |  | 10 Finewood, 8 Silver |
| Forge 3 | Silver Sword | W | 2 Wood, 40 Silver, 3 Leather Scraps, 5 Iron |
| Mead Ketill 1 | Mead Base: Animal Whispers |  | 5 Onion, 10 Carrot, 1 Pungent Pebbles |
| Mead Ketill 1 | Mead base: Berserkir |  | 10 Mushroom, 10 Yellow Mushroom, 1 Toadstool |
| Workbench 1 | Blob Bomb: Frost | W | 1 Corked Vial, 1 Drake Trophy, 3 Resin |
| Workbench 2 | Fenris Coat |  | 20 Fenris Hair, 5 Wolf Pelt, 10 Leather Scraps |
| Workbench 2 | Fenris Hood |  | 20 Fenris Hair, 2 Wolf Pelt, 1 Cultist Trophy |
| Workbench 2 | Fenris Leggings |  | 20 Fenris Hair, 5 Wolf Pelt, 10 Leather Scraps |
| Workbench 2 | Wolf Fur Cape |  | 6 Wolf Pelt, 4 Silver, 1 Wolf Trophy |
| Workbench 3 | Obsidian Arrow |  | 8 Wood, 4 Obsidian, 2 Feathers |
| Workbench 3 | Poison Arrow |  | 8 Wood, 4 Obsidian, 2 Feathers, 2 Ooze |
| Workbench 4 | Frost Arrow |  | 8 Wood, 4 Obsidian, 2 Feathers, 1 Freeze Gland |

**Plains** (44)

| Station | Item | Weapon | Recipe |
|---|---|---|---|
| Artisan Table 1 | Black Metal Missile |  | 10 Wood, 1 Black Metal |
| Cauldron 1 | Cooked Egg |  | 1 Egg |
| Cauldron 4 | Blood Pudding |  | 2 Thistle, 2 Bloodbag, 4 Barley Flour |
| Cauldron 4 | Fish Wraps |  | 2 Cooked Fish, 4 Barley Flour |
| Food Preparation Table 1 | Bread Dough |  | 10 Barley Flour |
| Food Preparation Table 1 | Misty Fishing Bait |  | 20 Fishing Bait, 1 Lox Trophy |
| Food Preparation Table 1 | Plains Pie Picnic |  | 3 Bread, 2 Lox Meat Pie, 5 Cloudberries, 1 Grasslands Herbalist Harvest |
| Food Preparation Table 1 | Stingy Fishing Bait |  | 20 Fishing Bait, 1 Fuling Trophy |
| Food Preparation Table 1 | Unbaked Lox Pie |  | 2 Cloudberries, 2 Lox Meat, 4 Barley Flour |
| Food Preparation Table 1 | Unbaked Sweetbread |  | 2 Cloudberries, 1 Egg, 1 Barley Flour, 1 Honey |
| Forge 1 | Bracelets of the Brave |  | 5 Black Metal, 5 Lox Pelt, 1 Lox Trophy |
| Forge 1 | Evasion Mantle |  | 5 Black Metal, 1 Fuling Berserker Trophy, 10 Linen Thread |
| Forge 1 | Padded Helmet |  | 10 Iron, 15 Linen Thread |
| Forge 2 | Padded Cuirass |  | 10 Iron, 20 Linen Thread |
| Forge 2 | Padded Greaves |  | 10 Iron, 20 Linen Thread |
| Forge 2 | Vilebone Cage |  | 4 Bear Hide, 3 Vile Ribcage, 4 Linen Thread |
| Forge 2 | Vilebone Drapes |  | 10 Bear Hide, 1 Vile Ribcage, 4 Linen Thread |
| Forge 2 | Vilebone Visage |  | 5 Bear Hide, 1 Vile Trophy |
| Forge 3 | Black Metal Shield |  | 10 Finewood, 8 Black Metal, 5 Chain |
| Forge 3 | Black Metal Tower Shield |  | 15 Finewood, 10 Black Metal, 7 Chain |
| Forge 4 | Black Metal Atgeir | W | 10 Finewood, 30 Black Metal, 5 Linen Thread |
| Forge 4 | Black Metal Axe | W | 6 Finewood, 20 Black Metal, 5 Linen Thread |
| Forge 4 | Black Metal Battleaxe | W | 10 Finewood, 30 Black Metal, 5 Linen Thread |
| Forge 4 | Black Metal Knife | W | 4 Finewood, 10 Black Metal, 5 Linen Thread |
| Forge 4 | Black Metal Sword | W | 2 Finewood, 20 Black Metal, 5 Linen Thread |
| Forge 4 | Porcupine | W | 5 Finewood, 20 Iron, 5 Needle, 10 Linen Thread |
| Forge 4 | Vilebone Maulclaws | W | 2 Bear Hide, 2 Vile Ribcage, 2 Black Metal, 4 Linen Thread |
| Mead Ketill 1 | Barley Wine Base: Fire Resistance |  | 10 Barley, 10 Cloudberries |
| Mead Ketill 1 | Mead Base: Anti-Sting |  | 10 Cloudberries, 3 Grouper, 1 Fragrant Bundle |
| Mead Ketill 1 | Mead Base: Medium Stamina |  | 10 Honey, 10 Cloudberries, 10 Yellow Mushroom |
| Workbench 1 | Blob Bomb: Tar | W | 1 Corked Vial, 1 Growth Trophy, 3 Tar |
| Workbench 1 | Blue Fireworks |  | 1 Basic Fireworks, 1 Blueberries |
| Workbench 1 | Cyan Fireworks |  | 1 Basic Fireworks, 1 Greydwarf Eye |
| Workbench 1 | Green Fireworks |  | 1 Basic Fireworks, 1 Guck |
| Workbench 1 | Lox Saddle |  | 10 Leather Scraps, 20 Linen Thread, 15 Black Metal |
| Workbench 1 | Purple Fireworks |  | 1 Basic Fireworks, 1 Turnip |
| Workbench 1 | Red Fireworks |  | 1 Basic Fireworks, 1 Raspberries |
| Workbench 1 | Yellow Fireworks |  | 1 Basic Fireworks, 1 Dandelion |
| Workbench 2 | Linen Cape |  | 20 Linen Thread, 1 Silver |
| Workbench 2 | Lox Cape |  | 6 Lox Pelt, 2 Silver |
| Workbench 2 | Lox Fur Hood |  | 4 Lox Pelt, 4 Bone Fragments, 2 Writhan Roots |
| Workbench 2 | Lox Fur Jacket |  | 5 Lox Pelt, 8 Bone Fragments, 2 Root |
| Workbench 2 | Lox Fur Trousers |  | 5 Lox Pelt, 8 Bone Fragments, 2 Root |
| Workbench 4 | Needle Arrow |  | 4 Needle, 2 Feathers |

**Mistlands** (53)

| Station | Item | Weapon | Recipe |
|---|---|---|---|
| Artisan Table 1 | Mechanical Spring |  | 1 Refined Eitr, 3 Iron |
| Artisan Table 2 | Ceramic Plate |  | 5 Black Marble |
| Artisan Table 2 | Shield Core |  | 1 Black Core, 1 Surtling Core, 5 Ceramic Plate |
| Black Forge 1 | Arbalest | W | 10 Wood, 8 Iron, 4 Root |
| Black Forge 1 | Bone Bolt |  | 8 Bone Fragments, 2 Feathers |
| Black Forge 1 | Carapace Arrow |  | 4 Carapace, 2 Feathers, 8 Wood |
| Black Forge 1 | Carapace Bolt |  | 2 Carapace, 8 Wood, 2 Feathers |
| Black Forge 1 | Carapace Breastplate |  | 20 Carapace, 3 Scale Hide, 5 Iron, 4 Refined Eitr |
| Black Forge 1 | Carapace Buckler |  | 16 Carapace, 3 Scale Hide, 10 Refined Eitr |
| Black Forge 1 | Carapace Greaves |  | 20 Carapace, 3 Scale Hide, 5 Iron, 4 Refined Eitr |
| Black Forge 1 | Carapace Helmet |  | 16 Carapace, 3 Scale Hide, 2 Mandible, 4 Refined Eitr |
| Black Forge 1 | Carapace Shield |  | 20 Carapace, 3 Scale Hide, 10 Refined Eitr |
| Black Forge 1 | Carapace Spear | W | 10 Yggdrasil Wood, 4 Carapace, 2 Mandible |
| Black Forge 1 | Demolisher | W | 10 Yggdrasil Wood, 20 Iron, 10 Refined Eitr |
| Black Forge 1 | Grappling Hook | W | 10 Yggdrasil Wood, 10 Refined Eitr, 4 Mandible, 1 Hook |
| Black Forge 1 | Himminafl | W | 10 Yggdrasil Wood, 15 Refined Eitr, 5 Silver, 2 Mandible |
| Black Forge 1 | Iron Bolt |  | 8 Wood, 1 Iron, 2 Feathers |
| Black Forge 1 | Jotun Bane | W | 5 Yggdrasil Wood, 15 Iron, 3 Bilebag, 10 Refined Eitr |
| Black Forge 1 | Krom | W | 30 Iron, 20 Bronze, 5 Scale Hide |
| Black Forge 1 | Mistwalker | W | 3 Finewood, 15 Iron, 10 Refined Eitr, 3 Wisp |
| Black Forge 1 | Pulsating Earrings |  | 5 Carapace, 5 Refined Eitr, 1 Gjall Trophy |
| Black Forge 1 | Resounding Shackle |  | 5 Refined Eitr, 5 Scale Hide, 1 Mandible, 1 Seeker Trophy |
| Black Forge 1 | Skoll and Hati | W | 4 Finewood, 10 Iron, 10 Black Metal |
| Black Forge 1 | Skull Splittur | W | 30 Iron, 15 Yggdrasil Wood, 10 Refined Eitr |
| Black Forge 1 | Spinesnap | W | 10 Finewood, 40 Bone Fragments, 10 Refined Eitr |
| Black Forge 2 | Black Metal Bolt |  | 2 Black Metal, 8 Wood, 2 Feathers |
| Cauldron 5 | Mushroom Omelette |  | 3 Egg, 3 Jotun Puffs |
| Cauldron 5 | Salad |  | 3 Jotun Puffs, 3 Onion, 3 Cloudberries |
| Cauldron 5 | Seeker Aspic |  | 2 Seeker Meat, 2 Magecap, 2 Royal Jelly |
| Cauldron 5 | Yggdrasil Porridge |  | 4 Sap, 3 Barley, 2 Royal Jelly |
| Food Preparation Table 1 | Mushrooms Galore á la Mistlands |  | 1 Misthare Supreme, 3 Cooked Seeker Meat, 1 Yggdrasil Porridge, 1 Herbs of the Hidden Hills |
| Food Preparation Table 1 | Uncooked Fish 'n' Bread |  | 1 Anglerfish, 2 Bread Dough |
| Food Preparation Table 1 | Uncooked Honey Glazed Chicken |  | 1 Chicken Meat, 3 Honey, 2 Jotun Puffs |
| Food Preparation Table 1 | Uncooked Meat Platter |  | 1 Seeker Meat, 1 Lox Meat, 1 Hare Meat |
| Food Preparation Table 1 | Uncooked Misthare Supreme |  | 1 Hare Meat, 3 Jotun Puffs, 2 Carrot |
| Food Preparation Table 1 | Uncooked Stuffed Mushroom |  | 3 Magecap, 1 Blood Clot, 2 Turnip |
| Forge 2 | Black Metal Pickaxe | W | 3 Yggdrasil Wood, 25 Black Metal |
| Galdr Table 1 | Dead Raiser | W | 10 Bone Fragments, 16 Refined Eitr, 4 Skeleton Trophy |
| Galdr Table 1 | Eitr-weave Hood |  | 16 Linen Thread, 15 Refined Eitr, 2 Iron |
| Galdr Table 1 | Eitr-weave Robe |  | 20 Linen Thread, 20 Refined Eitr, 10 Feathers, 5 Scale Hide |
| Galdr Table 1 | Eitr-weave Trousers |  | 20 Linen Thread, 20 Refined Eitr, 10 Scale Hide |
| Galdr Table 1 | Feather Cape |  | 10 Feathers, 5 Scale Hide, 20 Refined Eitr |
| Galdr Table 1 | Sealbreaker |  | 9 Sealbreaker Fragment |
| Galdr Table 1 | Staff of Embers | W | 20 Yggdrasil Wood, 4 Surtling Core, 16 Refined Eitr |
| Galdr Table 1 | Staff of Frost | W | 20 Yggdrasil Wood, 4 Freeze Gland, 16 Refined Eitr |
| Galdr Table 1 | Staff of Protection | W | 20 Yggdrasil Wood, 4 Blood Clot, 16 Refined Eitr |
| Mead Ketill 1 | Mead Base: Lightfoot |  | 2 Scale Hide, 5 Feathers, 5 Magecap |
| Mead Ketill 1 | Mead Base: Lingering Eitr |  | 10 Sap, 10 Vineberry Cluster, 10 Magecap |
| Mead Ketill 1 | Mead Base: Lingering Stamina |  | 10 Sap, 10 Cloudberries, 10 Jotun Puffs |
| Mead Ketill 1 | Mead Base: Major Healing |  | 10 Honey, 4 Blood Clot, 5 Royal Jelly |
| Mead Ketill 1 | Mead Base: Minor Eitr |  | 10 Honey, 5 Sap, 2 Jotun Puffs, 5 Magecap |
| Workbench 1 | Bile Bomb | W | 1 Sap, 1 Bilebag, 3 Resin |
| Workbench 1 | Wisplight |  | 1 Silver, 1 Wisp |

**Ashlands** (69)

| Station | Item | Weapon | Recipe |
|---|---|---|---|
| Artisan Table 1 | Flametal Missile |  | 10 Ashwood, 1 Flametal |
| Black Forge 1 | Bell |  | 3 Bell Fragment |
| Black Forge 1 | Brimstone |  | 5 Flametal, 5 Sulfur, 1 Molten Core, 1 Morgen Trophy |
| Black Forge 1 | Charred Arrow |  | 4 Charred Bone, 2 Feathers, 8 Ashwood |
| Black Forge 1 | Charred Bolt |  | 2 Charred Bone, 8 Ashwood, 2 Feathers |
| Black Forge 1 | Jörmundling |  | 5 Flametal, 5 Refined Eitr, 1 Bloodstone, 1 Fallen Valkyrie Trophy |
| Black Forge 2 | Asksvin Saddle |  | 6 Flametal, 20 Linen Thread, 4 Morgen Sinew |
| Black Forge 3 | Ash Fang | W | 10 Ashwood, 16 Charred Bone, 5 Flametal, 5 Bonemaw Tooth |
| Black Forge 3 | Ashen Cape |  | 6 Asksvin Hide, 2 Morgen Sinew, 5 Flametal |
| Black Forge 3 | Berserkir Axes | W | 15 Charred Bone, 24 Flametal, 3 Asksvin Hide |
| Black Forge 3 | Breastplate of Ask |  | 15 Linen Thread, 4 Lox Pelt, 10 Asksvin Hide |
| Black Forge 3 | Flametal Breastplate |  | 20 Flametal, 3 Asksvin Hide, 5 Charred Bone, 1 Morgen Heart |
| Black Forge 3 | Flametal Greaves |  | 20 Flametal, 3 Asksvin Hide, 5 Charred Bone |
| Black Forge 3 | Flametal Helmet |  | 16 Flametal, 3 Asksvin Hide, 2 Charred Bone, 4 Refined Eitr |
| Black Forge 3 | Flametal Mace | W | 10 Charred Bone, 15 Flametal, 5 Sulfur, 3 Asksvin Hide |
| Black Forge 3 | Flametal Shield |  | 10 Ashwood, 8 Flametal, 2 Asksvin Hide |
| Black Forge 3 | Flametal Tower Shield |  | 15 Ashwood, 10 Flametal, 5 Asksvin Hide |
| Black Forge 3 | Hood of Ask |  | 15 Linen Thread, 4 Lox Pelt, 10 Asksvin Hide |
| Black Forge 3 | Nidhögg | W | 3 Charred Bone, 12 Flametal, 2 Asksvin Hide |
| Black Forge 3 | Ripper | W | 10 Ashwood, 8 Flametal, 2 Morgen Sinew, 4 Bonemaw Tooth |
| Black Forge 3 | Slayer | W | 30 Flametal, 5 Asksvin Hide, 3 Morgen Sinew |
| Black Forge 3 | Splitnir | W | 10 Ashwood, 6 Flametal, 2 Asksvin Hide, 3 Bonemaw Tooth |
| Black Forge 3 | Trousers of Ask |  | 15 Linen Thread, 4 Lox Pelt, 10 Asksvin Hide |
| Black Forge 4 | Bleeding Berserkir Axes | W | 1 Berserkir Axes, 5 Flametal, 1 Bloodstone |
| Black Forge 4 | Blood Fang | W | 1 Ash Fang, 5 Flametal, 1 Bloodstone |
| Black Forge 4 | Bloodgeon | W | 1 Flametal Mace, 8 Flametal, 1 Bloodstone |
| Black Forge 4 | Brutal Slayer | W | 1 Slayer, 15 Flametal, 1 Bloodstone |
| Black Forge 4 | Dyrnwyn | W | 1 Dyrnwyn Hilt Fragment, 1 Dyrnwyn Blade Fragment, 1 Dyrnwyn Tip Fragment, 20 Flametal, 1 Bloodstone |
| Black Forge 4 | Klossen | W | 1 Flametal Mace, 8 Flametal, 1 Jade |
| Black Forge 4 | Nidhögg the Bleeding | W | 1 Nidhögg, 6 Flametal, 1 Bloodstone |
| Black Forge 4 | Nidhögg the Primal | W | 1 Nidhögg, 6 Flametal, 1 Jade |
| Black Forge 4 | Nidhögg the Thundering | W | 1 Nidhögg, 6 Flametal, 1 Iolite |
| Black Forge 4 | Primal Berserkir Axes | W | 1 Berserkir Axes, 5 Flametal, 1 Jade |
| Black Forge 4 | Primal Slayer | W | 1 Slayer, 15 Flametal, 1 Jade |
| Black Forge 4 | Root Fang | W | 1 Ash Fang, 5 Flametal, 1 Jade |
| Black Forge 4 | Root Ripper | W | 1 Ripper, 8 Flametal, 1 Jade |
| Black Forge 4 | Scourging Slayer | W | 1 Slayer, 15 Flametal, 1 Iolite |
| Black Forge 4 | Splitnir the Bleeding | W | 1 Splitnir, 6 Flametal, 1 Bloodstone |
| Black Forge 4 | Splitnir the Primal | W | 1 Splitnir, 6 Flametal, 1 Jade |
| Black Forge 4 | Splitnir the Storming | W | 1 Splitnir, 6 Flametal, 1 Iolite |
| Black Forge 4 | Storm Fang | W | 1 Ash Fang, 5 Flametal, 1 Iolite |
| Black Forge 4 | Storm Ripper | W | 1 Ripper, 8 Flametal, 1 Iolite |
| Black Forge 4 | Storm Star | W | 1 Flametal Mace, 8 Flametal, 1 Iolite |
| Black Forge 4 | Thundering Berserkir Axes | W | 1 Berserkir Axes, 5 Flametal, 1 Iolite |
| Black Forge 4 | Wound Ripper | W | 1 Ripper, 8 Flametal, 1 Bloodstone |
| Cauldron 5 | Fiery Svinstew |  | 1 Asksvin Tail, 2 Vineberry Cluster, 1 Smoke Puff |
| Cauldron 5 | Sizzling Berry Broth |  | 3 Sap, 2 Fiddlehead, 2 Vineberry Cluster |
| Cauldron 5 | Spicy Marmalade |  | 3 Vineberry Cluster, 1 Honey, 1 Fiddlehead |
| Cauldron 6 | Marinated Greens |  | 3 Sap, 2 Magecap, 2 Fiddlehead, 2 Smoke Puff |
| Cauldron 6 | Mashed Meat |  | 1 Asksvin Tail, 1 Volture Meat, 1 Fiddlehead |
| Cauldron 6 | Pancakes |  | 1 Oat Milk, 2 Oat Flour, 2 Egg, 2 Blueberries |
| Cauldron 6 | Scorching Medley |  | 3 Jotun Puffs, 3 Onion, 3 Fiddlehead |
| Cauldron 6 | Sparkling Shroomshake |  | 4 Sap, 2 Vineberry Cluster, 2 Smoke Puff, 2 Magecap |
| Food Preparation Table 1 | Ashlands Gourmet Bowl |  | 3 Cooked Asksvin Tail, 5 Vineberry Cluster, 2 Scorching Medley, 1 Fiery Spice Powder |
| Food Preparation Table 1 | Hot Fishing Bait |  | 20 Fishing Bait, 1 Warrior Trophy |
| Food Preparation Table 1 | Uncooked Piquant Pie |  | 2 Vineberry Cluster, 2 Asksvin Tail, 4 Barley Flour |
| Food Preparation Table 1 | Uncooked Roasted Crust Pie |  | 2 Vineberry Cluster, 1 Volture Egg, 4 Barley Flour |
| Galdr Table 2 | Asksvin Cloak |  | 6 Asksvin Hide, 2 Morgen Sinew |
| Galdr Table 2 | Dundr | W | 10 Ashwood, 4 Flametal, 3 Celestial Feather, 1 Bloodstone |
| Galdr Table 2 | Hood of Embla |  | 16 Linen Thread, 15 Refined Eitr, 2 Asksvin Hide |
| Galdr Table 2 | Robes of Embla |  | 20 Linen Thread, 20 Refined Eitr, 10 Asksvin Hide, 5 Flametal |
| Galdr Table 2 | Staff of Fracturing | W | 15 Charred Bone, 5 Ashwood, 8 Proustite Powder |
| Galdr Table 2 | Staff of the Wild | W | 15 Ashwood, 10 Fiddlehead, 3 Celestial Feather, 1 Jade |
| Galdr Table 2 | Trollstav | W | 15 Charred Bone, 1 Troll Trophy, 3 Flametal, 1 Bloodstone |
| Galdr Table 2 | Trousers of Embla |  | 20 Linen Thread, 20 Refined Eitr, 10 Asksvin Hide |
| Mead Ketill 1 | Mead Base: Lingering Health |  | 10 Sap, 10 Vineberry Cluster, 10 Smoke Puff |
| Workbench 1 | Blob Bomb: Lava | W | 1 Corked Vial, 10 Sulfur, 10 Proustite Powder |
| Workbench 1 | Explosive Payload |  | 2 Asksvin Hide, 2 Sulfur, 3 Proustite Powder |
| Workbench 1 | Grausten Payload |  | 10 Grausten |

**Deep North** (108)

| Station | Item | Weapon | Recipe |
|---|---|---|---|
| Artisan Table 1 | Bloodgold Missile |  | 10 Timberwood, 1 Bloodgold |
| Black Forge 1 | Bloodgold Arrow |  | 1 Bloodgold, 2 Feathers, 8 Timberwood |
| Black Forge 1 | Bloodgold Bolt |  | 1 Bloodgold, 8 Timberwood, 2 Feathers |
| Black Forge 1 | Bloodgold Payload |  | 2 Ice, 2 Bloodgold, 3 Proustite Powder |
| Black Forge 1 | Neckstabber |  | 5 Bloodgold, 5 Long Claws, 1 Moose Trophy |
| Black Forge 1 | Witch Crown |  | 5 Bloodgold, 5 Nornathread, 1 Hexen Trophy |
| Black Forge 2 | Moose Saddle |  | 4 Bloodgold, 5 Seal Pelt, 5 Timberwood, 15 Linen Thread |
| Black Forge 4 | Breastplate of the Protector |  | 20 Bloodgold, 1 Mould: Breastplate of the Protector, 8 Moose Hide, 4 Leather Straps |
| Black Forge 4 | Cast: Breastplate of the Protector |  | 20 Bloodgold, 1 Mould: Breastplate of the Protector, 8 Moose Hide, 4 Leather Straps |
| Black Forge 4 | Cast: Chestpiece of the Vanguard |  | 12 Bloodgold, 1 Mould: Chestpiece of the Vanguard, 8 Elaking Hair Bundle, 4 Leather Straps |
| Black Forge 4 | Cast: Helmet of the Protector |  | 20 Bloodgold, 1 Mould: Helmet of the Protector, 4 Moose Hide |
| Black Forge 4 | Cast: Hood of the Vanguard |  | 5 Seal Pelt, 1 Mould: Hood of the Vanguard, 5 Moose Hide, 1 Moose Sinew |
| Black Forge 4 | Cast: Intricate Key |  | 5 Bloodgold, 1 Mould: Intricate Key |
| Black Forge 4 | Cast: Nord Atgeir |  | 20 Bloodgold, 1 Mould: Nord Atgeir, 10 Timberwood |
| Black Forge 4 | Cast: Nord Axe |  | 20 Bloodgold, 1 Mould: Nord Axe, 10 Timberwood |
| Black Forge 4 | Cast: Nord Bow |  | 20 Bloodgold, 1 Mould: Nord Bow, 10 Timberwood |
| Black Forge 4 | Cast: Nord Buckler |  | 10 Bloodgold, 1 Mould: Nord Buckler, 10 Timberwood |
| Black Forge 4 | Cast: Nord Crossbow |  | 20 Bloodgold, 1 Mould: Nord Crossbow, 10 Timberwood |
| Black Forge 4 | Cast: Nord Dagger |  | 20 Bloodgold, 1 Mould: Nord Dagger, 10 Timberwood |
| Black Forge 4 | Cast: Nord Greataxe |  | 20 Bloodgold, 1 Mould: Nord Greataxe, 10 Timberwood |
| Black Forge 4 | Cast: Nord Greatshield |  | 20 Bloodgold, 1 Mould: Nord Greatshield, 20 Timberwood |
| Black Forge 4 | Cast: Nord Greatsword |  | 20 Bloodgold, 1 Mould: Nord Greatsword, 2 Frozen Branch |
| Black Forge 4 | Cast: Nord Knucklechains |  | 20 Bloodgold, 1 Mould: Nord Knucklechains, 2 Long Claws |
| Black Forge 4 | Cast: Nord Mace |  | 20 Bloodgold, 1 Mould: Nord Mace, 10 Timberwood |
| Black Forge 4 | Cast: Nord Shield |  | 15 Bloodgold, 1 Mould: Nord Shield, 10 Timberwood |
| Black Forge 4 | Cast: Nord Sledge |  | 20 Bloodgold, 1 Mould: Nord Sledge, 10 Timberwood |
| Black Forge 4 | Cast: Nord Spear |  | 20 Bloodgold, 1 Mould: Nord Spear, 10 Timberwood |
| Black Forge 4 | Cast: Nord Sword |  | 20 Bloodgold, 1 Mould: Nord Sword, 10 Timberwood |
| Black Forge 4 | Cast: Trousers of the Protector |  | 20 Bloodgold, 1 Mould: Trousers of the Protector, 8 Moose Hide, 4 Leather Straps |
| Black Forge 4 | Cast: Trousers of the Vanguard |  | 12 Bloodgold, 1 Mould: Trousers of the Vanguard, 8 Elaking Hair Bundle, 4 Seal Pelt |
| Black Forge 4 | Chestpiece of the Vanguard |  | 12 Bloodgold, 1 Mould: Chestpiece of the Vanguard, 8 Elaking Hair Bundle, 4 Leather Straps |
| Black Forge 4 | Crown of Valheim |  | 5 Bloodgold, 1 Crown Jewel |
| Black Forge 4 | Frostfire Atgeir | W | 1 Nord Atgeir, 20 Bloodgold, 1 Frostfire Essence |
| Black Forge 4 | Frostfire Axe | W | 1 Nord Axe, 20 Bloodgold, 1 Frostfire Essence |
| Black Forge 4 | Frostfire Bow | W | 1 Nord Bow, 20 Bloodgold, 1 Frostfire Essence |
| Black Forge 4 | Frostfire Crossbow | W | 1 Nord Crossbow, 20 Bloodgold, 1 Frostfire Essence |
| Black Forge 4 | Frostfire Dagger | W | 1 Nord Dagger, 20 Bloodgold, 1 Frostfire Essence |
| Black Forge 4 | Frostfire Greataxe | W | 1 Nord Greataxe, 20 Bloodgold, 1 Frostfire Essence |
| Black Forge 4 | Frostfire Greatsword | W | 1 Nord Greatsword, 20 Bloodgold, 1 Frostfire Essence |
| Black Forge 4 | Frostfire Knucklechains | W | 1 Nord Knucklechains, 20 Bloodgold, 1 Frostfire Essence |
| Black Forge 4 | Frostfire Mace | W | 1 Nord Mace, 20 Bloodgold, 1 Frostfire Essence |
| Black Forge 4 | Frostfire Sledge | W | 1 Nord Sledge, 20 Bloodgold, 1 Frostfire Essence |
| Black Forge 4 | Frostfire Spear | W | 1 Nord Spear, 20 Bloodgold, 1 Frostfire Essence |
| Black Forge 4 | Frostfire Sword | W | 1 Nord Sword, 20 Bloodgold, 1 Frostfire Essence |
| Black Forge 4 | Helmet of the Protector |  | 20 Bloodgold, 1 Mould: Helmet of the Protector, 4 Moose Hide |
| Black Forge 4 | Hood of the Vanguard |  | 5 Seal Pelt, 1 Mould: Hood of the Vanguard, 5 Moose Hide, 1 Moose Sinew |
| Black Forge 4 | Moose Hide Cape |  | 6 Moose Hide, 2 Moose Sinew, 5 Bloodgold |
| Black Forge 4 | Nord Atgeir | W | 20 Bloodgold, 1 Mould: Nord Atgeir, 10 Timberwood |
| Black Forge 4 | Nord Axe | W | 20 Bloodgold, 1 Mould: Nord Axe, 10 Timberwood |
| Black Forge 4 | Nord Bow | W | 20 Bloodgold, 1 Mould: Nord Bow, 10 Timberwood |
| Black Forge 4 | Nord Buckler |  | 10 Bloodgold, 1 Mould: Nord Buckler, 10 Timberwood |
| Black Forge 4 | Nord Crossbow | W | 20 Bloodgold, 1 Mould: Nord Crossbow, 10 Timberwood |
| Black Forge 4 | Nord Dagger | W | 20 Bloodgold, 1 Mould: Nord Dagger, 10 Timberwood |
| Black Forge 4 | Nord Greataxe | W | 20 Bloodgold, 1 Mould: Nord Greataxe, 10 Timberwood |
| Black Forge 4 | Nord Greatshield |  | 20 Bloodgold, 1 Mould: Nord Greatshield, 20 Timberwood |
| Black Forge 4 | Nord Greatsword | W | 20 Bloodgold, 1 Mould: Nord Greatsword, 2 Frozen Branch |
| Black Forge 4 | Nord Knucklechains | W | 20 Bloodgold, 1 Mould: Nord Knucklechains, 10 Timberwood |
| Black Forge 4 | Nord Mace | W | 20 Bloodgold, 1 Mould: Nord Mace, 10 Timberwood |
| Black Forge 4 | Nord Shield |  | 15 Bloodgold, 1 Mould: Nord Shield, 10 Timberwood |
| Black Forge 4 | Nord Sledge | W | 20 Bloodgold, 1 Mould: Nord Sledge, 10 Timberwood |
| Black Forge 4 | Nord Spear | W | 20 Bloodgold, 1 Mould: Nord Spear, 10 Timberwood |
| Black Forge 4 | Nord Sword | W | 20 Bloodgold, 1 Mould: Nord Sword, 10 Timberwood |
| Black Forge 4 | Thunderblood Atgeir | W | 1 Nord Atgeir, 20 Bloodgold, 1 Thunderblood Essence |
| Black Forge 4 | Thunderblood Axe | W | 1 Nord Axe, 20 Bloodgold, 1 Thunderblood Essence |
| Black Forge 4 | Thunderblood Bow | W | 1 Nord Bow, 20 Bloodgold, 1 Thunderblood Essence |
| Black Forge 4 | Thunderblood Crossbow | W | 1 Nord Crossbow, 20 Bloodgold, 1 Thunderblood Essence |
| Black Forge 4 | Thunderblood Dagger | W | 1 Nord Dagger, 20 Bloodgold, 1 Thunderblood Essence |
| Black Forge 4 | Thunderblood Greataxe | W | 1 Nord Greataxe, 20 Bloodgold, 1 Thunderblood Essence |
| Black Forge 4 | Thunderblood Greatsword | W | 1 Nord Greatsword, 20 Bloodgold, 1 Thunderblood Essence |
| Black Forge 4 | Thunderblood Knucklechains | W | 1 Nord Knucklechains, 20 Bloodgold, 1 Thunderblood Essence |
| Black Forge 4 | Thunderblood Mace | W | 1 Nord Mace, 20 Bloodgold, 1 Thunderblood Essence |
| Black Forge 4 | Thunderblood Sledge | W | 1 Nord Sledge, 20 Bloodgold, 1 Thunderblood Essence |
| Black Forge 4 | Thunderblood Spear | W | 1 Nord Spear, 20 Bloodgold, 1 Thunderblood Essence |
| Black Forge 4 | Thunderblood Sword | W | 1 Nord Sword, 20 Bloodgold, 1 Thunderblood Essence |
| Black Forge 4 | Trousers of the Protector |  | 20 Bloodgold, 1 Mould: Trousers of the Protector, 8 Moose Hide, 4 Leather Straps |
| Black Forge 4 | Trousers of the Vanguard |  | 12 Bloodgold, 1 Mould: Trousers of the Vanguard, 8 Elaking Hair Bundle, 4 Seal Pelt |
| Cauldron 6 | Lingonberry Juice |  | 5 Lingonberries, 5 Ice |
| Cauldron 6 | Oatmeal |  | 2 Oats, 2 Lingonberries, 1 Oat Milk |
| Cauldron 7 | Fish Soup |  | 3 Raw Fish, 2 Kale, 2 Ice |
| Cauldron 7 | Meat In Bread |  | 1 Moose Meat, 2 Kale, 1 Oat Flour, 2 Lingonberries |
| Cauldron 7 | Meatballs and Poteitr |  | 1 Moose Meat, 2 Lingonberries, 2 Poteitr |
| Cauldron 7 | Seal Meat Soup |  | 2 Seal Blubber, 2 Kale, 2 Ice |
| Cauldron 7 | Smoked Fish |  | 1 Raw Fish, 1 Kale, 1 Poteitr |
| Cauldron 7 | Smoked Moose Meat |  | 1 Moose Meat, 2 Kale |
| Food Preparation Table 1 | Northern Morning Fare |  | 3 Cooked Moose Meat, 5 Poteitr, 2 Oat Flour, 1 Seasoning of the Gourd |
| Food Preparation Table 1 | Oven Pancake Batter |  | 1 Moose Meat, 2 Poteitr, 2 Lingonberries, 2 Oat Flour |
| Food Preparation Table 1 | Raw Fish |  | 1 Perch, 1 Pike, 1 Tuna, 1 Tetra, 1 Trollfish, 1 Giant Herring, 1 Grouper, 1 Coral Cod, 1 Anglerfish, 1 Northern Salmon, 1 Magmafish, 1 Pufferfish |
| Food Preparation Table 1 | Raw Kale Chips |  | 12 Kale |
| Food Preparation Table 1 | Unbaked Poteitr |  | 1 Seal Blubber, 2 Kale, 1 Poteitr, 2 Oat Flour |
| Galdr Table 3 | Cast: Echo Spike |  | 10 Bloodgold, 4 Nornathread, 1 Frostfire Essence, 1 Mould: Echo Spike |
| Galdr Table 3 | Cast: Headdress of the Caller |  | 2 Moose Sinew, 1 Mould: Headdress of the Caller, 1 Moose Trophy, 3 Nornathread |
| Galdr Table 3 | Cast: Lightning Strike |  | 10 Bloodgold, 5 Nornathread, 1 Thunderblood Essence, 1 Mould: Lightning Strike |
| Galdr Table 3 | Cast: Northern Vengeance |  | 10 Ice, 5 Nornathread, 1 Hexen Trophy, 1 Mould: Northern Vengeance |
| Galdr Table 3 | Cast: Robes of the Caller |  | 6 Bloodgold, 1 Mould: Robes of the Caller, 6 Moose Hide, 5 Nornathread |
| Galdr Table 3 | Cast: Spirit Caller |  | 8 Frozen Branch, 5 Nornathread, 1 Moose Trophy, 1 Mould: Spirit Caller |
| Galdr Table 3 | Cast: Trousers of the Caller |  | 6 Bloodgold, 1 Mould: Trousers of the Caller, 6 Moose Hide, 5 Nornathread |
| Galdr Table 3 | Echo Spike | W | 10 Bloodgold, 4 Nornathread, 1 Frostfire Essence |
| Galdr Table 3 | Headdress of the Caller |  | 2 Moose Sinew, 1 Mould: Headdress of the Caller, 1 Moose Trophy, 3 Nornathread |
| Galdr Table 3 | Lightning Strike | W | 10 Bloodgold, 5 Nornathread, 1 Thunderblood Essence |
| Galdr Table 3 | Northern Vengeance | W | 10 Ice, 5 Nornathread, 1 Hexen Trophy |
| Galdr Table 3 | Robes of the Caller |  | 6 Bloodgold, 1 Mould: Robes of the Caller, 6 Moose Hide, 5 Nornathread |
| Galdr Table 3 | Spirit Caller | W | 8 Frozen Branch, 5 Nornathread, 1 Moose Trophy |
| Galdr Table 3 | Trousers of the Caller |  | 6 Bloodgold, 1 Mould: Trousers of the Caller, 6 Moose Hide, 5 Nornathread |
| Galdr Table 4 | Cape of the Caller |  | 6 Seal Pelt, 2 Nornathread, 5 Bloodgold, 15 Refined Eitr |
| Mead Ketill 1 | Oat Milk |  | 5 Oats, 5 Ice |
| Workbench 1 | Blob Bomb: Pulp | W | 1 Corked Vial, 1 Pulp Trophy, 3 Dead Pulp |
| Workbench 1 | Ember Charge | W | 2 Seal Pelt, 1 Embers |
| Workbench 1 | Fishing Hat |  | 1 Perch, 1 Pike, 1 Tuna, 1 Tetra, 1 Trollfish, 1 Giant Herring, 1 Grouper, 1 Coral Cod, 1 Anglerfish, 1 Northern Salmon, 1 Magmafish, 1 Pufferfish |

### The Blacksmith `all-weapon-craft`

- **Requirement:** craft 145 different weapons, marked **W** above, plus the three below that need no station.
- **Method:** as for The Artisan. The gem and Nord variants at the Black Forge are the bulk.
- **Loadout note:** Warfare hides three vanilla weapons and the vanilla gem weapons. With its `Craft all weapons achievement` set to Vanilla, making Warfare's version at the Runeforge counts instead (`loadout.md` section 5). Confirm this with the first hidden weapon (U).

Weapons made with no station, so they count for The Blacksmith only:

| Item | Recipe |
|---|---|
| Stone Axe | 5 Wood, 4 Stone |
| Club | 6 Wood |
| Torch | 1 Wood, 1 Resin |

### The Master Chef `all-food-cooked`

- **Requirement:** make 82 different foods. The list includes the uncooked versions of pies and breads, so both steps count.
- **Method:** cook one of each as soon as its biome opens. Use a Cooking Station, Iron Cooking Station, Cauldron, Food Preparation Table and Stone Oven.
- **Best stage:** Deep North.
- **Combine:** The Cook, The Gourmet, No Adventuring On an Empty Stomach.
- **Feast platters are not on this list.** They count for The Artisan and The Gourmet, so this one does not have to wait for Kall. `stages.md` says the full cooking list must wait; that holds for eating and crafting, not here.
- **Pitfall:** burnt food is not on the list.

**Meadows** (4)

| Station | Dish | Made from |
|---|---|---|
| Cooking Station | Cooked Boar Meat | Boar Meat |
| Cooking Station | Cooked Deer Meat | Deer Meat |
| Cooking Station | Cooked Fish | Raw Fish |
| Cooking Station | Grilled Neck Tail | Neck Tail |

**Black Forest** (7)

| Station | Dish | Made from |
|---|---|---|
| Cauldron 1 | Boar Jerky | 1 Boar Meat, 1 Honey |
| Cauldron 1 | Carrot Soup | 1 Mushroom, 3 Carrot |
| Cauldron 1 | Deer Stew | 1 Cooked Deer Meat, 1 Blueberries, 1 Carrot |
| Cauldron 1 | Minced Meat Sauce | 1 Boar Meat, 1 Neck Tail, 1 Carrot |
| Cauldron 1 | Pulled Bear | 1 Cooked Bear Meat, 2 Carrot, 1 Blueberries |
| Cauldron 1 | Queen's Jam | 8 Raspberries, 6 Blueberries |
| Cooking Station | Cooked Bear Meat | Bear Meat |

**Swamp** (6)

| Station | Dish | Made from |
|---|---|---|
| Cauldron 2 | Black Soup | 1 Bloodbag, 1 Honey, 1 Turnip |
| Cauldron 2 | Muckshake | 1 Ooze, 2 Raspberries, 2 Blueberries |
| Cauldron 2 | Sausages | 4 Entrails, 1 Boar Meat, 1 Thistle |
| Cauldron 2 | Serpent Stew | 1 Mushroom, 1 Cooked Serpent Meat, 2 Honey |
| Cauldron 2 | Turnip Stew | 1 Boar Meat, 3 Turnip |
| Iron Cooking Station | Cooked Serpent Meat | Serpent Meat |

**Mountain** (5)

| Station | Dish | Made from |
|---|---|---|
| Cauldron 2 | Onion Soup | 3 Onion |
| Cauldron 3 | Eyescream | 3 Greydwarf Eye, 1 Freeze Gland |
| Cauldron 3 | Wolf Jerky | 1 Wolf Meat, 1 Honey |
| Cauldron 3 | Wolf Skewer | 1 Wolf Meat, 2 Mushroom, 1 Onion |
| Cooking Station | Cooked Wolf Meat | Wolf Meat |

**Plains** (11)

| Station | Dish | Made from |
|---|---|---|
| Cauldron 1 | Cooked Egg | 1 Egg |
| Cauldron 4 | Blood Pudding | 2 Thistle, 2 Bloodbag, 4 Barley Flour |
| Cauldron 4 | Fish Wraps | 2 Cooked Fish, 4 Barley Flour |
| Cooking Station | Cooked Chicken Meat | Chicken Meat |
| Food Preparation Table 1 | Bread Dough | 10 Barley Flour |
| Food Preparation Table 1 | Unbaked Lox Pie | 2 Cloudberries, 2 Lox Meat, 4 Barley Flour |
| Food Preparation Table 1 | Unbaked Sweetbread | 2 Cloudberries, 1 Egg, 1 Barley Flour, 1 Honey |
| Iron Cooking Station | Cooked Lox Meat | Lox Meat |
| Stone Oven | Bread | Bread Dough |
| Stone Oven | Fish 'n' Bread | Uncooked Fish 'n' Bread |
| Stone Oven | Lox Meat Pie | Unbaked Lox Pie |

**Mistlands** (15)

| Station | Dish | Made from |
|---|---|---|
| Cauldron 5 | Mushroom Omelette | 3 Egg, 3 Jotun Puffs |
| Cauldron 5 | Salad | 3 Jotun Puffs, 3 Onion, 3 Cloudberries |
| Cauldron 5 | Seeker Aspic | 2 Seeker Meat, 2 Magecap, 2 Royal Jelly |
| Cauldron 5 | Yggdrasil Porridge | 4 Sap, 3 Barley, 2 Royal Jelly |
| Cooking Station | Cooked Hare Meat | Hare Meat |
| Food Preparation Table 1 | Uncooked Fish 'n' Bread | 1 Anglerfish, 2 Bread Dough |
| Food Preparation Table 1 | Uncooked Honey Glazed Chicken | 1 Chicken Meat, 3 Honey, 2 Jotun Puffs |
| Food Preparation Table 1 | Uncooked Meat Platter | 1 Seeker Meat, 1 Lox Meat, 1 Hare Meat |
| Food Preparation Table 1 | Uncooked Misthare Supreme | 1 Hare Meat, 3 Jotun Puffs, 2 Carrot |
| Food Preparation Table 1 | Uncooked Stuffed Mushroom | 3 Magecap, 1 Blood Clot, 2 Turnip |
| Iron Cooking Station | Cooked Seeker Meat | Seeker Meat |
| Stone Oven | Honey Glazed Chicken | Uncooked Honey Glazed Chicken |
| Stone Oven | Meat Platter | Uncooked Meat Platter |
| Stone Oven | Misthare Supreme | Uncooked Misthare Supreme |
| Stone Oven | Stuffed Mushroom | Uncooked Stuffed Mushroom |

**Ashlands** (15)

| Station | Dish | Made from |
|---|---|---|
| Cauldron 5 | Fiery Svinstew | 1 Asksvin Tail, 2 Vineberry Cluster, 1 Smoke Puff |
| Cauldron 5 | Sizzling Berry Broth | 3 Sap, 2 Fiddlehead, 2 Vineberry Cluster |
| Cauldron 5 | Spicy Marmalade | 3 Vineberry Cluster, 1 Honey, 1 Fiddlehead |
| Cauldron 6 | Marinated Greens | 3 Sap, 2 Magecap, 2 Fiddlehead, 2 Smoke Puff |
| Cauldron 6 | Mashed Meat | 1 Asksvin Tail, 1 Volture Meat, 1 Fiddlehead |
| Cauldron 6 | Pancakes | 1 Oat Milk, 2 Oat Flour, 2 Egg, 2 Blueberries |
| Cauldron 6 | Scorching Medley | 3 Jotun Puffs, 3 Onion, 3 Fiddlehead |
| Cauldron 6 | Sparkling Shroomshake | 4 Sap, 2 Vineberry Cluster, 2 Smoke Puff, 2 Magecap |
| Food Preparation Table 1 | Uncooked Piquant Pie | 2 Vineberry Cluster, 2 Asksvin Tail, 4 Barley Flour |
| Food Preparation Table 1 | Uncooked Roasted Crust Pie | 2 Vineberry Cluster, 1 Volture Egg, 4 Barley Flour |
| Iron Cooking Station | Cooked Asksvin Tail | Asksvin Tail |
| Iron Cooking Station | Cooked Bonemaw Meat | Bonemaw Meat |
| Iron Cooking Station | Cooked Volture Meat | Volture Meat |
| Stone Oven | Piquant Pie | Uncooked Piquant Pie |
| Stone Oven | Roasted Crust Pie | Uncooked Roasted Crust Pie |

**Deep North** (19)

| Station | Dish | Made from |
|---|---|---|
| Cauldron 6 | Lingonberry Juice | 5 Lingonberries, 5 Ice |
| Cauldron 6 | Oatmeal | 2 Oats, 2 Lingonberries, 1 Oat Milk |
| Cauldron 7 | Fish Soup | 3 Raw Fish, 2 Kale, 2 Ice |
| Cauldron 7 | Meat In Bread | 1 Moose Meat, 2 Kale, 1 Oat Flour, 2 Lingonberries |
| Cauldron 7 | Meatballs and Poteitr | 1 Moose Meat, 2 Lingonberries, 2 Poteitr |
| Cauldron 7 | Seal Meat Soup | 2 Seal Blubber, 2 Kale, 2 Ice |
| Cauldron 7 | Smoked Fish | 1 Raw Fish, 1 Kale, 1 Poteitr |
| Cauldron 7 | Smoked Moose Meat | 1 Moose Meat, 2 Kale |
| Food Preparation Table 1 | Oven Pancake Batter | 1 Moose Meat, 2 Poteitr, 2 Lingonberries, 2 Oat Flour |
| Food Preparation Table 1 | Raw Fish | 1 Perch, 1 Pike, 1 Tuna, 1 Tetra, 1 Trollfish, 1 Giant Herring, 1 Grouper, 1 Coral Cod, 1 Anglerfish, 1 Northern Salmon, 1 Magmafish, 1 Pufferfish |
| Food Preparation Table 1 | Raw Kale Chips | 12 Kale |
| Food Preparation Table 1 | Unbaked Poteitr | 1 Seal Blubber, 2 Kale, 1 Poteitr, 2 Oat Flour |
| Iron Cooking Station | Cooked Moose Meat | Moose Meat |
| Mead Ketill 1 | Oat Milk | 5 Oats, 5 Ice |
| Stone Oven | Baked Poteitr | Unbaked Poteitr |
| Stone Oven | Cooked Seal Blubber | Seal Blubber |
| Stone Oven | Frosted Sweetbread | Unbaked Sweetbread |
| Stone Oven | Kale Chips | Raw Kale Chips |
| Stone Oven | Oven Pancake | Oven Pancake Batter |

### The Gourmet `all-food-eaten`

- **Requirement:** eat 96 different foods: the 68 finished dishes from the table above plus the 28 below.
- **Method:** eat one of everything the first time you make it.
- **Finish:** the last feast, Northern Morning Fare, needs Seasoning of the Gourd, sold by the Bog Witch only after Kall's third phase. **This achievement cannot be completed before the final boss.**
- **Feasts:** buy the Serving Tray (Bog Witch, 140 coins). Each other feast needs a spice from her. One bite counts; a feast holds ten.
- **Pitfall:** raw foods are easy to forget, above all Royal Jelly, Fiddlehead, Smoke Puff and Glow Worm.

| Food | How | Stage |
|---|---|---|
| Blueberries | Bush | Black Forest |
| Carrot | Farm | Black Forest |
| Cloudberries | Bush | Plains |
| Ashlands Gourmet Bowl | Craft its platter at the Food Preparation Table, set it down with the Serving Tray, then eat from it | Ashlands, spice after Fader |
| Black Forest Buffet Platter | Craft its platter at the Food Preparation Table, set it down with the Serving Tray, then eat from it | Swamp |
| Northern Morning Fare | Craft its platter at the Food Preparation Table, set it down with the Serving Tray, then eat from it | Deep North, spice after Kall |
| Whole Roasted Meadow Boar | Craft its platter at the Food Preparation Table, set it down with the Serving Tray, then eat from it | Swamp |
| Mushrooms Galore á la Mistlands | Craft its platter at the Food Preparation Table, set it down with the Serving Tray, then eat from it | Mistlands, spice after The Queen |
| Hearty Mountain Logger's Stew | Craft its platter at the Food Preparation Table, set it down with the Serving Tray, then eat from it | Mountain |
| Sailor's Bounty | Craft its platter at the Food Preparation Table, set it down with the Serving Tray, then eat from it | Swamp |
| Plains Pie Picnic | Craft its platter at the Food Preparation Table, set it down with the Serving Tray, then eat from it | Plains |
| Swamp Dweller's Delight | Craft its platter at the Food Preparation Table, set it down with the Serving Tray, then eat from it | Swamp |
| Fiddlehead | Pick | Ashlands |
| Luminous Larva | Pick | Deep North |
| Honey | Beehive | Meadows |
| Kale | Farm | Deep North |
| Lingonberries | Bush | Deep North |
| Mushroom | Pick | Meadows |
| Jotun Puffs | Pick or farm | Mistlands |
| Magecap | Pick or farm | Mistlands |
| Smoke Puff | Pick | Ashlands |
| Yellow Mushroom | Pick in burial chambers and sunken crypts | Black Forest |
| Oats | Farm | Plains |
| Onion | Farm | Mountain |
| Poteitr | Farm | Deep North |
| Raspberries | Bush | Meadows |
| Royal Jelly | Infested Mines | Mistlands |
| Vineberry Cluster | Vine | Black Forest |

### The Cook `grind-cook`

- **Requirement:** 100 foods crafted.
- **Method:** craft any food through the crafting menu (Cauldron or Food Preparation Table). Only that menu was found to raise this counter; meat taken off a Cooking Station was not (A1, `InventoryGui.DoCrafting`).
- **Stage:** starts with the Cauldron in the Black Forest; arrives on its own by the Swamp or Mountain.

### The Chosen One `build-dyrnwyn`

- **Requirement:** craft Dyrnwyn.
- **Recipe:** Black Forge level 4: Hilt, Blade and Tip fragments, 20 Flametal, 1 Bloodstone.
- **Fragments:** all in Ashlands, in three different Places of Mystery. The hilt drops from Lord Reto (100%). The blade and the tip lie in the other two.
- **Stage:** Ashlands. Read runestones and explore the coast and inland for the three sites.
- **Pitfall:** each site exists **once per world**, so there is one set. Put every fragment straight into a base chest. Never carry one on a boss run. The fallback is the same three sites in a second world.
- **Combine:** Odin is Pleased.

## 6. Building

### The Carpenter `all-build-pieces`

- **Requirement:** place 394 different pieces yourself: 387 ordinary and 7 seasonal.
- **Method:** in each biome, place one of everything new on a spare plot, then remove it. Removing returns the materials and does not undo the credit.
- **Bought parts:** Barber Kit (Hildir 600), Iron Pit (Hildir 75), Barrel Hoops (Haldor 100), Candle Wick (Bog Witch 100), Basic Fireworks if wanted (Hildir 50).
- **Mysterious Rock** needs a Mysterious Rock item from the Big Rock clearing, a Black Forest site that exists once per world. It holds 16 of them.
- **Crops and saplings** planted with the Cultivator are not on the list.

**Seasonal pieces.** The game reads the date from the device. Outside the window the piece is not in the menu.

| Window | Piece | Materials | Ready from |
|---|---|---|---|
| 1 June to 6 July | Maypole | 10 Wood, 4 Dandelion, 4 Thistle | Black Forest |
| 1 October to 6 November | Jack-o-turnip | 4 Turnip, 2 Resin | Swamp |
| 1 December to 6 January | Yule Tree | 10 Wood, 1 Fir Cone | Black Forest |
| 1 December to 6 January | Yule Garland | 2 Finewood, 1 Pine Cone | Black Forest |
| 1 December to 6 January | Yuleklapp | 2 Finewood, 1 Bone Fragments (two other recipes) | Black Forest |
| 1 December to 6 January | Mistletoe | 1 Finewood, 1 Red Jute | Mountain |
| 1 December to 6 January | Yule Wreath | 4 Pine Cone, 1 Red Jute, 1 Finewood | Mountain |

- **Plan:** set the materials aside in a labelled chest and place the pieces on the first play day inside a window.
- **Red Jute** comes from Cultists (always 1 to 3) and frost cave hangings.
- As of 31 December 2026 the Yule window closes on 6 January 2027. A new character is unlikely to have Red Jute by then. The next windows are June, October and December 2027.
- **Changing the device clock** is not an in-game system. Treat it as excluded unless the owner decides otherwise.
- A mod that lifts the date limit exists (SeasonalContentUnlocked, A6). Whether it works on 1.0.32 and leaves achievements alone is unknown (U). **Owner decision.**

**Meadows** (60)

| Station | Piece | Materials |
|---|---|---|
| By hand / none | Bone Stack | 50 Bone Fragments |
| By hand / none | Campfire | 5 Stone, 2 Wood |
| By hand / none | Coal Pile | 50 Coal |
| By hand / none | Coin Pile | 999 Coins |
| By hand / none | Coin Stack | 99 Coins |
| By hand / none | Cooking Station | 2 Wood |
| By hand / none | Flint Pile | 50 Flint |
| By hand / none | Sign | 2 Wood, 1 Coal |
| By hand / none | Stone Pile | 50 Stone |
| By hand / none | Wood Stack | 50 Wood |
| By hand / none | Workbench | 10 Wood |
| Workbench | Bed | 8 Wood |
| Workbench | Beehive | 10 Wood, 1 Queen Bee |
| Workbench | Chest | 10 Wood |
| Workbench | Chopping Block | 10 Wood, 10 Flint |
| Workbench | Deer Rug | 4 Deer Hide |
| Workbench | Raft | 20 Wood, 6 Leather Scraps, 6 Resin |
| Workbench | Roundpole Fence | 1 Wood |
| Workbench | Roundpole Gate | 4 Wood |
| Workbench | Stakewall | 4 Wood |
| Workbench | Standing Wood Torch | 2 Wood, 2 Resin |
| Workbench | Stone Fence | 4 Stone |
| Workbench | Tanning Rack | 10 Wood, 15 Flint, 20 Leather Scraps, 5 Deer Hide |
| Workbench | Thatch Roof 26° | 2 Wood |
| Workbench | Thatch Roof 45° | 2 Wood |
| Workbench | Thatch Roof 67° | 2 Wood |
| Workbench | Thatch Roof Inner Corner 26° | 2 Wood |
| Workbench | Thatch Roof Inner Corner 45° | 2 Wood |
| Workbench | Thatch Roof Inner Corner 67° | 2 Wood |
| Workbench | Thatch Roof Outer Corner 26° | 2 Wood |
| Workbench | Thatch Roof Outer Corner 45° | 2 Wood |
| Workbench | Thatch Roof Outer Corner 67° | 2 Wood |
| Workbench | Thatch Roof Ridge 26° | 2 Wood |
| Workbench | Thatch Roof Ridge 45° | 2 Wood |
| Workbench | Thatch Roof Ridge 67° | 2 Wood |
| Workbench | Wood Beam 1 m | 1 Wood |
| Workbench | Wood Beam 2 m | 2 Wood |
| Workbench | Wood Beam 26° | 2 Wood |
| Workbench | Wood Beam 45° | 2 Wood |
| Workbench | Wood Beam 67° | 2 Wood |
| Workbench | Wood Door | 4 Wood |
| Workbench | Wood Floor 1x1 | 1 Wood |
| Workbench | Wood Floor 2x2 | 2 Wood |
| Workbench | Wood Gate | 12 Wood |
| Workbench | Wood Ladder | 2 Wood |
| Workbench | Wood Pole 1 m | 1 Wood |
| Workbench | Wood Pole 2 m | 2 Wood |
| Workbench | Wood Roof Cross 26° | 2 Wood |
| Workbench | Wood Roof Cross 45° | 2 Wood |
| Workbench | Wood Roof Cross 67° | 2 Wood |
| Workbench | Wood Stairs | 2 Wood |
| Workbench | Wood Wall 1x1 | 1 Wood |
| Workbench | Wood Wall 26° (Inverted) | 2 Wood |
| Workbench | Wood Wall 26° | 2 Wood |
| Workbench | Wood Wall 45° (Inverted) | 2 Wood |
| Workbench | Wood Wall 45° | 2 Wood |
| Workbench | Wood Wall 67° (Inverted) | 2 Wood |
| Workbench | Wood Wall 67° | 2 Wood |
| Workbench | Wood Wall Half | 1 Wood |
| Workbench | Wood Wall | 2 Wood |

**Black Forest** (51)

| Station | Piece | Materials |
|---|---|---|
| By hand / none | Bronze Stack | 30 Bronze |
| By hand / none | Copper Stack | 30 Copper |
| By hand / none | Corewood Stack | 50 Corewood |
| By hand / none | Finewood Stack | 50 Finewood |
| By hand / none | Iron Fire Pit | 1 Iron Pit, 1 Wood |
| By hand / none | Mysterious Rock | 1 Rock, 1 Coal |
| By hand / none | Sitting Log | 2 Corewood |
| By hand / none | Tin Stack | 30 Tin |
| By hand / none | Ward | 5 Finewood, 5 Greydwarf Eye, 1 Surtling Core |
| Forge | Adze | 10 Finewood, 3 Bronze |
| Forge | Cauldron | 10 Tin |
| Forge | Fermenter | 30 Finewood, 5 Bronze, 10 Resin |
| Forge | Mead Ketill | 4 Tin, 6 Copper, 2 Leather Scraps |
| Forge | Sconce | 2 Wood, 2 Copper, 2 Resin |
| Workbench | Anvils | 5 Wood, 2 Bronze |
| Workbench | Archery Target | 4 Finewood, 10 Leather Scraps |
| Workbench | Barber Station | 10 Finewood, 1 Barber Kit, 5 Bronze Nails, 5 Troll Hide |
| Workbench | Barrel | 10 Wood, 1 Barrel Hoops |
| Workbench | Bearskin Rug | 1 Bear Hide, 2 Bear Paw, 1 Bear Trophy |
| Workbench | Black Banner | 6 Leather Scraps, 2 Finewood, 4 Coal |
| Workbench | Blue Banner | 6 Leather Scraps, 2 Finewood, 4 Blueberries |
| Workbench | Cart | 20 Wood, 10 Bronze Nails |
| Workbench | Cartography Table | 10 Finewood, 10 Bone Fragments, 2 Bronze, 5 Leather Scraps, 4 Raspberries |
| Workbench | Charcoal Kiln | 20 Stone, 5 Surtling Core |
| Workbench | Fey Lights | 2 Finewood, 1 Thistle |
| Workbench | Flower Garland | 2 Finewood, 1 Dandelion |
| Workbench | Forge Cooler | 25 Finewood, 10 Copper |
| Workbench | Forge | 4 Stone, 4 Coal, 10 Wood, 6 Copper |
| Workbench | Item Stand | 4 Finewood, 1 Bronze Nails |
| Workbench | Karve | 30 Finewood, 10 Deer Hide, 20 Resin, 80 Bronze Nails |
| Workbench | Log Beam 2 m | 1 Corewood |
| Workbench | Log Beam 26° | 2 Corewood |
| Workbench | Log Beam 4 m | 2 Corewood |
| Workbench | Log Beam 45° | 2 Corewood |
| Workbench | Log Beam 67° | 2 Corewood |
| Workbench | Log Pole 2 m | 1 Corewood |
| Workbench | Log Pole 4 m | 2 Corewood |
| Workbench | Portal | 10 Greydwarf Eye, 20 Finewood, 2 Surtling Core |
| Workbench | Purple Banner | 6 Leather Scraps, 2 Finewood, 2 Blueberries, 3 Raspberries |
| Workbench | Resin Candle | 1 Resin, 1 Candle Wick |
| Workbench | Sharp Stakes | 6 Wood, 4 Corewood |
| Workbench | Smelter | 20 Stone, 5 Surtling Core |
| Workbench | Stool | 4 Finewood |
| Workbench | T.W.I.G. | 5 Finewood, 10 Bronze Nails, 5 Ectoplasm |
| Workbench | Table | 6 Finewood |
| Workbench | White and Red Striped Banner | 6 Leather Scraps, 2 Finewood, 4 Raspberries |
| Workbench | Wood Bench | 6 Finewood |
| Workbench | Wood Chair | 4 Finewood |
| Workbench | Wood Dragon Adornment | 10 Finewood |
| Workbench | Wood Shutter | 4 Wood, 2 Bronze Nails |
| Workbench | Yellow Banner | 6 Leather Scraps, 2 Finewood, 4 Dandelion, 2 Coal |

**Swamp** (41)

| Station | Piece | Materials |
|---|---|---|
| By hand / none | Bonfire | 1 Surtling Core, 5 Ancient Bark, 5 Finewood, 5 Corewood |
| By hand / none | Iron Stack | 30 Iron |
| Forge | Cage Floor 1x1 | 1 Iron |
| Forge | Cage Floor 2x2 | 2 Iron |
| Forge | Cage Wall 1x1 | 1 Iron |
| Forge | Cage Wall 2x2 | 2 Iron |
| Forge | Hanging Brazier | 5 Bronze, 2 Coal, 1 Chain |
| Forge | Iron Cooking Station | 3 Iron, 3 Chain |
| Forge | Iron Gate | 4 Iron |
| Forge | Obliterator | 8 Iron, 4 Copper, 1 Thunder Stone |
| Forge | Standing Blue-burning Iron Torch | 2 Iron, 2 Greydwarf Eye |
| Forge | Standing Green-burning Iron Torch | 2 Iron, 2 Guck |
| Forge | Standing Iron Torch | 2 Iron, 2 Resin |
| Forge | Wood Iron Beam 26° | 2 Wood, 1 Iron |
| Forge | Wood Iron Beam 45° | 2 Wood, 1 Iron |
| Forge | Wood Iron Beam 67° | 2 Wood, 1 Iron |
| Forge | Wood Iron Beam | 2 Wood, 1 Iron |
| Forge | Wood Iron Pole | 2 Wood, 1 Iron |
| Stonecutter | Hearth | 15 Stone |
| Stonecutter | Stone Arch | 4 Stone |
| Stonecutter | Stone Floor 2x2 | 6 Stone |
| Stonecutter | Stone Pillar | 5 Stone |
| Stonecutter | Stone Stair | 8 Stone |
| Stonecutter | Stone Wall 1x1 | 3 Stone |
| Stonecutter | Stone Wall 2x1 | 4 Stone |
| Stonecutter | Stone Wall 4x2 | 6 Stone |
| Workbench | Armour Stand | 8 Finewood, 4 Iron Nails, 2 Leather Scraps |
| Workbench | Birds' Nest | 2 Writhan Roots, 3 Acorns, 5 Thistle |
| Workbench | Food Preparation Table | 5 Iron, 20 Finewood, 15 Leather Scraps |
| Workbench | Forge Bellows | 5 Wood, 5 Deer Hide, 4 Chain |
| Workbench | Forge Tool Rack | 15 Iron, 10 Wood |
| Workbench | Green Banner | 6 Leather Scraps, 2 Finewood, 1 Guck |
| Workbench | Grinding Wheel | 25 Wood, 1 Sharpening Stone |
| Workbench | Longship | 100 Iron Nails, 10 Deer Hide, 40 Finewood, 40 Ancient Bark |
| Workbench | Personal Chest | 10 Finewood, 8 Iron |
| Workbench | Raven Throne | 20 Finewood, 10 Iron Nails |
| Workbench | Red Banner | 6 Leather Scraps, 2 Finewood, 1 Bloodbag |
| Workbench | Reinforced Chest | 10 Finewood, 2 Iron |
| Workbench | Smith's Anvil | 20 Iron, 5 Wood |
| Workbench | Spice Rack | 3 Dandelion, 2 Carrot, 5 Mushroom, 3 Thistle, 3 Turnip |
| Workbench | Stonecutter | 10 Wood, 2 Iron, 4 Stone |

**Mountain** (18)

| Station | Piece | Materials |
|---|---|---|
| Artisan Table | Blast Furnace | 20 Stone, 5 Surtling Core, 10 Iron, 20 Finewood |
| Artisan Table | Spinning Wheel | 20 Finewood, 10 Iron Nails, 5 Leather Scraps |
| Artisan Table | Stone Oven | 15 Iron, 20 Stone, 4 Surtling Core |
| Artisan Table | Windmill | 20 Stone, 30 Wood, 30 Iron Nails |
| By hand / none | Artisan Table | 10 Wood, 2 Dragon Tear |
| By hand / none | Silver Stack | 30 Silver |
| Forge | Blue Standing Brazier | 5 Bronze, 5 Greydwarf Eye, 3 Fenris Claw |
| Forge | Standing Brazier | 5 Bronze, 2 Coal, 3 Fenris Claw |
| Forge | Tool Shelf | 4 Iron, 10 Finewood, 4 Obsidian |
| Stonecutter | Stone Throne | 20 Stone, 2 Deer Hide, 2 Wolf Pelt |
| Workbench | Butcher's Table | 2 Ancient Bark, 4 Corewood, 4 Finewood, 2 Silver |
| Workbench | Crystal Wall 1x1 | 2 Crystal |
| Workbench | Dragon Bed | 40 Finewood, 7 Deer Hide, 4 Wolf Pelt, 10 Feathers, 15 Iron Nails |
| Workbench | Red Jute Carpet | 4 Red Jute |
| Workbench | Red Jute Curtain | 4 Red Jute, 1 Finewood |
| Workbench | Rustic Drawbridge | 2 Silver, 2 Wolf Trophy, 10 Corewood |
| Workbench | Treasure Chest | 99 Coins, 5 Ruby, 2 Silver Necklace, 8 Finewood, 2 Silver |
| Workbench | Wolf Rug | 4 Wolf Pelt |

**Plains** (38)

| Station | Piece | Materials |
|---|---|---|
| By hand / none | Black Metal Stack | 30 Black Metal |
| Forge | Darkwood Gate | 16 Wood, 4 Iron, 2 Tar |
| Stonecutter | Wisp Fountain | 10 Stone, 1 Torn Spirit |
| Workbench | Black Metal Chest | 10 Wood, 2 Tar, 6 Black Metal |
| Workbench | Blue, Red and White Banner | 6 Leather Scraps, 2 Finewood, 2 Blueberries, 2 Raspberries, 1 Cloudberries |
| Workbench | Carved Darkwood Divider | 2 Finewood, 1 Tar |
| Workbench | Darkwood Arch | 2 Wood, 1 Tar |
| Workbench | Darkwood Beam 2 m | 2 Wood, 1 Tar |
| Workbench | Darkwood Beam 26° | 2 Wood, 1 Tar |
| Workbench | Darkwood Beam 4 m | 4 Wood, 1 Tar |
| Workbench | Darkwood Beam 45° | 2 Wood, 1 Tar |
| Workbench | Darkwood Beam 67° | 2 Wood, 1 Tar |
| Workbench | Darkwood Chair | 4 Finewood, 1 Tar, 5 Iron Nails, 1 Deer Hide |
| Workbench | Darkwood Pole 2m | 2 Wood, 1 Tar |
| Workbench | Darkwood Pole 4m | 4 Wood, 1 Tar |
| Workbench | Hot Tub | 20 Wood, 6 Tar, 10 Iron, 8 Stone |
| Workbench | Long Heavy Table | 20 Finewood, 2 Tar, 20 Iron Nails |
| Workbench | Lox Rug | 4 Lox Pelt |
| Workbench | Orange Banner | 6 Leather Scraps, 2 Finewood, 2 Carrot, 3 Cloudberries |
| Workbench | Pots and Pans | 5 Iron, 5 Copper, 5 Black Metal, 10 Finewood |
| Workbench | Raven Adornment | 10 Finewood, 1 Tar |
| Workbench | Round Table | 10 Finewood, 2 Tar, 20 Iron Nails |
| Workbench | Shingle Roof 26° | 2 Wood, 1 Tar |
| Workbench | Shingle Roof 45° | 2 Wood, 1 Tar |
| Workbench | Shingle Roof 67° | 2 Wood, 1 Tar |
| Workbench | Shingle Roof Inner Corner 26° | 2 Wood, 1 Tar |
| Workbench | Shingle Roof Inner Corner 45° | 2 Wood, 1 Tar |
| Workbench | Shingle Roof Inner Corner 67° | 2 Wood, 1 Tar |
| Workbench | Shingle Roof Outer Corner 26° | 2 Wood, 1 Tar |
| Workbench | Shingle Roof Outer Corner 45° | 2 Wood, 1 Tar |
| Workbench | Shingle Roof Outer Corner 67° | 2 Wood, 1 Tar |
| Workbench | Shingle Roof Ridge 26° | 2 Wood, 1 Tar |
| Workbench | Shingle Roof Ridge 45° | 2 Wood, 1 Tar |
| Workbench | Shingle Roof Ridge 67° | 2 Wood, 1 Tar |
| Workbench | Straw | 1 Barley, 1 Flax |
| Workbench | White Banner | 6 Leather Scraps, 2 Finewood, 2 Coal, 4 Cloudberries |
| Workbench | White and Blue Striped Banner | 6 Leather Scraps, 2 Finewood, 2 Blueberries, 3 Cloudberries |
| Workbench | Wolf Adornment | 10 Finewood, 1 Tar |

**Mistlands** (46)

| Station | Piece | Materials |
|---|---|---|
| Artisan Table | Artisan Press | 5 Black Marble, 5 Bronze, 1 Majestic Carapace |
| Black Forge | Black Forge Cooler | 5 Iron, 5 Copper, 4 Black Marble |
| Black Forge | Dvergr Metal Wall | 2 Copper |
| Black Forge | Dvergr Pole Lantern | 3 Copper, 1 Dvergr Lantern, 1 Chain |
| Black Forge | Dvergr Sharp Stakes | 5 Yggdrasil Wood, 2 Iron |
| Black Forge | Dvergr Spiral Staircase Left | 5 Yggdrasil Wood, 2 Copper |
| Black Forge | Dvergr Spiral Staircase Right | 5 Yggdrasil Wood, 2 Copper |
| Black Forge | Dvergr Stakewall | 8 Yggdrasil Wood, 8 Iron |
| Black Forge | Dvergr Wall Lantern | 2 Copper, 1 Dvergr Lantern, 1 Chain |
| Black Forge | Hexagonal Gate | 8 Yggdrasil Wood, 8 Copper |
| Black Forge | Vice | 5 Iron, 8 Copper, 2 Mechanical Spring |
| By hand / none | Black Marble Pile | 50 Black Marble |
| By hand / none | Wisp Torch | 1 Yggdrasil Wood, 1 Wisp |
| By hand / none | Yggdrasil Wood Stack | 50 Yggdrasil Wood |
| Galdr Table | Rune Table | 10 Black Marble, 5 Yggdrasil Wood, 10 Refined Eitr |
| Galdr Table | Unfading Candles | 10 Black Marble, 3 Skeleton Trophy, 10 Refined Eitr, 15 Resin |
| Stonecutter | Black Marble 1x1x1 | 2 Black Marble |
| Stonecutter | Black Marble 2x1x1 | 4 Black Marble |
| Stonecutter | Black Marble 2x2x2 | 8 Black Marble |
| Stonecutter | Black Marble Arch | 5 Black Marble |
| Stonecutter | Black Marble Bench | 6 Black Marble, 3 Copper |
| Stonecutter | Black Marble Column Small | 2 Black Marble |
| Stonecutter | Black Marble Column Wide | 4 Black Marble |
| Stonecutter | Black Marble Cornice Corner | 6 Black Marble |
| Stonecutter | Black Marble Cornice | 5 Black Marble |
| Stonecutter | Black Marble Floor Triangle | 3 Black Marble |
| Stonecutter | Black Marble Floor | 4 Black Marble |
| Stonecutter | Black Marble Plinth Corner | 6 Black Marble |
| Stonecutter | Black Marble Plinth | 5 Black Marble |
| Stonecutter | Black Marble Quarter Spire | 2 Black Marble |
| Stonecutter | Black Marble Stair | 8 Black Marble |
| Stonecutter | Black Marble Table | 6 Black Marble, 3 Copper |
| Stonecutter | Black Marble Throne | 20 Black Marble, 4 Scale Hide, 2 Deer Hide, 5 Copper |
| Workbench | Ballista | 10 Black Metal, 10 Yggdrasil Wood, 3 Mechanical Spring |
| Workbench | Black Forge | 10 Black Marble, 10 Yggdrasil Wood, 5 Black Core |
| Workbench | Blue Jute Carpet | 4 Blue Jute |
| Workbench | Blue Jute Curtain | 4 Blue Jute, 1 Finewood |
| Workbench | Blue Jute Drapes | 4 Blue Jute, 1 Finewood |
| Workbench | Drakkar | 100 Iron Nails, 30 Ceramic Plate, 50 Finewood, 25 Yggdrasil Wood |
| Workbench | Eitr Refinery | 20 Black Marble, 5 Black Metal, 10 Yggdrasil Wood, 5 Black Core, 3 Sap |
| Workbench | Galdr Table | 20 Yggdrasil Wood, 10 Black Metal, 5 Black Core, 5 Refined Eitr |
| Workbench | Hare Rug | 4 Scale Hide |
| Workbench | Mortar and Pestle | 8 Black Marble, 6 Finewood, 4 Corewood |
| Workbench | Sap Extractor | 10 Yggdrasil Wood, 5 Black Metal, 1 Dvergr Extractor |
| Workbench | Shield Generator | 5 Iron, 5 Copper, 1 Shield Core |
| Workbench | Trap | 5 Black Metal, 10 Bronze Nails, 1 Mechanical Spring |

**Ashlands** (81)

| Station | Piece | Materials |
|---|---|---|
| Black Forge | Flametal Beam | 2 Flametal |
| Black Forge | Flametal Gate | 16 Flametal |
| Black Forge | Flametal Pillar | 2 Flametal |
| Black Forge | Gem Cutter | 5 Flametal, 8 Ashwood, 2 Morgen Sinew, 1 Bloodstone |
| Black Forge | Metal Cutter | 5 Black Marble, 5 Flametal, 5 Ashwood, 4 Charred Bone |
| By hand / none | Ashwood Stack | 50 Ashwood |
| By hand / none | Flametal Stack | 30 Flametal |
| By hand / none | Grausten Pile | 50 Grausten |
| By hand / none | Large Green Pot | 5 Pot Shard, 1 Charcoal Resin |
| By hand / none | Medium Green Pot | 4 Pot Shard, 1 Charcoal Resin |
| By hand / none | Pile of Skulls | 50 Charred Skull |
| By hand / none | Small Green Pot | 3 Pot Shard, 1 Charcoal Resin |
| Galdr Table | Feathery Wreath | 8 Celestial Feather, 1 Asksvin Trophy, 10 Refined Eitr, 3 Ashwood |
| Stonecutter | Bone Throne | 15 Charred Bone, 4 Flametal, 20 Grausten, 3 Charred Skull |
| Stonecutter | Eternal Pyre | 10 Stone, 1 Kindled Ribs |
| Stonecutter | Grausten Arched Roof Corner | 5 Grausten |
| Stonecutter | Grausten Arched Roof Corner | 5 Grausten |
| Stonecutter | Grausten Arched Roof | 5 Grausten |
| Stonecutter | Grausten Floor 1x1 | 2 Grausten |
| Stonecutter | Grausten Floor 2x2 | 4 Grausten |
| Stonecutter | Grausten Floor 4x4 | 8 Grausten |
| Stonecutter | Grausten Medium Arch | 4 Grausten |
| Stonecutter | Grausten Medium Beam | 3 Grausten |
| Stonecutter | Grausten Medium Pillar | 3 Grausten |
| Stonecutter | Grausten Roof Corner | 5 Grausten |
| Stonecutter | Grausten Roof Corner | 5 Grausten |
| Stonecutter | Grausten Roof | 5 Grausten |
| Stonecutter | Grausten Small Arch | 2 Grausten |
| Stonecutter | Grausten Small Beam | 1 Grausten |
| Stonecutter | Grausten Small Pillar | 1 Grausten |
| Stonecutter | Grausten Stairs | 8 Grausten |
| Stonecutter | Grausten Steep Stairs | 5 Grausten |
| Stonecutter | Grausten Tapered Pillar (Inverted) | 5 Grausten |
| Stonecutter | Grausten Tapered Pillar | 5 Grausten |
| Stonecutter | Grausten Wall 1x2 | 4 Grausten |
| Stonecutter | Grausten Wall 2x2 | 6 Grausten |
| Stonecutter | Grausten Wall 4x2 | 12 Grausten |
| Stonecutter | Grausten Wall Arch (Inverted) | 2 Grausten |
| Stonecutter | Grausten Wall Arch | 2 Grausten |
| Stonecutter | Grausten Window 2x2 | 4 Grausten |
| Stonecutter | Grausten Window 4x2 | 10 Grausten |
| Stonecutter | Portal – Stone | 10 Greydwarf Eye, 30 Grausten, 2 Molten Core |
| Workbench | Ashwood Arch | 2 Ashwood |
| Workbench | Ashwood Arched Wall | 2 Ashwood |
| Workbench | Ashwood Beam 1 m | 1 Ashwood |
| Workbench | Ashwood Beam 2 m | 2 Ashwood |
| Workbench | Ashwood Beam 26° | 2 Ashwood |
| Workbench | Ashwood Beam 45° | 2 Ashwood |
| Workbench | Ashwood Beam 67° | 2 Ashwood |
| Workbench | Ashwood Bed | 8 Ashwood, 2 Lox Pelt, 2 Asksvin Hide |
| Workbench | Ashwood Bench | 6 Ashwood |
| Workbench | Ashwood Decorative Floor | 4 Ashwood |
| Workbench | Ashwood Decorative Wall | 4 Ashwood |
| Workbench | Ashwood Decorative Window | 2 Ashwood |
| Workbench | Ashwood Divider | 2 Ashwood |
| Workbench | Ashwood Door | 1 Flametal, 5 Ashwood |
| Workbench | Ashwood Floor 1x1 | 1 Ashwood |
| Workbench | Ashwood Floor 2x2 | 2 Ashwood |
| Workbench | Ashwood Half Wall | 1 Ashwood |
| Workbench | Ashwood Pole 1 m | 1 Ashwood |
| Workbench | Ashwood Pole 2 m | 2 Ashwood |
| Workbench | Ashwood Quarter Wall | 1 Ashwood |
| Workbench | Ashwood Roof Cross 26° | 2 Ashwood |
| Workbench | Ashwood Roof Cross 45° | 2 Ashwood |
| Workbench | Ashwood Roof Cross 67° | 2 Ashwood |
| Workbench | Ashwood Stair | 2 Ashwood |
| Workbench | Ashwood Stakewall | 6 Ashwood |
| Workbench | Ashwood Wall 26° (Inverted) | 2 Ashwood |
| Workbench | Ashwood Wall 26° | 2 Ashwood |
| Workbench | Ashwood Wall 45° (Inverted) | 2 Ashwood |
| Workbench | Ashwood Wall 45° | 2 Ashwood |
| Workbench | Ashwood Wall 67° (Inverted) | 2 Ashwood |
| Workbench | Ashwood Wall 67° | 2 Ashwood |
| Workbench | Ashwood Wall | 2 Ashwood |
| Workbench | Asksvin Rug | 4 Asksvin Hide |
| Workbench | Asksvin Skeleton | 50 Bone Fragments, 1 Asksvin Neck, 1 Asksvin Pelvis, 1 Asksvin Ribcage, 1 Asksvin Skull |
| Workbench | Battering Ram | 20 Ashwood, 10 Flametal, 2 Surtling Core |
| Workbench | Catapult | 20 Ashwood, 10 Flametal, 1 Charred Cogwheel |
| Workbench | Grausten Chest | 10 Grausten, 5 Charred Skull, 2 Flametal |
| Workbench | Lava Lantern | 1 Flametal, 1 Proustite Powder, 1 Sulfur |
| Workbench | Rolling Pins and Cutting Boards | 8 Ashwood, 6 Finewood, 4 Flametal |

**Deep North** (52)

| Station | Piece | Materials |
|---|---|---|
| Black Forge | Smith's Aprons | 5 Bloodgold, 8 Timberwood, 2 Moose Hide |
| By hand / none | Bloodgold Stack | 30 Bloodgold |
| By hand / none | Hooded Lantern | 3 Timberwood, 1 Luminous Larva |
| By hand / none | Timberwood Stack | 50 Timberwood |
| Forge | Timberwood Gate | 24 Timberwood, 4 Bloodgold |
| Galdr Table | Standing Loom | 5 Timberwood, 10 Nornathread |
| Workbench | Antler Throne | 15 Timberwood, 1 Moose Trophy, 5 Moose Hide |
| Workbench | Carved Bench | 6 Timberwood, 1 Moose Hide |
| Workbench | Carved Chair | 4 Timberwood, 1 Moose Sinew |
| Workbench | Decorated Timber Beam 26° | 2 Timberwood |
| Workbench | Decorated Timber Beam 2m | 2 Timberwood |
| Workbench | Decorated Timber Beam 45° | 2 Timberwood |
| Workbench | Decorated Timber Beam 67° | 2 Timberwood |
| Workbench | Decorated Timber Pole 2m | 2 Timberwood |
| Workbench | Frigid Kiln | 20 Stone, 10 Frostcore, 5 Ice |
| Workbench | Frost Foundry | 15 Iron, 20 Stone, 10 Frostcore |
| Workbench | Ice Block | 2 Ice |
| Workbench | Lathed Timber Wall | 4 Timberwood |
| Workbench | Long Carved Table | 20 Timberwood, 2 Tar, 20 Iron Nails |
| Workbench | Moose Hide Carpet | 4 Moose Hide |
| Workbench | Scalewood Half Wall | 1 Timberwood |
| Workbench | Scalewood Quarter Wall | 1 Timberwood |
| Workbench | Scalewood Wall 26° Left (Inverted) | 2 Timberwood |
| Workbench | Scalewood Wall 26° Left | 2 Timberwood |
| Workbench | Scalewood Wall 26° Right (Inverted) | 2 Timberwood |
| Workbench | Scalewood Wall 26° Right | 2 Timberwood |
| Workbench | Scalewood Wall 45° Left (Inverted) | 2 Timberwood |
| Workbench | Scalewood Wall 45° Left | 2 Timberwood |
| Workbench | Scalewood Wall 45° Right (Inverted) | 2 Timberwood |
| Workbench | Scalewood Wall 45° Right | 2 Timberwood |
| Workbench | Scalewood Wall 67° Left (Inverted) | 2 Timberwood |
| Workbench | Scalewood Wall 67° Left | 2 Timberwood |
| Workbench | Scalewood Wall 67° Right (Inverted) | 2 Timberwood |
| Workbench | Scalewood Wall 67° Right | 2 Timberwood |
| Workbench | Scalewood Wall | 2 Timberwood |
| Workbench | Sealskin Rug | 4 Seal Pelt |
| Workbench | Smoker | 5 Bloodgold, 6 Timberwood |
| Workbench | Snow Lantern | 8 Snowball |
| Workbench | Square Carved Table | 6 Timberwood, 1 Tar, 6 Iron Nails |
| Workbench | Timber Beam 26° | 2 Timberwood |
| Workbench | Timber Beam 2m | 2 Timberwood |
| Workbench | Timber Beam 45° | 2 Timberwood |
| Workbench | Timber Beam 4m | 4 Timberwood |
| Workbench | Timber Beam 67° | 2 Timberwood |
| Workbench | Timber Pole 2m | 2 Timberwood |
| Workbench | Timber Pole 4m | 4 Timberwood |
| Workbench | Timber Roof Cross 26° | 2 Timberwood |
| Workbench | Timber Roof Cross 45° | 2 Timberwood |
| Workbench | Timber Roof Cross 67° | 2 Timberwood |
| Workbench | Timber Wall | 4 Timberwood |
| Workbench | Timberwood Drawbridge | 2 Flametal, 2 Bloodgold, 24 Timberwood |
| Workbench | Wardrobe | 10 Timberwood, 2 Tar, 6 Black Metal |

### The Builder `grind-build`

- **Requirement:** 500 pieces placed.
- **Method:** normal base building reaches it. Placing and removing the same piece does not farm it: each removal creates a debt (up to 20 pieces) that new placements pay off first.
- **Stage:** Black Forest to Swamp.
- **Combine:** The Homesteader, The Architect, Mighty Halls.

### The Homesteader `build-house`

- **Requirement:** built by you and standing together: 6 floors, 8 walls, 4 roofs, 1 furniture, 1 light, 1 storage.
- **Method:** the first Meadows house with a bed, a torch or campfire and a chest.
- **Pitfall:** the game checks only about every 20 placements. Keep building if it does not appear at once. A slightly uneven mix still passes, because the test compares a combined total.

### The Architect `build-village`

- **Requirement:** 10 structural pieces, 40 floors, 40 walls, 20 roofs, 10 architecture pieces (beams, poles, angled walls), 10 furniture, 5 lights, 5 decor, all built by you and loaded at once.
- **Method:** grow the main base to this size on one site. Decor is the easy group to forget: item stands, banners, signs, garlands and a Deer Rug all count.
- **Stage:** Black Forest to Swamp. The best count is kept, so nothing has to remain standing afterwards.

### Comfort is King `grind-comfort`

- **Requirement:** comfort 20.
- **Rule:** 1 base, 1 for shelter, then the best piece of each group within 10 m.

| Group | Best piece before the Mistlands | Points | Running total |
|---|---|---|---|
| Base and shelter | Roof and walls | 2 | 2 |
| Bed | Dragon Bed | 2 | 4 |
| Chair | Raven Throne | 3 | 7 |
| Fire | Hearth, lit | 2 | 9 |
| Carpet | Wolf Rug or Bearskin Rug | 2 | 11 |
| Display | Item Stand | 1 | 12 |
| Garland | Fey Lights or Flower Garland | 1 | 13 |
| Banner | **Red Jute Curtain** (4 Red Jute, 1 Finewood) | 2 | 15 |
| Table | Round Table (2 Tar) | 2 | 17 |
| Leisure | Hot Tub (6 Tar), heated | 2 | **19** |
| Lantern | Dvergr Wall or Pole Lantern | 1 | **20** |

- **Best stage:** the first hour of the Mistlands. Everything up to 19 is ready in the Plains. The lantern needs a Black Forge and one Dvergr Lantern, taken from a Dvergr camp or made at the forge.
- **Earlier option:** a Jack-o-turnip placed in its October window is worth 2, which gives 21 in the Plains.
- **Later pieces:** Snow Lantern or Lava Lantern (2) and a green pot (1) raise the maximum to 22.
- **Conflict:** `endgame.md` puts a Plains house at about 18 and jute in the Mistlands. That is the blue jute. Red Jute comes from the Mountain and scores the same.

### Mighty Halls `build-high` and Top of the World `build-high-world`

- **Requirement:** a piece 49 m above the ground below it; a piece at world height 432 m. Sea level is 30 m.
- **Test:** the game measures straight down from the placed piece to the terrain. At least five pieces must be below it in that line and at least 45% of them yours. Interiors do not count.
- **Mighty Halls method:** stack 2 m Wood Iron Poles (2 Wood, 1 Iron) in a single column. On flat ground support runs out at about 25 poles, almost exactly 49 m (J, calculated from the support values), so do not rely on it.
  - Start the column on a steep slope or in a gully and lean it against a cliff or boulder. Touching rock restores full support.
  - Or place floors outward from a cliff edge, with five pieces stacked below the last one.
- **Top of the World method:** find the highest Mountain peak and build the rest. In 25 simulated worlds the highest Mountain point was 316 to 468 m, median 425 m (J). A median world needs about 7 m of building; a poor one more than 100 m, which needs a second peak or a better world.
- **Do both with one tower:** any peak of 385 m or more plus a 49 m tower passes both.
- **Stage:** Mountain, after iron. Scalewood (Mistlands) carries much further and is the easy fallback.
- **Conflict:** two guides send you to the Mistlands (A5, A9). Simulated Mistlands peaks stay below 180 m. Use the Mountain. A peak-finder mod's page also cites a 401 m peak and the 432 and 49 m figures (A7).
- **Safety:** a fall of 20 m or more takes 100 health and ends a survival streak if it kills. Eat for well over 100 health, or wait for the Feather Cape (Mistlands).

## 7. Travel

### I Have Arrived! `arrived`

- **Requirement:** spawn in once. Automatic. Some guide text asks for ten worlds (page not recorded); the data asks for one spawn.
- **Use it as the test** that achievements work with the mods.

### The Explorer `explore-nsew` and The Pathfinder `explore-nsewno-map`

- **Requirement:** reach the northern, southern, eastern and western edge: more than 10,350 m from the centre along each axis. The Pathfinder needs the same four with the world's **No Map** setting on.
- **Method:** one lap, both achievements. Before the lap, turn **No Map** on in the world's modifiers, sail to the four points, then turn it off. The setting can be changed on an existing world and is not a cheat (D11).
- **Conflict:** guides say "do it without opening the map" (A5). In the code only the world setting counts.
- **Course:** stay between 10,350 and 10,420 m. Beyond 10,420 m the edge pulls the ship outward, and falling over kills.
- **Finding the points without a map:** note bearings before switching it off. The sun rises in the east. Only the one coordinate is tested, so a point counts up to about 1,000 m to either side of the axis (J, geometry of the 10,350 m line inside a 10,420 m circle). Linger a few seconds; the check runs every 2.5 seconds.
- **Stage:** after the Mistlands, with a **Drakkar** (100 Iron Nails, 30 Ceramic Plate, 50 Finewood, 25 Yggdrasil Wood). Only it survives the boiling water around Ashlands in the south.
- **Combine:** The Sailor, The Captain, serpents, and a death at the edge as the last act.

### The Sailor `grind-sail` and The Captain `grind-sail-helm`

- **Requirement:** 131,946 m aboard ships; 65,973 m while steering. That is two laps and one lap of the world.
- **Method:** steer everything yourself. Steered distance counts for both, so 131,946 m at the helm finishes both.
- **Best:** use ships for all long trips from the Karve on. Top up with laps on Moder's tailwind. Rates are in `rates.md`.
- **Pitfall:** riding as a passenger or drifting counts only for The Sailor. Portals save time but add no distance.

### The Legends Are True `sail-edge`

- **Requirement:** die at the edge of the world.
- **Method:** at the end of a lap, sail outward past 10,420 m. Bank everything first. The ship and tombstone go over with you, so go in a Karve or accept the loss of the Drakkar. A Karve is fine anywhere except the Ashlands side.
- **Combine:** one of the 16 deaths. **Pitfall:** ends a survival streak.

## 8. Survival and deaths

### The Survivor `grind-days`

- **Requirement:** 30 mornings in a row in the world without dying.
- **What counts:** each time morning comes while you are in the world, asleep or awake.
- **What resets it:** any death, whatever the cause. No other reset was found. Logging out does not reset it; one guide says otherwise (A4) and the code does not support that. The best run is stored, so once 30 is reached it stays.
- **Fastest:** sleep every afternoon. Sleep is allowed from the middle of the day, so a cycle takes about 10.7 minutes: **about 5.4 hours for 30 days** (J). Without sleeping it is 15 hours.
- **Best timing:** plan one clear block of base work, farming, breeding and crafting in the Swamp to Plains stage, after the early deaths. Good fillers are honey, crops, taming, cooking and building.
- **Rules for the block:** no new biome, no boss, no sailing at night, no tree cutting without full health, no high building. Keep the bed roofed and near a fire.
- **Pitfall:** sleep needs a fire, a roof and no enemies near.

### The death achievements

**The First of Many** `first-death` (die once), **Accidents Happen** `death-by-tree` (die to a falling tree), **That Can't Be an Accident** `death-by-tree-all` (die to all ten tree types), **Obliterated** `death-by-obliterator` (die to the Obliterator), **The Legends Are True** (above) and **Are You Alright?** `death-by-all-types` (16 causes).

**Cost of dying**

- The first death takes 5% of every skill level and the progress to the next one.
- **For the next 10 minutes further deaths cost no skill.** The status icon No Skill Drain shows it. Each death restarts the 10 minutes.
- So do deliberate deaths in chains, each within 10 minutes of the last. One chain costs one loss. This is the game's own mercy rule, not a bug.
- A loss is a share of the level, so the same chain costs less early than late.
- A full set is about 25 deaths: 16 causes plus nine more trees. Obliterator, edge and first tree overlap.

**Set-up for a chain**

1. Put every item in a chest. An empty inventory leaves no tombstone to fetch.
2. Set a bed 10 to 30 m from the death site.
3. Eat nothing. Without food you have 25 health.
4. Take off armour and remove the Rested and resistance effects.

**The 16 causes**

| Cause | How | From | Chain |
|---|---|---|---|
| Enemy hit | Let any creature hit you | Meadows | 1 |
| Fall | Drop 20 m or more; much less at 25 health | Meadows | 1 |
| Drowning | Swim in deep water until stamina is empty | Meadows | 1 |
| Burning | Stand in a campfire | Meadows | 1 |
| Smoke | Shut yourself in a small closed hut with a lit fire. About 2 health a second | Meadows | 1 |
| Tree | Stand where a felled trunk lands | Meadows | 1 |
| Freezing | Stand on a Mountain without frost resistance. About 1 health a second | Mountain edge | 2 |
| Poisoned | Let poison finish you: a Blob's cloud or a Leech bite | Swamp | 2 |
| Obliterator | Stand against it and pull the lever; it strikes after about 4.5 seconds | Swamp | 2 |
| Icicle | Stand under falling icicles in a frost cave | Mountain | 2 |
| Drawbridge | Stand where your own Rustic Drawbridge comes down | Mountain | 2 |
| Edge of the world | See The Legends Are True | any ship | 3 |
| Ballista | Stand in front of a loaded Ballista. It also shoots its owner | Mistlands | 4 |
| Catapult | Stand by the legs as it deploys, or in its line of fire | Ashlands | 4 |
| Ashlands ocean | Swim in the boiling sea | Ashlands | 4 |
| Lava | Walk into lava | Ashlands | 4 |

- **Drawbridge:** use one you build. The bridge in Mörkhalla is filed under the Obliterator type in the data.
- **Obliterator:** 8 Iron, 4 Copper, 1 Thunder Stone (Haldor, 50 coins after The Elder).
- The exact spot for the catapult legs and the drawbridge is from the attack data, not from play (U).

**The ten trees**

| Tree | Where | Axe needed | Chain |
|---|---|---|---|
| Beech | Meadows | any | 1 |
| Fir | Black Forest | any | 1 |
| Pine | Black Forest | any | 1 |
| Birch | Meadows, Plains | bronze | 2 |
| Oak | Meadows | bronze | 2 |
| Ancient tree | Swamp | bronze | 2 |
| Yggdrasil shoot | Mistlands | black metal | 4 |
| Ashlands tree | Ashlands | any | 4 |
| Snow fir | Deep North | any | 5 |
| Snow pine | Deep North | any | 5 |

- The **first trunk** must hit you. Whether the halves it splits into also count is unsettled (U), so stand under the full trunk.
- Cut most of the way through, walk to the far side, and make the last hit from the side it should not fall to. A trunk falls away from the last blow, so in a pinch cut on a slope and stand below it.
- Fir, pine, beech, birch and oak can be planted next to the bed, which makes them quick to chain.
- A felled tree also counts for The Lumberjack.

**Best order (J)**

1. **Chain 1, first evening in the Black Forest:** enemy, fall, drowning, burning, smoke, beech, fir, pine. Eight deaths for one tiny skill loss.
2. **The Survivor block** at any calm time after that.
3. **Chain 2, Mountain stage:** freezing, poison, Obliterator, icicle, drawbridge, birch, oak, ancient tree. Build the Obliterator and the drawbridge beside one bed near a frost cave or a swamp edge. Icicles and poison may each need their own bed.
4. **Chain 3:** the edge, at the end of the lap.
5. **Chain 4, Ashlands beach:** ocean, lava, Ashlands tree, then a ballista and a catapult at the landing base. Do the Yggdrasil shoot in the Mistlands within the same evening, by portal.
6. **Chain 5, Deep North:** two snow trees.

If chain 1 is skipped, everything still works later; it only costs one larger skill loss.

## 9. Gathering and grinds

| Achievement | Requirement | Method | Best stage | Combine | Pitfall |
|---|---|---|---|---|---|
| The Forager `grind-forager` | 250 berries and 250 mushrooms picked | Any berry bush: raspberry, blueberry, cloudberry, lingonberry, vineberry. Any mushroom: red, yellow, smoke puff, jotun puff, magecap | Start day 1. Farmed magecap and jotun puffs finish the mushrooms | Eating, mead | Red mushrooms are the slow half. Pick every one from the start |
| The Farmer `grind-harvest` | 500 crops harvested | One plant is one point, whatever it yields. 10 fields of 50 | Black Forest (carrot) to Plains (barley, flax) | Food supply, The Survivor | Seed plants count as one too |
| The Beekeeper `grind-honey` | 500 honey taken from hives | 10 or more hives early. Each holds only 4 | Meadows | Mead, The Survivor | Full hives stop. Empty them on every visit |
| The Lumberjack `grind-trees` | 500 standing trees felled | Your own hits on standing trees. Stumps and logs do not count | Meadows to Swamp | Building, tree deaths | Trees knocked down by other trees may not count |
| No Adventuring On an Empty Stomach `grind-eat` | 500 foods eaten | Eat three foods at all times. Top up short foods (raspberry, blueberry, yellow mushroom) as soon as half their time is gone | Whole game | The Gourmet | See the Bukeperries method below |
| No Time For Snoozing `grind-leviathan` | Wake one Leviathan | Mine its barnacles until it moves. Each hit has a 10% chance; it dives after 20 seconds | Ocean, Swamp stage | Chitin | Stay within about 37 m until it dives. The lava one in Ashlands does not count |
| The Treasure Hunter `grind-treasure` | Open 10 buried chests | See below | Meadows to Swamp | Coins | One point per chest |
| The Fisherman `grind-fish` | Catch all 12 fish | See section 10 | Ends in the Deep North | Baits, four-star fish | Each needs its bait |
| A Catch Worthy of Njord `big-fish` | Catch one four-star fish | See section 10 | Any | The Fisherman | Rod only |

**Fast eating (intended item):** Bukeperries, from Greydwarf and Fuling Shamans (always 1 to 2), empty your stomach. Eat three cheap foods, one Bukeperry, repeat. Do it at home, because it drops your health to the base.

**Buried chests**

- Meadows: buried in stone ship settings (rings of standing stones shaped like a ship). Up to 100 such sites are placed per world. Old player reports say not every one holds a chest (U).
- Deep North: buried memorial chests at northern memorial sites, up to 15 sites. These also hold moulds.
- Dig in the middle of the ring with a pickaxe (Antler Pickaxe, after Eikthyr).
- **Best:** mark every stone ship on the map from day one, then sweep them with the **Wishbone** (Bonemass), which pulses near buried chests.
- Ten is safe to reach in one world.

## 10. Fishing

- Rod from Haldor, 350 coins. A catch counts only on the rod; picking up a stranded fish does not count for these two.
- Special baits: 20 ordinary Fishing Bait and 1 trophy make 20, at the Food Preparation Table.

| Fish | Water | Bait | Trophy for the bait |
|---|---|---|---|
| Perch | Meadows, Black Forest, Plains, shallow | Fishing Bait | none |
| Pike | Meadows, Black Forest, Plains | Fishing Bait | none |
| Trollfish | Black Forest, deep | Mossy | Troll |
| Giant Herring | Swamp, deep | Sticky | Abomination |
| Tuna | Ocean | Heavy | Serpent |
| Coral Cod | Ocean | Heavy | Serpent |
| Tetra | Frost cave pools, Mountain | Cold | Fenring |
| Grouper | Plains, deep | Stingy | Fuling |
| Anglerfish | Mistlands, deep | Misty | Lox |
| Pufferfish | Mistlands, Ocean | Misty | Lox |
| Magmafish | Ashlands | Hot | Charred Warrior |
| Northern Salmon | Deep North | Frosty | Drake |

**Order:** buy the rod as soon as Haldor is found and catch each fish when its bait trophy drops. The Northern Salmon drains the most stamina.

**The four-star fish**

- Four stars means quality 5. Any of the open-water species can have it.
- Each star is a 20% step (15% for Magmafish and Northern Salmon). Very Hard multiplies the step by 1.4, to 28%. So **about 1 fish in 163** is four-star, against 1 in 625 on Normal (J, from code). For the two cold and hot fish it is about 1 in 514.
- **Conflict:** guides say the starting area is best (A5, A10). The odds are the same in every biome except Ashlands and the Deep North.
- Item scale rises 40% per quality level, so a four-star fish should be about 2.6 times normal size (J). **Look before casting:** walk or sail the shore and cast only at giants.
- Best water: Trollfish, Giant Herring and Coral Cod refill fastest (up to 10 fish, checked every 80 seconds). Perch need no special bait.
- Any catch before the lucky one still feeds cooking, so do this alongside other shore work.

## 11. Combined achievements

### Kings and Queens of Valheim `kings-queens`

- **Requirement:** The Viking, The Explorer, The Carpenter, The Hunter, The Master Chef, The Artisan.
- **Last piece:** normally The Carpenter, because of the calendar. The Gourmet, The Trophy Collector and The Blacksmith are not required.

### Child of Odin `child-of-odin`

- **Requirement:** The Pathfinder, The Toughest Viking, The Master Hunter, The Survivor.
- **Pitfall:** all four need the settings above: No Map for the lap, Hard or higher for every kill, no death for 30 days.

## 12. Tricks: intended or not

| Trick | Verdict |
|---|---|
| Chaining deaths inside the 10-minute window | Intended rule |
| Counting on guaranteed trophy drops | Intended rule |
| Placing and removing one of each piece | Intended; returns materials by design |
| No Map for one lap | Intended world setting |
| PvP or Butcher Knife on own summons | Intended features |
| Blob bombs for a blob trophy | Intended item |
| Bukeperries to eat again | Intended item |
| Sleeping every afternoon | Intended |
| Console commands, spawned items, cheat bypass | Excluded |
| Changing the device clock for seasonal pieces | Excluded unless the owner decides otherwise |
| Restoring or copying save files | Excluded |

## 13. Unsettled

| Point | What was tried | What would settle it |
|---|---|---|
| Hitting own summons gives credit | Code read: friendly-fire and kill credit paths | First Dead Raiser summon |
| Catapult and drawbridge deaths of the builder | Attack prefabs and hit types read | First try in Ashlands and the Mountain |
| Half logs count as tree deaths | Prefab data carries the tree type on both, code path not conclusive | First tree death |
| Share of stone ships with a chest | Location data; old forum posts | Wishbone sweep |
| Frost Blob in the wild | Spawn lists, locations, raids, projectiles searched. One database names Mountain (A11) | Watch for it while in the cold biomes |
| Four-star fish look larger in the water | Scale field read | First starred fish |
| Hidden Warfare weapons count through the Runeforge | Setting text only (`loadout.md`) | First hidden weapon |
| SeasonalContentUnlocked on 1.0.32 | Mod page read | Owner decision, then a test |

## 14. Sources

Read on 2026-12-31.

| Id | Source | Used for |
|---|---|---|
| A1 | Decoded game data 1.0.32 in `source-notes/data/` and the code of `assembly_valheim.dll`. Extracts in `source-notes/data/ach/`, scripts `source-notes/tools/ach-*` | Every requirement, list, chance and rule |
| A2 | `data.md`, `loadout.md` section 5, `stages.md`, `endgame.md` in this folder | Mod settings, trader stock, comfort cross-check |
| A3 | vgtimes.ru guide 168463 | Best guide found. Agrees on 16 causes, 10 trees, 108 creatures, 49 m and 432 m, village numbers. Says 70 trophies; does not mention seasonal pieces |
| A4 | gamever.io and itechguides.com achievement lists | Names only. The second claims other resets for The Survivor, which the code does not support |
| A5 | allthings.how achievement guide (`?p=168071`) | Conflicts on fishing spot, Pathfinder and tower biome |
| A6 | Thunderstore page, SeasonalContentUnlocked 1.0.2 | Option for seasonal pieces |
| A7 | Thunderstore page, PeakFinder | 432 m, 49 m and sea level 30 m agree |
| A8 | Search summaries of 1.0 guides (beebom, bisecthosting, games.gg, keengamer, pinehosting) | Cross-check only, not read in full. Source of the Mistlands claim |
| A9 | Beebom, by search summary | Mistlands tower claim |
| A10 | mejoress guide | Starting-area fishing claim |
| A11 | physgun.com and metabot.gg item pages, by search summary | Frost Blob Trophy 10%, Mountain. Metabot takes no Frost Blob Trophy for any recipe |
| A12 | Old Steam and guide threads on buried treasure, by search summary | Not every stone ship holds a chest. Pre-1.0 |

**Blocked (HTTP 403, not worked around):** the TrueAchievements page for The Carpenter and the NerdBurglars pages on death types and trophies. Search summaries of them agree with the seasonal windows. Ask for a relay capture if independent confirmation of the seasonal rule is wanted.
