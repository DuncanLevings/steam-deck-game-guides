# What the mods add to 100% (MODV)

**Archery and its Starter Pack were dropped on 2026-12-30; the finding below is why.**

Built 2026-12-30 from the owner's mod zips. Nothing was run in the game. Every pack's data edits were applied to the decoded base tables with the guide's settings, then the game's own counting rules (COV-01 onwards in [perfection.md](perfection.md)) were run on the result. Tools: `source-notes/tools/modmerge.cjs`, `modcount.cjs`, `modreq.cjs`, `modcov.cjs`, `learn.py`, `learn2.py`, `fishplaces.py`, `gates.py`.

| List | Unmodded | With the mods | Points in Perfection |
|---|---|---|---|
| Items shipped | 154 | 379 | 15 |
| Villagers | 34 | 133 | 11 |
| Dishes cooked | 81 | 240 | 10 |
| Items crafted | 149 | 285 (313 with Archery) | 10 |
| Fish caught | 72 | 238 | 10 |
| Museum | 95 | 104 | none, has its own achievement |
| Books and powers | 36 | 53 | none |
| Notes | 38 | 42 | none |

Monster goals, Stardrops, walnuts, obelisks, clock and the 31 bundles keep their counts. Expanded changes what 20 of the bundles ask for.

| Claim | Finding | Evidence |
|---|---|---|
| MODV-01 | **Archery blocks 100%.** The game counts a recipe only when its key is in the player's known crafting recipes with a count above 0. Archery adds 28 recipes to the total, but only buying one from a shop makes it known. 10 have no shop entry (Makeshift Bow, Makeshift Arrow, 8 gem ammo), and Better Crafting adds to the count only for known recipes | code: `Utility::getCraftedRecipesPercent`, `BetterCraftingPage` (ContainsKey check), Archery `ShopMenuPatch.cs:40`, `ApiManager.cs:114`; data: Starter Pack models |
| MODV-02 | Only the Starter Pack depends on Archery. Sword & Sorcery has its own bows | data: manifests |
| MODV-03 | Morris counts only on the Joja route | data: Expanded `Morris.json` |
| MODV-04 | Every other mod recipe has a skill level, shop, letter, event or code that teaches it | `learn.py`, `learn2.py`: 65 traced in the second pass, none without a source |
| MODV-05 | All 166 mod fish have a place to be caught | `fishplaces.py` |
| MODV-06 | Joja Cola counts as a shipped item in this set, because its category is changed | data: merged `Objects` 167 |
| MODV-07 | Magic Lamp and Gold Slime Egg come only from Expanded's strongest monsters (10,000 to 12,000 health before Stronger Monsters) | data: Expanded's monster spawn file |
| MODV-08 | Some Vanilla Plus Professions recipes need a talent, others skill levels 11 to 19 | data: `TriggerActions.json`, `CraftingRecipes.json` |
| MODV-09 | Bryle and Naomi join from day 112, Malaya and Kimpoi from day 31. Counted from the day Ridgeside is installed | data: Ridgeside `Events.json` 75160375, 75160249, 75160251 |
| MODV-10 | Sword & Sorcery is one chain of scenes gated by friendship. Hector waits for Mateo's 10 hearts scene, so it needs an early start | data: `EventsData_Ch1.json`, `EventsData_Ch2.json` |
| MODV-11 | Sunberry's seedling quest has a good and a bad branch. Both lead to the same later quest | data: Sunberry `EventData.json` |
| MODV-12 | Questable Tractor adds one recipe, known from the start | code: `ModEntry` (Data/CraftingRecipes edit) |

## Not in the 100% list

- The mods' special orders (112) and quests (70): Perfection doesn't count them. The route uses those that unlock a counted item.
- Morris (MODV-03).

## Still to research, phase by phase

Where each mod item is found, each new villager's favourite gifts and schedule, and the opening conditions of each new area. The data is in `source-notes/data/merged.json`. A choice in a mod's scene that closes off a villager or item was only checked for the cases above.
