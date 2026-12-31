# Route survey: how good players order the game

Scope: ordering only. Mechanics, unlock rules, coverage lists and mods belong to the other research files. Game version for every check: 1.6.15 (build 24356). `RTE-` claims are numbered across this file and [route-proposal.md](route-proposal.md).

Code evidence is written `Type::Method` and was read in the decompiled listing under `source-notes/data/pseudo/`. Table evidence is `Data/<file>.json` and its key.

## Sources

| ID | Source | Written for | What it's good for | Trust |
|---|---|---|---|---|
| S010 | Zamiell and BlackSight6, Min-Max Guide (GitHub) | 1.6.0 | Day-level year 1 order, summer economy | High for order. Written for experts; allows several methods we exclude |
| S020 | Steam 100% achievement guide (ponkberry) | 2016, last updated April 2024 | Checklist, professions | Reference only, gives no order. Some numbers are old |
| S021, S030-S033 | Steam First Year Walkthrough parts 1-4 and Year Two (Fujiiro) | 1.5 (Nov 2021 to Jul 2022) | The only day-by-day route aimed at newer players | Good for reminders. Economy is slow and several facts are old |
| S022 | Steam full guide in Chinese (CZYHAXJ) | 1.6, with 1.6.9 notes | Goal order for years 1-2, island and raccoon content | High |
| S034 | Steam, Perfection in a Few Mini Goals (killer_whale_) | 2022, updated 23 Mar 2024 for 1.6 | Late-game order | Medium, short |
| S035 | Steam, Quick and Dirty Guide to Perfection (TheMadmanWithAPlan) | 1.5 (Jan 2024) | Category-by-category endgame, problem items | Medium. Author reports three Perfection files |
| S036 | Forum 41152, jipptomilly, Perfection on Summer 15 Y2 | 1.6 (May 2025) | Fastest documented Community Center run without waivers or day resets | High. First-hand, expert |
| S037 | Forum 30276, MrWint, 61-day run | 1.6 (2024) | Hard calendar limits | Limits useful. The run manipulates random numbers with a mod |
| S038, S039, S049 | Forum 41696, 47817, 29040 | 1.6 (2024 to 2026) | Finish dates, priorities of an early-Y3 player | Medium, self-reported |
| S040-S042 | Forum 6862, 6096, 17126 | 1.5 (2021, 2023) | Finish dates, last-item stories | Medium, self-reported |
| S043, S044 | Forum 48736, 55902 | 1.6 (2026) | Finish dates, first-timers without a guide | Medium, self-reported |
| S045 | Forum 4070 page 11, Min-Max discussion | 1.6 (May to Dec 2024) | Corrections to S010 | High where it corrects S010 |
| S046 | Forum 12305, CrankyTemplar | 1.5 (May 2022) | What a planned player had after 100 days | Medium. Player did reset some days |
| S047 | Forum 5379, Community Center checklist | 1.5 (Feb 2021) | Standard bundle items by season | Superseded by `Data/Bundles` |
| S048 | stardewpricedb.pages.dev year 1 walkthrough | States 1.6.15 | A complete season-by-season year 1 for 1.6 | Low to medium. Site-made, author not named. Used only where data agrees |

S023 returned 404 and is not used. Also read and not kept: two short Steam guides (3479832380, 3485645903), an older optimisation guide (2378778804), a partly unfinished HackMD guide, and a BisectHosting Perfection list.

## Each source's order

**S010 (expert money route).**
- Spring: clear and fish on days 1-4, open the mines on day 5, pickaxe upgrades first, floor 120 between days 14 and 18, Vault around day 15, then Skull Cavern. Starfruit seeds and quality sprinklers bought in the last days of spring.
- Summer: starfruit from day 2, iridium pickaxe on day 4, lightning rods before day 13, oak tapping and kegs.
- Fall: switch Agriculturist to Artisan, then sell wine. Winter: last bundles, then Ginger Island.
- Friendship, museum and most of the 100% list are put off on purpose. An appendix shows a Community Center finish by Fall 14.

**S021 and S030-S033 (new-player walkthrough).**
- Spring: parsnips over and over for Farming XP, strawberries on day 13, tappers before tool upgrades, mine floor 40 by the end.
- Summer: small mixed plots plus as many blueberries as can be hand-watered, coop on day 12, barn around day 22, fruit trees around day 20.
- Fall: cranberries and pumpkins, animals, greenhouse, fair, house upgrade.
- Winter: Vault, desert, mines to 120, prepare for spring.
- Year 2: Polyculture, Full Shipment, ancient fruit in the greenhouse, one iridium sprinkler a week from Krobus. No Ginger Island route.

**S022 (1.6, goal order).** Year 1 is Community Center, money and mines. Kale for Farming XP, oaks tapped early, all money into hops for pale ale in summer, Vault before fall, then desert starfruit. Animals start in fall. Friendship, the rest of the 100% list and the island come in year 2 and later.

**S036 (Community Center, expert).** End of spring: money for about 950 blueberries (1,100 crops), sprinklers for all of them, gold pickaxe, Foraging 6. All skills at 10 on Summer 24. Five masteries on Fall 20. About 80 crystalariums making jade in early fall. Community Center in mid to late fall. Special orders held the finish back until early summer Y2. Finished Summer 15 Y2, with the clock last.

