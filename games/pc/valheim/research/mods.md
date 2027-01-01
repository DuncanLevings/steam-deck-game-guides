# Mods: Valheim

Survey date 2026-12-31, against the owner's 1.0.32 (solo, Very Hard combat, Steam Deck, controller, new character and world). The owner wants every kind of mod, content included.

## Coverage

- **Source:** one fetch of the Thunderstore Valheim package list. Filter: not deprecated, not a modpack, latest version dated 2026-09-09 or later, rating 40 or more. 117 packages passed, including loaders, libraries and mod managers.
- **Read:** readmes and changelogs of the shortlist (about 65 reads), plus a few lower-rated mods that matter for achievements or controller play. One request was rate limited (429); reading resumed later at one request every few seconds.
- **Not surveyed:** Nexus Mods, and the Hexium catalogue that some authors now also publish to. No mod file was downloaded or tested.
- **1.0 column** is the author's own statement. "None seen" means the readme and any changelog read say nothing. A recent update is not proof of 1.0.32 support.
- **Balance** ratings are this survey's judgment, not the authors': *keeps* (no real effect on Very Hard), *softens*, *undercuts*, *sharpens*, *changes* (different, direction unclear).
- **Controller** "not stated" means exactly that.
- Every mod below needs `denikson-BepInExPack_Valheim`. "Needs" lists only the other dependencies. Library versions seen: Jotunn 2.30.3, TherzieLibrary 1.0.5, ConditionalConfigSync 1.0.11, JsonDotNET 13.0.4, YamlDotNet 16.3.1.

## Read first

- **Achievements.** Cheats, custom world modifiers, carried cheated items and the game's modded flag stop progress (data.md D3). The game's console bypass stored on the character restores it (D4). In the chosen loadout, Jotunn sets the modded flag (mod-data.md M1).
- **"All of X" lists.** The AchievementEnabler readme says the game builds these lists from whatever is loaded, so modded items and pieces can be added to them. Creatures count only when marked for it, and those in Monstrum and Wizardry are not by default (mod-data.md M3). The game code agrees: the lists are rebuilt from loaded content (data.md D7). Which mods register early enough is untested. See the last tables.
- **AchievementEnabler** (below) has an option that limits those lists to vanilla content.
- **Choose world-generation mods before creating the world** (locations, ore veins, plants, creatures with altars).
- **Removing a content or slot mod can delete items.** Settle the loadout first and keep save backups for data safety only.

## Fixes and achievements

| Mod (exact name, version) | Updated, rating | Needs | What it does | 1.0 | Balance, controller, notes |
|---|---|---|---|---|---|
| `MidnightMods-ValheimCommunityPatch` 0.54.0 | 12-30, 43 | Jotunn | Bug and performance fixes. Includes a fix for pickups miscounted as deaths by birch (which also counted towards an achievement), seed and vine harvest stats, and swapped east/west exploration names | Fixes listed up to 1.0.30 | Keeps. Each correctness fix has a switch. No world requirement |
| `MidnightMods-AchievementEnabler` 0.5.2 | 10-28, **29** | none | Lets cheated or modded play earn achievements, clears cheat marks from characters, worlds and items, copies earlier raw stats into achievement stats. Option `VanillaOnlyRequirements` (off by default) limits "all of X" lists to vanilla. Options to show every requirement and secret achievement (spoilers) | Refers to behaviour up to 1.0.21 | Keeps combat. It does not lift difficulty requirements. Below the rating bar, listed because it solves two problems here. It goes further than the game's own bypass, so the owner should decide whether that is acceptable |

## Inventory and storage

**Pick at most one slot mod:** ExtraSlots and EquipmentAndQuickSlots each declare the other incompatible.

