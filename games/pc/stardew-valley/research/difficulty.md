# Difficulty — Stardew Valley 1.6.15

There is no difficulty menu. These are the real levers. Audited against data and code (`source-notes/readers/sys-audit.md`).

| ID | Lever | Exact effect | Set when |
|---|---|---|---|
| **SYS-80** | Profit margin 100/75/50/25% (code `Object::sellToStorePrice`, `Object::appliesProfitMargins`, `ShopBuilder::GetBasePrice`, `CharacterCustomization`) | Multiplies every sale of an object. Also cuts the price of seeds, saplings and goods a shop flags, but **not** other shop goods, recipes, buildings, tools, animals, obelisks or the Gold Clock | Creation only |
| **SYS-81** | Remixed bundles (data `RandomBundles`) | Seasonal bundles pick from slightly larger lists; adds Sticky (500 Sap), Wild Medicine, Rare Crops, Garden, Brewer's, Quality Fish, Master Fisher's, Treasure Hunter's, Engineer's, Children's, Home Cook's, Helper's and others | Creation only |
| **SYS-82** | Guaranteed Year 1 (code `Game1::loadForNewGame`, `Forest::DayUpdate`; data `Shops` Traveler) | If a bundle asks for Red Cabbage, one regular Traveling Cart visit, drawn from the 2nd to the 30th, sells its seed. That fits in year 1 but can land after summer, and then the crop needs the greenhouse. Off = may need year 2 | Creation only |
| **SYS-83** | Mine rewards remixed (code `MineShaft::GetReplacementChestItem`) | Seven chests give one of 4-6 items, fixed by the seed. Can be weaker or stronger | Creation only |
| **SYS-84** | Monsters on the farm (code `Farm::performTenMinuteUpdate`, `spawnGroundMonsterOffScreen`, `spawnFlyingMonstersOffScreen`) | From 7 pm, about a 25% chance each 10 minutes, less with luck. A quarter are flyers: bats, then Iridium Bats and Serpents at Combat 10. The rest are Golems (33%, 66% on Wilderness) or Slimes, with 15% Shadow Brutes from Combat 8 | Creation; later at the Witch's Hut right-hand shrine for 1 Strange Bun |
| **SYS-85** | Farm type (SYS-76) | Land, water and starting items | Creation only |
| **SYS-86** | Danger shrines: Mines floor 120, Skull Cavern entrance (code `Monster::BuffForAdditionalDifficulty`, `MineShaft::checkAction`, `GameLocation::checkAction`) | Monster damage x1.25 then pulled halfway to 20 if below it; health x1.5 then pulled halfway to 500 if below it; double resilience; 2 points more monster chance; Qi Gem, Galaxy Soul and radioactive ore drops. Either switches on or off overnight | **Mines**: the shrine appears after you reach floor 120 while the Mines are dangerous, so during Danger In The Deep. **Skull Cavern**: after finishing Skull Cavern Invasion |
| **SYS-87** | Qi orders Danger In The Deep and Skull Cavern Invasion (data `SpecialOrders` QiChallenge9, QiChallenge10; code `SpecialOrder::AddSpecialRule`) | Same as the shrines, forced; stacks to level 2 if the shrine is on (damage x1.5 toward 40, health x2 toward 800). Goals: Mines floor 120, Skull Cavern floor 100, each within the week | From 100 walnuts |

- **SYS-88** (code `MineShaft::resetLocalState`, floor 120) Reaching floor 120 of the dangerous Mines also gives the Danger In The Deep achievement.

Several rows matter less than they look: profit margin mainly adds in-game time, because 13,000,000g of obelisks and clock are not discounted.

## Definitions

These are project proposals, not game settings.

**A. Hard but whole (recommended).** Normal profit margin, remixed bundles, remixed mine rewards, monsters on the farm, Year 1 guarantee **on**. Turn the Mines and Skull Cavern shrines on as soon as they open and keep them on, except for a named farm goal.
- Every lever that changes *how* you play is on. The one that only multiplies grind is off.
- Route: extra early defence at night, some different bundle items, better late drops because dangerous floors also carry the Qi rewards. The shrines can't open before 100 walnuts, so they shape only the late game.

**B. Full pain.** A plus 25% profit margin and Year 1 guarantee off.
- Sales drop to a quarter while the 13 million stays. Expect roughly four times the late money time ("Budget"). The Community Center may wait for year 2 Red Cabbage.

**C. Standard rules, dangerous late game.** Normal everything, only the two shrines.
- Closest to written guides, so easiest to check, but the first two years have no extra challenge.

The project default is max difficulty. **A** meets it without making the last 30% of the guide pure repetition; the owner decides at the research gate.

## Open

- Level 2 danger numbers follow from the formula, not from play.
- Whether remixed mine rewards should count as "difficulty" (they can help) is an owner choice.
