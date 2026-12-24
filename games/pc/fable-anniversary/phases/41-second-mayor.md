---
id: 41-second-mayor
title: "Second hero: expose the Mayor"
spoilerTitle: "Second hero, 4"
summary: "Become mayor yourself and free the prisoner at the Execution Tree."
est: 85m
---

Two paths the first hero had to refuse: exposing Lady Grey, and the bandits' side of the Execution Tree.

::area[Bowerstone North]{ends="you are the mayor"}

:::step{#41-second-mayor-expose kind=story priority=optional est=25m at="Grey House and Bowerstone North" grants="The other end of Lady Grey's story, and Bowerstone Manor" ifSkipped="Nothing in the story changes"}
### Optional: expose Lady Grey
1. Finish the **Grey House** scene with Theresa.
2. Talk to the **prisoner** in Bowerstone North, then to **Rhodri** in Barrow Fields.
3. At the Grey House stable, use the **lamp three times**.
4. Take the letter in the cellar. When Lady Grey offers marriage, say **no**.
5. Tell the **captain of the guard** in Bowerstone North. You become mayor.
6. Search the manor. A katana or a silver key may be there, but this hero doesn't need them.

Done when: you are the mayor.
:::

::area[Bowerstone Jail]{ends="both quests are finished"}

:::step{#41-second-mayor-archaeologist kind=story priority=optional est=20m at="Bowerstone Jail to Prison Path" grants="The story continues" affects="41-second-mayor-execution" ifSkipped="The run stops here"}
### Optional: rescue the Archaeologist again
1. Follow [the first hero's plan](step:14-bowerstone-jail-chase).
2. Refill **before** Prison Path. Then run for the pier, because the **5-minute** timer starts there.

Done when: he has told you about the way into the prison.
:::

::::step{#41-second-mayor-execution kind=story priority=optional est=15m at="The Execution Tree Rescue quest" collects="quest-execution-tree-rescue" grants="4,600 gold and the last silver quest on the checklist" ifSkipped="One silver quest stays open on the checklist"}
### Optional: finish the Execution Tree Rescue
**Prep:** make a world save. Take **Execution Tree Rescue**, not the escort. Skip **Protect Bandits**.

:::threats
- You have under **4 minutes** to reach Headsman's Hill and kill the executioner.
- Guards block the road.
:::

:::plan
1. **Run** past every guard from Bowerstone Jail to Headsman's Hill. Raise Physical Shield.
2. Go straight for the **executioner** and kill him.
3. If time runs out, load your world save.
:::

Done when: the prisoner is free.
::::

::area[Lychfield]{ends="the Circle of the Dead is quiet"}

:::step{#41-second-mayor-lychfield kind=story priority=optional est=25m at="Lychfield Graveyard" grants="The story continues, and good farming" affects="42-second-prison-robe" ifSkipped="The run stops here"}
### Optional: cross Lychfield again
1. Collect Nostro's four pieces: cottage, grave of **Yaggath Sonnog**, pond, crypt coffin.
2. Use his skeleton in the west crypt.
3. Farm the skeletons on the **Old Graveyard Path** until you can buy Physical Shield 2 and Slow Time 2.
4. Hold the **Circle of the Dead**, moving round its edge.

Done when: the way to the Underground Chamber is open.
:::
