# Warframe goal tracks

Status: **approved and applied, 2027-01-01** in `tracks/`. The steps are still in their phase files. The app side is in [the Goals view design](../../../../docs/research/goals-view-design.md).

## The idea

- **Story path:** 310 steps, about 122 hours, in order. Phases 0 to 31 stay almost as they are (two farming steps on Eris move to a goal). After that it holds only opening the Steel Path and the story quests up to Tau.
- **16 goals:** the other 271 steps. Each goal opens once and can then be started, paused and resumed in any order.
- **Nothing is moved between files.** A step's ID has to start with its phase's ID, so a goal lists existing steps. Ticks, build notes, links and the achievement checklist keep working.
- Times are the guide's planning budgets, not measurements. Waiting for daily and weekly limits comes on top.

**What this fixes:** Galvanized mods are in phase 52, after Tau, although Arbitrations open in phase 24. Focus, Rivens, Primes and levelling also open long before the route reaches them.

## The goals

| Goal | Opens with | Good place to stop | Steps | Time |
|---|---|---|---|---|
| **Better mods** | Eris Junction | Four Galvanized mods for the guns you use | 8 | 19h40m |
| **Steel Path star chart** | Steel Path opens | Mars cleared: you know what your loadout lacks | 27 | 36h50m |
| **Arcanes and Eidolons** | Steel Path opens (the Amp steps can start after The War Within) | Two arcanes at rank 5 | 8 | 31h45m |
| **Focus schools** | The Second Dream | One whole school | 5 | 251h20m |
| **Incarnon weapons and Duviri** | Steel Path opens | One Incarnon weapon fully evolved | 8 | 23h15m |
| **Archon Shards** | :spoiler[Veilbreaker] | Five shards in your main Warframe | 6 | 20h |
| **The hardest weekly missions** | :spoiler[Whispers in the Walls] | Elite opened in both trials | 10 | 28h |
| **Lich, Sister and Coda weapons** | Your Railjack is ready | One weapon with a 60% bonus | 13 | 81h45m |
| **Rivens** | The War Within | Both bonuses you chose, or nine rolls | 2 | 8h |
| **Primes** | The Void, from Mars | The Primes your build uses | 18 | 113h35m |
| **Orb Vallis and its spiders** | Fortuna | The Profit-Taker beaten: Credits are solved | 21 | 20h15m |
| **Later towns and factions** | :spoiler[The New War] | Each group at the rank that sells what you want | 20 | 80h05m |
| **Tau on the Steel Path** | :spoiler[Tau], and Steel Path | The :spoiler[Fornax] missions cleared | 7 | 16h45m |
| **Railjack** | Rising Tide | The normal missions cleared | 5 | 28h20m |
| **Every other weapon, Warframe and pet** | Mastery Rank 3 | The next Mastery Rank | 75 | 222h37m |
| **Mastery Rank and achievements** | Your first rank test | Mastery Rank 17, which opens :spoiler[Coda] weapons | 38 | 115h55m |

Most of the Focus time is one optional step (230 hours, every school). One whole school takes about 4.

## Recommended power order

**Whose order this is:** ours. No published guide read for this gives a full, agreed order. The ones found disagree on where the Helminth goes, and one contradicts itself about Steel Path and Eidolons. Three rules decide each place:

1. **What opens first**, which is checked against the steps.
2. **How much it gives for the time.**
3. **What it depends on.** An upgrade that multiplies a finished weapon comes after the weapon is finished.

