# Route proposal: new farm to 100% Perfection

Draft backbone for the route skeleton. Ordering and pacing only; exact numbers and unlock rules come from the other research files. Evidence format, sources and RTE-01 to RTE-17 are in [route-survey.md](route-survey.md). Everything marked **Budget** is an estimate, not a source.

## Recommendation in short

| Choice | Recommendation | Confidence |
|---|---|---|
| Center or Joja | **Community Center** | High |
| Bundles | **Standard** | High |
| Year 1 completable option | **On** | High |
| Farm type | **Standard Farm** (Forest Farm is the alternative) | Medium. Owner preference is fine |
| Finish target | Everything but money by summer Y3, Perfection **winter Y3 to summer Y4** | Medium, at normal profit margin |
| Play time | About **150 hours** (Budget) | Medium |

## Settings that decide the route

### Community Center or Joja

| | Community Center | Joja |
|---|---|---|
| Cost | Items, plus 42,500g for the Vault | **RTE-18 (code):** 5,000g membership plus 135,000g for five projects (`JojaMart`, `JojaCDMenu::getPriceFromButtonNumber`) |
| Movie theater | One more bundle | **RTE-19 (code):** 500,000g (`JojaMart::buyMovieTheater`) |
| Speed | Tied to seasons and rare items | As fast as gold arrives |
| Island | Either opens it. **RTE-20 (data):** the invitation letter needs the Center or Joja route complete (`Data/TriggerActions`, Mail_Willy_BackRoomUnlocked) | Same |
| Achievement | Local Legend | Joja's own achievement |

Take the Center. The scope includes every bundle, a new player needs most of those items for shipping and cooking anyway, and S036 reached Perfection in summer Y2 this way. Joja mainly saves an expert time.

**The two achievements exclude each other on one farm.** Without save restores, all achievements need a **second, short Joja farm**: 140,000g in total. **Budget: 12-18 hours**, optional, best done after Perfection.

### Standard or remixed bundles

- Standard bundles are the same on every farm, so steps can name exact items and dates. Remixed bundles are drawn per farm (`Data/RandomBundles`), so the route would need a branch for each.
- Some remixed bundles are easier. For example, the dye bundle can ask for an iridium bar in place of red cabbage. Others are harder, such as sweet gem berry or ancient fruit.
- Perfection counts neither.

### Year 1 completable option

- **RTE-21 (data):** on standard bundles, red cabbage is the only crop Pierre withholds until year 2 (`Data/Bundles`, Dye; `Data/Shops`, SeedShop, item 485).
- **RTE-22 (code):** with the option on, the Traveling Cart is guaranteed to sell the seeds on one visit, fixed when the farm is made, somewhere from the 2nd to the 30th cart day (`Game1` new-game setup, `Forest::DayUpdate`). Night Market days count too.
- **What that means:** the 13th cart day is Summer 19, and seeds need 9 days outdoors. So only about 41% of farms (12 in 29) get them in time for summer. The latest possible date is about Winter 16, which still works **if the greenhouse is open**.
- **Route rule:** check the cart every Friday and Sunday until the seeds appear, and finish the Pantry before winter if possible.

### Farm type

| Farm | For | Against |
|---|---|---|
| **Standard** (S020, S048) | Most open crop space, simplest layout to write steps for | No renewable hardwood |
| **Forest** (S021, S022, S046) | Daily hardwood, extra forage, faster Foraging | Less crop space, which S046 felt by summer |
| Riverland (S045) | Starts with a Fish Smoker, strong early money | Broken-up land |

Money is the last constraint (RTE-04), so crop space wins. The Secret Woods supply hardwood on any farm once the axe is steel. Avoid Wilderness on a first farm (S048).

### If "max settings" includes a 25% profit margin

- **RTE-23 (code):** the margin multiplies what your items sell for (`Object::sellToStorePrice`) and the price of some shop goods (`ShopBuilder::GetBasePrice`).
- **RTE-24 (code, data):** building costs, house upgrades, Vault bundles and waivers are fixed amounts and don't shrink. The 13,000,000g of RTE-07 then takes the produce of about 52,000,000g at normal prices.
- One player reports Perfection in year 3 at 25% on a second farm (S039). **Budget** for a first-timer: add one to two game years and 40-70 hours.
- **The route order stays the same**, but the Vault, tools and house all slide later. Recommend settling this at the gate before any dates are written.

## Hard calendar limits

