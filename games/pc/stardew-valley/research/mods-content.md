# Mods: expansions, new content, difficulty, maps, visuals, audio and modpacks

Survey date 2026-12-30, for Stardew Valley 1.6.15. Frameworks, convenience, controls, fixes and performance mods are in `mods.md`.

## Coverage and how to read this

- **Read by script:** the published data files of Stardew Valley Expanded (SVE), Ridgeside Village (RSV), Sunberry Village, Cornucopia, Love of Cooking, Vanilla Plus Professions, Dwarven Expansion and Ars Venefici. Counts marked **data** come from there.
- **Searched:** the 4,720-entry SMAPI compatibility list (last changed 2026-06-04), about 25 author repositories, the modding wiki's recommendation pages, CurseForge's mod and modpack pages, and several articles.
- **Listed** = the compatibility list records no problem. It covers mods with code, so art and data-only mods are mostly absent. It isn't proof that a mod was tested on 1.6.15.
- **NR** = not read. Usually the fact is only on NexusMods, which is blocked.
- Nothing was tested in the game. No hours-added figure was found for any expansion.
- Evidence labels: **data**, **code**, **2 sources**, **1 source**. "Judgement" marks my own conclusion.

## Short answer

| Question | Answer |
|---|---|
| Best first big mod | **Ridgeside Village** or **Sunberry Village**. Both add a separate place and leave most of the base game alone |
| Biggest and best known | **Stardew Valley Expanded**. It changes the base game so much that the vanilla route no longer fits |
| Optional toggle in this guide | Sunberry Village, Cornucopia (with its perfection option off), visuals, audio, dialogue |
| Its own phases, still one pack | Ridgeside Village |
| Its own guide pack | Stardew Valley Expanded, Sword & Sorcery, Stardew Druid, any whole modpack |
| Difficulty picks | Dew Expert Ruleset, or SVE's own hard options. Ferngill Simple Economy for prices |
| Profession overhaul | Vanilla Plus Professions **or** Walk of Life - Rebirth, never both |
| Magic | Ars Venefici. The old Magic mod is broken |
| Steam Deck | One large expansion, two at most. Player reports say three lag |

## How content mods change the 100%

| ID | Fact | Evidence |
|---|---|---|
| MODC-01 | Perfection counts whatever is loaded. Mod items, fish, recipes and scored villagers raise the totals automatically | code `Utility::getFarmerItemsShippedPercent`, `getMaxedFriendshipPercent`, `getFishCaughtPercent`, `getCookedRecipesPercent`, `getCraftedRecipesPercent` |
| MODC-02 | A mod author can opt out: `ExcludeFromShippingCollection` for shipping, `ExcludeFromFishingCollection` for fish, `PerfectionScore` false for a villager | code, same methods |
| MODC-03 | The cooking, crafting and fishing **achievements** use the same loaded lists. With a recipe mod, "cook everything" means the mod's recipes too | code `Stats::checkForCookingAchievements`, `checkForCraftingAchievements`, `checkForFishingAchievements` |
| MODC-04 | Golden Walnuts (130), the four obelisks and the Gold Clock are fixed, so mods don't raise those parts | code `Utility` |
| MODC-05 | Removing a content mod takes its entries out of the totals | Judgement from MODC-01; not tested |

**For the guide:** a player who wants the plain achievements should finish them before adding a recipe, fish or villager mod, or accept the longer lists.

### Measured additions

Vanilla figures from the same script: 154 shipped items, 72 fish, 34 villagers, 81 cooking and 149 counted crafting recipes. These match the known 1.6.15 totals.