| # | Get this | Good enough when | Why here | Step that ticks it |
|---|---|---|---|---|
| | **First: while the star chart opens** | | | |
| 1 | Core damage and health mods | rank 8 | The biggest gain in the game, and it only costs Endo | `02-teacher-fit` starts it |
| 2 | The right two elements, an aura and a stance | on every weapon you use | Free damage, and more room for mods | **needs a new tick** |
| 3 | Rhino | built | Survives mistakes while your mods are weak | `05-rhino-build` |
| 4 | A companion that picks up loot | equipped | Pays for everything below | **needs a new tick** |
| 5 | Reactor and Catalyst, then one Forma a day | on your main Warframe and weapon | Doubles mod room. The build queue is the limit, so start early | `22-build-pick-reactor`, `22-build-pick-daily` |
| | **Next: from The Second Dream to Steel Path** | | | |
| 6 | Zenurik, the energy school | picked, with a lens fitted | Ends energy trouble. Lenses then work while you play | `17-second-dream-focus` |
| 7 | One Helminth swap | on your main Warframe | One weak ability becomes a strong one | `23-helminth-swap` |
| 8 | Corrupted mods | the ones your build names | Large bonuses, and spares sell | `24-eris-vaults` |
| 9 | **Four Galvanized mods** | the four for your guns | The main step up before Steel Path | `52-galvanized-buy-four` |
| 10 | The Umbral set | fitted, ranked slowly | Comes from the story. Ranking costs a lot of Endo | `28-sacrifice-umbral` |
| 11 | One Lich weapon | any useful element | A strong gun with a free element | `32-lich-kill` |
| | **Then: once Steel Path is open** | | | |
| 12 | Both weapon arcane slots | open | 15 Steel Essence each, one day's work together | `57-steel-2-teshin` |
| 13 | One Incarnon weapon | evolved | The biggest jump for one weapon. Two a week at most | `55-circuit-steel-evolve` |
| 14 | One whole Focus school | 705,000 Focus | Steady help for every Warframe | `54-focus-one-school` |
| 15 | Archon Shards | five on your main Warframe | Limited per week, so **begin the week it opens**, whatever else is unfinished | `66-shards-first` |
| 16 | Two arcanes at rank 5 | the two your build names | 21 copies each, so it takes time | `53-arcanes-rank-two` |
| | **Last: polish** | | | |
| 17 | All twelve Galvanized mods, and Primed mods | as needed | Small gains after the first four | `52-galvanized-all-twelve` |
| 18 | Way-bound Focus skills | the ones you notice | Useful, but slow | `54-focus-waybound` |
| 19 | A Lich or :spoiler[Coda] weapon at 60% | your main weapon | Perfects something that already works | `66-shards-weapons` |
| 20 | **A Riven** | both bonuses you chose | It only adds to a finished weapon, and costs Kuva you can buy by then | `66-shards-rivens` |

**Weekly limits beat the order.** :spoiler[Archon Hunt] and the Steel Path Circuit come first each week once open, because a missed week is gone.

**Your build can change it.** A melee build wants a melee Incarnon before gun arcanes. Each build file may move or drop lines.

**If approved, the handbook must agree:** `22-power-checklist` puts Galvanized mods under "On Steel Path and after". Lines 2 and 4 need something to tick.

## One mission, several goals

| Play this | Moves forward |
|---|---|
| A long Steel Path Survival | Steel Essence, weapon arcanes, Riven Slivers, resources, levelling |
| Steel Path Incursions | Steel Essence for arcane slots, Umbra Forma and Kuva |
| Arbitrations | Galvanized mods and Endo |
| Steel Path Circuit | Incarnon weapons, and Focus from its Thrax enemies |
| Void Fissures | Primes, Ducats, things to sell, levelling |
| Open-world bounties | Faction rank, set mods, lenses |

**Levelling rule:** always bring one unranked item next to gear that can finish the mission alone.

## What now?

The page would show the first three lines that are open and unfinished.

| You have | First | Then | Then |
|---|---|---|---|
| **20 minutes** | Foundry and one Forma | Incursions, or one bounty | the next story step |
| **An hour** | one weekly job with a limit | the next upgrade in the power order | the next story step |
| **A long session** | the weekly jobs with a limit | the next upgrade | one endless mission that covers several goals |

Before Steel Path, the story step always comes before repeats. New planets and quests give more than any farm.

## Where each step goes

