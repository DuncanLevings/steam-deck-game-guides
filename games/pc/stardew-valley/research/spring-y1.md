# Spring, Year 1 with the mods

Read from the mods' files and the merged tables on 2026-12-30 (`tools/modmerge.cjs`, `springq.cjs`, `pierre.cjs`). Nothing was tried in the game.

## Crops

- **SPR-01** (data `Shops` SeedShop, `Crops`; code: a seed without its own shop price sells for twice its listed value) Pierre's Spring stock, seed price / sale price / days: Cucumber 75 / 35 / 12 then every 2, 2 or 3 at a time; Spinach 10 / 35 / 4; Cabbage 70 / 130 / 7; Cauliflower 80 / 175 / 12; Kale 70 / 110 / 6; Potato 50 / 80 / 6; Green Bean 60 / 40 / 10 then 3; Parsley 20 / 45 / 5; Parsnip 20 / 35 / 4.
- **SPR-02** (computed) Net per tile planted on day 1, base quality: Cucumber 485g, Cauliflower 190g, Cabbage 180g, Green Bean 180g, Kale 160g, Spinach 150g (3.5 times its seed price in 4 days).
- **SPR-03** (data) Summer: Butternut Squash seed 30g, sells 200g, 12 days. Melon 80g, 250g, 12 days.
- **SPR-04** (data, Growable Forage and Crop Bushes) Blueberry Seeds become a **Blueberry Sapling** (listed value 300, so 600g at Pierre, sold all year). A bush, 12 days to mature by the data (its text says 14), 2 to 4 berries on days 4, 8, 12 ... of summer. Coffee, hops, grapes and cactus become bushes too. The outline's "blueberries" part was renamed.
- **SPR-05** (code, Ferngill) Price multiplier runs from 1.3 (supply 0) to 0.2 (supply 1,000), so every 100 items sold take 11 points off. Starting supply is drawn around 500 (spread 150), so the average start is 0.75. A daily drift is redrawn each season and can go either way. Fish, vegetables, fruit, flowers, forage, gems and artisan goods are affected.

## Fish (data `Locations`, `Fish`, `Objects`)

- **SPR-06** Beach, Spring, any weather: Opah 270g, Ray 200g, Gray Triggerfish 190g, American Lobster 150g, Dover Sole 120g, Hake 110g, Seahorse 100g, Oyster Toadfish 90g. Ray, Hake, Sole and Toadfish until 19:00, Lobster until 18:00.
- **SPR-07** Bundles: Shad (rain, from 9:00) and Catfish (rain) in the rivers; Sunfish and Minnow (sun) in the rivers; Goldfish (sun, 10:00 to 17:00) in Town, **Spring only**; Sardine at the beach until 19:00; Eel at the beach, rain, from 16:00; Bream in rivers from 18:00; Largemouth Bass (until 19:00), Carp, Bullhead and Tadpole in the mountain lake. Frog and Starfish need Fishing 5.
- **SPR-08** Two fish are called Goldfish. Only Expanded's counts for the bundle, and only that one bites in Spring.

## Monsters

- **SPR-09** (data, Expanded `Monsters.json`, Stronger Monsters) Damage before / after: Green Slime 5 / 15, Bug 8 / 15, Rock Crab 5 / 13, Bat 6 / 13, Grub 4 / 8, Fly 6 / 13, Stone Golem 5 / 20, Dust Spirit 6 / 12, Frost Bat 7 / 18, Frost Jelly 7 / 20. Duggy is not in the list. So early monsters hit two to four times as hard, more than the setting's "double".

## Places

- **SPR-10** (data, map warps) Ridgeside: cable car station past the north edge of the Bus Stop. East Scarp: east edge of Town (row 72 to 76), then Shearwater Bridge. Sunberry: south edge of Town, columns 86 to 88. Blue Moon Vineyard: west edge of the Beach, rows 4 to 7. No condition was found on these warps; blocking objects on the maps were not checked.
- **SPR-11** (data) Ridgeside's opening scene 75160086 needs sun, 6:00 to 19:00. Kimpoi and Malaya come 30 days, Bryle and Naomi 111 days after the first day with the mod, both only after that scene.

## Mod starts

- **SPR-12** (data) Love of Cooking sends its cookbook on Spring 14 or with the first kitchen.
- **SPR-13** (code, text) Stardew Druid starts in the farm cave: press the rite button at the mark, then again at the standing stones in the grove west of the cave. The first rite clears weeds and twigs.
- **SPR-14** (data) Ars Venefici needs 4 hearts with the Wizard, then a visit to his basement.
- **SPR-15** (data) East Scarp's letter with 4 Biteback Melon Seeds comes after 4 days. The melon takes 9 days, then every 3, and sells for 120g.
