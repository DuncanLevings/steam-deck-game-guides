# Palworld mod survey

Checked 2026-12-31. Install data was read only; nothing was run. Palworld 1.1 ("Side by Side") released about 14 or 15 Dec 2026 (sources differ: https://www.palmods.gg/guides/modding/palworld-1-1-mods , https://palworld.wiki.gg/wiki/1.1 , the latter seen only in a search summary), so build 27405241 is probably a 1.1 build (inference).

Workshop link form: `https://steamcommunity.com/sharedfiles/filedetails/?id=<id>`.

## Headline findings

1. **The installed copies are older than the Workshop downloads** (table below). The next launch will probably update them; recheck values afterwards.
2. **The leftover QualityOfLife data is probably still live.** It has no scripts of its own, but a copy sits in `PalSchema\mods\QualityOfLife\raw`, and PalSchema is active. PalSchema loads its mods folder regardless of `PalModSettings.ini` (expected behaviour, not tested here).
3. **Map Collectables has been replaced.** Installed: `MapCollectablesFixed` 1.2.1 (`LogicMods\MapCollectablesMod.pak`). Workshop item 3764013308 now holds `MapCollectablesNative` 2.1.3, a different package name that is not in the active list. Its README says it deletes the old pak, and its `enabled.txt` turns it on whatever the in-game toggle says.
4. **Steam Deck is unverified for all of these.** Players report that the Workshop mod route fails on Linux/Deck and that manual UE4SS install with a launch option is the workaround (search summary only; https://steamcommunity.com/app/1623730/discussions/0/680734801618110165/ ). Several mods here are native DLLs or need UE4SS. Test on the Deck before the guide relies on any mod.

### Installed versus downloaded versions

| Mod | Installed | Workshop folder |
|---|---|---|
| UE4SS Experimental | experimental-palworld-5 | 4.0.0 |
| PalSchema | 0.6.0 | 0.6.73 |
| Accessory Toggler | 1.1.2 | 2.6.2 |
| Base Radius Improved | 1.1.0 | 1.2.2 |
| NUTS | 1.2.0 | 1.3.2 |
| Expanded Storage 4x | 1.0.0 | 1.1.0 |
| Map Collectables | 1.2.1 (Fixed) | 2.1.3 (Native) |

## Part 1: installed mods

"Vanilla" values not in the mod files were not checked against game data.

### Frameworks

- **UE4SS Experimental (Palworld)**, 3625223587. Script and DLL loader. No gameplay change itself. Its bundled `mods.txt` also carries developer tools (console, cheat enabler); installed `mods.txt` has them set to 0.
- **PalSchema**, 3625280368. Loads JSON data patches (`dlls/main.dll`). No change itself. Needed by 4x Storage, Angler, Smaller Plantations, Unlimited Buildings and the leftover QualityOfLife data.

### Gameplay

- **Expanded Storage 4x**, 3750791224 (Chistix). Storage slot counts: Cooler Box 40, wooden chest 40, metal chest 96, refined chest 160, chest tier 4 216, refrigerator 100, iron container 160, iron boxes 40. Sets the four inventory pouch upgrades (`AdditionalInventory_001-004`) to 12 each. Workshop 1.1.0 also sets guild chest to 216; the installed 1.0.0 does not. A comment in the file says "2x" while the title says 4x. **Easier:** yes (hauling and hoarding).
- **Unlimited Guild Chests, Expedition Stations and Summoning Altars**, 3629067971 (czubai). `InstallMaxNumInBaseCamp = 0` (no limit) for `Expedition`, `Altar`, `GuildChest`. **Easier:** yes; several expeditions can run at once from one base.
- **Smaller Plantations**, 3645372157 (Syzzle). Wheat, tomato, lettuce, potato, carrot, onion and skill fruit plots: mesh X/Y scale 0.65, placement box half-extent 250, overlap box 150, virtual collision 185; wheat crop visuals 0.8, lettuce 0.9. No yield or timer values. **Easier:** mildly (more plots per base).
- **Bridgeback: Angler**, 3764286150. Fishing bait `HitBarSizeRate`: bait 1 = 1.15, bait 2 = 1.35, bait 3 = 1.65, bait 3_A = 2.0. **Easier:** yes, if these are above vanilla (likely from the purpose; not checked).
- **Base Radius Improved**, 3765017449 (nossr50). Installed 1.1.0: radius = vanilla x (1 + 0.05 x (base level - 1)), capped at 20000 units (200 m). 1.2.2 default: 3500 + 175 per level, the same curve, editable in `Pal\Saved\BaseRadiusImproved\config.json`; at level 35 that is 9450 (2.7x). It also scales the extra work range and, per the 1.2.2 code, the spawner disable distance and invasion start distances. **Easier:** yes for base building; raid spawn points move out with the base.
- **No Building Restrictions** (now "Less Building Restrictions"), 3625996709 (KoZ). Its page says it allows building in the sky, overlapping pieces and free angles, and removes caps. The script is obfuscated, so this could not be checked in the code. **Easier:** yes for building.
- **Smart Pal Feeding**, 3764497582. Base Pals start eating at the hunger debuff threshold + 5 (35 with the fallback of 30) and stop at 95% (`FullStomachPalStartEatFood`, `BaseCampWorkerFinishEatingFullStomach`, per-meal `RecoverSatietyTo`). Editable in `SmartPalFeeding.ini`. Hunger, not SAN. **Easier:** mildly (less food waste and fewer hunger problems).
- **Accessory Toggler**, 3764889811. HUD for up to 4 accessory slots; keys 5 to 8 unequip an accessory into the bag and re-equip it (`TryRemoveEquipment` / `TryEquipSlot`). Alt+F7 moves the HUD; Alt+H hides it (newer version). Needs a free bag slot. Deck: the keys need controller bindings. **Easier:** slightly (swap Ring of Mercy and other accessories instantly).
- **NUTS (Nudge Until Totally Satisfied)**, 3650162388 (Syzzle). Packed `.pak` with a HUD, key icons and a config widget. The name and widgets suggest fine nudging of building placement; confirmed by its page: press H on a structure to nudge it, H to confirm, Esc to cancel. **Easier:** no combat effect.
- **Map Collectables**, 3764013308 (Krosstak). Draws collectible icons on the map, with settings, presets and (per change note) a compass overlay. README says it writes nothing to the save. **Easier:** yes for exploration and 100%; effigies, notes and similar need no searching. Does not grant anything.

### Leftover QualityOfLife (not in the active list)

Files: `NativeMods\UE4SS\Mods\QualityOfLife\Generated\QualityOfLife-PalSchema.json` and the copy under `PalSchema\mods\QualityOfLife\raw`. The two hold the same data. No author metadata. A Workshop item of the same name exists (3761921027, yinqvanr3); that it is the source is a guess.

- `DT_PassiveSkill_Main`: 85 passive `LotteryWeight` values. Negative ones are low (15 to 40: e.g. `PAL_ALLAttack_down2` 15, `Deffence_down2` 15, `CraftSpeed_down1` 40); many strong ones are high (150 to 200: `CraftSpeed_up2/3` 200, `MoveSpeed_up_2` 200, `PAL_ALLAttack_up3` 150); others 50 (`Vampire`, `Deffence_up3`, `Stamina_Up_3`). Changes passive rolls. Vanilla weights not checked.
- `DT_CharacterTeamMissionDataTable`: expedition durations 900 s to 3600 s (Grass/Forest 900; Desert/Volcano 1350; Snow, Sakurajima, Sky Island, Dark Island, World Tree 1800; all Hard variants 3600). Vanilla not checked.
- `DT_PlayerStatusRankMasterDataTable`: effigies needed per Statue of Power rank 1 to 15: 1, 2, 3, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5 (total 60). Vanilla not checked.

**Easier:** yes. Game values for comparison: 100 effigies for all statue ranks, and Hard expeditions of 2 hours. Advice is in the shortlist.

### Overlaps and conflicts

- QualityOfLife touches no table that the other 12 patch, so there is no direct value conflict.
- 4x Storage and any other chest or `BP_PalGameSetting` patch (storage mods, some building paks) could override each other.
- Base Radius Improved changes `BP_PalGameSetting` range values at runtime; do not add Extended Base Range on top.
- Unlimited Buildings and No Building Restrictions both relax building limits; they change different things as far as readable.
- Map Collectables: old pak and new native build together would draw duplicate icons (the README says the new one removes the old).
- Accessory Toggler uses keys 5 to 8; check other keybinds.
- Achievements: **no mod's effect on achievements is confirmed** either way. A pre-1.0 forum reply says mods do not block them (search summary only).

## Part 2: survey

Nexus pages and Steam item pages refused the fetch tool, so **last update and game version are mostly unverified**. "List" = seen on the fetched page; "search" = search summary only. No Steam Deck report was found for any entry unless stated. A third-party site says 1.0 mods generally still work on 1.1 (palmods.gg guide above).

Sources: BB = https://berrybyte.net/wiki/games/palworld/best-mods (says checked against 1.0; per-mod dates absent). CF = https://blog.curseforge.com/best-mods-for-palworld-version-1-0/ (10 Sep 2026; per-mod versions absent). WS = Steam Workshop most-subscribed list, page 1.

### Quality of life

| Mod | Summary | Status, requirements | Scope / difficulty |
|---|---|---|---|
| [Remote Fast Travel](https://steamcommunity.com/sharedfiles/filedetails/?id=3762839811) | Fast travel without being at a statue (from title) | WS; details unknown | Easier |
| [Map Unlocker](https://www.nexusmods.com/palworld/mods/16) | Reveals the whole map; travel points stay locked | BB, states 1.0 | Easier exploration; may affect exploration goals |
| [Pal Analyzer](https://www.nexusmods.com/palworld/mods/336) | Shows a wild Pal's stats before capture | BB; Nexus version preferred over the Workshop port (search) | Easier hunting |
| [Basic MiniMap](https://www.nexusmods.com/palworld/mods/146) | Configurable minimap | BB; Palworld UE4SS, LogicMods | Cosmetic/navigation |
| [Integrated Storage](https://www.nexusmods.com/palworld/mods/2028) | Bases share inventories | BB; 1.0 rewrite | Easier |
| [Pal Breeding Assistant](https://thunderstore.io/c/palworld/p/Darudge/PalBreedingAssistant/) | Breeding planner and missing-Pal finder | BB: v0.3.2, tested on 1.0.3 | Information only; helps Paldeck |
| [Mod Config Menu](https://www.nexusmods.com/palworld/mods/577) | In-game mod settings screen | BB; UE4SS 3+ | None |
| [Carry Weight Increase](https://www.nexusmods.com/palworld/mods/11) | More carry capacity | BB; UE4SS | Easier |

### Difficulty and balance (all search summaries)

| Mod | Summary | Status, requirements | Scope / difficulty |
|---|---|---|---|
| [Alpha Overhaul](https://www.nexusmods.com/palworld/mods/4246) | Much tougher, harder-to-catch Alpha bosses incl. 1.0 ones; optional tower/raid pack | Covers 1.0; UE4SS, PalSchema | Harder |
| [Spawns and Combat Tuner](https://www.nexusmods.com/palworld/mods/3739) | Separate HP and damage multipliers per enemy class | Mentions 1.0+ | Harder or easier, as set |
| [Extended Overhaul](https://www.nexusmods.com/palworld/mods/6044) | Five difficulty tiers, boss types tied to player level | Version unknown | Harder |
| [Light Rebalance](https://www.nexusmods.com/palworld/mods/2828) | Harder fights | About 16 months old; may predate 1.0 | Harder; doubtful |
| [Max Level Increased](https://www.curseforge.com/palworld/lua-code-mods/max-level-increased) | Level cap 70, 79 or 98 | CF; UE4SS | Changes 100% scope; easier |

### New content

| Mod | Summary | Status, requirements | Scope |
|---|---|---|---|
| [Pal Variants packs](https://www.nexusmods.com/palworld/mods/5452) | New element variants (example page: Sekhmet Cryst); a large pack claims 438 variants over 54 Pals and 1.0 support | Search; UE4SS, PalSchema | Adds Pals; would change Full Paldeck scope |
| [True Monster Rancher](https://www.curseforge.com/palworld/lua-code-mods/tmr) | Ranches produce many more materials | CF; UE4SS/PalSchema | Easier; no new Pals |

Other standalone new Pals (e.g. a titan scorpion boss, "Zenith") appear on Nexus (search only). **No substantial new-area or campaign-scale content mod for 1.0 was found.** This search was not exhaustive.

### Visual and performance

| Mod | Summary | Status, requirements | Deck |
|---|---|---|---|
| [Engine Optimized and Stutter Fix Config](https://www.palmods.gg/mod/palworld-engine-optimized-and-stutter-fix-config-1-0-ready) | `Engine.ini` tweaks against stutter | 11 Jul 2026; no framework; lists Linux | Instructions are Windows only |
| [Stutter Fix Pack](https://steamcommunity.com/sharedfiles/filedetails/?id=3768350664) | Stutter reduction (from title) | WS; unknown | Unknown |
| [Steam Deck Essentials](https://www.curseforge.com/palworld/patch-pak-mods/steam-deck-essentials-all-handhelds) | Handheld performance presets | 30 Jan 2024, game 0.1.2.0. **Obsolete; do not use** | Made for Deck, pre-1.0 |
| [Better Night Light](https://www.nexusmods.com/palworld/mods/550) | Brighter nights | BB, CF | Unknown |
| [Ultra Graphics](https://www.nexusmods.com/palworld/mods/3603) | Heavier lighting | BB: large frame-rate cost | Not for Deck |

Not relevant to this goal: Creative Menu (3625287786) and similar spawners, which can bypass 100%.

## Shortlist

Owner's rule (2026-12-31): balance-changing mods are fine if they are popular or reduce tedium. Subscriber counts and dates are from Steam's public listing, read 2026-12-31. Effects are the authors' own descriptions unless Part 1 read the files. Nothing here has been run, on the PC or the Deck.

### Keep: the 12 installed

UE4SS (1.69M) and PalSchema (1.20M) are the loaders. The rest: Map Collectables Overhauled (519k), Base Radius Improved (192k), Smaller Plantations (165k), Expanded Storage 4x (136k), Smart Pal Feeding (81k), Less Building Restrictions (58k), Nudge Until Totally Satisfied (25k), Accessory Toggler (9k), Unlimited Guild Chests, Expedition Stations and Summoning Altars (3k), Bridgeback: Angler (2k). The small ones all save time.

- PalSchema 0.6.2 had a bug that reset capture counts to 0, fixed in 0.6.3. The installed copy was 0.6.0 and the Workshop copy is 0.6.73: update before the new world.

### Add

| Mod | Subscribers | Updated | Why |
|---|---|---|---|
| [QualityOfLife](https://steamcommunity.com/sharedfiles/filedetails/?id=3761921027) | 159k | 2026-07-16 | Fast travel from anywhere, 4x Pal work speed, half expedition time, condensing 30 copies instead of 48, better passive odds, cheaper capture statue |
| [Shared storage (资源互通)](https://steamcommunity.com/sharedfiles/filedetails/?id=3763145359) | 342k | 2026-07-17 | Crafting and building draw on every base's storage |
| [Missed sphere return (帕鲁球回收)](https://steamcommunity.com/sharedfiles/filedetails/?id=3762646751) | 256k | 2026-08-15 | Spheres that miss come back |
| [Smart Breeding Planner](https://steamcommunity.com/sharedfiles/filedetails/?id=3770147047) | 104k | 2026-12-22 | Breeding paths for the Paldeck |
| [Auto Hatch](https://steamcommunity.com/sharedfiles/filedetails/?id=3633175440) | 71k | 2026-07-31 | Eggs hatch without a visit |
| [Stutter Fix Pack](https://steamcommunity.com/sharedfiles/filedetails/?id=3768350664) | 135k | 2026-08-01 | Performance; try it on the Deck |

**QualityOfLife replaces the earlier advice to remove its leftover data.** Only part of an old copy is active now (passive odds, statue costs, expedition times). Subscribing gives the full mod; its page says to delete old files first. It overlaps with Base Radius Improved (1.5x base range) and Expanded Storage 4x (larger containers), so check its config file for those two parts. Which one wins is untested.

### Instead of, not as well as

- Remote Fast Travel (576k, updated for 1.1.1) if QualityOfLife breaks: same fast travel.
- Faster Expedition Time (91k, updated for 1.1.1): 75% shorter, but it changes the same timers as QualityOfLife.
- Always Win Fishing (248k): stronger than Bridgeback: Angler. Use one.

### Leave out

- Mods that add Pals or raise the level cap: they move the 100% target.
- Instant Breeding Ranch, 10x sphere crafting, slot odds and Creative Menu: they skip the work instead of shortening it.
- Alpha Overhaul: only if bosses feel weak later. Its 1.1 support is unchecked.

The route is written for the unmodded game, with mod differences shown only when the mod is ticked.

## Blocked

Not worked around.

- https://steamcommunity.com/sharedfiles/filedetails/?id=3625996709 (429)
- https://steamcommunity.com/sharedfiles/filedetails/?id=3650162388 (429)
- https://www.nexusmods.com/palworld/mods/3857 (403); no other Nexus page was then fetched

## Gaps

- Vanilla values for bait hit bar and pouch slots (game data would settle them).
- Descriptions, update dates and stated versions on Nexus pages (paste list if needed).
- Steam Deck behaviour and achievement effect for every mod.