"All of" means the whole phase. Every step not listed stays on the story path.

- **Better mods** (`mods`, opens with `24-eris-arbitration`): 24 (retriever, vaults); 35 (thermia); all of 52
- **Steel Path star chart** (`steel-path`, opens with `33-steel-open-start`): 33 (incursions); all of 56; 57 (phobos, ceres, deimos, jupiter); all of 58; all of 59; all of 60; all of 61
- **Arcanes and Eidolons** (`arcanes`, opens with `33-steel-open-start`): all of 53; 57 (teshin)
- **Focus schools** (`focus`, opens with `17-second-dream-focus`): all of 54
- **Incarnon weapons and Duviri** (`incarnon`, opens with `33-steel-open-start`): 40 (incarnon); all of 55
- **Archon Shards** (`shards`, opens with `39-veilbreaker-quest`): 39 (archon); 42 (netracell); 66 (first, others, fuse, helminth)
- **The hardest weekly missions** (`weekly-trials`, opens with `42-whispers-quest`): all of 63; all of 64
- **Lich, Sister and Coda weapons** (`liches`, opens with `25-railjack-crewship`): all of 32; 66 (weapons); all of 81
- **Rivens** (`rivens`, opens with `20-war-within-queens`): 66 (rivens, icebind)
- **Primes** (`primes`, opens with `07-mars-relics`): all of 79; all of 80
- **Orb Vallis and its spiders** (`vallis`, opens with `04-fortuna-bounty`): all of 34; 35 (prep, heist-1, heist-3, archgun, profit-taker, exploiter, vox)
- **Later towns and factions** (`factions`, opens with `38-new-war-3-finale`): 38 (narmer, deepmines); 39 (narmer, stock); 40 (rank); 42 (cavia); 43 (cavia); 45 (standing, calendar, isleweaver); 50 (rank, informer, ante); 51 (glaive, relics); 76 (ostron, entrati, garrison, relays, vaults)
- **Tau on the Steel Path** (`tau-steel`, opens with `49-tau-2-end`): all of 65
- **Railjack** (`railjack`, opens with `25-railjack-earth-proxima`): all of 62
- **Every other weapon, Warframe and pet** (`arsenal`, opens with `07-mars-rank3`): all of 71; all of 72; all of 73; all of 74; all of 75; 76 (warframes-1, rifles-1, rifles-2, pistols-1, pistols-2, melee-1, melee-2, companions-1); all of 77; all of 78; all of 82; all of 83
- **Mastery Rank and achievements** (`mastery`, opens with `06-mercury-rank`): all of 67; all of 68; all of 69; all of 70

## Primes: two additions

- **Prime Resurgence and Aya** get a handbook section: what the shop is, how Aya is earned, and when to trade instead. Only `80-primes-vaulted` mentions the shop now.
- **A "what is current" check** as the first step: where the game shows relic contents, so an old list in the guide can't mislead.

## Checked

The script `research/source-notes/tools/tracks-draft.mjs` confirms that all 581 route steps have exactly one home, every goal's opening step exists, and no story step is left after Tau. The other 29 steps in the app's total are inserted by builds and stay where they are.

## Sources for the power order

Read 2027-01-01. Used to compare, not copied.

- Brozime, [Critical Progression Route](https://publish.obsidian.md/brozime/Public/Critical+Progression+Route/Critical+Progression+Route): a quest order. No power order, and its late section is unfinished.
- LootLore, [after the star chart](https://lootlore-d2ce2.web.app/en/warframe/guides/after-star-chart-progression-guide) (May 2026): early Forma, Zenurik first, Liches late. Says Galvanized mods come from Steel Path, but our notes have them in the Arbitration shop.
- Timesaver, [Steel Path guide](https://timesaver.gg/blog/warframe-steel-path-guide) (September 2026, sells boosting): full core mods first, a survival arcane, then a Helminth ability. Umbra Forma before Kuva.
- nerdburglars.net refused automated reading.
