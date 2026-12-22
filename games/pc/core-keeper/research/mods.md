# Mods — Core Keeper

Survey date 2026-12-21, against the owner's 1.3.1.3.

## Coverage

- **Steam Workshop:** all 224 items listed with rating, votes, subscribers, version tag and update date.
- **mod.io:** 386 mods. Listed: 120 of 124 tagged 1.3.1, 150 of 158 tagged 1.3.0, and the 120 most downloaded of any version. Not seen: 12 of the least-downloaded 1.3.x mods, and older mods below about 4K downloads.
- **Pages read in full or part:** the ones marked † below. All others rely on their listing summary.
- Steam began refusing requests (429) partway, so the remaining Workshop-only pages weren't read.
- Version tags are the authors' claims. Nothing has been tested in the game.
- **Well received** here means 4–5 stars on the Workshop, or a positive mod.io rating. The Workshop shows no stars below roughly 25 votes, so newer mods are marked "few votes".

Links: a number is `steamcommunity.com/sharedfiles/filedetails/?id=<number>`; a name is `mod.io/g/corekeeper/m/<name>`.

## Achievements

`AchievementsManager.TriggerAchievement` (Pug.Other.dll, 1.3.1.3) returns early in two cases: the character is Creative, or `consoleCommandUsedThisSession` is set. It has no check for mods. The later hand-off to the Steam platform code wasn't read. First boss kill is the live test.

**Consequence:** never use mods' spawn, chat or console commands on the guide's character. Whether each mod's own commands set that flag is unknown.

## Libraries and menus

| Mod | Link | Notes |
|---|---|---|
| CoreLib † | 3673516180, core-lib | 5 stars. Needed by many mods below |
| GeneralConfigMenu | 3721094795, generalconfigmenu | 4 stars. Needed by CoreEnhance |
| Mod Options | 3813531202, mod-options | 4 stars. Needed by More NPCs |
| Mod Settings Menu | 3791299348, mod-settings-menu | 4 stars |
| Keystone, Keystone Loader | 3807034607, 3807034519 | Few votes. Only if a chosen mod needs them |

## Information and interface

| Mod | Link | Does | Standing |
|---|---|---|---|
| Enemy Health Bars | 3673984878, healthbars | Health bars on creatures | 5 stars |
| Item Browser † | 3673289586, itembrowser | Sources and uses of every item and creature; spawning needs admin or Creative | 4 stars |
| Item Checklist † | 3791386188, item-checklist | Tracks found and owned items, pets per colour, critters | 93% on mod.io |
| More Map Reveal | 3805804148, moremapreveal | Wider map reveal | 4 stars, top rated on mod.io |
| More Labels | 3673988006, morelabels | Labels on more storage | 4 stars |
| SimpleTileGrid | 3751801931, simpletilegrid | Tile and spawn-cell grid | 4 stars |
| Camera Mode | 3673284798, cameramode | Large screenshots | Top 60 on mod.io |
| Improved Buff List | 3805969894, improved-buff-list1 | Groups buffs | Few votes |
| Map Markers Enhanced | 3810221199 | 113 map markers | 3 stars |
| Ore Radar | 3821831130 | Marks nearby ore boulders | 3 stars |
| Caveling Divining Rod | 3791385673 | Points to nearby dig spots | Few votes |
| Pinned Recipes | 3821848958 | Pins a recipe's needs on screen | Few votes |
| Health Keeper | 3852548044 | Alternative health bars | Few votes |
| Boss Health Bar | boss-health-bar | Large boss bar | 1.3.0 |
| Beating Dummy | 3673544773, beating-dummy | Damage stats on the dummy | Few votes, useful for builds |
| Zoom Keeper | 3811780436 | Zoom control | Few votes |
| Blast Preview | 3850105129 | Shows explosion area | Few votes, explosives builds |
| Show Mounts On Map | 3854741995 | Mounts on the minimap | Few votes |
| SmallUI | 3857961782, smallui | Smaller interface | Bad fit for the Deck's screen |

## Building, doors, travel and handling

