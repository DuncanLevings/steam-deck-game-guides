---
id: 031-citadel-interior
title: "Inside the citadel and four quests"
spoilerTitle: "Inside the citadel and four quests"
summary: "Open three scenes in the right order, then tidy up the south."
est: 70m
deathRisk: medium
---

Walk through the citadel yourself. If the game offers to skip the visit, decline. Don't go north to Valley Approach before the first step is done.

::area[Inside the citadel]{ends="every room of the citadel is empty"}

:::step{#031-citadel-interior-see-atlass-scene-free-est-open-irmas-cell at="Entrance and both cells" kind=recruit priority=required est=12m missable="Before Valley Approach is cleared. Otherwise Palla, Catria and Atlas walk out of the army" ifSkipped="The third sister stays behind and the others leave you"}
### See Atlas's scene and open both cells
1. Enter with **Atlas in the army**. His scene plays at the **entrance**.
2. **First cell:** talk to :spoiler[[Est](db:units/unit-est), the third sister] and say **yes**. Take the [Javelin](db:items/item-javelin) from the floor.
3. **Second cell:** talk to the prisoner :spoiler[Irma]. The act can't end without this talk. Take the Drinking Water.

Done when: Atlas's scene has played, the third sister is in the army and you've talked to the prisoner in the second cell.
:::

::::step{#031-citadel-interior-recruit-the-desert-leader-who-remains at="War room" kind=recruit priority=required est=5m ifSkipped="One strong fighter less"}
### Recruit the other desert leader
:::variant{when="!mod:lunatic"}
1. In the **war room**, talk to [Sonya](db:units/unit-sonya) and say **yes**. She's a strong mage.
2. She brings a [Steel Shield](db:items/item-steel-shield). Give it to **Valbar**.
:::
:::variant{when="mod:lunatic"}
1. In the **war room**, talk to [Deen](db:units/unit-deen) and say **yes**. He's a fast swordsman.
2. He brings a [Brave Sword](db:items/item-brave-sword) and keeps it. **Saber** may use [Mercurius](db:items/item-mercurius) from Grieth, but keep his Zweihänder: Tigerstance needs it for the next leader.
:::

Done when: the new recruit is in Celica's army.
::::

:::step{#031-citadel-interior-collect-the-citadel at="Entrance and war room" kind=collect priority=required est=10m ifSkipped="No Fugue Shield for the tavern quest, one memory prism less"}
### Collect everything in the citadel
1. **Entrance:** take the Devil Axe, a Drinking Water and a purse of silver.
2. **Entrance:** examine **Memory Prism 6**. It's only there while **Silque and Jesse** are both recruited and alive. Not there? It waits, so come back later.
3. **War room:** take the [Fugue Shield](db:items/item-fugue-shield), a [Pegasus Cheese](db:items/item-pegasus-cheese), Ram Wine, Ham, Yogurt and two Ales.
4. **Keep the Pegasus Cheese** for Celica, like the first one.
5. Read the new base conversations. Palla, Catria, Atlas, Jesse and both people who joined you here have something to say.

Done when: both rooms are empty and the prism is taken.
:::

::area[The merchant's lances]{ends="the merchant has five lances"}

::::step{#031-citadel-interior-finish-the-merchant-of-death at="War room, then the extra maps" kind=collect priority=required est=23m learn="hb:15-extra-maps#what-each-map-gives" missable="Closes when Alm clears The Last Bastion in Act 4, and at the latest when Celica reaches the roof of Duma Tower" ifSkipped="300 renown and 250 silver less"}
### Finish The Merchant of Death
**Alessio** in the war room buys **five** [Steel Lances](db:items/item-steel-lance), 50 silver each. He's only here if Celica finished his coral quest and Alm paid him in Desaix's Fortress.

**You should have three:**

1. from the Great Hall in **Zofia Castle**, where Alm left it for Celica
2. from the entrance of the **Desert Stronghold**
3. from **Alm's parcel**, in Celica's convoy since he sent it

None of your recruits brings one.

:::variant{when="!mod:lunatic"}
Hand these three over now. Then get two more:
:::
:::variant{when="mod:lunatic"}
Hand over **two** now. **Valbar keeps the third** for his Tempest Lance until the pass north of here is won. Then get two more:
:::

:::variant{when="!mod:lunatic"}
- **The fourth** comes from the next page: an **Iron Lance** lies in a shrine. In a smithy it becomes a Steel Lance for 10 and 50 silver.
- **The fifth** comes from the **Astral Temple**. A visit without a battle adds no turns.
:::
:::variant{when="mod:lunatic"}
- **Both** come from the **Astral Temple**. No Iron Lance waits on Celica's road.
:::

**Astral Temple** (world map: **Connect**, **Manage DLC**, **Play DLC**), with Celica's army:

1. Go in and break every pot in both rooms. About one pot in twenty-five holds a Steel Lance, so a full visit gives one or two.
2. **Avoid the enemies** that walk around, or beat them if your team is healthy.
3. Leave completely, enter again, and the pots are full once more.

**Still short after three visits?** Go on. Alm can send another lance from Act 4, and you may come back to this room until the deadline.

Done when: Alessio has five lances and pays 300 renown, or he has all you can spare and the rest is still to come.
::::

::area[Quests in the south]{ends="Celica turns north again"}

:::::step{#031-citadel-interior-finish-grieths-vault-sweet-treats-and-the-graveyard-quests at="Zofia Harbor, Mountain Graveyard, Mountain Village" kind=collect priority=required est=20m learn="hb:04-zero-loss#retreating" risk="The graveyard has a different group of dead each time, and some of them strike twice" ifSkipped="Three quests stay open, and the graveyard stops giving battles after this act until Act 6"}
### Finish the quests in the south
**Goal:** return the shield, then catch two grave thieves. One carries a **Red Tricorn**, the other a **Duma Carving**.

- **Zofia Harbor, tavern:** give **Lord Fugue** the Fugue Shield. You get a [Golden Apple](db:items/item-golden-apple) and 300 renown. The apple is worth one full level: give it to Palla or Catria.
- **Sweet Treats:** the tavernkeep's wife wants Flour, Butter and Honey. You have no Honey yet. **Keep one Flour and one Butter** and finish this after the temple.
- **Mountain Graveyard:** fight here until both thieves have shown up. The tricorn comes within five battles, the carving within four, counted from the day you accepted the quests.
- **No battle there?** Press **Wait** on the map beside it. The dead come back after a few turns.
- Save before each fight.

::::threats
- **The tricorn thief** stands in the far **northwest** corner, **the carving thief** in the far **northeast**. Both are Revenants and carry their item for certain.
:::variant{when="!mod:lunatic"}
- The thieves are weak: 36 HP, 5 Attack. Bonewalkers with Steel Swords hit for 19 before Defence, Entombed for 18.
:::
:::variant{when="mod:lunatic"}
- The thieves have 52 HP and hit for 40. **Entombed strike twice for 42.** Bonewalkers may carry Lightning or Brave Swords.
- Some groups drop purses of silver, a Lightning Sword or a Brave Sword.
:::
::::

::::plan
1. Stay on the south edge and let them come, like the first time here. Kill from two and three tiles away with Seraphim.
2. The thief walks at you too. Meet him with your strongest fighter at full HP.
3. If neither thief is there, win anyway. The battle counts.
:::variant{when="mod:lunatic"}
4. If the group has **Entombed**, retreat from turn 3 and wait for another one. **After two bad groups, leave these two quests for Act 6.** Nothing closes them.
:::

**When it goes wrong:** go on without the thieves. Both quests are still open in Act 6.
::::

**Then hand them in:**

1. **Mountain Village, house:** show **one** Duma Carving to the **Lumberjack**. That ends The Stolen Icon.
2. **Memories of a Father** is finished as soon as you hold the Red Tricorn. There is nobody to give it to.
:::variant{when="!mod:lunatic"}
3. **Mountain Village, smithy:** turn the plus-2 Golden Dagger into [Beloved Zofia](db:items/item-beloved-zofia) with Grieth's Gold Mark. Celica holds it from now on.

Add the turns of every graveyard battle to your count. Safe target: 3 each.
:::

Done when: the Fugue Shield is returned, and both thieves are caught or left for Act 6.
:::::
