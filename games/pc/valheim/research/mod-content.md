# What the content mods add

Decoded on 2026-12-31 from the mods' own files (read as data, never run) for Valheim 1.0.32. Nothing here has been checked in the running game.

**How to read this file.** Plain statements and tables come from the mod files. Lines marked **Inference** are our reasoning. Lines marked **Readme** or **Wiki** come from the author's text only. Station levels, amounts and chances are defaults, before any change in a config file.

## Where the data is

Tables: `source-notes/data/mods/` (git-ignored). Scripts: `source-notes/tools/`.

| Mod (version) | Table | Contents |
|---|---|---|
| Warfare 2.0.4 | `Warfare.json` | 270 items (263 with a recipe, 7 drop-only), 8 pieces, 100 infusions, rune and loot tables |
| Monstrum 1.7.4 | `Monstrum.json` | 24 creatures, 10 recipes, altars, taming, locations |
| Armory 1.5.2 | `Armory.json` | 104 items, 1 station |
| Wizardry 1.3.2 | `Wizardry.json` | 128 items (105 with a recipe), 11 creatures, 11 pieces |
| More World Locations 5.5.0 | `More_World_Locations_AIO.json` | 238 locations, creature and loot lists, traders, trainers, 23 shrines, 7 waystones |
| PlantEverything | `Advize_PlantEverything.json` | 50 plantable or spawnable prefabs |
| MissingPieces | `MissingPieces.json` | 21 pieces |
| EpicLoot | `EpicLoot.json` | Materials, enchanting costs, table upgrades, bounties |

Settings are in `config-<mod>.json`. For Warfare and Monstrum use `fileSection`: both mods rename the section used in code before writing the file.

To rebuild, run in `source-notes/tools`: `node moddecode.cjs`, `node postswap.cjs`, `node decode-mwl.cjs`, `node decode-small.cjs`. The second must follow the first: it applies code overrides and the Armory and Monstrum material swaps.

**Upgrade costs.** `upgrade` holds the per-level amount. The base game charges 1x for quality 2, 2x for quality 3 and 4x for quality 4, so 7x in all. An entry with a `quality` is charged only at that quality. Idol entries belong to the base game's Forge of Potential.

## By progression stage

| Stage | Warfare | Monstrum | Armory | Wizardry | Places |
|---|---|---|---|---|---|
| Meadows | Flint weapons, Workbench 1; bone, Workbench 2 | Snarler, Asmodeus | Needs bronze first | Darkhorn sheep | 35 location types, trainer |
| Black Forest | Fletcher Table, bronze and chitin weapons, Forge 1 | Black Bear, Razorback, Svält | Armory Forge, level 1 | Wizard Table, Novice cloth | 53 types, 2 dungeons, blacksmith |
| Swamp | Iron, Forge 2 | Rotting Elk, Rotmaw, Vrykolathas | Level 2 tier | Scholar cloth, Potion Cauldron | 45 types, catacombs, trainer |
| Mountain | Silver and crystal, Forge 3; crystal veins | Grizzly Bear, Obsidian Golem | Level 3 tier, Vidar | Magus cloth | 26 types, blacksmith |
| Plains | Black metal, Forge 4 | Prowler | Next tier | Wizard cloth | 32 types, tavern, camp, trainer |
| Mistlands | Carapace, Black Forge 1; Dwarven, Black Forge 2; Runeforge | none | Carapace tier | Electromancer cloth | 29 types, blacksmith, trainer |
| Ashlands | Flametal, Black Forge 3; tier II runes | none | Flametal tier | nothing new found | 15 types, Fallen Valkyrie |
| Deep North | Nord weapons, Black Forge 4 and Frost Foundry; tier III runes | Frozen Soul, Snowmauler | none | nothing new found | 2 types |
| Ocean | Chitin (shores) | Bloodgill, harder Serpent | none | none | 1 type, trader |

## Warfare

### Weapons