| Mod | Link | Does | Standing |
|---|---|---|---|
| PlacementPlus † | 3673534326, placementplus | Places and plants in grids; needs CoreLib | 4 stars |
| InstantPortalCharge | 3805926584 | No portal charge wait | 4 stars |
| AutoDoor (Refresh) | 3674041816 | Automatic doors | 4 stars; last updated Feb 2026 |
| Door Keeper; Seamless Doors | 3850340728; 3833981808 | Automatic doors and gates | Few votes, both updated Dec 2026 |
| Inventory Quickuse † | 3738908062 | Use food and potions from the bag with middle mouse | 3 stars |
| Quick Buff | 3813043656 | One key uses buff food and potions | Few votes |
| Reusable Cattle Box | 3791387071 | Keeps the transport box | 3 stars |
| Keep Minions On Teleport | 3813043738 | Minions follow through portals | Few votes, summoner builds |
| Five Loadouts; Smart Loadouts | 3813043429; 3842931543 | 5 or up to 8 equipment sets | Few votes |
| Tool Resizer; Bigger Watering Cans | 3738895631; 3813043586 | Larger tool area | Few votes |
| Mounted Actions+ | mounted-actions2 | Fight and mine while mounted | New, updated for 1.3.1.3 |
| Target Keeper | 3852530040 | Auto-aim for controllers | Few votes; makes fights easier |
| Movable Ore Boulders | 3831932693 | Carry boulders to your drills | Few votes |
| MovableSpawners † | 3724870429, movablespawners | Move a boss arena after beating it; needs CoreLib | Top 60 on mod.io |
| Teleport Anywhere | 3673560740 | Teleport to any marker | 3 stars; removes travel |

## Storage

Pick **one** network mod; they do the same job.

| Mod | Link | Does | Standing |
|---|---|---|---|
| StoragePlus † | 3684426535, storageplus | Chest network with one terminal, pipes and item droppers; needs CoreLib | Top 11 on mod.io, 43K downloads |
| Runic Storage † | 3820312229 | Upgradable storage units and terminal; needs CoreLib. Empty it before uninstalling | Few votes |
| Management Terminal † | 3819067543 | Network, crafting queue and recipe lookup; description mostly Chinese; needs CoreLib | Few votes |
| Core Storage Terminal | 3817144883 | Terminal over ordinary chests | Few votes |
| Extended Chest Range & Quick Stack | 3810081865 | Craft from and stack to distant chests | 4 stars |
| Chest Keeper | 3852471551 | The same idea, updated Dec 20 | Few votes |
| Expanded Chest UI † | expanded-chest-ui | Take all, store all and controller shortcuts | 63K downloads |
| Double Chest Inventory | double-chest-inventory | Doubles chest space | Top 60 on mod.io |
| Paintable Double Chest | doublechest | Wide paintable chest | Top 10 on mod.io |
| Auto Stack and Pick Up | 3809383722 | Merges dropped items | 4 stars |
| Coin Pouch; Pouch Expansion; Extra Pouches | 3833419817; 3854303043; 3858160371 | More pouch space | Few votes |
| Tag & Stack; Smart Chests; Ender Stash | 3805848492; 3842931599; 3813043798 | Sorting and shared stash | Few votes |

## Automation

| Mod | Link | Does | Standing |
|---|---|---|---|
| Auto Farmer NPC † | 3823514944 | A crafted station whose farmer plants and harvests | 4 stars |
| Auto Replant | 3813043636 | Replants what you harvest | 3 stars |
| Auto Reel | 3849423384 | Hands-free fishing, 1.3.1 | 4 stars |
| Fast Auto Fishing | 3813043486 | Hands-free and faster fishing | 3 stars |
| Fish Keeper; Simple AutoFish | 3856314008; 3854933738 | Hands-free fishing | Few votes |
| Auto Miner NPC | 3850526137 | Mines ore without end | Few votes; removes the ore economy |
| Core Automation Plus | 3833252526 | Filters and controls for automation blocks | Few votes |
| Core Industry † | 3852062150, core-industry | Item pipes, silos, faster drills | Few votes |
| Monster Terrarium † | 3852062722, monster-terrarium | Farms real monster drops passively | Positive; bypasses drop grinds |

## Content

These need their own route steps, checklists and data.