| ID | Mod | Shipped items | Fish | Scored villagers | Cooking | Crafting |
|---|---|---|---|---|---|---|
| MODC-06 | Stardew Valley Expanded 1.15.11 | +50 | +43 | +13, and Morris in some saves | +26 | +12 |
| MODC-07 | Ridgeside Village 2.5.18 | +29 | +19 | +47 | +46 | +1 |
| MODC-08 | Sunberry Village 1.1.2 | +21 | +13 | +17 | +4 | +3 |
| MODC-09 | Cornucopia More Crops | up to about 120 | 0 | 0 | 0 | 0 |
| MODC-10 | Cornucopia More Flowers | +48 | 0 | 0 | 0 | 0 |
| MODC-11 | Love of Cooking 2.0.9 | 0 | 0 | 0 | +35 | +2 |
| MODC-12 | Vanilla Plus Professions 1.1.1 | 0 | 0 | 0 | +12 | about +30 |
| MODC-13 | Dwarven Expansion 2.2.1 | about +61 | 0 | 0 | +37 | +17 |
| MODC-14 | Ars Venefici 1.15.0 | +5 | 0 | 0 | +3 | +29 |

All **data**, and all **minimums or estimates**. A few files wouldn't parse (SVE's craftables, monsters, Krobus and Susan files; four machine files in Vanilla Plus Professions), and conditional entries can change a total. The in-game Perfection Tracker decides.

- MODC-15: Cornucopia's crop and artisan packs have a setting, **Require Items For Perfection**, on by default. Turning it off keeps their items out of the shipping list. The flower pack shows no such setting (data).

## Expansions compared

| Mod | Author | Version, last update | Works on 1.6.15 | Size of the addition | Touches the base game | Guide form |
|---|---|---|---|---|---|---|
| **Stardew Valley Expanded** | FlashShifter | 1.15.11, repo Sept 2025 | Listed | 57 locations, 14 special orders | **Heavily** | Own pack |
| **Ridgeside Village** | Rafseazz and team | 2.5.18, repo July 2025 | Listed | 47 scored villagers, 35 special orders, 40 quests | Lightly | Own phases, toggle |
| **Sunberry Village** | Skellady, Sophie and team | 1.1.2, repo Oct 2026 | Needs 1.6.15 or later | 56 locations, 19 special orders, 12 quests | Lightly | Toggle |
| **East Scarp** | LemurKat and team | NR | Code part listed | GameSpot: 23 villagers, 100+ events | NR | Toggle, after a Nexus read |
| **Sword & Sorcery** | DestyNova | 2.x; exact NR | Code part listed | Classes, skills, dungeons | Combat | Own pack |
| **Visit Mount Vapius** | Lumisteria | Code part 1.2.2 | Listed; code asks for 1.6.4+ | New area with its own museum | NR | Toggle, after a Nexus read |
| **Downtown Zuzu** | XxHarvzBackxX and team | 0.9.4 beta, Nov 2024 | Listed; built for 1.6.11 | City area | NR | Skip while in beta |
| **Boarding House** | TrentXV | Not updated for 1.6 | **No**; unofficial fix only | Villagers and an area | NR | Skip |
| **Timberline Falls** | Huskyn1nja | New, about Nov 2026 | NR | 23 villagers, 13 fish, 25 orders, own bundles | Reached by the railroad tunnel | Watch |
| **Pine Village** | Kitycatinbox | Early 2026 | NR | 7 villagers, 10 locations | Reached from the bus stop | Watch |
| **Lavender Valley** | LavenderMods | 1.0.0, 2026-12-29 | NR | 5 villagers, 25 events | NR | Too new |

Popularity where readable: the SVE repository had 571 stars, and SVE is named in the GameSpot, PCGamesN, Cozy Gamer, GamingBible and SwitchbladeGaming lists. Nexus endorsements are NR.

### Stardew Valley Expanded

**Needs:** SMAPI, Content Patcher and Farm Type Manager (data). SwitchbladeGaming also lists SpaceCore, which I didn't find in the manifests read. **Size:** the repository is about 140 MB, including its farm maps. The author called it complete around version 1.15.6, in late 2024 (1 source, search result).

