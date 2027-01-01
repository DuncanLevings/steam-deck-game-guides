# Mod data

Read from the 21 packages in `mods/` (git-ignored, downloaded from Thunderstore 2026-12-31 with the owner's approval). Files were read, never run. Tools: `source-notes/tools/` fetch-mods.cjs, modscan.ps1, modassets.cjs.

## Files

| Package | SHA-256 (first 12) |
|---|---|
| Therzie-TherzieLibrary-1.0.5 | `18de84ed27ee` |
| ValheimModding-Jotunn-2.30.3 | `4df17317385a` |
| ValheimModding-JsonDotNET-13.0.4 | `a221c7be7163` |
| ValheimModding-YamlDotNet-16.3.1 | `2280480d2add` |
| denikson-BepInExPack_Valheim-5.4.2360 | `6bca77b1016a` |
| Advize-PlantEasily-2.3.1 | `33642b3ff193` |
| Advize-PlantEverything-1.21.4 | `4fc80476bcaf` |
| ComfyMods-Gizmo-1.16.0 | `92c2a47f0142` |
| Goldenrevolver-Quick_Stack_Store_Sort_Trash_Restock-1.4.16 | `4c1dfd872972` |
| MSchmoecker-VNEI-0.17.6 | `a5e6c3b40f84` |
| MaxiMods-MultiCraft-1.5.0 | `072896707d1f` |
| MidnightMods-AchievementEnabler-0.5.2 | `8b123d49ede6` |
| MidnightMods-ValheimCommunityPatch-0.54.0 | `361e9960b30f` |
| RandyKnapp-EquipmentAndQuickSlots-3.2.3 | `62022198cfe7` |
| BentoG-MissingPieces-2.3.2 | `f6e612664339` |
| RandyKnapp-EpicLoot-0.16.4 | `a2bfa4f901f2` |
| Therzie-Armory-1.5.2 | `095ad097da39` |
| Therzie-Monstrum-1.7.4 | `59ef068dcfd2` |
| Therzie-Warfare-2.0.4 | `de7ff47d2c01` |
| Therzie-Wizardry-1.3.2 | `5e0519b8d5cd` |
| warpalicious-More_World_Locations_AIO-5.5.0 | `53fc32ba26fc` |

## Settled

| Claim | Fact |
|---|---|
| M1 | Jotunn sets the game's modded flag to true whenever it loads. No other scanned library or mod in the loadout refers to that flag. With this loadout, achievement progress is off unless the character bypass or Achievement Enabler is used (data.md D3, D4) |
| M2 | Achievement Enabler patches the checks that decide whether progress counts, the cheat checks, and the set-up of the "all of X" lists |
| M3 | The Hunter and The Master Hunter only list creatures marked Included. Every creature in Monstrum's files is Undefined, and Wizardry's files don't have the field, so neither lengthens those lists by default. Whether their code changes the mark at run time is not checked |
| M4 | Warfare changes how crafted items are counted (it patches `IncrementStatItemCraft`) |
| M5 | Equipment and Quick Slots declares itself incompatible with ExtraSlots, AzuExtendedPlayerInventory, ExtendedPlayerInventory and ComfyQuickSlots. Quick Stack declares TrashItems incompatible. None is in the loadout |
| M6 | Epic Loot ships three alternative rule sets besides its default: minimal, balanced and legendary |

## What each mod's files contain

Object counts in the asset files. They include internal objects such as creature attacks and projectiles, so they are not counts of craftable things. Content built in code is not counted.

| Mod | Items | Food | Creatures | Pieces |
|---|---|---|---|---|
| Monstrum | 127 | 13 | 24 (3 bosses) | 4 |
| Warfare | 309 | 0 | 0 | 12 |
| Armory | 123 | 0 | 0 | 1 |
| Wizardry | 207 | 21 | 17 (some are summons or test objects) | 11 |
| Epic Loot | 48 | 0 | 0 | 3 |
| Missing Pieces | 0 | 0 | 0 | 21 |
| Plant Everything | 0 | 0 | 0 | 4 |
| More World Locations | 9 | 0 | 0 | 0 |
| TherzieLibrary | 15 | 0 | 0 | 0 |

- Monstrum bosses, health before difficulty (they are optional mini-bosses): Asmodeus 550, Svalt 2,500, Vrykolathas 5,000. Names are taken from object names.
- Monstrum adds 14 trophies of its own; Wizardry adds a sheep trophy. These can lengthen The Trophy Collector unless the lists are kept to original content.

## Open

- Recipes, drops, spawns and settings are decoded in mod-content.md. Its gaps are listed there.
- Whether the mods register content before the game builds its lists (data.md D7).
- No count above has been checked against the game or an author's list.
