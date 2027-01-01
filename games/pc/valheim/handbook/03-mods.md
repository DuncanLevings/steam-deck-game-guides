---
id: 03-mods
title: "Mods and Settings"
summary: "The mod list, install order and approved settings."
when: "!vanilla"
---

The guide was written for the exact versions in `games/pc/valheim/mods`. Keep them for the whole run. Loading your world with a content mod missing can delete its items, so never remove one later.

## Mod list

::::variant{when="mod:bepinex"}
- [BepInExPack Valheim](https://thunderstore.io/c/valheim/p/denikson/BepInExPack_Valheim/) loads the others.
::::

::::variant{when="mod:community-patch"}
- [Valheim Community Patch](https://thunderstore.io/c/valheim/p/MidnightMods/ValheimCommunityPatch/): bug fixes.
::::

::::variant{when="mod:achievement-enabler"}
- [Achievement Enabler](https://thunderstore.io/c/valheim/p/MidnightMods/AchievementEnabler/): keeps achievements working.
::::

::::variant{when="mod:equipment-quick-slots"}
- [Equipment and Quick Slots](https://thunderstore.io/c/valheim/p/RandyKnapp/EquipmentAndQuickSlots/): worn gear leaves your bag. Quick items are on **LB + D-pad**. While a slot is filled, that direction does nothing else when you hold LB to run.
::::

::::variant{when="mod:quick-stack"}
- [Quick Stack, Store, Sort, Trash, Restock](https://thunderstore.io/c/valheim/p/Goldenrevolver/Quick_Stack_Store_Sort_Trash_Restock/): sends items to nearby chests.
::::

::::variant{when="mod:multicraft"}
- [MultiCraft](https://thunderstore.io/c/valheim/p/MaxiMods/MultiCraft/): makes many of an item at once.
::::

::::variant{when="mod:plant-easily"}
- [Plant Easily](https://thunderstore.io/c/valheim/p/Advize/PlantEasily/): plants in grids.
::::

::::variant{when="mod:plant-everything"}
- [Plant Everything](https://thunderstore.io/c/valheim/p/Advize/PlantEverything/): grows berries, mushrooms and more trees.
::::

::::variant{when="mod:vnei"}
- [VNEI](https://thunderstore.io/c/valheim/p/MSchmoecker/VNEI/): an item and recipe browser.
::::

::::variant{when="mod:gizmo"}
- [Gizmo](https://thunderstore.io/c/valheim/p/ComfyMods/Gizmo/): turns building pieces on any axis. Its keys are for a keyboard by default.
::::

::::variant{when="mod:missing-pieces"}
- [Missing Pieces](https://thunderstore.io/c/valheim/p/BentoG/MissingPieces/): more building pieces.
::::

::::variant{when="mod:monstrum"}
- [Monstrum](https://thunderstore.io/c/valheim/p/Therzie/Monstrum/): new creatures and three extra bosses.
::::

::::variant{when="mod:warfare"}
- [Warfare](https://thunderstore.io/c/valheim/p/Therzie/Warfare/): 244 weapons.
::::

::::variant{when="mod:armory"}
- [Armory](https://thunderstore.io/c/valheim/p/Therzie/Armory/): better versions of armour sets.
::::

::::variant{when="mod:wizardry"}
- [Wizardry](https://thunderstore.io/c/valheim/p/Therzie/Wizardry/): magic from the second region on.
::::

::::variant{when="mod:more-world-locations"}
- [More World Locations](https://thunderstore.io/c/valheim/p/warpalicious/More_World_Locations_AIO/): 238 places and 3 dungeons.
::::

::::variant{when="mod:epic-loot"}
- [Epic Loot](https://thunderstore.io/c/valheim/p/RandyKnapp/EpicLoot/): magic items, enchanting, bounties and treasure maps.
::::

Some of these need shared libraries. They are in the same folder.

## Approved settings

The ready-made folder fills these in. Each settings file is in the loader's `config` folder. Anything not listed stays as installed.

::::variant{when="mod:epic-loot"}
**Epic Loot** (`randyknapp.mods.epicloot.cfg`, or **Mod Config** in the menu)

| Setting | Value |
|---|---|
| Balance Template | minimal |
| Item Drop Ratio | 0.1 |
| Items Unidentified Drop Ratio | 0.5 |
| Materials Drop Ratio | 0.25 |
| Shard Stone Drop Ratio | 0.1 |
| Item Drop Limits | BossKillUnlocksCurrentBiomeItems |
| Health Critical Enchantments | Off |
| Shard Stack Mode | Blocked |
| Allow Rune Socketing | Off |
| Rune Extract Mode | DestroyItem |
| Temper Fail Downgrades Effect | On |
| Gated Bounty Mode | BossKillUnlocksNextBiomeBounties |
| Remove Purchased Gambles | On |

If magic gear feels pointless by the third region, turn on **Health Critical Enchantments** first, then **Allow Rune Socketing**.
::::

::::variant{when="mod:more-world-locations"}
**More World Locations** (`warpalicious.More_World_Locations_AIO.cfg`)

| Setting | Value |
|---|---|
| Enable Trainers | Off |
| Use Custom Trader Configs | On |
| Teleport To Ports | Off |
| Analytics, Enabled | Off |

Set the trainers before you make the world. The trader list in the same folder leaves out the stones that push gear past its normal maximum.
::::

::::variant{when="mod:warfare"}
**Warfare** (`Therzie.Warfare.cfg`)

| Setting | Value |
|---|---|
| Craft all weapons achievement | Vanilla |
| Vanilla gem weapon recipes | On. Off hides recipes that two achievements need |
| Tree tool tiers, under Balance | Off, so any axe fells the late trees |
| Iron sledge and iron / crystal battleaxe versions | Both |
::::

::::variant{when="mod:achievement-enabler"}
**Achievement Enabler** (`MidnightsFX.AchievementEnabler.cfg`)

| Setting | Value |
|---|---|
| VanillaOnlyRequirements | On |
| BackfillAchievementStats | Off |
| KeepBestStats | On |
| The three clear or ignore cheat flag settings | Off |
::::

## Keeping achievements on

The game stops counting achievements when it sees mods. Something has to lift that, and setup tests it with your first achievement.

- Look at your achievements again after each boss. If one that you have clearly earned is missing, stop and fix it before you play on.
- Never use item spawning or other console commands. The one exception is the developers' own switch described in setup.

**When Steam updates the game:** back up your saves, start to the main menu only, and read the loader's `LogOutput.log` for errors before you load your world. In **Properties** → **Updates**, choose to update only when the game is launched, and check for a waiting update before you start.