| Tier | Weapons | Station | Base damage, all types summed |
|---|---|---|---|
| Flint | 16 | Workbench 1 | 12 to 47 |
| Bone | 21 | Workbench 2 | 20 to 64 |
| Bronze | 19 | Forge 1 or Fletcher Table 1 | 24 to 75 |
| Chitin | 23 | Forge 1 or Fletcher Table 1 | 36 to 95 |
| Iron | 19 | Forge 2 or Fletcher Table 2 | 42 to 110 |
| Silver | 20 | Forge 3 or Fletcher Table 2 | 53 to 175 |
| Crystal | 24 | Forge 3 or Fletcher Table 2 | 54 to 162 |
| Black metal | 21 | Forge 4 or Fletcher Table 2 | 60 to 180 |
| Carapace | 15 | Black Forge 1 | 89 to 182 |
| Dwarven | 26 | Black Forge 2 | 74 to 208 |
| Flametal | 19 | Black Forge 3 | 108 to 220 |
| Nord | 14 | Black Forge 4, then Frost Foundry | 136 to 287 |

There are also 11 scythes, bombs, arrows, a silver pickaxe and a few others. Chitin weapons deal 15% of their slash and blunt damage as pierce.

**Inference:** chitin weapons are strong for a Forge 1 recipe, so they suit the gap between bronze and iron. They need chitin from Leviathans or the new shore shells.

### Boss weapons (drop-only by default)

| Boss | Weapon | Chance | Upgrade station |
|---|---|---|---|
| Eikthyr | Thunderheart | 3% | Workbench 2 |
| The Elder | Rootbreaker | 4% | Forge 1 |
| Bonemass | Blight | 4% | Forge 2 |
| Moder | Wrath | 5% | Forge 3 |
| Yagluth | Ruin | 5% | Forge 4 |
| The Queen | Hunger | 6% | Black Forge 2 |
| Fader | Ashfall | 7% | Black Forge 3 |

Qualities 3 and 4 need trophies. The first three use Monstrum mini-boss trophies at quality 3.

**Inference:** at 3 to 7% a drop takes about 14 to 33 kills on average. These are optional grinds.

### Stations

| Station | Cost |
|---|---|
| Fletcher Table | 10 Wood, 4 Bronze, 4 Leather Scraps, 4 Feathers |
| Throwing Stand | 6 Fine Wood, 2 Bronze, 2 Troll Bone |
| Archery Target | 6 Ancient Bark, 2 Iron |
| Tillering Tree | 3 Silver, 2 Wolf Pelt |
| Crossbow Press | 4 Black Metal, 6 Fine Wood |
| Dwarven Eitr Anvil | 10 Black Metal, 6 Yggdrasil Wood, 6 Eitr, 4 Copper, 1 Black Core |
| Dwarven Eitr Grinder | 6 Black Metal, 4 Yggdrasil Wood, 4 Eitr, 2 Lox Pelt |
| Runeforge | 30 Yggdrasil Wood, 40 Black Marble, 20 Eitr, 8 Dark Crystal, 1 Queen drop |

### Runeforge

Infusing and socketing stay locked until the Queen is dead.

- **Rune, tier I:** 2 Eitr, 4 Dark Crystal, 6 Rune Power I and one theme material.
- **Rune, tier II:** the tier I rune, 4 Volcanic Crystal, 12 Rune Power II and one theme material.
- **Rune, tier III:** the tier II rune, 3 Glacier Crystal, 15 Rune Power III and one theme material. Needs a Frost Foundry within 12 m.
- **Rune Power** comes from trophies: 1 to 5 each at tier I (Seeker Brute best), 1 to 6 at tier II (Morgen best), 1 to 5 at tier III (Barka best). It converts I to II at 1:1 and II to III at 2:1, plus a crystal.
- **Infusion:** the matching rune, its theme materials and 2 crystals.
- **Gems:** Bloodstone, Iolite, Jade, Cinderstone, Amber, Moonstone. Deep North and boss weapons can take an essence instead.
- **Skuld's Wager** (optional catalyst): 45% fail, 10% exalted, at most 5 per infusion.

**Beside EpicLoot**, with `Defer to Epic Loot` on, 45 of the 100 infusions switch off (heal on kill, lifesteal, attack speed, elemental brands, thorns and similar). `offWithEpicLoot` in the table marks them. These 55 stay active, by code name:

Aftershock, Adrenaline, Bleeding, BloodDebt, Bulwark, Cleave, Counterweight, CrimsonArc, DeathMark, EitrEcho, EitrReap, EitrShroud, Fade, Furrow, GaleWave, Guardian, Hardened, Hemorrhage, HonedEdge, HonedFocus, HotStreak, HuntersMark, Impale, IronBrace, Kindle, Lifebond, LoadBearer, LongReach, Madness, MasonsSweep, MendingKill, OpenVein, Overcharge, Overflow, Pounce, Prospector, Provoke, Quake, Quickdraw, ReapersCatch, Riposte, Runebreaker, SanguineWard, Shatter, SmokeVeil, Splinter, SteadyBreath, Tempered, TemperedRelease, Tireless, TirelessBuilder, UmbralHaste, Unstoppable, Whirlwind, WideArc.

### Nord weapons

Moulds come from Deep North loot. Haldor also trades them: weapon mould 150 coins, armour mould 200, stock changes every 5 days. That exchange unlocks at weapon skill 80. Moulds are cast at Black Forge 4 and finished at the Frost Foundry. With Monstrum installed, Frozen Bones replace Nornathread and Elaking hair in these recipes.

### Crystal veins

| Vein | Biome | Chance per zone | Notes |
|---|---|---|---|
| Crystal | Mountain, 150 m and higher | 15% | 25% chance of a Stone Golem guard |
| Dark Crystal | Mistlands | 15% | 20% chance of a Seeker |
| Volcanic Crystal | Ashlands | 10% | Burns nearby; overheats after 8 hits |
| Glacier | Deep North | 5% | Cold damage; 30% chance of a Jotun guard |
| Leviathan shell | Black Forest and Swamp shores | 10% | Chitin |

Crystal, Dark and Volcanic veins respawn after 2,880 minutes, Glacier veins after 5,760.

### Changes to the base game

- Hides crafting of the vanilla Iron Sledge, Battleaxe, Crystal Battleaxe and gem weapons.
- Ashlands trees need axe tier 5 and Deep North trees tier 6.
- Ammo stacks to 200.
- Several vanilla recipes also ask for Yggdrasil Wood.
- Changes how crafted weapons are counted for the achievement.

## Monstrum

### Mini-bosses

| Boss | Biome | Altars / Vegvisirs | Offering | Health | Weapon drop |
|---|---|---|---|---|---|
| Asmodeus | Meadows | 10 / 15 | 2 Neck Trophies | 550 | Viper Fangs 6% |
| Svält | Black Forest | 15 / 12 | 2 Greydwarf Shaman Trophies | 2,500 | Hellblade Cleavers 7% |
| Vrykolathas | Swamp | 12 / 12 | 2 Wraith Trophies | 5,000 | Blood Thirster 6% |

Each always drops its trophy. No global key is set on death, so nothing in the base game unlocks from them. Health is the base value, before difficulty.

**Inference:** they are optional, except that their trophies gate quality 3 of Warfare's first three boss weapons.

### Creatures

| Creature | Biome | Health | Spawn chance (day / night) | Tame time |
|---|---|---|---|---|
| Snarler | Meadows | 30 | 16% / 20% | 1,920 s |
| Razorback | Black Forest | 200 | 18%, 2 at most | 1,800 s |
| Black Bear | Black Forest | 200 | 20% | 1,920 s |
| Rotting Elk | Swamp | 140 | 25% | - |
| Rotmaw | Swamp | 190 | 8% / 20% | - |
| Obsidian Golem | Mountain | 600 | 10% | - |
| Grizzly Bear | Mountain | 250 | 15% / 19% | 1,920 s |
| Prowler | Plains | 335 | 8% / 16% | 1,980 s |
| Bloodgill | Ocean | 380 | 3% / 6% | - |
| Frozen Soul | Deep North | 800 | 10% / 15% | - |
| Snowmauler | Deep North | 1,420 | 10%, day | 2,400 s |

Razorback and Black Bear health is set in code; the bundle values (50 and 120) are not used. Drops are in the table.

### Recipes