| ID | Change to the base game | Evidence |
|---|---|---|
| MODC-16 | **Community Center bundles are replaced** with ones that use SVE items. On by default, new saves only, and not for remixed bundles. A harder set is available, off by default | data: config |
| MODC-17 | **The Rusty Key no longer comes from Gunther's 60 donations.** Marlon gives it in an event after an earlier one that needs 10 days played. The route is about 5 hearts with Marlon, or, from year 2, reaching the bottom of the Mines | data: `MarlonFay.json`, `Gunther.json` |
| MODC-18 | 24 vanilla weapons are rebalanced, with no setting to stop it. Examples: Galaxy Sword 60-80 to 80-105, Infinity Blade 80-100 to 140-160 | data |
| MODC-19 | Its fish are added to vanilla waters, including the beach, forest, town, sewer and Ginger Island. Vanilla catch rates there no longer hold | data |
| MODC-20 | Some prices rise after certain events, roughly 10 to 50%. Examples: Starfruit 750 to 825, Pale Ale 300 to 450 | data |
| MODC-21 | The Mines entrance moves. An option restores the old one, off by default | data: config |
| MODC-22 | Shops, festivals, the town map, the world map and garbage cans are edited | data |
| MODC-23 | The Wizard becomes romanceable and is scored like other candidates | data |

- **Hard options, all off by default:** double monster damage, dearer buildings (Earth and Water Obelisks 500,000g to 1,000,000g), rebalanced crafting, and harder versions of three late areas (data).
- **Steam Deck:** it has low-memory options for the Badlands and Highlands and a mist switch. Turn on low memory and turn off mist if either area lags or shows a black background (data; svVe docs).
- **Conflicts:** other mods that replace bundles, the town map or the farm maps. It carries built-in support for many recolours.
- **Adding and removing:** use a new save, because bundles apply only then. Removing it mid-save is unsafe in practice: its villagers, items and locations are spread through the save (judgement).
- **Verdict:** needs its **own guide pack**. The key route, bundles, weapon targets, fish tables and prices all differ.

### Ridgeside Village

**Needs:** Content Patcher, SpaceCore, Custom Companions, Farm Type Manager, Mail Framework Mod and SAAT; Custom NPC Exclusions is optional (data). **Size:** the repository is about 146 MB. You reach it by cable car north-east of the bus stop.

- MODC-24: It adds 14 romanceable villagers, 53 weapons, 3 secret notes, its own farm, its own festivals and an extra quest board (data).
- MODC-25: Its edits to vanilla content are limited to festivals, weddings, the travelling cart and garbage cans. No bundle or price edits were found (data).
- MODC-26: **On native Linux, its quests can fail to load.** The fix is the separate mod "RSV Quest Fix for Linux and Mac" (compatibility list; svVe docs). This matters on the Deck if the game runs natively.
- **Performance:** the first load is slow. A player thread about three years old reported 8-minute loads with SVE, and lag with three large expansions (1 source).
- **Conflicts:** other bus stop edits. Remove the old separate Ridgeside music pack.
- **Verdict:** the vanilla route still works beside it. The 47 extra friendships need their own phases, so build it as an **optional toggle with its own phases**, after the base guide.

### Sunberry Village

**Needs:** Content Patcher, Custom Companions, Farm Type Manager, Item Extensions, Lumisteria Tilesheets Indoor and HxW Tilesheets (data). **Size:** the repository is about 22 MB.

- MODC-27: It has its own mine, museum, cafe and festival, and 11 crops. No romance in the base mod. Several add-on villagers exist (data; its wiki).
- MODC-28: Vanilla edits are small: forage in three areas, the travelling cart, some machine outputs, the minecart menu and festivals (data).
- **Verdict:** the **cleanest optional toggle** of the large expansions, and the most recently maintained one I could check.

### East Scarp and Sword & Sorcery