| Mod | Updated, rating | Needs | What it does | 1.0 | Balance, controller, notes |
|---|---|---|---|---|---|
| `RandyKnapp-EquipmentAndQuickSlots` 3.2.3 | 12-10, 355 | Jotunn | Slots for worn gear plus up to 6 quick slots. Optional 1 to 3 utility slots (default 1) | Updated for Deep North (3.1.0) | Softens (more carry room). Controller: LB + D-pad for quick slots 1 to 4, rebindable. Simplest choice |
| `shudnal-ExtraSlots` 1.2.25 | 11-28, 176 | YamlDotNet, ConditionalConfigSync | Gear, food, ammo, misc and quick slots, extra utility slots, extra rows. By default slots unlock through items and boss kills | Patched for 1.0.7 to 1.0.20 | Softens, more so with extra utility slots. Author calls it gamepad friendly; quick bars sit in the radial menu. Disables BetterArchery's quiver. Removing it loses the items in its slots (restorable by reinstalling) |
| `Vapok-AdventureBackpacks` 2.4.12 | 12-09, 228 | YamlDotNet, Jotunn | Craftable backpacks by biome with extra storage, carry weight, speed and perks such as frost resistance. Upgradeable. Craft and build from the pack | 2.4.9 names 1.0.32 | Softens clearly (configurable). Author states full controller support. Adds craftable items |
| `Goldenrevolver-Quick_Stack_Store_Sort_Trash_Restock` 1.4.16 | 10-16, 222 | none | Quick stack and restock with nearby chests, sort, store all, trash, favourite slots | Updated for 1.0 (1.4.14) | Keeps. Has had controller support and button hints since earlier versions. UI clashes with Auga. Replaces TrashItems |

## Farming

| Mod | Updated, rating | What it does | 1.0 | Balance, controller, notes |
|---|---|---|---|---|
| `Advize-PlantEasily` 2.3.1 | 10-24, 220 | Grid planting, bulk harvest, optional replant, blocks invalid spots | Compiled against 1.0.20 | Keeps. Gamepad supported. Incompatible with MassFarming, Farming, FarmGrid |
| `Advize-PlantEverything` 1.21.4 | 10-18, 484 | Cultivate berries, mushrooms, thistle, dandelion, extra trees and decorative flora. Respects vanilla rules by default | Compiled against 1.0.20 | Softens (farmable forage). Works with PlantEasily. Adds cultivator pieces. Controller not stated |

## Crafting, information and interface

| Mod | Updated, rating | Needs | What it does | 1.0 | Balance, controller, notes |
|---|---|---|---|---|---|
| `MaxiMods-MultiCraft` 1.5.0 | 09-20, 76 | none | Craft a chosen quantity | None seen | Keeps. Full gamepad controls (D-pad, LT, RT) |
| `MSchmoecker-VNEI` 0.17.6 | 09-10, 86 | YamlDotNet, Jotunn | In-game item and recipe browser; can hide unknown items | None seen | Keeps. Leave "Show Only Known" on to avoid spoilers. Keyboard shortcuts; controller not stated |
| `shudnal-MyLittleUI` 1.2.35 | 11-25, 94 | ConditionalConfigSync | Production timers, tooltips, buff list, crafting sort and filter, multicraft, weather forecast, hold to mass repair | Fix after 1.0.30 | Keeps. Multicraft and repair work on gamepad. Its multicraft overlaps MultiCraft: use one |
| `thedefside-BetterUI_Reforged` 2.8.1 | 12-29, 62 | none | Movable HUD bars, death recap, compass, clock, tooltip changes | None seen | Keeps. With EpicLoot, turn off custom tooltips (EpicLoot names "BetterUI"; this fork not named) |
| `RandyKnapp-Auga` 1.4.4 | 12-10, 58 | JsonDotNET, Jotunn | Full UI replacement | None seen | Author says controller support is **limited**. Not advised on the Deck |

**UI:** pick at most one of BetterUI Reforged and Auga. MyLittleUI is the light option.

## Building and terrain

| Mod | Updated, rating | Needs | What it does | 1.0 | Balance, controller, notes |
|---|---|---|---|---|---|
| `BentoG-MissingPieces` 2.3.2 | 09-23, 121 | JsonDotNET, Jotunn | Fills gaps in vanilla build sets (stairs, roof edges, triangular floors, a drawer) | None seen | Keeps. Adds build pieces. Author warns the build menu can overflow and suggests SearsCatalog |
| `ComfyMods-SearsCatalog` 1.13.0 | 11-26, 71 | none | Larger, movable build menu | None seen | Keeps. Only needed with piece packs |
| `OdinPlus-OdinArchitect` 1.9.10 | 12-29, 182 | Jotunn | 320+ pieces, elevators, drawbridges, planters, automated smelters, bird house and fish trap | None seen | Softens (passive fish and feathers). Adds many pieces and new tools |
| `ComfyMods-Gizmo` 1.16.0 | 09-14, 59 | none | Rotate pieces on three axes | None seen | Keeps. Keyboard modifiers by default. XPortal declares it fully incompatible |
| `Searica-AdvancedTerrainModifiers` 1.6.2 | 12-06, 84 | Jotunn | Precise terrain tools, adjustable radius and sharpness | Author reports small paint misalignment since Deep North | Keeps. Scroll-wheel radius; controller not stated |
| `MathiasDecrock-PlanBuild` 0.20.0 | 10-01, 147 | Jotunn | Plan before gathering, blueprints, mirroring, terrain tools | None seen | Keeps if creative tools are unused. Keyboard-heavy (Ctrl, Alt, scroll). Works with Gizmo |