| Item | Station | Ingredients |
|---|---|---|
| Razorback Saddle | Workbench 3 | 12 Razorback Leather, 4 Razorback Tusk, 1 Razorback Trophy |
| Bear Saddle | Workbench 3 | 6 Grizzly Pelt, 4 Wolf Fang, 1 Grizzly Bear Trophy |
| Prowler Saddle | Workbench 4 | 4 Prowler Fang, 4 Lox Pelt, 1 Prowler Trophy |
| Snowmauler Saddle | Black Forge 2 | 6 Snowmauler Pelt, 6 Timberwood, 4 Bloodgold, 1 Snowmauler Trophy |
| Fox Jerky (makes 2) | Cauldron 1 | 1 Raw Fox Meat, 1 Honey |
| Bear Jerky (makes 2) | Cauldron 1 | 1 Bear Meat, 1 Honey |
| Purified Swamp Meat | Cauldron 1 | 2 Rotten Meat, 1 Thistle |
| Swamp Mount Treat (makes 2) | Cauldron 1 | 1 Purified Swamp Meat, 1 Turnip |
| Mixed Grill (makes 3) | Cauldron 2 | 1 each of Bear Meat, Sausages, Wolf Meat, Raw Fox Meat |
| Bloodgill Fin Soup (makes 2) | Cauldron 5 | 1 Bloodgill Meat, 2 Bloodgill Fin, 3 Cloudberries |

**Changes to the base game:** the Serpent is reworked and spawns at 5% by night, 1.5% by day and 8% in rain or storms. Deep North skeletons become Frozen Souls with 800 health. The Deep North witches fly less evasively. Morgen spawns are adjustable.

## Armory

**Armory Forge:** 20 Stone, 40 Bronze Nails, 10 Bronze, 5 Surtling Core, 1 Eikthyr Trophy. Recipes need levels 1 to 4.

| Set | Armour per piece, by tier |
|---|---|
| Razorback | 7 |
| Hunter | 5, 10, 15, 20, 25 (bronze to carapace) |
| Stag | 2 |
| Assassin | 6, 10, 16, 22, 28 |
| Raider | 8, 14, 20, 26, 32 |
| Warrior | 14, 20, 26, 32, 38 (up to flametal) |
| Vidar | 20, 26, 32, 38 |
| Fenrir | 16, 22, 28 |
| Halberdier | 26, 32, 38 |
| Skirmisher | 32, 38 |

- **Each tier uses up the piece below it.** The first tier of a set uses up a vanilla piece. Do not sell or replace old armour.
- **Ymir's Belt:** Galdr Table 2; 1 Megingjord, 20 Eitr, 4 Ymir Flesh. Adds 300 carry weight. It uses up the Megingjord.
- **Black Troll Cape:** Workbench 2; 8 Troll Hide, 8 Coal, 1 Troll Hide Cape.
- **With Monstrum:** 14 material swaps apply (Fox Pelt, Razorback parts, Grizzly Pelt, Prowler Fang). The table holds the swapped recipes and keeps the originals in `withoutMonstrum`.
- **Change to the base game:** the Gjall always drops a Bilebag.

## Wizardry

| Station | Cost |
|---|---|
| Wizard Table | 5 Surtling Core, 10 Bronze, 8 Corewood, 4 Troll Hide, 6 Bone Fragments |
| Arcane Anvil | 12 Stone, 4 Surtling Core, 2 Elder Shard |
| Weaving Loom | 12 Corewood, 2 Hard Antler, 6 Thistle, 3 Bone Fragments |
| Potion Cauldron | 8 Iron, 4 Bronze, 8 Guck, 2 Bonemass Shard |

**Shards gate the mod.** Each mage always drops 1 to 2 shards of its biome.

| Mage | Biome | Health | Shard |
|---|---|---|---|
| Greydwarf Mage | Black Forest | 130 | Elder |
| Skeletal Mage | Swamp | 180 | Bonemass |
| Fenring Mage | Mountain | 240 | Moder |
| Fuling Mage | Plains | 300 | Yagluth |
| Corrupted Mage | Mistlands | 520 | Queen |

- **Cloth sets:** Novice, Scholar, Magus, Wizard, Electromancer. Armour per piece 6, 8, 10, 12, 16, at table levels 1 to 4. Eitr per piece is set by biome: 10, 15, 20, 25, 30.
- **Staffs:** Evergrowth (Black Forest), Underworld (Swamp), Crystaline (Mountain), Chaos (Plains), Tempest (Mistlands). Each is a base from the Wizard Table joined with a core from the Arcane Anvil at level 2, 3, 5, 5 or 6. Arcane scrolls upgrade them.
- **Blood staffs:** Firestarter (Wizard Table 3) and Tarmancer (Wizard Table 4).
- **Also:** rings, circlets, 10 potions, foods, two eitr meads, wool from Darkhorns, and four mushrooms that can be replanted for one mushroom each.

