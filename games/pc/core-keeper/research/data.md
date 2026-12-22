# Game data — Core Keeper

Decoded 2026-12-21 [D1]. Private tools and output: `source-notes/tools/` and `source-notes/data/` (not committed).

## Build

- Owner's Steam install, Windows depot, build 27381780, version string `1.3.1.3-35bc`.
- SHA-256: `globalgamemanagers` 1fd9644c053dc13c7528fe33223d10b9ae0f4a4bb5cf41862b1c1f941c7b387f; `Managed/Pug.Base.dll` 079536aa8a2a14d60fa50bffc1a1f3ac4ff850020ba37929c3f5fb90589cfa4b
- The Deck install must match this version. Recheck after any game update.

## Readable

- `CoreKeeper_Data/StreamingAssets/Conf/`: plain JSON. Loot tables (weights, amounts, guaranteed group, biome limits), initial and periodic spawns, talent effects, fish behaviour, factions, and ID-to-name reference lists. Its README documents each folder. The README says the ID files are for reference only and not parsed by the game; some files have old dates, so check that each table is current before relying on it.
- `CoreKeeper_Data/Managed/`: Mono (not IL2CPP) assemblies, so enums and code can be read. Enums were read by reflection-only load:
  - `AchievementID`: 59 entries besides None
  - `WorldMode`: Normal, Hard, Creative, Casual
  - `CharacterType`: Standard, Hardcore, Casual
  - `WorldGenerationType`: Classic, FullRelease, Creative
  - `CharacterRole`: 11 starting backgrounds
  - `SkillID`: 12 skills
  - `Season`: 7 seasonal events

## Decoded from the asset bundle

`StreamingAssets/aa/StandaloneWindows64/defaultlocalgroup_assets_all.bundle` carries type trees, so every component can be read. Script names come from the monoscript bundle beside it.

- 3,261 entities joined with their components, no decode failures; 2,416 distinct objects with English names, item level, rarity, damage, conditions, recipe, crafting station and sources.
- Sources traced: 180 loot tables, custom drops, seasonal drops, opened containers, extraction, merchants, and items placed in 408 hand-built scenes.
- Pet talents (37), pets (19), starting backgrounds, world content bundles (19), achievements (59) and their conditions.
- To regenerate: `classes.cjs`, `extract.cjs`, `names.cjs`, `items.cjs` in that order, each with the `CoreKeeper_Data` path.

### Checks

- Achievement count matches the enum (59); boss achievement links match the names.
- Recipes and stations for copper and iron gear are internally consistent.
- **Independent agreement:** Core Codex (own extraction, game 1.3.0.6) gives the same 18 wall and pickaxe values checked, the same Glurch and S.A.H.A.B.A.R. health (and x1.5 on Hard), and the same total of +590 health from ten permanent items.
- **A material list without a station is not a recipe.** Loot-only gear carries one too, probably for repair and salvage. Write "craft" only when a station is listed or a second source says so.
- Loot percentages are share of rolls, not chance per kill: a table rolls several times. Convert before quoting a rate.

### Limits

- Boss health shown in the data is computed from level at Normal. How rounding and player count apply is unread.
- Oracle Card "Metropolis": stock of the working Vending Machine (scenes CityQuarters2, CityHarbor, CityStore, CityBath). The Broken Vending Machine sells nothing.
- 31 loot tables have no owner in the entity data. They are fishing, presents and biome tables chosen in code.
- Mods change these numbers. MiniBalance and Smart Loot are the main ones (mod-data.md).

## Hard world

Constants in `Pug.Base.dll`: enemy health x1.5, enemy damage x2, boss loot amount x1.5. Casual: x0.5 health, x0.5 damage. Settled.

## Bosses

Level and Normal health from the data; multiply health by 1.5 for Hard. The haunted and Easter versions share the achievement of the normal boss.