| Mod | Link | Adds | Standing |
|---|---|---|---|
| **Apostles of Ambition** † | 3751395692, apostles-of-ambition | 16 armour sets, 13 weapons, 5 accessories, 3 mobs, a boss, a story after the Core Commander. Has its own guide, linked from its page | 4 stars, 84 votes. **Chosen** |
| **Scenes+** † | 3674611810, scenesplus | 100+ world scenes, only in areas not yet generated | 98% on mod.io (297 to 7). **Chosen** |
| Resonance † | resonance | 5 bosses with arenas, summon chain, boss gear. Needs Rootlord Offering, Pet Rework, Weapon Rework and CoreLib. **Korean text only** | 6 votes, all positive |
| Cake's prehistoric mod pack † | cakes-prehistoric-mod-pack | 3 bosses, 4 enemies, 10 weapons, 3 sets, a pet, a flying mount; early and mid game | 6 votes, all positive |
| Pet Tree † | 3852062462, pet-tree | Skill trees for all pets, 6 new pets | Positive, few votes |
| Complete Tools † | 3817025055, complete-tools | 12 missing tool tiers, optional recipes for loot-only tools | Positive, few votes |
| Coreria | 3832200101 | Terraria-inspired items | Few votes |
| More NPCs (Alpha) † | 3838246159 | 8 merchants from boss idols; needs CoreLib and Mod Options | Alpha |
| Enchanting (Alpha) † | 3833445614 | Random enchantments. Uninstalling may leave bonuses behind | Alpha |
| Naturality | 3829311473 | Plants regrow | Few votes |
| Pet Chester; Little Trike; Capybara Pet | 3738911451; little-trike; capybara-pet | New pets | Few votes |
| Solarite Drill; Drill Pod | 3832037194; 3833436150 | Endgame drill, wall-drilling vehicle | Few votes |
| World Size | 3856695144 | Changes world size | Few votes; must be decided before world creation |
| KeepFarming | keepfarming | Farming additions | 154K downloads; not updated since Mar 2026 |
| Weaponsmith | weaponsmith | New weapons | Outdated (Jan 2025) |

## Balance and difficulty

| Mod | Link | Changes | Standing |
|---|---|---|---|
| MiniBalance † | 3805799145, minibalance | Slow weapons hit harder, weak accessories improved, food shows and changes its effects | Top 15 on mod.io |
| SmartLoot † | 3805807153, smartloot | Changes drop tables | Top 60 on mod.io |
| Experience Tweaks † | 3805795491, experiencetweaks | More mining experience from slow tools | Top 31 on mod.io |
| Boss-Gated Progression | 3841725259 | Beat bosses before using the next metal tier | Alpha; makes the game harder |
| Monster Levels and Elite Monsters | 3851583460 | Monsters scale with level | New, 1 vote; makes the game harder |
| Difficulty Tuning | 3813043715 | Enemy damage, health and speed settings | Few votes |
| Rebalance Key Crafting | 3791386925 | Cheaper chest keys | Few votes |

## Well received, but they weaken the chosen challenge

| Mod | Link | Why |
|---|---|---|
| AllSkills | 3721047666 | 4 stars. 40 talent points per skill, so builds stop choosing. The mod.io copy is outdated |
| CoreEnhance † | 3721031561 | 4 stars. Bundles endless durability, instant processes and experience multipliers, each with a switch |
| PointShop | 3721095168 | 4 stars. Buys items with boss points |
| Infinite Ore Boulders | 3813043846 | Endless ore |
| Disable Durability | 3791385803 | 3 stars. No repairs |
| Keep Inventory On Death | 3810164027 | 3 stars. Undoes the Standard character's death penalty |
| Skill XP, Faster Talents, Faster Pet Talents, Longer Buffs, Golden Chance, Better Fishing Loot, Boss Bonus Loot, Coin Drops, Fish Seller, Potion Seller, Faster Machines, Pet Editor | listed on both sites | Shorten grinds directly |
| Sid's Overhaul † | 3813043354 | 3 stars. One download of that author's mods; 5x machine speed by default. Don't combine with its separate parts |

## Left out

- Current but niche, few votes, not described above: Magic Mirror, Potion of Return, Rift Gate, Rift Rod, Item Teleporter, Vehicle Speed, Merchant Restock, More Merchant Stock, Auto Potions, Smart Hotbar, Auto Loadout Switch, BuildBrush, Build Tools, BuildingBlueprint, Better Placement, Auto Rail Bridges, Auto Fence Gates, Make Legendary Weapons Great Again, Stormbringer Upgrade, Better Pets and Summons, Autonomous Minions, MasterCooking.
- Popular but outdated for 1.3 (newer replacements above): AutoFish, AutoDoors, Map Extras, CK QOL, CK Hud, Quick Stash, Mob Farming, Infinite Minion Lifespan, More Equipment Sets, KeepMinionsSpawned, Player Skins, 2.5DKeeper, BetterChat, Better Text Input.
- Spawners, cheat menus and developer tools: Item Spawner, ChatCommands, Item Duplicator, ProjectE, Mod Utilities, UnityExplorer, map-wide reveals.
- Shared worlds and all-items maps, translations, fonts, co-op-only and dedicated-server-only mods, and cosmetics.

## Open

- Steam Deck: whether Workshop script mods run on the native Linux build or need Proton. Reports of failed mod.io downloads on the native build are second-hand (search summaries).
- Conflicts between the chosen mods, and load order, once the list is final.
- Exact data changes per chosen mod, from its own files (Stage 2).