**Inference:** this makes a magic build possible from the Black Forest, where the base game starts it in the Mistlands.

## More World Locations

Quantities below are placement targets, summed over location types. The world can place fewer.

| Biome | Location types | Placement target |
|---|---|---|
| Meadows | 35 | 421 |
| Black Forest | 53 | 767 |
| Swamp | 45 | 516 |
| Mountain | 26 | 270 |
| Plains | 32 | 420 |
| Mistlands | 29 | 380 |
| Ashlands | 15 | 65 |
| Deep North | 2 | 4 |
| Ocean | 1 | 5 |

- **Dungeons:** Underground Ruins (Black Forest, 1,500 to 8,500 m from the centre), Forbidden Catacombs (Swamp, from 500 m), Crypts and Caverns (Black Forest, 500 to 8,500 m). Target 30 each.
- **Creatures** in locations come from base-game lists.

### Traders

One of each per world, at least 1,024 m apart. The map icon appears once found.

| Trader | Place | Sells |
|---|---|---|
| Torvin | Plains tavern | Food, 20 to 70 coins, unlocked by bosses |
| Ragnir | Plains camp | Materials; bulk stock after Yagluth |
| Volund, Sindri | Black Forest | Copper Ore 10 coins; tier 1 stone 500 |
| Thorgrim | Mountain | Obsidian 15; tier 2 stone 750 |
| Dvalin | Mistlands | Black Marble 20; tier 3 stone 1,000 |
| Bjorn | Ocean | Seafood, after a Serpent kill |

Blacksmith stones need The Elder dead. They raise the item in the top-left inventory slot to quality 5, 6 or 7.

### Trainers

One each in Meadows (gathering, movement, production), Swamp (melee), Plains (ranged, defence, riding) and Mistlands (magic). Skill books give +1 for 100 coins until Bonemass dies, +3 for 300 until Yagluth dies, then +5 for 500.

### Other systems

- **Ports:** 8 types. Shipping crates cost 50, 55, 100, 280 or 410 coins. Goods take 0.5 s per metre. Teleporting between ports costs 0.01 coins per metre.
- **Shrines:** 23 kinds, Meadows to Mistlands. The first use is free, then 1 or 2 trophies.
- **Waystones:** 7 kinds. They pin a dungeon or reveal 200, 400 or 800 m of map.
- **Dice game:** a win doubles the bet, a 7 loses half. **Inference:** the expected return is about 92%, so it loses money over time.
- **The Last Choosing** (Ashlands, up to 3): a Fallen Valkyrie. Lure her shots into the three graves to break her shield.

## PlantEverything

- **Berry bushes:** 5 berries to plant, 1 back per harvest, 300 minutes.
- **Mushrooms, Thistle, Dandelion, Smoke Puff:** 5 to plant, 1 back, 240 minutes.
- **Fiddlehead:** 15 to plant, 3 back, 300 minutes.
- **Trees:** Ygga Sapling 1 Sap, Ancient 1 Ancient Seed, Autumn Birch 1 Birch Seeds. 3,000 s to grow.
- Biome limits on the new plants are off by default. Vanilla crop limits stay on.

**Inference:** planting pays back after 5 harvests, so early planting matters more than large fields.

## MissingPieces

21 building pieces costing wood, stone or tar. The Wooden Drawer costs 10 Fine Wood, 2 Iron and 1 Coal. No gameplay change.

## EpicLoot (materials, enchanting, bounties)

- **Enchant:** 1 Runestone, 5 Dust, and 5 Essence (weapons) or 5 Reagent (armour) of that rarity.
- **Augment:** 1 Shard, 1 Dust, 1 Essence or Reagent. Repeating it costs 500 to 5,500 coins.
- **Runes:** extracting costs 1 Runestone, etching 10 Dust.
- **Convert:** 5 of one rarity into 1 of the next, plus coins from Epic up.
- **Sacrifice:** boss trophies give runestones, from Magic (Eikthyr) to Ancient (Frozen King).
- **Table upgrades:** 7 features with 8 levels each. They use up trophies, 2 Sealbreakers at Rune level 5 and 2 Frozen King drops at Enchant level 7. Keep those.
- **Bounty targets:** Meadows 5, Black Forest 10, Swamp 10, Mountain 10, Plains 16, Ocean 1, Mistlands 5, Ashlands 4, Deep North 5. One Deep North target needs Frozen Greydwarves, so keep Monstrum's removal setting off.

