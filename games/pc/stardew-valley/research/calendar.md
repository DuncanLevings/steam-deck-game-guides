# Calendar

Stardew Valley 1.6.15. Marks as in `stages.md`.

## Fixed dates

- **STG-70** (data) `Data/Festivals/FestivalDates`, each festival's `conditions`, `Data/PassiveFestivals`, and `Birthday` in `Data/Characters`. Festival hours are entry times.

| Date | What | Matters for 100% |
|---|---|---|
| Spring 1–4 | Fixed: rain on day 3 of Year 1, sun otherwise | No fishing pressure |
| Spring 4 | Kent's birthday (from Year 2) | Friendship |
| Spring 5 | Mines open; center scene possible | Yes |
| Spring 7 | Lewis | Friendship |
| Spring 10 | Vincent | Friendship |
| **Spring 13** | **Egg Festival**, 9:00–14:00 | Strawberry Seeds 100g; hunt prize |
| Spring 14 | Haley | Friendship |
| **Spring 15–17** | **Desert Festival**, from 10:00, needs Desert access | Cavern open without key |
| Spring 17–18 | A pot of gold in Cindersap Forest | No |
| Spring 18 | Pam | Friendship |
| Spring 20 | Shane | Friendship |
| **Spring 24** | **Flower Dance**, 9:00–14:00 | Rarecrow; Tub o' Flowers recipe |
| Spring 26 | Pierre | Friendship |
| Spring 27 | Emily | Friendship |
| Summer 3 | Railroad opens (Year 1) | Yes |
| Summer 4 | Jas | Friendship |
| Summer 8 | Gus | Friendship |
| Summer 10 | Maru | Friendship |
| **Summer 11** | **Luau**, 9:00–14:00 | Soup achievement |
| Summer 13 | Storm, plus Alex's birthday | Lightning Rods |
| Summer 17 | Sam | Friendship |
| Summer 19 | Demetrius | Friendship |
| **Summer 20–21** | **Trout Derby** | No |
| Summer 22 | Dwarf | Friendship |
| Summer 24 | Willy | Friendship |
| Summer 26 | Storm, plus Leo's birthday | Lightning Rods |
| **Summer 28** | **Moonlight Jellies**, 22:00–24:00 | No |
| Fall 2 | Special Orders board (Year 1); Penny's birthday | Yes |
| Fall 5 | Elliott | Friendship |
| Fall 11 | Jodi | Friendship |
| Fall 13 | Abigail | Friendship |
| Fall 15 | Sandy | Friendship |
| **Fall 16** | **Stardew Valley Fair**, 9:00–15:00 | Stardrop, Blue Ribbon, Rarecrow |
| Fall 18 | Marnie | Friendship |
| Fall 21 | Robin | Friendship |
| Fall 24 | George | Friendship |
| **Fall 27** | **Spirit's Eve**, 22:00–23:50 | Rarecrow; Jack-O-Lantern recipe |
| Winter 1 | Krobus | Friendship |
| Winter 3 | Linus | Friendship |
| Winter 7 | Caroline | Friendship |
| **Winter 8** | **Festival of Ice**, 9:00–14:00 | Rarecrow |
| Winter 10 | Sebastian | Friendship |
| **Winter 12–13** | **SquidFest** | Crabbing book |
| Winter 14 | Harvey | Friendship |
| **Winter 15–17** | **Night Market**, from 17:00 | Three submarine fish |
| Winter 17 | Wizard | Friendship |
| Winter 18, 24 | Winter Star letters naming your gift friend | No |
| Winter 20 | Evelyn | Friendship |
| Winter 23 | Leah | Friendship |
| **Winter 25** | **Feast of the Winter Star**, 9:00–14:00 | No |
| Winter 26 | Clint | Friendship |

## Festival actions that count