- **East Scarp** is a seaside suburb beside Pelican Town built to host add-on villagers. Add-ons include Creative Differences (Rodney, updated Oct 2026), Juliet and Jessie, Professor Jasper Thomas, Mister Ginger, Always Raining in the Valley, Lavril, Lucikiel, Eli and Dylan, Bear Family and Sen. Some villagers are offered only on Discord.
- SwitchbladeGaming calls it lighter on dependencies than SVE or RSV. One Russian page reports a SpaceCore crash with Eli and Dylan (1 source).
- **Sword & Sorcery** builds on East Scarp. It adds classes such as Artificer and Druid, with new combat skills. A larger remake was announced and reported paused around April 2025 (1 source).
- MODC-29: Sword & Sorcery's ability bars use Ctrl+1-8 and Shift+1-8, and Ctrl+U to toggle. On the Deck these need Steam Input bindings (1 source).

### Smaller and newer areas

| Mod | Notes |
|---|---|
| Distant Lands (Aimon111) | CurseForge, Sept 2026. Expands the Witch's Swamp with a late-game villager |
| Axolotl Village (otohimexoxo) | CurseForge, Sept 2026 |
| Fostoria and Stoffton | The wiki lists 48 villagers |
| Lilybrook | The wiki lists 17 villagers |
| Baldur's Village, Return to Mineral Town | Crossover areas. Listed |
| Pelican Town Expanded (LucyTheDove) | 60+ quests and 14 events for existing villagers. GamingBible, June 2026 |
| Law and Order SV (sdvhead) | 1.5.0, Oct 2026. Lavender Valley's author says the two are incompatible |
| Dwarven Expansion (mytigio) | 2.2.1. New dwarven shop items, crops, potions and recipes |
| Island Expansion (ResoNight) | 1.1.0. No scored items found in its data |
| Stardew Aquarium | A fish museum with perks. The usual partner for fish mods |
| Adventurer's Guild Expanded | The original broke in 1.6. An unofficial update exists |
| Also on the wiki's 1.6 list | Cape Stardew, Cindersnap Circle, Hope to Rise, Red Panda Bazaar, Stray Catfe Returns, Dead Boy Detectives |
| CurseForge only | Living Valley (AI-written villager talk), Goblin Town (170 downloads), Stardew Open World (generated land) |

The modding wiki's expansion page, edited 2026-11-29, lists 34 expansions and marks 22 as updated for 1.6.

## Villagers, events, dialogue and romance

These mostly add scenes, not collectibles. A new villager can still raise the friendship total (MODC-01).

| Group | Mods | Notes |
|---|---|---|
| **Event expansions, pick** | Miihau's series: Abigail, Haley, Penny, Leah, Shane, Sam, Emily, Harvey | CurseForge, 2025 to Dec 2026, for 1.6.15, each over 200,000 downloads |
| More events | LucyTheOrange's Willy, Linus, Evelyn, Penny and Krobus expansions; Letters of Ephemera (300+ letters) | CurseForge |
| Dialogue | **Canon-Friendly Dialogue Expansion** (4,400+ lines) | The safest immersion pick: same characters, more lines |
| Spouses | Immersive Spouses, Date Night Redux, Post Wedding Dates, Please Remember My Marriage | Wiki relationship list, March 2026 |
| Other characters | Immersive Shane, Immersive Sandy, The Ranch Expansion (Marnie and Jas), Clint Rewritten | Don't stack two rewrites of one character |
| More candidates | Looking for Love Redux; Make Gunther, Marlon or Gil Real; Romanceable Rasmodius | Overlap with SVE, which already covers the Wizard, Gunther and Marlon |
| Several partners | PolyamorySweet; Free Love with Hugs and Kisses | Pick one family |
| Friendship only | Platonic Partners and Friendships | Listed by the wiki and GamingBible |
| Rival couples | Life Cycle, various Rival Hearts mods | Change events you may need for heart progress |
| Companions | Stardew Squad | Early development. NPC Adventures is broken in 1.6 |
| Villager packs | Defense Division, The Downhill Project, Aspen, Riley, Shiko, Juna, Lunna | Each one's scoring is NR |

## Gameplay and difficulty

### Professions and skills

