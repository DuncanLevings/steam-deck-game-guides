# Final review, 2026-12-31

Three independent readers checked all 108 parts and 15 handbook pages against the decoded game and mod data. They reported 74 findings. Overlaps aside, all were applied except the ones under Rejected.

## Causes that affected more than one step

- **Conditional recipes.** `modmerge.cjs` applies edits that depend on play. Twelve recipes in `data/crafts.json` showed costs that need the Crafter profession, the Camp Spirit talent or Susan's 10-heart scene. `baserec.cjs` puts the normal costs back.
- **Winter-only ingredients** were asked for in spring, summer and fall dishes. The winter part now says what to keep.
- **Indoor-only and outdoor-only crops:** Deep Cave Fruit, Cave Flower and Frost Berry.
- **Order of unlocks:** resort, Island Trader, Big Barn for the goat, Krobus, Evelyn's order, Mystic Syrup.
- **Polyculture** counts 33 crops with the mods, not 28. The achievement moved to 89-y4-fall-missed-items-old-crops.

## Rejected

- Jar cost in 102 was right already (50 Wood, 40 Stone, 8 Coal).
- Butter Churner: it stays craftable, because the setup turns the SVE Compat Patch off.

## Not checked by the readers

Fish-gap lists line by line, the Gold Clock money pace, Rarecrow sources, some gift tastes and landmark wording, and anything that needs the game running (to-confirm.md).