- **STG-71** (data) Rarecrows. All eight bring the Deluxe Scarecrow recipe by letter: Flower Dance 2,500g; Fair 800 tokens; Spirit's Eve 5,000g; Festival of Ice 5,000g; Traveling Cart 4,000g in fall or winter (40% a visit); casino 10,000 Qi coins; Dwarf 2,500g; museum, 20 artifacts.
- **STG-72** (data) Recipes sold only at festivals: Tub o' Flowers 1,000g (Flower Dance), Jack-O-Lantern 2,000g (Spirit's Eve). Both return yearly.
- **STG-73** (code) Fair grange: `Event::judgeGrange`. A full display starts at 23 points, minus 2 for each empty slot of nine. Each item adds 1 (normal), 2 (silver), 3 (gold) or 5 (iridium), plus 1 each for a sale price of 20, 90 and 200, plus 1 at 300 if below gold and 1 at 400 if normal. Each different category adds 5, up to 30. **90 or more is first place**: 1,000 tokens and the Blue Ribbon. 75 gives 500 tokens. Lewis's shorts disqualify the display. Worked example: nine gold items worth 200g or more in six categories score 23 + 54 + 30 = 107; nine gold items worth 90–199g score 98.
- **STG-74** (data) Fair Stardrop 2,000 tokens, sold until you have it. A Prize Ticket costs 1,000 tokens.
- **STG-75** (code) Luau soup: `Event::governorTaste`. The best result needs an item of gold quality with a base price of 160 or more, or silver quality with a base price of 300 or more and edibility above 10. S020 lists gold Large Milk, Goat Milk, Melon or Yam (2 sources). It grants An Unforgettable Soup and 120 friendship with the town. The worst item in the pot decides, so in solo play only yours counts.
- **STG-76** (code) Egg hunt winner: Straw Hat the first time, a Prize Ticket after. Ice fishing: Sailor's Cap with three tackle items, then a Prize Ticket.
- **STG-77** (code) SquidFest prizes come from squid caught that day, reset daily. The top tier gives the Crabbing book once, plus a painting on day 12 or a hat on day 13.
- **STG-78** (code) Trout Derby: each Golden Tag gives a prize; the first is a Tent Kit, then a list of ten in rotation.
- **STG-79** (data) Night Market submarine is the only place for Midnight Squid, Spook Fish and Blobfish: three nights a year. All three count for Master Angler. The market's third boat resells museum rarecrows.
- **STG-80** (data) Desert Festival egg shop: Magic Rock Candy 250 eggs on the third day only, Woodcutter's Weekly 100 eggs. Marlon's daily challenge pays 35, 50 or 40 eggs.

## Weather

- **STG-81** (code) `Game1::getWeatherModificationsForDate`: day 1 of each season sunny; festivals sunny; summer 13 and 26 storms; one green rain day each summer, chosen per year from days 5, 6, 7, 14, 15, 16, 18, 23. Outside the storms above, no storm before day 28. Rain chance in spring and fall is 18.3%; winter snow 63%. Desert always sunny; island rain 24%.

## Crop deadlines

- **STG-82** (data) `Data/Crops` `DaysInPhase`. "Last day" is the latest planting that still gives one harvest on day 28 of the crop's last season, with no speed bonus. Multi-season crops use the final season. The greenhouse and island ignore this. Paddy crops grow faster beside water.

| Crop | Seasons | Days | Regrows | Last day | Polyculture |
|---|---|---|---|---|---|
| Bean Starter | Spring | 10 | 3 days | Spring 18 | Yes |
| Carrot Seeds | Spring | 3 | – | Spring 25 | – |
| Cauliflower Seeds | Spring | 12 | – | Spring 16 | Yes |
| Garlic Seeds | Spring | 4 | – | Spring 24 | Yes |
| Jazz Seeds | Spring | 7 | – | Spring 21 | – |
| Kale Seeds | Spring | 6 | – | Spring 22 | Yes |
| Parsnip Seeds | Spring | 4 | – | Spring 24 | Yes |
| Potato Seeds | Spring | 6 | – | Spring 22 | Yes |
| Rhubarb Seeds | Spring | 13 | – | Spring 15 | Yes |
| Rice Shoot | Spring | 8 | – | Spring 20 | – |
| Spring Seeds | Spring | 7 | – | Spring 21 | – |
| Strawberry Seeds | Spring | 8 | 4 days | Spring 20 | Yes |
| Tulip Bulb | Spring | 6 | – | Spring 22 | – |
| Blueberry Seeds | Summer | 13 | 4 days | Summer 15 | Yes |
| Coffee Bean | Spring, Summer | 10 | 2 days | Summer 18 | Yes |
| Hops Starter | Summer | 11 | 1 day | Summer 17 | Yes |
| Melon Seeds | Summer | 12 | – | Summer 16 | Yes |
| Pepper Seeds | Summer | 5 | 3 days | Summer 23 | Yes |
| Pineapple Seeds | Summer | 14 | 7 days | Summer 14 | – |
| Poppy Seeds | Summer | 7 | – | Summer 21 | – |
| Radish Seeds | Summer | 6 | – | Summer 22 | Yes |
| Red Cabbage Seeds | Summer | 9 | – | Summer 19 | Yes |
| Spangle Seeds | Summer | 8 | – | Summer 20 | – |
| Starfruit Seeds | Summer | 13 | – | Summer 15 | Yes |
| Summer Seeds | Summer | 7 | – | Summer 21 | – |
| Summer Squash Seeds | Summer | 6 | 3 days | Summer 22 | – |
| Taro Tuber | Summer | 10 | – | Summer 18 | – |
| Tomato Seeds | Summer | 11 | 4 days | Summer 17 | Yes |
| Amaranth Seeds | Fall | 7 | – | Fall 21 | Yes |
| Ancient Seeds | Spring, Summer, Fall | 28 | 7 days | Summer 28 | – |
| Artichoke Seeds | Fall | 8 | – | Fall 20 | Yes |
| Beet Seeds | Fall | 6 | – | Fall 22 | Yes |
| Bok Choy Seeds | Fall | 4 | – | Fall 24 | Yes |
| Broccoli Seeds | Fall | 8 | 4 days | Fall 20 | – |
| Corn Seeds | Summer, Fall | 14 | 4 days | Fall 14 | Yes |
| Cranberry Seeds | Fall | 7 | 5 days | Fall 21 | Yes |
| Eggplant Seeds | Fall | 5 | 5 days | Fall 23 | Yes |
| Fairy Seeds | Fall | 12 | – | Fall 16 | – |
| Fall Seeds | Fall | 7 | – | Fall 21 | – |
| Grape Starter | Fall | 10 | 3 days | Fall 18 | Yes |
| Pumpkin Seeds | Fall | 13 | – | Fall 15 | Yes |
| Rare Seed | Fall | 24 | – | Fall 4 | – |
| Sunflower Seeds | Summer, Fall | 8 | – | Fall 20 | – |
| Wheat Seeds | Summer, Fall | 4 | – | Fall 24 | Yes |
| Yam Seeds | Fall | 10 | – | Fall 18 | Yes |
| Powdermelon Seeds | Winter | 7 | – | Winter 21 | – |
| Winter Seeds | Winter | 7 | – | Winter 21 | – |