| Boss | Level | Normal health | Summoned with |
|---|---|---|---|
| Glurch | 2 | 2,459 | Giant Slime Summoning Idol |
| Ghorm | 4 | 8,061 | Ghorm Summoning Idol |
| Hive Mother | 6 | 24,671 | Hive Mother Summoning Idol |
| Malugaz | 6 | 14,513 | Malugaz Summoning Idol (3 Crystal Skull Shards) |
| King Slime | 6 | 24,188 | Crown Summoning Idol (rare slime drop), at any slime boss rune |
| Azeos | 8 | 31,813 | Large Shiny Glimmering Object |
| Ivy | 8 | 39,155 | Giant Slime Summoning Idol |
| Morpha | 10 | 84,551 | Giant Slime Summoning Idol |
| Omoroth | 11 | 90,772 | Expert Lure |
| Ra-Akar | 13 | 160,799 | Thumper |
| Igneous | 13 | 160,799 | Giant Slime Summoning Idol |
| Atlantean Worm | 14 | 9,641 per segment | Bait Pillar |
| Druidra, Crydra, Pyrdra | 15 | 136,992 | Wind Organ of Wilderness, Ice, Fire. Ice needs a Pink Hydra Eye, Fire a White one |
| Nimruza | 15 | 228,320 | Corrupted Sap |
| S.A.H.A.B.A.R. | 16 | 144,414 | Profane Override |
| Core Commander | 17 | 465,385 | Crystal meteor first, then its Summoning Idol |
| Oblidra | 17 | 160,092 | Wind Organ of Void (10 Oblivion Fragments) |
| Urschleim | 18 | 249,826 | Primeval Slime Cell |

## Legendary weapons

| Weapon | Achievement | Parts and where the data places them |
|---|---|---|
| Rune Song | yes | Broken Handle (Azeos, Hive Mother and chest loot), Chipped Blade (mural scene, Wilderness), Clear Gemstone (maze scene, Stone or Wilderness) |
| Phantom Spark | yes | Three parts in the three broken-core scenes |
| Soul Seeker | yes | Ancient Pickaxe (Azeos) plus 600 each of Scarlet, Octarine and Galaxite bars, 400 Gold |
| Stormbringer | yes | Obliteration Ray, crafted at the Rift Statue |
| Titan Breath | yes | One part each from Druidra, Pyrdra and Crydra |
| Credence of Ruin | yes | Two parts in excavation puzzle scenes, one from S.A.H.A.B.A.R. |
| Veil Crux | yes | Placed whole in its own dungeon scene |

Scene objects (tools/scenes.cjs): every object placed directly in a hand-built scene resolves. The Rift Statue stands in the PassageCraftingRuins scene. The Wisdom card is in the contents of an object in the CitySewers scene.

Veil Crux temple (LegendaryScepterCenterScene): five pedestals, each accepting one item: Blightbloom Scepter, Runestone Scepter, Pandoric Scepter, Abyssal Scepter, Hollowcore Scepter. Items are flagged as locked in place once set.

## Upgrade costs

From UpgradeCostsTable in resources.assets (tools/upgrade.cjs). The row is the item's current level; the step from 19 to 20 (38 Pandorium Bars, 504 coins) matches Core Codex II p.79. Level 1 to 20 costs 4,347 coins. A fan site's 4,869 is the same table summed one row late.

| From level | Bar | Bars | Coins |
|---|---|---|---|
| 1-4 | Copper | 2, 3, 4, 5 | 18, 31, 47, 66 |
| 5-6 | Tin | 7, 8 | 86, 108 |
| 7-8 | Iron | 10, 12 | 132, 157 |
| 9-10 | Scarlet | 14, 16 | 183, 211 |
| 11-12 | Octarine | 18, 20 | 240, 269 |
| 13-14 | Galaxite | 23, 25 | 300, 332 |
| 15-18 | Solarite | 28, 30, 33, 35 | 365, 398, 432, 468 |
| 19 | Pandorium | 38 | 504 |

The steps from 16, 17 and 18 also need one Jungle Emerald, one Ocean Sapphire and one Desert Ruby.