## Travel

| Mod | Updated, rating | Needs | What it does | 1.0 | Balance, controller, notes |
|---|---|---|---|---|---|
| `OdinPlus-TeleportEverything` 3.0.20 | 12-24, 135 | QuickTeleport, TeleportCreatures, TeleportCarts, TeleportBoats | Take tames, mounts, carts and boats through portals, faster transitions; each part optional | Author states 1.0 compatible | **Undercuts** travel. Panel opens with Left Shift + Up |
| `SpikeHimself-XPortal` 1.2.26 | 10-08, 102 | Jotunn | Choose a portal destination from a list | Credits a 1.0 patch | Softens. Gamepad works, but key hints currently wrong. Incompatible with ComfyGizmo and AnyPortal |

## Combat and controller

No shortlisted mod from the rating bar is a controller pack. These are lower rated and lightly used.

| Mod | Updated, rating | Needs | What it does | 1.0 | Balance, controller, notes |
|---|---|---|---|---|---|
| `ZenDragon-ZenCombat` 1.0.3 | 11-17, 19 | Zen_ModLib | Gamepad dodge button, shield auto-equip, spear pickup, bows aim at crosshair, tower shield counter, mounted attacks, optional restrictions | None seen | Changes; mostly easier handling |
| `ZenDragon-ZenTargeting` 1.1.0 | 09-13, 9 | Zen_ModLib | Target lock | None seen | Softens. Right stick; gamepad bindings fixed |
| `Rivolus-Controller_Support_Plus` 1.0.1 | 11-24, 3 | none | Controller hotbar, stick cursor in menus, HUD presets, own button layout | None seen | Keeps. Very few ratings; clashes with slot mods not known |
| `elHUDless-Controller_Forge` 1.0.0 | 10-04, 0 | none | Weapon and food wheels, separate gear and supply inventories | None seen | Changes. Incompatible with standalone Extra Slots. Unrated, not advised |

## Weapons and armour

These stack with each other; the cost is a much longer item list. New worlds only matter where noted.

| Mod | Updated, rating | Needs | What it adds | 1.0 | Balance, controller, notes |
|---|---|---|---|---|---|
| `Therzie-Warfare` 2.0.4 | 12-29, 256 | TherzieLibrary | 244 weapons over 12 tiers including Deep North, 7 boss drops (3 to 7%), Runeforge sockets and infusions, roaming Runebound elites, mineable crystal veins | Updated for 1.0; 2.0 rebuilt | Changes; more power from infusions and gems. Attack key hints follow bindings. Fixed the vanilla "craft all weapons" achievement, with a setting for which weapons count. Veins need a new world or `warfare world add` |
| `Therzie-Armory` 1.5.2 | 12-29, 167 | TherzieLibrary | Upgraded versions of vanilla armour sets (about a dozen) that carry into the next biome, a forge, Ymir's Belt (+300 carry) | Updated for 1.0 | Softens (stronger set bonuses, the belt). Uses Monstrum materials if present |
| `MidnightMods-ValheimArmory` 1.39.1 | 12-28, 129 | Jotunn | 115+ weapons filling gaps per biome, boss-themed weapons | Has Deep North weapons; no version stated | Keeps to softens; lore-friendly by intent. Overlaps Warfare: pick one |
| `southsil-SouthsilArmor` 3.2.3 | 11-25, 97 | none | 30+ new armour sets; heavier sets trade speed for armour | Updated for 1.0, but author had not played Deep North | Softens (extra defence steps; author notes one possibly overpowered set) |
| `Dreanegade-Hunter_Legacy` 1.1.17 | 12-20, 77 | none | Bow and crossbow lines, hunter armour, wrist crossbows, slingshots, technique system | None seen | Changes; strong ranged focus. Wrist crossbow default is Alt + right mouse; controller not stated |
| `ishid4-BetterArchery` 2.0.5 | 10-10, 186 | none | Quiver with 3 arrow slots, retrievable arrows, draw zoom, arrow physics | None seen; empty changelog, old BepInEx dependency | Softens (arrows recovered). Quiver is disabled by ExtraSlots. Keyboard defaults |