- **STG-83** (data) Year 2 seeds at Pierre: Garlic, Rice Shoot, Red Cabbage, Artichoke. Strawberry comes from the Egg Festival; its last useful day is Spring 20, so Spring 13 planting gives two harvests.
- **STG-84** (data) Polyculture counts 15 shipped of each crop flagged in the table: it needs Strawberry, Garlic, Red Cabbage, Artichoke, Coffee Bean, Hops, Grape and Amaranth. Monoculture is 300 of one flagged crop.

## Seasonal fish

- **STG-85** (data) `Data/Locations` and `Data/Fish`. Legends: Legend in spring, rain, Mountain Lake, level 10; Crimsonfish in summer, Beach, level 5; Angler in fall, Town, level 3; Glacierfish in winter, Forest river, level 6; Mutant Carp any time, Sewer. Each can be caught once and returns every year until caught.
- **STG-86** (data) One-season fish: Pufferfish, Octopus and Dorado (summer); Salmon (fall); Perch, Lingcod and Squid (winter). Pufferfish also lives around Ginger Island, and Octopus on the island's west side.

## Vendors

- **STG-87** (code) Traveling Cart, Cindersap Forest: every Friday and Sunday, days 5, 7, 12, 14, 19, 21, 26, 28, until 20:00. It also trades at the Night Market from 17:00 and the Desert Festival from 12:00.
- **STG-88** (code) Bookseller, two visits a season. The game picks one pair per season from these day lists: spring 11, 12, 21, 22, 25; summer 9, 12, 18, 25, 27; fall 4, 7, 8, 9, 12, 19, 22, 25; winter 5, 11, 12, 19, 22, 24. Days are marked on the town calendar (1 source, S022).
- **STG-89** (data) Bookseller stock: Way of the Wind pt. 1 15,000g always, pt. 2 35,000g after it; Horse: The Book 25,000g; Ol' Slitherlegs 25,000g; Price Catalogue 3,000g; Queen of Sauce Cookbook 50,000g at 100 walnuts. From Year 3 a random one of 11 skill-power books costs 20,000g, the fallback for books missed as drops.
- **STG-90** (data) Desert Trader by weekday: Monday Hay, Tuesday Fiber, Wednesday Cloth, Thursday Magic Rock Candy (3 Prismatic Shards), Friday Cheese, Saturday seed swaps, Sunday Staircase for 1 Jade. Closed Winter 15–17.
- **STG-91** (data) Island Trader: Galaxy Soul on day 28 for 10 Radioactive Bars, after 51 dangerous monsters.
- **STG-92** (data) Clint's ore: copper 75g, iron 150g, coal 150g, gold 400g in Year 1; 150 / 250 / 250 / 750g from Year 2. **Buy ore before Year 2.**
- **STG-93** (code) Queen of Sauce: a new recipe each Sunday on a 32-week cycle, rerun on Wednesday. The rerun picks among already aired recipes you do not know (`TV::getRerunWeek`), so a missed one usually returns on the next Wednesdays. The cookbook in STG-89 is the late fallback.
- **STG-94** (data) Movies: eight, one per season on a two-year cycle counted from the year the theater was built.

## Open

- Bookseller days are drawn per save, so no guide can list them.
- Settled 2026-12-30: Night Market days do count toward the Red Cabbage visit counter (`Game1` new-day code decrements `VisitsUntilY1Guarantee`). No such code was found for the Desert Festival.
