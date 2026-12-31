# Missables and one-way choices

Stardew Valley 1.6.15. Marks as in `stages.md`.

**STG-100** (code) Short version: **on one save, only one achievement can be locked out: Local Legend or Joja Co. Member of the Year.** Everything else on the achievement list and in Perfection can still be earned later. The usual cost of a miss is a year.

## Permanent choices

| ID | Choice | What is lost | Reversible? |
|---|---|---|---|
| STG-101 | Community Center or Joja | The other achievement on this save; see STG-46 | **No.** Needs another save |
| STG-102 | Farm cave: mushrooms or fruit bats, at 25,000g earned | The other supply. Neither is needed for 100% | No way back found in code |
| STG-103 | Farm map, standard or remixed bundles, mine rewards, Year 1 guarantee | Set at creation | No |
| STG-104 | Professions at levels 5 and 10 | The other branch | Yes: Sewer statue, 10,000g per skill, chosen again after sleeping |
| STG-105 | Spouse | Other marriages | Yes, by divorce. The ex drops to 0 points; the Witch's Hut centre shrine (30,000g) wipes ex memories |
| STG-106 | Krobus as roommate | Children with him: `NPC::canGetPregnant` returns false | Yes. **Full House needs a spouse, not Krobus** |
| STG-107 | Turning children into doves, left shrine, 1 Prismatic Shard | Those children | New children possible. The achievement stays |
| STG-108 | Night monsters on the farm, right shrine, 1 Strange Bun | – | Toggle |
| STG-109 | Pet: cat or dog, or refusing | Early pet; the Grandpa point is late | Yes: Marnie offers adoption from Year 2 with no pet |

- **STG-110** (code) Joja details. Any Joja purchase or the membership blocks event 191393, and a completed center stops Morris offering membership. Joining does not destroy finished bundles, but the center can no longer be filled.
- **STG-111** (2 sources: S020, S022) Both guides confirm the exclusion. S022's shortcut is to copy the save folder shortly before the last bundle and play the copy through Joja. It is not a game bug, but it is a file copy outside the game, close to this project's ban on save states. **Owner decision:** a fresh second save, or the copy. The Joja side costs 140,000g on a copy.

## Dated once: not repeated

| ID | What | Deadline | Loss |
|---|---|---|---|
| STG-112 | Sam's beach scene with Vincent, 733330 (3 hearts, sunny, 7:00–15:00) | End of fall, Year 1 | Scene only |
| STG-113 | Jodi's dinner before Kent returns, 94 | End of Year 1 | None: the Year 2 version, 95, replaces it |
| STG-114 | Pierre's winter farm visit, 102, on a Sunday | Winter 28, Year 1 | Scene only |
| STG-115 | Letter quests of Year 1 and Year 2 (list in `quests.md`) | Fixed letter dates; letters are keyed to one exact year | Gold and friendship. No achievement needs them |
| STG-116 | Clint's Year 1 ore prices | Winter 28, Year 1 | Gold only |

- **STG-117** (data) Letter quest rows carry no expiry field. Whether the journal entry ever expires was not tested.

## Delayed, never lost

| ID | What | Next chance |
|---|---|---|
| STG-118 | Festival prizes and shops: Fair Stardrop, Blue Ribbon, Luau soup, rarecrows, Tub o' Flowers and Jack-O-Lantern recipes, Strawberry Seeds | One year |
| STG-119 | Night Market fish; legendary fish; one-season fish | One year |
| STG-120 | Seasonal crops and forage for shipping, Polyculture and bundles | One year, or sooner by greenhouse, island farm or cart |
| STG-121 | Winter Mystery, which gives the Magnifying Glass: event 520702, any winter | One year; everything behind secret notes waits with it |
| STG-122 | Queen of Sauce recipes | Wednesday reruns of recipes you missed, or the cookbook at 100 walnuts |
| STG-123 | Bookseller books; SquidFest book | Two visits a season; random pool from Year 3 |
| STG-124 | Special orders that expire unfinished | Offered again later. One-time orders stay in the pool until completed |
| STG-125 | Heart events with a season or weather rule | Next matching day |
| STG-126 | Grandpa's evaluation at Year 3 | Any day after: Diamond at the shrine |
| STG-127 | Trash Bear, from Year 3, not in rain | Every dry day until done |

- **STG-128** (data) Some spouse scenes have a year floor or a season rule (for example Alex 3917587 from Year 2). None has a last date.

## Items that look lost but are not

- **STG-129** (data, code) `Data/LostItemsShop`: a one-off reward that is no longer anywhere in the save can be bought back in the Secret Woods. The list covers 37 items, among them museum statues, the Sewing Machine, the Coffee Maker, arcade cabinets, Solid Gold Lewis and the Statue Of True Perfection.
- **STG-130** (code) Museum rewards, bundle rewards left behind (they move to a chest in the center) and quest letters wait for you.
- **STG-131** (code) Level-up recipes missed for any reason are added on loading (`Farmer::AddMissedMailAndRecipes`).
- **STG-132** (code) Achievements stay once earned, and the game sends any the platform missed when the save loads.

## Avoid by accident

1. Buying a Joja membership on a Community Center save.
2. Selling or gifting the first of a slow bundle item: Red Cabbage, Truffle, Rabbit's Foot, Nautilus Shell.
3. Reaching Winter without the Snow Yam, Crocus and winter fish plan: the Crafts Room then waits for the next winter.
4. Marrying Krobus before Full House.
5. Finishing the center in winter if the theater is wanted soon (STG-43).

## Open

- Precondition `y 1` is read as "exactly Year 1" and other values as "that year or later", from the handler and the paired events 94 and 95.
- Farm cave: no code path was found that changes the choice later; the search covered `caveChoice` readers and writers only.
