# Achievements: all 49 (COV)

Game 1.6.15 build 24356. **COV-100 (data, code, Steam):** 39 rows in `Data/Achievements` plus 10 that exist only on the Steam side add up to 49. Steam's public achievement list also returns 49, and every name matches.

- **None needs multiplayer (COV-101, code).** No condition checks for a second player.
- **One pair excludes the other (COV-102, code):** Local Legend and Joja Co. Member Of The Year. Everything else fits in one save.
- **Most conditions are checked again later (COV-103, code: `Stats::checkForAchievements`).** The ones that need a scene or a place (Movie Theater, Governor, Fair, Forest, Summit and so on) fire only there.
- "Missable" below means impossible afterwards on the same save. "Waits a year" means the next chance is next year.

## Money and home

| ID | Achievement (key) | Condition from code | Trap | Missable |
|---|---|---|---|---|
| COV-104 | Greenhorn (0), Cowpoke (1), Homesteader (2), Millionaire (3), Legend (4) | Total money earned: 15,000 / 50,000 / 250,000 / 1,000,000 / 10,000,000g | Counts everything ever earned, not the balance. The 13,000,000g of obelisks and clock covers Legend | No |
| COV-105 | Moving Up (18), Living Large (19) | House level 1, then 2 | Living Large is the second upgrade; the cellar isn't needed for it, but the Cask recipe is | No |
| COV-106 | Gofer (29), A Big Help (30) | 10, then 40 Help Wanted requests from the board | Story quests and special orders go through other counters: use the daily board | No |

Evidence: `Stats::checkForMoneyAchievements`, `checkForBuildingUpgradeAchievements`, `checkForQuestAchievements`.

## People

| ID | Achievement (key) | Condition from code | Trap | Missable |
|---|---|---|---|---|
| COV-107 | A New Friend (6), Cliques (11), Networking (12), Popular (13) | 1 / 4 / 10 / 20 villagers at 1,250 points (5 hearts) at the same moment | Points can fall again; they are read live | No |
| COV-108 | Best Friends (7), The Beloved Farmer (9) | 1 / 8 villagers at 2,500 points (10 hearts) | A marriage candidate stops at 8 hearts until you give a bouquet. Use non-candidates, or date | No |
| COV-109 | Full House (Steam only) | Married or roommates, and at least 2 children | Krobus as roommate can't give children. Children need 10+ hearts, 7 days married, house level 2 and the crib | No |

Evidence: `Stats::checkForFriendshipAchievements`, `checkForFullHouseAchievement`, `NPC::canGetPregnant`.

## Collections

| ID | Achievement (key) | Condition from code | Trap | Missable |
|---|---|---|---|---|
| COV-110 | Treasure Trove (28), A Complete Collection (5) | 40, then 95 museum donations | The last few artifacts depend on luck: see the drivers in [obtain.md](obtain.md) | No |
| COV-111 | Cook (15), Sous Chef (16), Gourmet Chef (17) | 10 / 25 / all 81 dishes cooked | You must cook them. S020 says 24 for Sous Chef; data and code say 25 | No |
| COV-112 | D.I.Y. (20), Artisan (21), Craft Master (22) | 15 / 30 / 149 different recipes crafted | The Wedding Ring is excluded in code, so solo play can finish it | No |
| COV-113 | Fisherman (24), Ol' Mariner (25), Master Angler (26) | 10 / 24 / all 72 fish | Seasonal and legendary fish wait a year if missed | No |
| COV-114 | Mother Catch (27) | 100 fish in total | None | No |
| COV-115 | Full Shipment (34) | All 154 shipping entries | Selling to a shop doesn't count, only the bin | No |
| COV-116 | Polyculture (31) | 15 shipped of each of 28 crops unmodded, **33 with the mods** (lists below) | Every one through the bin. Garlic, Red Cabbage and Artichoke seeds are sold from Year 2 | No |
| COV-117 | Monoculture (32) | 300 shipped of one crop from the list below | Only 33 crops count. Sweet Gem Berry, Pineapple, Taro and the raccoon crops don't | No |
| COV-118 | Well-read (35) | All 19 power books read | The Queen of Sauce Cookbook and skill books don't count. Eleven books are random at the Bookseller from Year 3 | No |
| COV-119 | Mystery Of The Stardrops (Steam only) | All 7 Stardrops | One is the museum's last reward, one needs all 72 fish, one a spouse | No |

Evidence: `Stats::checkForArchaeologyAchievements`, `checkForCookingAchievements`, `checkForCraftingAchievements`, `checkForFishingAchievements`, `checkForShippingAchievements`, `checkForBooksReadAchievement`, `checkForStardropAchievement`.

**With the mods, 33 crops (merged `Crops` `CountForPolyculture`, code `Stats::checkForShippingAchievements`):** the list below without Coffee Bean, Blueberry, Hops and Grape, which Cornucopia removes as crops, plus nine from Sword & Sorcery: Ancient Amaranth, Epiphytic Fern, Polypore Mushroom, Wild Fairy Rose, Elderberry, Bottle Gourd, Giant Appleberry, Azure Detura and Sweet Tea Leaves.

**Polyculture, 28 crops unmodded (COV-120, data: `Crops` `CountForPolyculture`):**