| Mod | Author | Version, date | What it does | Notes |
|---|---|---|---|---|
| **Vanilla Plus Professions, pick** | KediDili | 1.1.1, repo Oct 2026 | 50 professions, 141 talents, levels to 20 | Needs SpaceCore and Esca's Modding Plugins. Keeps vanilla's structure. Supports Sunberry and Mount Vapius shops |
| **Walk of Life - Rebirth** | DaLion | 1.5.0 beta 5, repo Sept 2026 | Rewrites professions, optional levels to 20 | More radical, and still tagged beta |
| Skill Prestige | Alphablackwolf | 2024 | Reset a maxed skill for points | Older option |
| moonslime's skills | moonslime | Repo June 2026 | Archaeology, Athletics, Cooking, Luck, Bibliocraft, Wizardry, Thieving | Separate skills through SpaceCore. Add one or two |
| Binning, Socializing | drbirbdev | NR | Two extra skills | Listed |

Vanilla Plus Professions and Walk of Life rewrite the same system: **choose one**. Vanilla Plus Professions is the pick because it isn't in beta and builds on the existing choices (judgement). Either one invalidates this guide's profession advice.

### Difficulty and economy

| Mod | Author | Version, date | What it does | Mid-save |
|---|---|---|---|---|
| **Dew Expert Ruleset, pick** | Kehaan | 1.0.4, 2026-11-30, for 1.6.15 | Harder versions of all 31 standard bundles; monster health and damage, building costs and renovations at 1x to 10x, default 1.25x. Each part switches off | Bundles need a new save; standard bundles only |
| Hardew Valley | juanpa98ar's update | Listed | A long-running, configurable difficulty overhaul (GamingBible, Jan 2026) | NR |
| **Ferngill Simple Economy, pick** | Paul Steele | Repo Nov 2026 | Prices fall as you sell a lot of one item, and recover | Its author says it can be added or removed. Controller support since 1.7.0. Handles modded crops |
| Serfdom | DaLion | 2.2.5 | Seasonal income tax, up to 37% | NR |
| Challenging Community Center Bundles | alvadea, jaksha | NR | Harder bundle sets | New save |
| Minerva's Harder Community Center | Minerva | 1.6.0 (mod version) | Several bundle modes | New save |
| Single rules | various | NR | Animals Die, Animals Need Water, Friendship Decay, Seed Shop Progression, Crowcalypse, Custom Death Penalty Plus | Wiki difficulty page, Sept 2025 |
| Stardew Survival Project | NR | 0.4.1 alpha | Hunger and thirst | Alpha |

- MODC-30: Dew Expert Ruleset doesn't support remixed bundles or a save with bundles already started (1 source: its page).
- **Use one bundle mod only.** SVE, Dew Expert Ruleset, Challenging Bundles and Minerva's all replace the same data.
- **Ferngill Simple Economy changes the money route.** One-crop farming stops being best, so the vanilla income steps would need a variant.

### Combat, mines and magic

| Mod | Author | Version, date | Notes |
|---|---|---|---|
| Wildcat | DaLion | 1.2.2 | Combo-based melee that punishes button mashing |
| Archery | PeacefulEnd | 3.0.2, Jan 2026 | Bows and ammunition |
| Springmyst, Mineracoustics | DaLion | 2.2.5, 1.2.2 | New enchantments; ring combinations |
| Monster Variety, More Monsters, Hardcore Combat | various | NR | Listed |
| Custom Dungeon Floors, Additional Mine Maps | various | NR | More floor layouts |
| Skull Cavern Elevator | NR | NR | Removes most of the cavern's challenge |
| **Ars Venefici, magic pick** | HeyImAmethyst | 1.15.0, 2026-11-24 | Build your own spells. Needs SpaceCore, Content Patcher, Item Extensions, Forage Crops and Mana Bar API. Keyboard-heavy. Its page says to remove it by deleting it |
| **Stardew Druid** | Neosinf | 4.0.5, repo Sept 2025 | A long magic questline with other ways to finish Community Center goals. Uses a controller shoulder button |
| Wizardry, Runescape Spellbook | moonslime; NR | NR | Smaller spell systems |

