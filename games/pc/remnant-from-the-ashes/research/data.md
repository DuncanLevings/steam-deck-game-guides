# Game data

Status: **readable; core tables validated.** Read 2026-12-26 from the owner's Steam install, build 6801717, which includes the files for both DLCs. This is the build the owner plays. Unreal Engine 4.22.

## Files

Pak version 8, not encrypted, zlib compressed. The checksum is the SHA-1 of each pak's index, from its footer; the paks themselves weren't hashed. Both indexes parsed to their last byte.

| Pak | Bytes | Files | Index SHA-1 |
|---|---|---|---|
| pakchunk0 | 12323470814 | 119718 | 08061aec36e0353a7beb9509218820dce8d5c8d1 |
| pakchunk1 | 25072196966 | 108821 | bc01abc90e25dcef03e27fef5bd8dfb3bd38bbed |

## Tools

Private, in `source-notes/tools/`; output in `source-notes/data/`. Adapted from the Code Vein pack. Run from the tools folder:

1. `pak-index.mjs <paks folder> ../data`: lists the paks.
2. `locres.mjs ../data/en.json`: English text (27,323 strings).
3. `catalog.mjs <shard> 4`, shards 0 to 3: every gameplay blueprint's default values (12,892 packages, none failed).
4. `gear.mjs`: items, their numbers and every file that awards or sells each one.
5. `worlds.mjs`, `pools.mjs`: area slots, and the quests that can fill them.
6. `tables.mjs`: the 19 number tables, all read to the exact end.
7. `coverage.mjs <coverage.json>`: the collectible checklist.
8. `show.mjs`, `names.mjs`, `peek.mjs`, `dirs.mjs`: inspection.

## Decoded

| Table | Content | Check |
|---|---|---|
| Difficulty scaling | 4 campaign rows, 4 Survival rows | Enemy × boss multipliers reproduce all 12 non-Normal health and damage figures and 3 experience figures on the Fextralife Difficulty page (difficulty.md) |
| Achievements | Achievement ids and counts | All 50 Steam API names present; the list repeats 3 and holds 2 skin entries (5 and 10) that Steam doesn't list |
| Items | 50 weapons, 27 free weapon mods, 56 armour pieces, 54 skins, 109 rings and amulets, 50 traits | Every obtainable name appears in S056 or S060, except 10 skins that S060 lacks and the data shows on sale at Whispers |
| Item sources | Spawn tables, vendors, recipes, account awards | Agrees with the written methods checked. Settled three conflicts: the Splitter drops the Flicker Cloak material; both Canker and The Thrall give Catalyst; the Void set costs 15 Lumenite and 2,500 Scrap |
| Traits | Unlock condition stated in the game's own text | Official text |
| Boss weapons | 21 recipes: 1 boss material, 7 Lumenite Crystals, 650 Scrap each | All 21 materials match S056 to S060 |
| World layout | Slots of each campaign and Adventure area, and the quests tagged for them | Matches the areas and fixed bosses in S010 to S022 |

## Limits

- Corrosive Aura lists a limit of 6 Corrosion stacks while the last patch notes say 5 (builds.md). Unresolved.
- Slots and tags say what **can** roll, not the odds or every exclusion rule. Rules held in blueprint code aren't decoded.
- Positions don't say how to reach something, and the data doesn't show how a fight plays.
- Heart of Darkness, Juggernaut Band, Swashbuckler's Signet, Leto's Amulet, Ring of the Mantis, Magnum Revolver and Riven were traced with a search of every package, maps included (`who.mjs`). Ring of Honor has no spawn table; written guides place it in Ward Prime.
- Achievement `Loot_1000000_Scrap` needs 100,000 scrap and `Loot_2000000_Scrap` needs 200,000: the ids overstate the counts by ten.