## Magic

**Pick one.** Each adds its own staffs, sets and eitr foods; stacking them duplicates progression. No conflict between them is stated.

| Mod | Updated, rating | Needs | What it adds | 1.0 | Balance, notes |
|---|---|---|---|---|---|
| `Therzie-Wizardry` 1.3.2 | 12-29, 105 | none (library listed as shared) | Magic from the Black Forest: staffs, 5 mage sets (20 to 40 eitr by themselves), magic enemies, mushrooms, eitr food, potions, scrolls | Fixes written for 1.0 | Softens for mages (casting without food). Mushrooms only appear in unexplored land. Adds creatures and food |
| `blacks7ar-MagicPlugin` 2.2.2 | 09-24, 110 | none | 3 early and 5 mid staffs or totems, wands, books, scepters, 6 armour sets, 6 belts, eitr foods, a summoned mount | None seen | Softens (up to 124 eitr from foods, early summons). Adds its own accessory slot; clash with slot mods unknown |
| `Dreanegade-Magic_Supremacy` 3.1.7 | 11-25, 80 | none | Armour lines with set mechanics, weapons, stations, tomes with a new "Inspiration" resource, a gift-giving companion | None seen | Softens to changes. Tome uses a separate slot |

## Creatures, world and food

| Mod | Updated, rating | Needs | What it adds | 1.0 | Balance, world, notes |
|---|---|---|---|---|---|
| `Therzie-Monstrum` 1.7.4 | 12-29, 185 | TherzieLibrary | About 14 creatures (several tameable or rideable) with trophies, 3 mini-bosses summoned with trophies, a tougher vanilla Serpent (switchable) | Updated for 1.0 | **Sharpens.** Install before the world (existing worlds need a command). Author plans a Monstrum 2.0 that will remove some things: keep the version fixed |
| `warpalicious-More_World_Locations_AIO` 5.5.0 | 12-29, 106 | YamlDotNet, JsonDotNET, Jotunn | 238 locations, 3 generated dungeons, shipping ports, traders, trainers, shrines, waystones; parts switchable | 1.0 update (5.1.0) | Changes: more fights, but shrine buffs, skill books and map reveals soften. Full gamepad support in the port screens. Install before the world. Incompatible with SeedTotem. Sends anonymous analytics (opt-out) |
| `shudnal-Seasons` 1.11.0 | 11-26, 109 | JsonDotNET, ConditionalConfigSync | Four seasons that change crops, stamina, food drain, weather, raids, frozen water | None seen | Changes; winter is harsher, other seasons vary. Editable per season |
| `RustyMods-Seasonality` 3.8.7 | 11-02, 149 | YamlDotNet | Seasonal looks and weather, with optional modifiers | None seen | Keeps if modifiers are off. **Pick one season mod** |
| `Xutz-ValheimCuisine` 2.3.7 | 12-06, 56 | none | 300+ foods and potions, several new stations, a new shore creature | Deep North content mentioned | **Undercuts**: foods and potions beat vanilla, author calls potions strong. Heavily inflates food lists |
| `Marlthon-SeaAnimals` 0.3.9 | 10-02, 73 | none | Sea and coast creatures, several rideable, meats | None seen | Sharpens at sea; mounts soften travel. Mount controls described for keyboard |
| `blacks7ar-OreMines` 1.2.1 | 09-15, 67 | none | 8 resetting ore mines | None seen | Undercuts metal gathering. World generation |
| `OdinPlus-OdinHorse` 1.9.8 | 12-29, 139 | none | Tameable horse with armour, saddlebags, cart pulling, lances | None seen | Softens travel. Adds a creature and items. May clash with SkilledCarryWeight |

## Loot, skills and difficulty

**Loot and progression:** PathOfValheiman and EpicLoot both rebuild loot and power. Pick one at most. WackyEpicMMO is a third progression layer: do not add it to either.