Ars Venefici is the wider system and the compatibility list's suggested replacement for Magic. **Stardew Druid suits the Deck's controls better** (judgement), but it's a second story running beside the main route.

## Crops, animals, cooking, fishing and items

| Job | Pick | Alternatives | Why |
|---|---|---|---|
| Crops | **Cornucopia** (MizuJakkaru and team, repo Dec 2026) | Lumisteria Serene Meadow, Wildflour's Atelier Goods | The largest maintained set: 90+ crops and 35+ trees by its listing. Named by GamingBible. Its perfection rule can be turned off |
| Cooking | **Love of Cooking 2.0.9** (blueberry) | moonslime's Cooking skill, Wildflour's | Adds a cooking skill and a new menu. Needs SpaceCore. Its author says it can be deleted |
| Fish | **Fish Bonanza** (Kehaan, 75 fish) | More New Fish, Aquatic Sea Fish, Expanded Pufferfish | Recurs in Kehaan's packs. Adds up to 75 catches to the fishing goal |
| Boat fishing | **Fishing Trawler** (PeacefulEnd, Oct 2026) | None found | Listed, and in the modpacks |
| Animals | SH's Wild Animals, Better Pigs, Animal Husbandry (Digus) | Kehaan's specialty chickens | Several of the chickens break the economy |
| Machines | Extra Machine Configs, Extra Animal Configs (selph) | Strange Machines Revisited | Frameworks and extensions used by crop mods |
| Collecting | Nature in the Valley, Ornithologist's Guild | Geology Mod | Side collections with their own logs |
| Tools | Trinket Tinker 1.9.4, Skill Rings | None compared | Skill Rings recurs in modpacks |

- MODC-31: Cornucopia's README says its Artisan Machines and Cooking Recipes packs **aren't published yet**. The repository already holds 525 cooking recipes, which would swamp the cooking goal (data; README).
- MODC-32: Disabling Cornucopia leaves harmless error items behind (1 source: README).
- Two large crop mods crowd the shops and the shipping list. Take one.

## Farm maps

| Map | Author | Notes |
|---|---|---|
| **Small Beach Farm, pick for a light choice** | Pathoschild | Maintained, March 2026. Small, so it limits income farming |
| Grandpa's Farm, Frontier Farm | FlashShifter | SVE's own maps. Large |
| Immersive Farm 2 Remastered | FlashShifter | Needs SVE. Large |
| Feenbucht, Hermit Isle, Desert Bloom | DeLiXx | CurseForge |
| Lively Meadowlands | Aimon111 | CurseForge |
| Honey Creek, Massive Farm, JP's farms | various | NR |
| Permafrost Farm | NR | A challenge map |

A farm map is chosen at the start or replaces the map you use. Clear buildings and objects from changed areas before swapping (judgement). **Big maps cost the most performance in this group.**

## Visuals

| Job | Pick | Alternatives | Notes |
|---|---|---|---|
| Recolour | **DaisyNiko's Earthy Recolour** | Vibrant Pastoral Redrawn (May 2025), Naturally Valley, Soft Slow Seasons, Blue Grass, Starblue unofficial | **One only.** The pick is on taste and wide support, not proven better |
| Shader tint | Nightshade | None compared | Colour grading without replacing art |
| Buildings and animals | Elle's seasonal sets | Medieval Buildings | SwitchbladeGaming names both |
| Villager outfits | **Seasonal Outfits** | Diverse Stardew Valley (more options, bigger change) | One only |
| Portraits | Nyapu's or OhoDavi's sets | Handsome Valley Expanded (AI-made, for SVE) | Match portraits and outfits |
| Player clothes | Fashion Sense | None compared | In most modpacks |
| Swappable art | Alternative Textures | None compared | In most modpacks |
| Weather and sky | Weather Wonders, Portraited Changing Skies | None compared | Weather Wonders adds weather, not just looks |
| Reflections | Dynamic Reflections | None compared | **Turn off on low memory** (svVe docs) |