**S038 (Squigglyruth, on course for fall Y2).** Community Center first, desert bus and mines early, a large oak forest before the first green rain, jade crystalariums, starfruit instead of ancient fruit unless a seed drops early.

**S034 and S035 (endgame order).** Finish skills and house, build the wine economy, then clear friendships, fish, cooking, crafting, shipping and monsters side by side. One of Qi's quests, Danger in the Deep, matters because it gives lasting access to radioactive ore. The clock comes last.

**S046 (planned player, about day 100).** Center, theater, slayer goals, stardrops, friendships except Leo and Kent, and 100 walnuts done. 2.9 million earned. Money and the TV recipe cycle remained.

**S048 (1.6 beginner).** Potatoes and strawberries, blueberries, then cranberries and pumpkins. First coop in summer. Oak resin collected before kegs are needed. Mines 80 in summer and 120 by the end of winter. Pantry nearly done by the end of the year.

## Where they agree

- **RTE-01 (2+ sources):** Early money comes from fishing. Then the pickaxe and mines open everything else (S010, S045, S048).
- **RTE-02 (2+ sources):** Oak resin is the slowest part of a keg economy, so tappers go up in spring or early summer (S010, S022, S035, S038, S046, S048).
- **RTE-03 (2+ sources):** Finish the Community Center in year 1, or as close to it as possible. It gates the greenhouse, desert and Ginger Island (S010, S022, S036, S038).
- **RTE-04 (2+ sources):** The Gold Clock is normally the last purchase and money the last constraint (S035, S036, S039, S041).
- **RTE-05 (2+ sources):** Tiller then Artisan is the money path (S010, S020, S022, S031). S010 plays Agriculturist first and switches.
- **RTE-06 (2+ sources):** Rabbit's feet are the bulk friendship gift, with Penny the exception (S034, S036).

## Where they disagree, and why

| Question | Positions | Why | For this guide |
|---|---|---|---|
| Speed of the mines | S010, S036: floor 120 in spring. S031: relaxed, mostly winter. S048: 120 by winter | S031 hand-waters a large farm, which takes the day | Floor 40 by the end of spring, 120 in summer |
| Summer crop | S010 starfruit, S022 hops, S030, S036 and S048 blueberries | Starfruit needs 42,500g for the bus in spring. Hops need kegs, and kegs need Farming 8 | Blueberries, plus hops as kegs allow |
| Friendship | S021 gifts from day 1. S010 and S022 defer | S010 stops at money, not 100% | Talk in passing from day 1; gift seriously from winter Y1 |
| Ancient fruit or starfruit | S033 ancient fruit. S035 starfruit pays more, seeds cost more. S038 skips ancient fruit unless early | Ancient fruit needs a lucky seed and months of multiplying, then almost no labour | Starfruit first. Convert the greenhouse if a seed appears |
| Sprinklers | S030 calls quality sprinklers a waste. S010, S036 and S045 build on them | S030 accepts hand-watering | Quality sprinklers from summer |
| Farm type | S021, S022 and S046 like Forest. S020 and S048 say Standard | Hardwood and foraging against crop space | See the proposal |
| Joja | S036: far easier. S039 and S038: used for fast finishes | Joja trades item hunts for gold | See the proposal |

## Bottlenecks they hit

1. **Kegs and oak resin** (S035, S038, S040).
2. **Clock and obelisk money.** **RTE-07 (data):** obelisks 500,000 + 500,000 + 1,000,000 + 1,000,000 and Gold Clock 10,000,000 (`Data/Buildings`, `BuildCost`). Total 13,000,000g.
3. **Special-order recipes.**
   - **RTE-08 (data):** nine town orders mail a crafting recipe: Willy, Robin2, Clint, Wizard, Wizard2, Demetrius or Demetrius2, Linus, Gunther, Caroline (`Data/SpecialOrders` rewards against `Data/mail`). Caroline's needs the island. S036 says eight and S037 says nine; data supports nine.
   - **RTE-09 (code):** the board opens on day 58, Fall 2 Y1 (`SpecialOrder::IsSpecialOrdersBoardUnlocked`). It shows two orders and one can be taken per refresh (`SpecialOrdersBoard`). Orders never completed are drawn before completed ones (`SpecialOrder::UpdateAvailableSpecialOrders`). So this is at least nine refreshes, starting in fall Y1.
4. **Kent.** **RTE-10 (data):** he exists only from year 2 (`Data/Characters`, Kent, `UnlockConditions`). Non-datable villagers need 10 hearts (`Utility::getMaxedFriendshipPercent`).
5. **TV recipes.** **RTE-11 (data):** the cooking channel has 32 episodes (`Data/TV/CookingChannel`), one new one a week, which fills two years. The Queen of Sauce Cookbook (50,000g at the bookseller) removes the wait but needs 100 walnuts found (`Data/Shops`, Bookseller).
6. **Random drops.** Museum pieces, snake vertebrae for the island bones, auto-petters (S035, S040, S041).
7. **Forgotten seasonal items.** One missing tomato, a fiddlehead dish and the fall 27 Jack-O-Lantern recipe each cost someone weeks to a year (S041, S042, S044). S045 has two more: too little money at the flower dance, and no spare normal-quality melon.