| Mod | Updated, rating | Needs | What it does | 1.0 | Balance, controller, notes |
|---|---|---|---|---|---|
| `RandyKnapp-EpicLoot` 0.16.4 | 12-24, 381 | JsonDotNET, Jotunn | Magic to Ancient loot with effects and sockets, enchanting, bounties, treasure maps | Updated for 1.0.30, Deep North drops | **Undercuts** at defaults; configurable in game. Gamepad support, with known issues alongside inventory mods. Early Access. Its spawn command marks the character as cheated |
| `treextr-PathOfValheiman` 7.6.11 | 12-29, 532 | Jotunn | Total overhaul: two large passive trees (6,000+ nodes), gems, loot rarities, professions, new stations, new bosses, dungeons, events | Has Deep North content; no version stated | Changes, both ways: large player power and levelled enemies. Controller not stated; many tooltips and Alt-click actions. Very frequent updates. Uninstall effect unknown |
| `WackyMole-WackyEpicMMOSystem` 1.9.78 | 11-25, 69 | none | Character levels and attribute points | None seen | **Undercuts** without tuning |
| `MidnightMods-ImpactfulSkills` 0.30.0 | 12-30, 73 | Jotunn | Skill level perks: area harvest and mining, grid planting, more drops, lower stamina costs | Current Deep North references | Softens; combat bonuses have one master switch. Multi-planting overlaps PlantEasily |
| `MidnightMods-StarLevelSystem` 1.38.1 | 12-30, 51 | YamlDotNet, Jotunn | Higher star levels, creature modifiers, raid and drop control | None seen | **Sharpens** if configured so. Incompatible with Creature Level and Loot Control. Drop changes could distort trophy farming |
| `Grantapher-ValheimPlus_Grantapher_Temporary` 10.4.0 | 10-25, 70 | none | Large bundle of switches: stamina, food, weight, portals, building precision and more | None seen | Depends on settings, can undercut heavily. Disable its inventory section if a slot mod is used |
| `TastyChickenLegs-AutomaticFuel` 1.6.5 | 12-12, 89 | none | Stations and lights fuel themselves from chests or forever | Updated for 1.0 | Pulled fuel softens; eternal fuel undercuts. Not with NoSmokeStayLit |

## Notable mods left out

| Mod | Reason |
|---|---|
| RustyMods-Almanac | Adds its own achievements and bounties, which would confuse the 100% list |
| Dreanegade-Artisan_Mastery, hyleanlegend-Rune_Magic | Extra profession and utility-magic layers, not read |
| GoldenJude-Judes_Equipment, ChaosArmor, blacks7ar-WeaponAdditions, HugotheDwarf-Hugos_Armory, OdinsSteelworks | More gear that overlaps the shortlisted packs; not read. ChaosArmor's description notes third-party assets |
| BoneAppetit (current AWL build is rated 5), Frenvius-Valharvest, blacks7ar-CookingAdditions, OdinPlus-PotionPlus | More food and potions; Cuisine covers the kind. PotionPlus readme is empty |
| Marlthon-TheFisher | New fish would lengthen the fish list |
| ValheimRAFT, OdinShip, BoatAdditions, balrond_shipyard, LongshipUpgrades | Ship mods; not read |
| Balrond constructions and furniture, OdinsKingdom, OdinTrainingPlace, OdinCampsite, blacks7ar piece packs, More_Vanilla_Build_Prefabs, FoodBarrels, DynamicStoragePiles | Decoration and piece packs; each adds to the build list |
| Infinity_Hammer, Server_devcommands, World_Edit_Commands, Voxheim | Creative and admin tools or terrain rewrite |
| Upgrade_World | Only needed to add content to explored land; not needed with a new world |
| Spawn_That, Drop_That, WackysDatabase, ConfigurationManager | Configuration tools, not features |
| MultiUserChest, ServerSideMap | Multiplayer |
| LazyVikings, TarCollector, SeedBed, FoodDurationMultiplier, VikingsDoSwim, InstantMonsterLootDrop, RecyclePlus, TradersExtended, XP tweaks | Narrow conveniences, mostly easing the game; not read |
| Max_Dungeon_Rooms, Venture_Location_Reset, RtDBiomes, humanoidRandomizer, Slope_Combat_Assistance | Small world or behaviour tweaks; not read |
| SeneaL_UI, MinimalStatusEffects, HUDCompass, BowPlugin, Better_Wisps, HipLantern, LongerDays | Minor interface or single-feature mods; not read |

## Content that adds to "all of X" lists

"?" means not established from the readme or changelog. Exact counts come from mod files, if needed later.