| Limit | Earliest | Evidence |
|---|---|---|
| Fishing and mines | Spring 2 and Spring 5 | S010 |
| Special orders board | Fall 2 Y1, then one order a week | RTE-09 |
| Fair stardrop | Fall 16, 2,000 star tokens | `Data/Shops`, StarTokens |
| Kent | Spring 1 Y2 | RTE-10 |
| Garlic, red cabbage, artichoke, rice at Pierre's | Year 2 | `Data/Shops`, SeedShop |
| 32 TV recipes | End of Y2 without the cookbook | RTE-11 |
| Older books at the bookseller (20,000g pool) | Year 3 | `Data/Shops`, Bookseller |
| Nine special-order recipes | At least nine weeks after Fall 2 Y1 | RTE-08, RTE-09 |

Yearly dates that must not slip: Egg Festival (Spring 13), Flower Dance (Spring 24), Luau (Summer 11), Fair (Fall 16), Spirit's Eve (Fall 27), Festival of Ice (Winter 8), Night Market (Winter 15-17). Also new in 1.6: Desert Festival (Spring 15-17, needs the desert open), Trout Derby (Summer 20-21), SquidFest (Winter 12-13) (`Data/PassiveFestivals`).

**Bring money to the Flower Dance and Spirit's Eve**: each sells a recipe or scarecrow needed for Perfection, and missing one costs a year (S037, S045).

## Backbone

Real time: **RTE-25 (code):** a full in-game day from 6:00 to 2:00 lasts 14 minutes (`Game1.realMilliSecondsPerGameMinute` = 700), so a year is at most 26 hours of running clock. Menus and pauses add more: S041's 130-140 hours for a summer Y4 finish works out near 40 hours a year. All hours below are **Budget**.

### 1. Spring Y1: get money and tools (12 h)

- **Goal:** all spring bundle items saved, mines floor 40, copper pickaxe and axe, 10 or more oaks tapped or planted, 8,000g or more for summer seeds.
- **Order:** parsnips and clearing, fishing from day 2, day 3 rain for catfish (S010, `Game1::getWeatherModificationsForDate`), mines from day 5, Center opened, strawberries on day 13, salmonberries for energy mid-season, Flower Dance.
- **Start now:** keep one of everything and one spare. Plant oaks. Introduce yourself to everyone. Begin museum donations. Buy the spring-only rare seed from the cart when 1,000g is affordable.
- **Don't miss:** rainy-day spring fish, five gold parsnips, spring crops.

### 2. Summer Y1: scale up (12 h)

- **Goal:** Farming 8 for kegs, quality sprinklers, mines 120, coop and silo, 20 or more tapped oaks, Vault money growing.
- **Order:** blueberries on day 1 plus one of each bundle crop, five gold melons, hops as kegs allow. Mines on wet and quiet days. Fruit trees by about Summer 1 so apples and pomegranates arrive in fall (they need 28 days, S021 author and S022).
- **Start now:** lightning rods before Summer 13. **RTE-26 (code):** Summer 13 and 26 are always storms (`Game1::getWeatherModificationsForDate`). Red cabbage from the cart. Crimsonfish once fishing is strong enough.
- **Note:** one summer day each year is green rain, picked from eight possible dates (`Utility::isGreenRainDay`). Have oaks planted before it (S038).

### 3. Fall Y1: greenhouse and desert (12 h)

- **Goal:** Pantry done, Vault paid, first Skull Cavern trips, first special orders, house upgrade 1.
- **Order:** cranberries for money, pumpkins, corn, yam and eggplant for bundles. Barn, then goat, sheep or duck goods for the animal bundle. Vault (42,500g) as soon as crops are safe.
- **Start now:** one special order every week from Fall 2, always a recipe order when offered. Sweet gem berry from the rare seed. Artisan at Farming 10. Rabbits as soon as the deluxe coop allows.
- **Don't miss:** Fair stardrop, Jack-O-Lantern recipe, Angler, fall fish.

### 4. Winter Y1: finish the Center (9 h)

- **Goal:** Center complete, or only one or two items short. All skills near 10. Rusty Key (60 museum donations).
- **Order:** the four winter forage items and a nautilus shell, Skull Cavern for iridium, crystalariums on jade, greenhouse full of starfruit, Night Market fish, Glacierfish.
- **Start now:** gift two loved or liked items a week per person, five or six people at a time. Stockpile wood and stone: Robin charges more from year 2 (`Object::salePrice`, S032, S035).
- **Year 1 total (Budget): 45 h.**

### 5. Spring Y2: open Ginger Island (12 h)

- **Goal:** boat repaired, island farm unlocked, keg count past 100.
- **RTE-27 (code):** the boat takes 200 hardwood, 5 iridium bars and 5 battery packs (`BoatTunnel`), and each trip costs 1,000g. Collect these from fall Y1.
- **Order:** spring crops for the 15-of-each achievement, Kent from day 1 (birthday Spring 4), the Legend on a rainy day at Fishing 10, Missing Bundle and theater. Desert Festival.
- **Start now:** casks once the cellar is bought. House upgrades cost 10,000g, 65,000g and 100,000g (`GameLocation::houseUpgradeAccept`).

