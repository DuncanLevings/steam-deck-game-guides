# What the mods' own files show

Checked 2026-12-30 from the authors' public GitHub repositories, text files only. Local copies: `source-notes/data/mods/` (git-ignored). Tools: `source-notes/tools/modscan.cjs`, `modadds.cjs`, `modmaps.cjs`. **Read, not run: no mod or combination was tested in the game.** A repository can differ from the released download.

## Read

| Mod | Version in the files | Commit |
|---|---|---|
| Stardew Valley Expanded | 1.15.11 | 7481ed5 |
| Ridgeside Village | 2.5.18 | 1f3bf6d |
| Sunberry Village | 1.1.2 | 0f5ee9f |
| Vanilla Plus Professions | repo of 2026-10-06 | 9326fbe |
| Love of Cooking | 2.0.9 | cbfca3f |
| Cornucopia | Crops 1.7.0, Flowers 1.5.7, Machines 1.0.17, Cooking 1.0.10, Fandom Foodie 1.2.1, Growable Forage 1.4.8 | 3c3e89a |
| Ars Venefici | 1.15.0 | 1717fce |
| Stardew Druid | 4.0.5 | 59ac31e |
| Archery, Fishing Trawler - New Horizons, Questable Tractor, Ferngill Simple Economy, Better Junimos | repo state | 3672376, c7e689a, fed6c6d, 30b5482, faa40d4 |
| Deluxe Grabber Fix (add-on, not Deluxe Grabber Redux 1.6 itself) | 1.23.1 | 6d8fcce |
| Bigger Backpack | 6.0; needs StardewHack 6.0 | e89c198 |

## Findings

- MODF-01 **Expanded, Ridgeside and Sunberry are written to coexist.** Ridgeside has a dedicated Expanded patch file for festivals, and its own Egg Festival events switch off when Expanded is present. Sunberry switches map patches for Expanded and Ridgeside.
- MODF-02 Map areas all three edit: town festival maps, the Luau beach, Backwoods and the bus stop. Most overlaps carry a check for the other mod. **To look at in game:** the bus stop (Expanded and Ridgeside both edit it) and the Luau beach (Ridgeside's patch covers spots Sunberry edits without checking).
- MODF-03 **Butter.** Cornucopia Artisan Machines' `SVE Compat Patch` (on by default) removes Expanded's butter churner and butter. Its own setting text says Expanded's bundle options then need a separate mod, "Cornucopia SVE Community Center Butter Patch" (Nexus). Either install that or turn the setting off.
- MODF-04 **Every cooking recipe counts.** The game's cooked percentage walks the whole recipe list (`Utility::getCookedRecipesPercent`). New recipe entries: Cornucopia Cooking Recipes 525 (486 of them behind conditions, not resolved), Fandom Foodie 98 (81 behind conditions), Ridgeside 46, Love of Cooking 35, Expanded 26, Vanilla Plus 12, Sunberry 4, Ars Venefici 3. The base game has 81.
- MODF-05 Cornucopia's `Require Items For Perfection` exists in the Crops and Machines packs and covers shipping only. The Cooking pack has no such setting. `World Traveler` (default on) adds up to 400 recipes by its own description.
- MODF-06 Better Crafting: Love of Cooking hooks into its API for seasoning, checks and crafting, so the pair is supported.
- MODF-07 Vanilla Plus Professions carries support files for Ridgeside, including its obelisk discount, and mentions Sunberry.
- MODF-08 Shared code patches (19 game methods touched by two or more mods read): the ones opened add to the result afterwards (postfix) rather than replace it. Exception to watch: Vanilla Plus and Ridgeside both patch `pullFishFromWater`, Vanilla Plus before it runs. The full list is in `source-notes/data/harmony.tsv`; it can miss patches written in other styles.
- MODF-09 **Left stick click clash.** Ars Venefici uses it for spell mode and every spell shortcut; Convenient Inventory uses it for quick stack (svVe docs). Rebind one.
- MODF-10 Ridgeside's old audio dependency (SAAT, broken in 1.6) is commented out of its manifest: not needed.
- MODF-11 Stardew Druid can complete Community Center rooms through its own relic events (`Event/Relics`, `DialogueRelics.cs`), checking that the farm isn't Joja and the room isn't done. The route should use bundles and treat these as optional.
- MODF-12 Sunberry sells Sword & Sorcery items when `DN.SnS` is installed; Ferngill's default pack lists Sword & Sorcery ore. Neither shows whether Sword & Sorcery works with Vanilla Plus, Druid or Ars Venefici. Search result text for its Nexus page (12369) says it works with Expanded and Ridgeside and needs East Scarp, SpaceCore, both Lumisteria tilesheets and MEEP.
- MODF-13 Bigger Backpack's repository was last changed in 2023, before 1.6. The compatibility list marks it as working; check it early.

## Not read

- **Sword & Sorcery and current East Scarp:** no public source found. The East Scarp repository on GitHub is an old 2.0.x from 2022, so nothing here relies on it.
- Deluxe Grabber Redux 1.6, AutoForager, Fish Bonanza, Skull Cavern Elevator, Visible Fish, Automatic Gates, portraits, Seasonal Outfits, DaisyNiko's recolour, Sounds of the Valley, dialogue and event mods: Nexus or CurseForge downloads.
- Wildcat, and the other small convenience mods with public code: not opened in this pass.

Installing the set on the PC and reading its Mods folder settles all of these, and gives the exact 100% list.
