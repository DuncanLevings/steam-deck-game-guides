---
id: 04-challenges-and-dread-points
title: "Challenges and Dread Points"
summary: "How challenges, planets and the Battledome work, how Dread Points open planets, what prizes pay on replays, and medals and ranks."
---

## How challenges work

Every planet, and the Battledome on DreadZone Station, has a list of **challenges**. Each one is a separate run with its own goal: clear the waves, capture the nodes, win the race, beat the boss. You start one from the list, and it ends when you win, die or quit.

There are two kinds:

- **Main challenges** carry the story. On each planet they run in a fixed chain: each one opens the next, and the last one usually gives a medal and a gadget or opens the next tournament.
- **Side challenges** (the game calls them **Dread challenges**) are optional extras: vehicle runs, survival rounds, odd rules. They open with the planet, or after the boss on a Battledome tournament. They are the only source of **Dread Points**, so they are not really optional ([Dread Points](#dread-points)).

**89 challenges count** for completion: 59 main and 30 side. Each one's prizes, Dread Points and medal are in the [challenges database](db:challenges). The game's data holds a few more rows (Boot Camp, the qualification run and several cut placeholders), but they are not counted and don't need playing again.

**Every challenge can be replayed at any time**, during the story and after it. Nothing in a challenge is permanently missable: a skill point you miss today can be done on a replay later.

**The Battledome tournaments.** The Battledome on DreadZone Station runs in tournaments, one per rank: the **Marauder** challenges at the start, then the **Avenger**, **Crusader**, **Vindicator** and **Liberator** tournaments. Each one ends with a boss and a rank-up ([Medals, ranks and armour](#medals-ranks-and-armour)). You reach the Battledome by the shuttle in the Containment Suite, not from your ship.

## Planets and the order they open

The story order is fixed by the Dread Point gates. Pairs of planets open together, and either can be played first; this guide takes the first named.

| Planet | Opens with |
|---|---|
| DreadZone Station (Marauder) | the start |
| Catacrom Four | winning the Advanced Qualifier |
| Sarathos | 5,000 Dread Points |
| Kronos | 10,000 Dread Points |
| Avenger Tournament | beating Kronos's last main challenge |
| Shaar and Orxon | the Avenger rank, then 25,000 Dread Points each |
| Crusader Tournament | finishing Orxon's main chain |
| The Valix Belt and Planet Torval | the Crusader rank, then 75,000 Dread Points each |
| Vindicator Tournament | finishing Torval's main chain |
| Stygia and Maraxus | the Vindicator rank, then 125,000 Dread Points each |
| Liberator Tournament | after Maraxus |
| Ghost Station | 250,000 Dread Points |
| DreadZone Station Interior | after Ghost Station: the finale |

Ghost Station's 250,000 needs nearly every side challenge won by then. That's why this guide clears each planet's sides when it's there.

## Dread Points

**Dread Points** are a running score that opens planets and counts toward the **Ace Hardlight** card. They are never spent: the gates check your total.

- **Only side challenges pay them.** Each side challenge has its own amount, from 1,500 to 50,000.
- **Replays pay less:** the first win pays the full amount, the second half, the third a quarter, and the fourth and later wins nothing.
- **First wins of all 30 counted side challenges total 354,000.** The **Ace Hardlight card** needs **more than 399,999**, so first wins alone fall short.
- **This guide's top-up:** before the finale, win three of the biggest side challenges a second time: [Less is More](db:challenges/challenge-37-less-is-more) (50,000 first, so 25,000 again), [Speed Trap](db:challenges/challenge-109-speed-trap) (32,000, so 16,000) and [Spider on a Wire](db:challenges/challenge-110-spider-on-a-wire) (24,000, so 12,000). That adds 53,000 for a total of **407,000**. It's done in the story because nothing proves that Challenge Mode keeps paying Dread Points on the same counters.

Running total if every side is won once in story order: 4,000 after the Marauder sides, 10,000 after Catacrom, 17,000 after Sarathos, 29,000 after Kronos, 45,000 after Avenger, 81,000 after Shaar, 97,000 after Orxon, 135,000 after Crusader, 163,000 after Valix, 183,000 after Torval, 228,000 after Vindicator, 284,000 after Maraxus and 354,000 after Liberator.

## Bolt prizes and replays

Every counted challenge pays a bolt prize when you win it.

- **In the story:** the first win pays the full prize, the second half, the third a quarter, and the fourth and later nothing. First wins of all 89 total **711,500 bolts**. Prizes run from 1,000 for the first planet's challenges to 100,000 for the final boss.
- **In Challenge Mode:** every win pays the prize **multiplied by the planet factor** ([Challenge Mode planet factors](hb:03-difficulty#challenge-mode-planet-factors)), rounded down to the nearest 1,000, and it pays **every time**, with no halving. One win of each of the 89 pays **2,384,000 bolts**. The Battledome challenges, at 6.0×, are the best-paying replays: the Ace Hardlight Battle pays 120,000 a win.

Prizes are a fixed amount. They aren't raised by the bolt multiplier or the Jackpot mod; those raise enemy drops only.

## Medals, ranks and armour

- **Medals.** Ten challenges give a medal on the first win: the finale of each planet's main chain. They are trophies only; nothing needs a medal count.
- **Ranks.** Beating each tournament boss raises your rank: **Avenger** ([Climb the Tower of Power](db:challenges/challenge-16-climb-the-tower-of-power)), **Crusader** ([Reactor Battle](db:challenges/challenge-24-reactor-battle)), **Vindicator** ([Eviscerator Battle](db:challenges/challenge-39-eviscerator-battle)) and **Liberator** ([Ace Hardlight Battle](db:challenges/challenge-40-ace-hardlight-battle)). Each rank-up gives Ratchet that rank's **armour**, shown on him from then on, and opens the next planets.
- **What the armour does.** The armour's exact protection is not decoded from the game. Treat each rank as a step up in toughness that you get automatically; there is no armour to buy.

## Run traps: when to restart

Some challenges can quietly become impossible to finish for a skill point or achievement. Restart the challenge (pause → quit, then start it again) when any of these happens:

- **A Dropship escapes.** Dropships drop off troops and fly away after a short time. Skill points that count Dropships destroyed fail if one leaves.
- **A wave stops coming.** Players report that killing enemies with the **Morph** Omega mod can stop the next wave from spawning. If a challenge stalls with no enemies left, restart it, and prefer other mods unless the step needs Morph.
- **You took a hit on a no-damage run**, picked up a health orb on a no-health run, or fired the wrong weapon on a one-weapon run. The game doesn't tell you; finish nothing that can't count.
- **A challenge offers to lower the difficulty after a loss.** Decline, then start again ([The lower-difficulty offer](hb:03-difficulty#the-lower-difficulty-offer)).
