---
id: 04-herb-garden
title: "The Herb Garden"
spoilerTitle: "The garden"
summary: "A farm you can pause. Demonstrates goals."
est: 40m
deathRisk: low
---

The garden belongs to a goal, so it isn't in the Story list. Farm it whenever you like.

::area[The garden]{ends="you stop farming"}

:::step{#04-herb-garden-ten kind=grind priority=optional est=10m at="North beds" grants="Ten Potions" ifSkipped="You buy Potions instead"}
### Pick ten Moonherbs
Walk the beds from left to right. Herbs grow back when you leave the map.

Done when: you have 10 Moonherbs.
:::

:::step{#04-herb-garden-fifty kind=grind priority=optional est=30m at="All beds" requires="04-herb-garden-ten" grants="A full Potion stock" ifSkipped="Nothing later needs it"}
### Pick fifty Moonherbs
Do two rounds between other steps.

Done when: you have 50 Moonherbs.
:::
