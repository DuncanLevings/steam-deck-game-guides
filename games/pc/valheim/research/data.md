# Game data

Install: Steam build 27032906, public branch, updated 2026-12-06. `Version` in `assembly_valheim.dll` gives 1.0.32. The folder holds leftover BepInEx loader files (2024) but no `BepInEx` folder.

## Readable

- `valheim_Data/Managed/assembly_valheim.dll`: read with Mono.Cecil (`source-notes/tools/enums.ps1`).
- `valheim_Data/StreamingAssets/SoftRef/Bundles`: 800 Unity 6000.0.85f2 bundles, all with type trees. `tools/lazy.cjs` unpacks only what is asked for; `tools/extract.cjs` writes one JSON per game class with references resolved to names. Last run: no decode errors.
- `valheim_Data/resources.assets`: English text, 6,059 strings (`tools/text.cjs`). Four names used by achievements are missing: the two gold armour pieces, the gold battleaxe and the mist torch.

| Table | Objects | Check |
|---|---|---|
| Achievements | 53 | All 53 ids match Steam's public achievement list, compared by script 2026-12-31 |
| Recipes | 483 | 26 of 29 sampled base costs match published figures (`tools/check-recipes.cjs`): 24 of 27 Deep North pieces from V1, plus the iron sword, Frostner and carapace breastplate. Conflicts, data kept: Nord knucklechains need 10 timberwood (V1: 2 longclaws), Protector breastplate 20 bloodgold (V1: 10), Vanguard trousers 4 seal pelt (V1: 4 leather straps). Upgrade costs not checked |
| Items | 1,710 instances, duplicates included | Not validated yet |
| Creatures | decoded | Health of the first seven bosses matches published guides (7 of 7) |
| Creature drops | 151 | Greydwarf, Troll and Draugr Elite chances match the Bamboo Gaming creature pages (0.221.12 data) |
| Traders | 3 | Haldor: all 11 lines match V2 in price, stack and unlock. Bog Witch: all 20 match V3. Hildir not checked |
| Boss offerings, spawns, locations, pieces | decoded | Not validated yet |

## Settled