### 6. Summer to Fall Y2: 100 walnuts and mastery (22 h)

- **Goal:** Qi's room (100 walnuts), Queen of Sauce Cookbook, Danger in the Deep, 300 kegs, all skills at 10.
- **Order:** island starfruit first, then the volcano, then walnut puzzles by region. Take Danger in the Deep the first time it's offered: it leads to radioactive ore.
- **Start now:** mastery XP counts only after every skill is 10 and needs 100,000 (RTE-14). Raccoon requests, which need the Pantry done, then a 10% chance each night (`Utility::pickFarmEvent`; S022). Island bones and snake vertebrae.
- **Don't miss:** year 2 crops (garlic, red cabbage, artichoke), last fall fish, second Fair if the first stardrop was missed.

### 7. Winter Y2: close the lists (10 h)

- **Goal:** fish, museum and monster goals done. Marriage or a roommate settled, for the seventh stardrop.
- **Order:** audit shipping, cooking and crafting. List every missing seasonal ingredient by season for year 3.
- **Grandpa** judges at the start of year 3. His top reward gives daily iridium. Perfection doesn't need it.
- **Year 2 total (Budget): 44 h.**

### 8. Year 3: money engine and last items (40 h)

- **Goal:** by the end of summer, everything but money. Then obelisks, then the clock.
- **Order of purchases:** Desert and Island obelisks early because they save daily travel (S035), then Earth and Water, then the clock.
- **Money check (RTE-28, arithmetic from data):** 13,000,000g is about 4,130 bottles of artisan starfruit wine at 3,150g, or 5,630 of ancient fruit wine at 2,310g. 300 kegs make about 1,200 bottles a season, so four to five seasons. Hence 300 kegs by fall Y2, more if possible.
- Sweep the year 3 bookseller pool for missing books.

### 9. Year 4, spring to summer: slack (0-18 h)

Buffer for one missed season or slow money. Most first-timers with exact steps should end here at the latest.

**Main farm total (Budget): about 130-150 h.** Add 12-18 h for a Joja farm.

## Long-lead items

| Item | Start | Why |
|---|---|---|
| Oak trees and tappers | Spring Y1 | **RTE-29 (data):** one resin per tapped oak every 7 days (`Data/WildTrees`). Twenty oaks take 15 weeks to supply 300 kegs, so grow to 50 or more |
| Red cabbage from the cart | Spring Y1 | RTE-22 |
| Rare seed to sweet gem berry | Spring to summer Y1 | Sold spring and summer only, 24 days to grow, fall crop (`Data/Shops`, `Data/Crops`) |
| Fruit trees | Summer Y1 | 28 days, then only in season |
| Museum | Spring Y1 | 60 donations for the sewers; full set is random and slow |
| Special orders | Fall 2 Y1 | RTE-08, RTE-09 |
| Animals | Summer to fall Y1 | Rabbits need a deluxe coop and 6 days to mature; pigs take 10 |
| Ancient seed | On first drop | 28 days, then 7 per harvest. Plant in the greenhouse |
| Friendships | Talk from day 1, gifts from winter Y1 | About 34 people; Kent and Leo come late |
| Casks | After the third house upgrade | S033: 56 days to iridium for wine |
| Hardwood | Steel axe | 100 stable, 100 house, 200 boat |
| Raccoon chain | Right after the Pantry | S022: about a week between requests |
| Monster goals | First mine visit | 500 dust sprites, 1,000 slimes add up along the way |
| Books | Every bookseller visit | Two days a season (`Utility::getDaysOfBooksellerThisSeason`) |
| Mastery | All skills at 10 | RTE-14 |

## Skippable for Perfection, but in the 100% scope

Good Neighbors, Well-Read, Blue Ribbon, the Governor's soup, Infinite Power, the theater, Polyculture and Monoculture. Each has its own achievement (`Data/Achievements`), so each needs its own step and a skip note.

## Questions for the owner

1. Is a second, short Joja farm in scope for the one achievement the main farm can't earn?
2. Does "max difficulty" include the 25% profit margin?
3. Are Perfection waivers allowed? Suggested answer: no, except as a named fallback.
4. Standard or Forest Farm?

## Open

- First-timer dates are budgets, checked only against one reader report (S032 comments) and self-reported finishes.
- Tilled tile counts per farm type weren't measured. "Most open crop space" is S020's judgement.
- Ancient fruit against starfruit per keg-day at 25% margin isn't calculated here; it belongs in `rates.md`.
- Whether the bus can be driven when Pam is away rests on one source (S045).
- The eight possible green rain dates weren't decoded.