## Realistic milestones

Self-reported finish dates:

| Player | Perfection | Source |
|---|---|---|
| Expert, Center route, no waivers | Summer 15 Y2 | S036 |
| Practised players | Fall Y2 to spring Y3 | S038, S039 |
| Experienced, relaxed | Winter 16 Y3 to year 5 | S038, S039, S041, S042 |
| First-timers, no guide | Years 16 and 20 | S044 |

| Milestone | Expert | First-timer following exact steps (Budget) |
|---|---|---|
| Mines floor 120 | Spring 14-18 Y1 (S010) | Mid to late summer Y1 |
| Desert open | About Spring 15 Y1 (S010) | Early fall Y1 |
| Greenhouse | By Fall 9 Y1 (S010, Appendix D) | Late fall Y1 to winter Y1 |
| Community Center | Fall 14 to late fall Y1 (S010, S036) | Late winter Y1 to spring Y2 |
| Ginger Island | Fall Y1 | Spring Y2 |
| 100 walnuts | Winter Y1 (S046) | Summer to fall Y2 |
| Everything but money | Early summer Y2 (S036) | Summer Y3 |
| Perfection | Summer Y2 to fall Y2 | Winter Y3 to summer Y4 |

One reader who followed S021 and S030-S032 reported at the end of winter Y1: skills at 9-10, desert open, two bundles left and 586,000g earned (S032 comments). This supports the first-timer column.

**Play time.** Few sources give hours. S041 has one player at 130-140 hours of save time for a summer Y4 finish, and another at 245 in-game and 380 Steam hours in year 7. Search summaries, not opened pages, gave about 147 hours (HowLongToBeat) and 150-200 hours (TheGamer).

## Outdated or wrong in 1.6.15

- **RTE-12 (data):** cave insects need 80 kills, not 125 as in S035 (`Data/MonsterSlayerQuests`, Insects).
- **RTE-13 (data):** the cookbook makes "last day of year 2" no longer the earliest possible recipe finish (S040-S042 predate it).
- **RTE-14 (code):** five masteries need 100,000 mastery XP, which counts only once all skills are 10 (`MasteryTrackerMenu::getMasteryExpNeededForLevel`, `Farmer::gainExperience`). 1.5 guides omit this, and crafting Perfection counts every recipe except the Wedding Ring (`Utility::getCraftedRecipesPercent`), mastery recipes included.
- S033 says you can't reach the desert when Pam is away (for example Spring 25). S045 says you can now drive the bus yourself. **1 source.**
- S010 says the desert shop is closed on the Luau. Two posters in S045 say it's open.
- **RTE-15 (data):** Dehydrator (Pierre) and Fish Smoker (Willy) didn't exist for the 1.5 guides. S022 finds both useful early.
- S010 rates the summer beach as the best fishing at all times. S045 prefers lake sturgeon by day with targeted bait, then the beach at night. **1 source.**
- **RTE-16 (code):** the spinning wheel favours one side: at luck 0, 22 of its 30 possible starting spins land there (`WheelSpinGame`, simulated). S021's author and S035 say that side is green. S031 gives 75%; the real figure is 73%.

## Left out: exploits and rule breaks

| Method | Source | Why |
|---|---|---|
| Hammer spam bug | S010 (listed as banned) | Bug |
| Animation cancelling with a key combination or macro | S035 | Debug leftover, by the source's own account |
| Pause buffering | S045 | Timing abuse |
| Elevator Void Farming | S010, Appendix F | Its authors call it a grey area. Owner call if ever wanted |
| Casino, clay, seed-maker and step-count prediction; seed predictors | S010, S035, S037 | Manipulates random numbers |
| Changing the game seed on an existing save | S037 | Manipulates random numbers |
| Item duplication and name injection | S010, S039 | Exploit |
| Quitting to replay a day (wheel, berries, seed maker, auto-petter hunts, snake bones) | S021, S031, S033, S034, S035 | Assumed not used, see `intake.md` |
| Restoring a save to earn both Center and Joja achievements | S020, S022 | Assumed not used |

**Not an exploit but worth an owner decision:** Perfection waivers. **RTE-17 (code):** each costs 500,000g and adds 1% (`GameLocation`, waiver purchase; the summit check in `Game1` adds waivers to the score). Ten waivers cost 5,000,000g against 10,000,000g for the clock's 10%.

## Open

- No speedrun route notes: speedrun.com refused access. S010, S036 and S037 stand in.
- No GameFAQs walkthrough: gamefaqs.gamespot.com refused access.
- No good single walkthrough for 1.6 covers new farm to Perfection. S022 is closest; S048 covers year 1 only.
- S038-S044 are self-reported. None were checked against saves or video.
- Later forum pages were not opened for S036, S038 and S041.
- Strawberry timing with Speed-Gro on Spring 13: S021 advises it and a commenter says it failed. For the crop reader.