| Claim | Fact | Where |
|---|---|---|
| D1 | Each kill counts for the current combat difficulty and every lower one, from Casual up | `PlayerProfile.IncrementStatEnemy` |
| D2 | Difficulty order: Casual, Very Easy, Easy, Default, Hard, Very Hard, Hardcore | `DifficultyRequirement` |
| D3 | Achievement progress stops when the character used cheats, the world has modifier values the menu doesn't offer, a cheated item is carried, or the game's `isModded` flag is on | `Achievements.IsCheatedAtAll`, `ServerOptionsGUI.WorldContainsCheatedModifiers` |
| D4 | A bypass stored on the character overrides D3 | `Achievements.CanGetAchievements`, `PlayerProfile.s_bypassCheatChecks` |
| D5 | Only the boss-tier and creature-kill achievements read a difficulty. The rest read the "any" total | Achievement definitions |
| D6 | The Explorer: go beyond 10,350 m on each axis. The Pathfinder: the same with the world's No Map key on | `Player.UpdateStats`, `Achievements.IsCleanNoMap` |
| D7 | The lists behind The Artisan, Blacksmith, Master Chef, Gourmet, Carpenter, Trophy Collector, Hunter and Master Hunter are rebuilt from the loaded items, recipes, pieces and creatures when the achievement system starts. Content mods can therefore extend them; whether each one does depends on when it registers its content | `Achievements.Initialize` |
| D8 | Boss health before difficulty: Eikthyr 500, The Elder 2,500, Bonemass 5,000, Moder 7,500, Yagluth 10,000, The Queen 12,500, Fader 25,000. Kall Fimbulbringer has three phase objects: 10,000, 7,000 and 30,000 | `Humanoid.m_health` |
| D9 | Boss offerings: Eikthyr 2 deer trophies, The Elder 3 ancient seeds, Bonemass 10 withered bones, Yagluth 5 fuling totems (altars that use holders ignore the item count; every holder in range must be filled, and his has five), The Queen 3 seeker soldier trophies, Fader 3 bells, Kall Fimbulbringer 3 Malicious Blood (used at both the gate and the boss room). Moder's altar holds no item count: her eggs are separate stands | `OfferingBowl` |
| D10 | Haldor sells the Megingjord belt for 950 coins and the Dverger circlet for 620 | `Trader` |
| D11 | The Pathfinder needs no second world. The world menu edits the modifiers of an existing world and saves them, and No Map is a menu value, so it is not a cheat (D3). Each direction is its own total on the character. With No Map on, passing 10,350 m adds to both achievements' totals | `FejdStartup.OnServerOptions`, `OnServerOptionsDone`, `Player.UpdateStats` |
| D13 | Most weapon and armour recipes carry a hidden ingredient line for an idol (tiers 0 to 7, Battle or Protection), flagged `m_upgraderResource`. It is not part of the normal crafting cost. The game text describes a Forge of Potential that refines gear past its maximum safe quality and can downgrade or break it | `Recipe.m_resources`, English text `item_upgrader_*`, `msg_upgrader_*` |
| D12 | The creature list is read from `ZNetScene` and the trophy list from `ObjectDB`, when the `Achievements` object starts | `Achievements.Start`, `FindCreaturesForAchievements`, `FindTrophiesForAchievements` |
| D14 | Forge of Potential (object `UpgradeStation`, Mountain location `AncientUpgradeStation`): each try has a 65% chance to add one quality level past the normal maximum. On all 16 idols the break chance is 1, so every failure (35%) destroys the item and returns 65% of its recoverable ingredients. The one-level downgrade exists in the code but never happens at these values. The location sits at least 2,500 m from the centre and is marked unique. Idols come from chests and breakable piles; the tier rises with the biome, from Meadows chests (tier 0) to Morkhalla ancient chests (tier 7). The roll is seeded from the character's creation date, the item and the target level | `InventoryGui.DoCrafting`, `Player.GetItemUpgradeChance`, `Container`, `DropOnDestroyed` |
| D15 | The Carpenter's list takes every named piece in the Hammer menu, hidden ones included: 394, of which 7 are switched off and appear only in season. The season test reads the device's date. Placing a piece adds to its name's count with no date check | `ObjectDB.GetAllBuildPieces`, `PieceTable.UpdateAvailable`, `SeasonalItemGroup.IsInSeason`, `Player.TryPlacePiece` |
| D16 | Drops of 30% or less use a saved counter instead of a fresh roll, which caps the wait | `CharacterDrop.GenerateDropList` |
| D17 | A ward turns Dvergr hostile only when the damage has an attacker. Impact damage, such as a cart's, has none | `WearNTear.RPC_Damage`, `ImpactEffect.OnCollisionEnter` |

Inference from D12: mods that register content while those two objects wake up are already in the lists, so modded trophies, items and pieces should be expected to count unless the vanilla-only option works. Not tested.

## Open

- Whether the vanilla-only lists work on 1.0.32 with this loadout (owner test, loadout.md section 5).
- Validation of the item, offering, spawn, location and piece tables, and of upgrade costs.
- Forge of Potential: no upper quality limit was found in the code (endgame.md). Open: whether Epic Loot effects and mod gear survive or work with it.

## Published pages used for validation (read 2026-12-31)

| Id | Page |
|---|---|
| V1 | https://allthings.how/valheim-1-0-deep-north-weapons-and-armor-stats-and-recipes/ (2026-09-11) |
| V2 | https://allthings.how/haldor-s-store-in-valheim-1-0-every-item-and-its-boss-unlock/ (2026-10-08) |
| V3 | https://games.gg/valheim/guides/valheim-bog-witch-location-shop-items-unlocks/ (2026-12-11) |

The iron sword, Frostner and carapace costs came from search summaries of older guides, not from pages opened.
