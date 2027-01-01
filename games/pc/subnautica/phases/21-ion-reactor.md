---
id: 21-ion-reactor
title: "Ion Reactor Facility"
spoilerTitle: "A silent reactor"
summary: "Repair the reactor, which opens the next two sites."
est: 75m
when: "mod:the-prototype"
---

This site lies in the northern Blood Kelp, 463 m deep. Nothing else in this storyline works until its reactor runs again.

::area[Getting there]{ends="the gate opens"}

::::step{#21-ion-reactor-travel kind=story priority=required est=12m at="From the gun island, west" learn="hb:14-leviathans"}
### Drive to the facility
1. Leave the pool heading west and go down to **450 m**.
2. Follow **1500** north to **-558, 1497**, 463 m deep.
3. A :spoiler[Ghost Leviathan] hunts at **-616, 1431**, 150 m above the site. Stay low.

:::variant{when="mod:bloop-and-blaza"}
A :spoiler[Deep Bloop] floats at **-188, 1540**, 233 m deep, over the direct line. It sees 200 m. Pass under it at 450 m, or go round to the north.
:::

:::variant{when="mod:de-extinction"}
A :spoiler[Gulper] lives at **-573, 1311**, about 190 m south of the site. Arrive from the north-east.
:::

Done when: your PDA announces the facility.
::::

:::step{#21-ion-reactor-gate kind=story priority=required est=8m at="-536, 1594"}
### Open the gate
1. Wait near the building. About 16 seconds later you learn the **ion tablet**.
2. Make one at the Alien Constructor at **-557, 1560**: 1 charged almanite and 2 ion cubes.
3. Use it at the gate at **-536, 1594**, 490 m deep.

Done when: the gate is open.
:::

::area[Inside]{ends="you drive back"}

:::step{#21-ion-reactor-repair kind=story priority=required est=12m at="Around the reactor"}
### Repair the four breaches
Use the Repair tool on each:

| East, north | Depth |
|---|---|
| -539, 1614 | 489 m |
| -517, 1622 | 490 m |
| -554, 1599 | 470 m |
| -556, 1624 | 491 m |

Done when: your PDA says the reactor is running.
:::

:::step{#21-ion-reactor-blueprints kind=collect priority=required est=12m at="Throughout the building"}
### Take everything here
| What | Where |
|---|---|
| Overclock blueprint | -552, 1613 at 492 m |
| Ion Generator blueprint | -520, 1613 at 492 m |
| Hydrodynamic Ventilation blueprint | -544, 1578 at 470 m |
| Audit log | -544, 1551 at 470 m |
| Ion prism | -509, 1599 at 481 m |
| Ion cubes | around -530, 1582 at 497 m |

Done when: you have three blueprints, the log and the prism.
:::

:::step{#21-ion-reactor-teleporter kind=unlock priority=optional est=4m at="-536, 1647" ifSkipped="You drive here both ways, now and on the return visit" affects="28-calibration-device"}
### Power the teleporter
What you get: a shortcut between this site and the defense facility, once both are open.

1. Put an ion cube into the stand at **-536, 1647**.

Done when: the arch at **-536, 1667** glows.
:::

::area[Back at the terminal]{ends="the first fins are fitted"}

:::step{#21-ion-reactor-download kind=story priority=required est=8m at="449, 1169" learn="hb:19-alien-vessel#rules-worth-knowing"}
### Download what you found
1. Go back to the build terminal and use its upgrade screen to **download**.
2. Make the first **fins** from 1 framework and 1 ion tablet, and fit them.
3. Make **Overclock** from 1 charged almanite, 1 wiring kit and 5 cave sulfur if you have it.

4. Make **3 more frameworks** for the later fins and relays: 3 charged almanite, 6 lithium, 3 magnetite.

The download matters. A later site only opens once all the sets are downloaded.

Done when: the terminal has nothing left to download and the first fins are on.
:::

:::step{#21-ion-reactor-suit kind=unlock priority=required est=8m at="At an Alien Constructor" learn="hb:21-alien-suit"}
### Make the Ion Dive Suit
1. Make it from 2 charged almanite, 1 synthetic fibers and 1 ion tablet.
2. Wear it. It protects like the Reinforced dive suit, stands more heat and shields you from the radiation ahead.
3. Make the **Locator Factor** (1 charged almanite, 1 lithium, 1 copper wire) and put it in.
4. Save.

Done when: you wear the suit with one factor in it.
:::