**Inference:** Monstrum and Wizardry trophies are not named in the sacrifice lists, so they probably cannot be sacrificed.

## Settings that were not confirmed in `loadout.md`

| Mod | File section | Setting | Default |
|---|---|---|---|
| Warfare | `2 - Gameplay` | The four `... vein chance per zone` settings | 0.15, 0.15, 0.1, 0.05 |
| Warfare | `2 - Gameplay` | `Craft all weapons achievement` | Vanilla |
| Warfare | `2 - Gameplay` | `Vanilla gem weapon recipes` | On (added 2027-01-01) |
| Warfare | `4 - Balance` | `Tree tool tiers` | false (added 2027-01-01) |
| Warfare | `4 - Balance` | `Skulds Wager failure consumes the binding` | Off |
| Monstrum | `3 - Creatures \| Deep North` | `Remove frozen greydwarves` | Off |
| Monstrum | `3 - Creatures \| Ocean \| Serpent (Serpent)` | `Serpent rework` | On |
| Monstrum | `3 - Creatures \| Black Forest \| Black Bear (BlackBear_TW)` | `Enable Black Bear`, `Enable vanilla Bear` | On, On |
| MWL | `0 - Shipment Ports` | `Teleport To Ports` | On in 5.5.0's code; the readme says off |

Section names are worked out from the renaming code. Compare them with the generated files after the first launch.

## Validation

| Mod | Recipes checked | Result | Other checks |
|---|---|---|---|
| Warfare | 5 against wiki pages | 2 match fully (Silver Claymore, Dwarven Sword). 3 differ, below | 7 of 7 boss weapon chances match the readme |
| Monstrum | 6 against wiki pages | 6 match | 25 wiki creature rows match on health, drops and biome, after the code overrides were added |
| Armory | 5 against wiki pages | 5 match (Razorback Hood, silver Assassin's Tunic, flametal Warrior's Scalemail, Ymir's Belt, Black Troll Cape) | Ingredients and armour, without amounts, match for 10 of 10 pieces in the overview |
| Wizardry | 5 against the wiki | 5 match | 10 of 10 creatures match on health and drops |
| MWL | no recipes | - | 9 of 9 biome counts, 7 of 7 distance rings, trader places, stone and book prices match the readme |

PlantEverything, MissingPieces and EpicLoot were read from code and JSON but not checked against a second source.

**Warfare differences:**

- **Chitin Sword:** files say 15 Chitin, 6 Bronze, 2 Deer Hide and 4 / 3 / 1 per level. The wiki says 12 Chitin and 3 / 3 / 1. Trophies, station and total damage match. Not explained.
- **Flint Atgeir:** the wiki lists one more ingredient (Greydwarf Eye) than the mod's balance table.
- **Nord Greatbow:** the wiki lists Nornathread. The code swaps in Frozen Bones when Monstrum is present.

The files were kept in all three cases. **Inference:** a page can lag behind the installed version, so other Warfare amounts may differ from the wiki too.

**MWL differences:** transit time per metre (code 0.5, readme 2), shipment expiry (code 7,200 s, readme 1 hour) and the port teleport default.

No site blocked us.

## Not decoded, and why

- **Frozen Soul drops:** the code edits the base creature's drops at runtime. We read amounts of 1 to 4 but not the items or chances. The wiki names Frozen Bones, Bone Fragments, Ice and Frost Arrows.
- **Forbidden Catacombs altar:** the offering item and its boss point to base-game objects we did not resolve.
- **Chests in MWL locations:** loot lists and weights are read. Which chest uses which list, and whether EpicLoot adds magic items, is not.
- **Warfare stamina costs:** the bundle value can be changed by code (Flint Atgeir: bundle 16, wiki 10 / 20). Kept as `staminaInBundle`; do not publish it.
- **Ashwood sapling cost** in PlantEverything.
- **Branches lost in decoding:** some conditional code did not survive the conversion to readable text. A rule that applies only in special cases may be missing.
- **Armory:** two swaps target a bear helmet that the mod never registers, and one needs an Imp that Monstrum 1.7.4 does not have. They have no effect.
