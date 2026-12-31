# Game data

Everything here was read from the owner's Steam install (build 16760112, version 1.15.8). Decoders and dumps are private, in `source-notes/`. The game was never started or altered.

## What was decoded

| Data | Where in the install | Result |
|---|---|---|
| Rules (prices, saves, triggers, generation) | `Assembly-CSharp.dll` | 20,818 methods, 0 failures |
| Items, recipes, enemy stats, rooms, constants | `resources.assets` text tables | parsed, plus the DLC and New Game+ versions |
| Names and descriptions | same file | 3,422 English entries |
| Achievements | Steam list and trigger code | 67, matching the store's count |

SHA-256: `Assembly-CSharp.dll` d834f0ae78eab04e2d741b30e352d515f1814aa2330c8ed684d7c59027e55cdc; `resources.assets` e2cf313716f2c3e8cde9391b26942b2a36f5d0b14d70e608b39528bdf8da43f1.

## Cross-checks

- **Prices:** the decoded formula gives the same result as all 235 rows of a published price guide (S012). Raw goods use their own value. Crafted goods use the full cost of the recipe: labour plus ingredients.
- **Recipes:** the sword line and two big swords match TrueAchievements (S010) on ingredients and attack. Other recipes weren't compared by hand.

## Cautions

- Internal names can differ from the names on screen (Tesla Sword is Vampire Short Sword). Player text takes names from the English table.
- Placeholder and mobile-only entries exist in the name table. Don't use them.
- DLC data ships inside the base install, so its presence doesn't prove ownership.
