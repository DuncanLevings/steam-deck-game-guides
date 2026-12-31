# Play-order read, phases 00 to 29

Read as a player of the main build (black blade samurai). `pack.ts -c` and `lint.mjs` clean afterwards. Read from the text and the decoded data, not played.

## Serious, fixed

| Step | Problem | Fix |
|---|---|---|
| 04-mansion-cale, 05-forest-2-melentia | Cale was promised by the map before the Forest's first boss. The Majula script (event 111265) needs his talk (102460) **and** that boss's flag (100971, the one Melentia waits for), then the cellar skeleton (111266). The step couldn't be done | 04 now hands in the shard, shows the map and says when he comes. His talk and the "never hit him" warning moved to 05-forest-2-melentia. This settles the open point in factcheck-00-14.md |
| 24-shaded-woods intro | "about four" Branches; the player has three (the serpent-ring statue in 10 costs one and returns one) | "three" |
| 28-tseldora-1-duel | No way on if the house is empty | Save for later, and what is lost |

## Steps that can turn out impossible or too dear

Now say **Save for later**: 07 Gavlan, 08 Carhillion and Lockstone, 10 barrel (with the McDuff step after it), 11 shop, 12 door, 13 vessel, 23 intro, 26 shop, 28 lower (with Ornifex after it), 28 den (said "Tick this").

## Small, fixed

- 01 cave 1: Lifegems were used before they were explained.
- 08 Carhillion: keep 4,000 back for the Lockstone, bought last but needed in 12.
- 11: Straid's trades and stock cost 26,200, not 25,000.
- 22 king: the done line showed the boss's name in clear text.
- 29 web: the done line demanded the Lockstone of an optional side trip.

## Build

The three inserted steps in this block match the route: 20 Dexterity before 04-upgrade, chunks 1 + 2 + 3 for +9, McDuff's Large Shards open from 13, both stones for the infusions found. The two chunks from Iron Keep and the one from the Shaded Ruins sit in recommended steps; the build step names a shop. No change.

## Running count, all recommended steps done

| After | Branches | Lockstones |
|---|---|---|
| 04 | 1 | 1 |
| 05 | 1 | 0 |
| 07 / 08 | 2 | 0 / 1 (bought) |
| 10 | 2 (one spent, one back) | 1 |
| 11 / 12 | 1 (Straid) | 1 / 0 |
| 13 | 2 | 0 (one found, one spent) |
| 15 | 2 | 1 |
| 18 | 3 | 2 |
| 19 | 3 | 3 |
| 21 / 22 | 3 | 4 / 3 |
| 24 | 2 (Rosabeth) | 4 |
| 25 | 2 (lion, then Ornifex's cell) | 6 |
| 27 | 2 | 8 |
| 29 | 3 | 9 |

Lockstones with required steps only: never below the need, 6 at the end. An Explorer has one more of each.

Boss souls: five traded in 11, then one each in 12, 16, 17, 19, 20, 21, 25, 27; two old souls in 23; two at Ornifex in 28; Freja in 29. None is asked for twice.

## State at the end of 29

- **Level** about 86 (level-pace.md), few souls. Main weapon +10, or +9 without McDuff's Slab.
- **Flask:** 12 uses with the gift, 11 without; +3.
- **Held:** 3 Branches, 6 to 9 Lockstones, 2 Soul Vessels, 2 Ascetics (3 with the Forest pit), 1 Rat Tail, 2 Tokens of Fidelity, 1 Token of Spite. All three DLC keys, Brightstone Key; Tseldora Den Key if the duel was won.
- **Boss souls:** the Lost Sinner's (Ornifex, 5,000, unless traded in 28) and the Old Paledrake Soul (Straid, 34).
- **Covenant:** Heirs of the Sun. Way of Blue and Bell Keepers joined before; Gren only if the player uses fire.
- **Quests:** Lucatiel 3 of 3 (Wharf, Sinners' Rise, Iron Keep), talks left in 33 and Aldia's Keep. Benhart 1 of 3. Creighton won, Pate dead. Vengarl and Tark done. Grandahl 1 of 3. Felkin spoken to.
- **In Majula:** all eleven, so Saulden's ring is due.
- **Great bosses:** three of four. Last bonfires: Brightstone Cove Tseldora, or Shaded Ruins after the optional visit to Tark.
- **Optional, maybe skipped:** Forest sword, roof, pit and Soldiers' Rest; Copse moth cave; Luna dog yard; Tseldora well; Tark's last gift.

## For others

- 04-mansion-cale keeps its id, but no longer holds Cale's talk. Moving the talk to a step of its own in 05 would be cleaner; that needs a new id.
- Handbook 07 names four statues worth a Branch. The one by the Covetous Silver Serpent Ring (10) is a fifth on the route, neutral in the count.