- Spring: Parsnip, Green Bean, Cauliflower, Potato, Garlic, Kale, Rhubarb, Strawberry, Coffee Bean
- Summer: Melon, Tomato, Blueberry, Hot Pepper, Wheat, Radish, Red Cabbage, Starfruit, Corn, Hops
- Fall: Eggplant, Artichoke, Pumpkin, Bok Choy, Yam, Cranberries, Beet, Amaranth, Grape

Coffee Bean, Wheat and Corn grow in two seasons. **Monoculture** takes any of these plus Ancient Fruit, Tulip, Blue Jazz, Summer Spangle and Fairy Rose (data: `CountForMonoculture`).

## Skills, combat, mines

| ID | Achievement (key) | Condition from code | Trap | Missable |
|---|---|---|---|---|
| COV-121 | Singular Talent, Master Of The Five Ways (Steam only) | One skill at 10, then all five | None | No |
| COV-122 | Protector Of The Valley (Steam only) | All 12 slayer goals by kill count | The Magma Sprite goal needs the volcano, Pepper Rex the Skull Cavern | No |
| COV-123 | The Bottom (Steam only) | Reach Mines floor 120 | None | No |
| COV-124 | Danger In The Deep (41) | Reach floor 120 while the Mines danger modifier is on | A normal run to 120 doesn't count | No |
| COV-125 | Infinite Power (42) | Hold an Infinity Blade, Gavel or Dagger | Needs a Galaxy weapon and 3 Galaxy Souls (1 source: S020 for the recipe) | No |

Evidence: `Stats::checkForSkillAchievements`, `checkForMonsterSlayerAchievement`, `checkForMineAchievement`, `Stats::checkForHeldItemAchievements`, `MineShaft::resetLocalState`.

## Events and places

| ID | Achievement (key) | Condition from code | Trap | Missable |
|---|---|---|---|---|
| COV-126 | Two Thumbs Up (36) | Enter the Movie Theater | Needs the Community Center or Joja route plus The Missing Bundle or the Joja payment | No |
| COV-127 | Blue Ribbon (37) | Grange score of 90 or more, then talk to Lewis | Scoring below. Waits a year if missed | No |
| COV-128 | An Unforgettable Soup (38) | Best possible Luau result | Rule below. Waits a year if missed | No |
| COV-129 | Good Neighbors (39) | Nine raccoon bundles done, 7 days passed, then enter the Forest | Bundles come a week apart, so about 9 weeks from the first. Start early | No |
| COV-130 | A Distant Shore (40) | Enter Island South | Needs the boat repair after the Community Center | No |
| COV-131 | Perfection (44) | Enter the Summit after the farm is marked perfect | The mark is set overnight. Forcing your way in gives a different scene and no achievement | No |
| COV-132 | Local Legend (Steam only) | See Town event 191393: all six rooms restored, sunny day | **Any** Joja purchase or the membership blocks the event for good | **Yes** |
| COV-133 | Joja Co. Member Of The Year (Steam only) | See Town event 502261: every room done, with membership or at least one Joja purchase, sunny day | Excludes Local Legend. Needs a second save | **Yes** |

Evidence: `MovieTheater::resetLocalState`, `Event` (fair and governor scenes), `Forest::resetLocalState`, `IslandSouth::resetLocalState`, `Summit::resetLocalState`; data: `Events/Town` 191393 and 502261; code: `Utility::hasFinishedJojaRoute`.

**Fair score (COV-134, code: `Event` grange judging).**

- Start at 14, plus 9, minus 2 for each empty slot.
- Each item adds 1 plus its quality (silver 1, gold 2, iridium 4).
- Its sale price adds 1 point each at 20g, 90g and 200g. It adds another at 300g if below gold quality, and another at 400g if below silver.
- Each different category adds 5, up to 30. There are 8: animal products, fruit, vegetables, minerals, cooking, fish, forage and flowers, artisan goods.
- Nine gold items over six categories score 80 before price points, so 10 more are needed: for example nine items worth 90g or more (98 in all). The Mayor's shorts ruin the score.

**Soup (COV-135, code: `governorTaste`).** The best result needs an ingredient of gold quality or better worth 160g or more, or a silver one worth 300g or more with edibility above 10.

## Arcade

| ID | Achievement (key) | Condition from code | Trap | Missable |
|---|---|---|---|---|
| COV-136 | Prairie King (Steam only) | Beat Journey of the Prairie King in the Saloon | A run in progress is stored in your save, so you can leave the machine and return (code: `Farmer` `jotpkProgress`) | No |
| COV-137 | Fector's Challenge (Steam only) | Beat it without dying | Gives both at once. The hardest single achievement by skill | No |

Evidence: `Stats::checkForMiniGameAchievements`, stats `completedPrairieKing` and `completedPrairieKingWithoutDying`.

## Conflicts and open points

- **Conflict on Local Legend.** S020 says only the last Joja upgrade spoils it. The event's own conditions refuse the membership flag and every single Joja room flag. Data wins: buy nothing at Joja on the main save.
- Getting both route achievements means a second save. S020 suggests copying a save near the end. That is the owner's call under the save rules.
- Exact wording of the 10 Steam-only names comes from S020, not from game data.
- The second Year's Fair or Luau scoring was not checked for differences.