A Wittily Named Recolor isn't complete for 1.6. Most visual mods can be added or removed at any time. Clothing, furniture and custom weather store data, so back up first (judgement).

## Audio and immersion

- **Sounds of the Valley:** ambient sound. The light pick.
- **Stardew Voices:** voiced lines, for 1.6.5. Coverage NR.
- Merchant (mushymato) lets you run a shop. It adds an income method, so it's more than flavour.
- Pet, seat and mount mods are mostly cosmetic. Skateboard and similar mods change travel time.

## Modpacks and collections

| Pack | Author | Size and notes | Date |
|---|---|---|---|
| **svVe** (Nexus collection) | JennaJuffuffles | 90+ mods: SVE, RSV, East Scarp and Sword & Sorcery with a large farm. For 1.6.15+. Best on a new save. Has a Steam Deck page and a separate controller collection | Docs Oct 2026 |
| Cozy Cottage | NR | 113,700 downloads on CurseForge | Dec 2024 |
| A World of Dew | Kehaan | 71,000 downloads. Asks for a powerful computer | 1.6.15 |
| **Morning Dew** | Kehaan | The light, near-vanilla pack | 1.6.15 |
| Everything Dew | Kehaan | 550+ mods. Needs a strong computer | 1.6.15 |
| Path of Dew: RPG | Kehaan | Six character stats, skill points, tool requirements and open-world land. Permadeath off by default | 1.6.15 |
| Blissful Valley, All the Mods, Golden Harvest | various | CurseForge | NR |

- **Mods that recur:** Content Patcher, Generic Mod Config Menu, SpaceCore, Automate, Lookup Anything, Tractor Mod, Chests Anywhere, Bigger Backpack, Fashion Sense, Alternative Textures, Fish Bonanza, Fishing Trawler, Skill Rings and To-Dew. Kehaan made several of these packs, so repeats there count as one opinion.
- **For the Deck:** Morning Dew is the only Kehaan pack I'd suggest (judgement). svVe is the only pack found with Deck instructions, but it runs three large expansions.
- MODC-33: svVe's Deck page uses the native Linux game with Linux SMAPI and the Amethyst manager, launched from Steam with lower settings. It says not to change bundle mods mid-save (1 source).
- A published challenge asks for 100% in vanilla, SVE and RSV on one save, so people do attempt full modded completion.

## Broken, abandoned or unfinished

| Mod | State | Use instead |
|---|---|---|
| Magic (spacechase0) | Broken. A Dec 2025 wiki page still recommends it | Ars Venefici |
| Rune Magic, Stardew Druid Lite | Broken | Ars Venefici, Stardew Druid |
| MARGO | Abandoned, split into separate mods | Walk of Life and DaLion's others |
| Moon Misadventures | Broken in 1.6 | None |
| NPC Adventures | Broken in 1.6. Still on a March 2026 wiki list | Stardew Squad, early |
| Boarding House | Not updated for 1.6 | Unofficial fix; skip |
| A Rotten Constellation, Durin's Rest, Garden Village Shops, Mermaid Island, Northern Gulf | Not updated for 1.6 | Current expansions |
| Angel's Weapon Rebalance, Slingshot Rebalance, Combat Dummies, Economy Mod, Expansive Combat | Broken or abandoned | Tables above |
| Arsenal (DaLion) | Unreleased | Wildcat |
| Castle Village, Spells & Shelves, Secrets of Amethyst Island | Unreleased | None |

## Best compatible combinations

These are built from the dependencies and conflicts above. **None was tested.** Copy the save folder first, and add mods in small groups.