| Mod | Creatures | Trophies | Food | Craftable items | Build pieces or stations |
|---|---|---|---|---|---|
| Monstrum | yes | yes | yes | yes | ? |
| Warfare | yes (elites) | ? | ? | yes | yes |
| Armory | ? | ? | ? | yes | yes |
| Wizardry | yes | ? | yes | yes | yes |
| ValheimArmory | ? | ? | ? | yes | ? |
| SouthsilArmor | ? | ? | ? | yes | ? |
| Hunter_Legacy | ? | ? | ? | yes | yes |
| MagicPlugin | summons | ? | yes | yes | ? |
| Magic_Supremacy | companion | ? | yes | yes | yes |
| ValheimCuisine | yes | ? | yes | yes | yes |
| More_World_Locations | ? | ? | ? | ? (trader items) | ? |
| SeaAnimals | yes | ? | yes | yes (saddle) | ? |
| OdinHorse | yes | ? | ? | yes | ? |
| PathOfValheiman | yes (bosses) | ? | ? | yes | yes |
| EpicLoot | ? | ? | ? | yes | yes |
| AdventureBackpacks | no | no | no | yes | ? |
| OdinArchitect | no | no | ? | yes (tools) | yes |
| MissingPieces | no | no | no | no | yes |
| PlantEverything | no | no | no | no | yes (cultivator) |
| PlanBuild | no | no | no | yes (tools) | yes |

## Conflicts and overlaps

| Pair | Status |
|---|---|
| ExtraSlots + EquipmentAndQuickSlots | Declared incompatible |
| XPortal + ComfyGizmo | XPortal declares them incompatible |
| ExtraSlots + BetterArchery | Quiver disabled |
| ExtraSlots or EAQS + ValheimPlus inventory | Disable ValheimPlus inventory section |
| PlantEasily + MassFarming, Farming, FarmGrid | Declared incompatible |
| Auga + Quick Stack | UI incompatible (hotkeys may work) |
| EpicLoot + BetterUI | Turn off BetterUI custom tooltips |
| EpicLoot + other inventory mods | Known gamepad issues |
| Controller_Forge + ExtraSlots | Declared incompatible |
| PathOfValheiman + EpicLoot or EpicMMO | Overlap (survey judgment) |
| MultiCraft + MyLittleUI multicraft | Overlap: switch one off |
| Seasons + Seasonality; two magic mods; Warfare + ValheimArmory | Overlap: pick one |

## Suggested loadouts

All three assume a new world, everything installed before creating it.

### A. Vanilla, smoother (lowest risk)

ValheimCommunityPatch, EquipmentAndQuickSlots, Quick Stack, PlantEasily, MultiCraft, VNEI, Gizmo.

No new creatures, items or pieces, so achievement lists should stay vanilla. Very Hard stays close to intact.

### B. Bigger world, sharper fights (suggested)

A, plus Monstrum, Warfare, Armory, Wizardry, More World Locations, PlantEverything, MissingPieces, and AchievementEnabler with `VanillaOnlyRequirements` on (or the game's own bypass and the longer lists).

The Therzie set is built to work together, is current (all updated 12-29) and states 1.0 updates. It adds mini-bosses and elites, at the price of stronger gear. Optional: Seasons, ZenCombat for a dodge button.

### C. Action RPG

PathOfValheiman, ExtraSlots (which has a skills button for it), Quick Stack, PlantEasily, ValheimCommunityPatch, AchievementEnabler.

The largest change in how the game plays. No EpicLoot or other loot, level or gear pack. The guide would need its own route and data, and frequent updates make both drift. Controller use is the biggest unknown.

## Open

- **Steam Deck:** which build (native Linux or Proton) runs BepInEx and these mods, and the launch setup. Only Warfare mentions native Linux. Not researched here.
- **1.0.32:** only AdventureBackpacks names it. Everything else needs a launch test with the final loadout.
- **Achievements:** which mods set the modded flag; whether AchievementEnabler works on 1.0.32; which content mods register before the "all of X" lists are built (data.md D7).
- **Controller:** unstated for most content mods; Zen and controller mods not checked against slot mods.
- **Conflicts:** only those authors state are listed. Content packs have not been checked against each other or against PathOfValheiman.
- **Balance:** ratings are judgments from descriptions. Very Hard effects of added creatures and gear are untested.
- **Version pinning:** several mods update weekly; record installed versions once chosen.