| Setup | Mods | Fits this guide |
|---|---|---|
| **1. Vanilla with polish** | One recolour, Seasonal Outfits, Canon-Friendly Dialogue Expansion, one or two event expansions, Sounds of the Valley | Yes, unchanged |
| **2. One new village** | Setup 1 and Sunberry Village | Yes, as a toggle |
| **3. Bigger, still additive** | Setup 1 and Ridgeside Village, with the Linux quest fix on native Linux | Yes, with its own phases |
| **4. Harder vanilla** | Dew Expert Ruleset and Ferngill Simple Economy | Partly: bundles, costs and money steps need variants |
| **5. The classic large game** | SVE and RSV, Cornucopia with its perfection option off, one profession overhaul | No: own pack. The practical limit for a Deck |
| **6. Combat and magic** | East Scarp and Sword & Sorcery, or Stardew Druid alone | No: own pack |
| **7. Everything** | svVe | No. Better on a PC, streamed |

**Recommended for the owner:** play the base 100% with setup 1. Add Sunberry Village if you want more on that save. Treat SVE with RSV as a second playthrough and a separate guide.

## Needs NexusMods

- East Scarp, Sword & Sorcery and Visit Mount Vapius: versions, dates, dependencies, sizes and what they add to Perfection.
- Timberline Falls, Pine Village and Lavender Valley: requirements and compatibility.
- Whether SVE has a release newer than 1.15.11.
- Endorsements and recent bug reports for every Nexus mod.
- The exact mod list of svVe and its controller collection.
- Versions for Hardew Valley, Challenging Community Center Bundles, the recolours, portraits and outfit mods.

## Open

- **SVE villager total:** my script finds 47 scored villagers, plus Morris in some saves. A third-party tracker also says 47.
- **SVE and the museum:** its data has eight extra items typed as artifacts or minerals. Whether they count toward the museum goal is unconfirmed.
- **Steam Deck performance:** no reliable measured report was found for any expansion. The three-expansion warning is one old thread.
- **Mid-save removal:** only Love of Cooking, Ars Venefici, Cornucopia and Ferngill Simple Economy have an author's statement. The rest is judgement.
- **Conflict:** general articles tell Deck users to use the Linux installer, while `mods.md` covers Proton too. RSV's quest bug makes this choice matter.
- **Compatibility list age:** its data is from June 2026, so later breakages won't show.

## Sources

- SMAPI compatibility list: `Pathoschild/SmapiCompatibilityList`, data of 2026-06-04.
- GitHub repositories: `FlashShifter/StardewValleyExpanded`, `Rafseazz/Ridgeside-Village-Mod`, `skellady/Sunberry-Village`, `Lumisteria/VisitMountVapius`, `MizuJakkaru/Cornucopia`, `b-b-blueberry/CooksAssistant`, `KediDili/VanillaPlusProfessions`, `HeyImAmethyst/Ars-Venefici`, `Neosinf/StardewDruid`, `paulsteele/Ferngill-Simple-Economy`, `mytigio/SDV_DwarvenExpansion`, `ResoNight/IslandExpansion`, `sdvhead/LawAndOrderSV`, `Floogen/FishingTrawler`, `TheFrenchDodo35/CreativeDifferencesNPCRodney`, and DaLion's and moonslime's repositories.
- stardewmodding.wiki.gg: Expansion Mods (2026-11-29), More Immersive Relationships (2026-03-06), Witchy Mods (2025-12-14), Creative Difficulty, Immersive Mass-Farming, and LemurKat's and Morgrim's lists (all Sept 2025; the last two are for 1.5).
- CurseForge mod and modpack pages, including Dew Expert Ruleset, Everything Dew and Path of Dew: RPG.
- svVe documentation (GitBook, reviewed 2026-10-02).
- Articles: GamingBible (2026-02-26, updated 2026-12-15; Timberline Falls, Nov 2026), ScreenRant (2026-11-06), PCGamesN (2026-05-06), The Cozy Gamer (2026-10-18), SwitchbladeGaming (2026), Gamizm (2026-12-30). GameSpot was seen only in search results.
- **Refused or unusable:** GameSpot (403), Fandom (402), a Steam guide (429). Reddit isn't open to our search tool. ModDrop and similar sites were dropped because they repeat Nexus data. NexusMods and stardewvalleywiki.com were never opened.
