---
id: 22-chapter-13
title: "Chapter 13"
spoilerTitle: "Chapter 13"
summary: "Hold a valley from three sides. After this map the first children can be found."
est: 65m
deathRisk: high
repeat: [lunatic, lunatic-plus]
---

You start in the middle of a valley with undead in front, behind and on the cliffs above. Clear the south first, then block the way in. Two people join: one on turn 1 and one after the win.

::area[Chapter 13, preparations]{ends="the battle starts"}

::::step{#22-chapter-13-prep at="Preparations" kind=prep priority=required est=6m learn="hb:05-lunatic#reinforcements"}
### Pick twelve for Chapter 13
You need **three sturdy pairs** to block three forts, one more for the north, and a healer. The map is full of **archers**, so fliers never lead here.

:::variant{when="pass:lunatic"}
1. **Team:** Robin + Chrom, Frederick + Sumia, Cordelia + Lon'qu with **Lon'qu leading**, Tharja + Gaius, Lissa, Maribelle, Olivia and one sturdy unit such as Kellam.
2. **Buy at Port Ferox:** Master Seals (2,500) for Sumia, Cordelia and Tharja if they are level 10 or more, and a **Rescue** staff or two.
:::
:::variant{when="pass:lunatic-plus"}
1. On the world map, **X** → **Support**: view every new talk.
2. **Couples who need this map:** Lissa + Vaike, Miriel + Stahl, Maribelle + Frederick. With them Robin + Chrom, Sully + Kellam and Panne + Ricken. If both Lissa and Maribelle are fliers by now, take **Cordelia + Libra** instead of Panne + Ricken: he's your healer.
:::
:::variant{when="pass:lunatic-plus & !mod:rebalanced-awakening"}
3. **Robin** as a Dark Flier falls to one or two arrows. Let **Chrom** lead until the archers near you are dead.
:::

Speed Tonics for anyone close to **20 Speed**, Defense Tonics for the pairs on the forts. Save in slot 1.

Done when: four pairs are fit to stand in front.
::::

::::step{#22-chapter-13-inherit at="Last thing before Fight" kind=prep priority=required est=4m when="pass:lunatic-plus" learn="hb:10-children#what-they-inherit,hb:10-children#which-skill-to-pass-on" missable="What Robin hands on to Chrom's daughter is fixed when Chapter 13 ends. It can't be changed afterwards"}
### Put Robin's gift last in the skill list
Chrom's daughter, :spoiler[Lucina], joins right after this map. She gets the **last skill in Robin's equipped list**. Chrom's own gift is always the same, so leave him alone.

:::variant{when="!mod:rebalanced-awakening"}
1. Open **Robin's skills** in the preparations. Fill **all five** places, so nothing learned during the battle can slip in behind.
2. Take [Galeforce](db:skills/skill-galeforce) **out**, then equip it **again**. It now stands at the bottom.
3. **Not learned yet?** One or two levels short: go back to EXPonential Growth now. Further away: put **Rally Movement** last (Dark Flier 5), or **Solidarity** (Tactician 10). :spoiler[Lucina] can learn Galeforce herself later.
:::
:::variant{when="mod:rebalanced-awakening"}
1. Open **Robin's skills** in the preparations. Fill **all five** places if she has that many, so nothing learned during the battle can slip in behind.
2. Take [Ignis](db:skills/skill-ignis) **out**, then equip it **again**. It now stands at the bottom.
3. **Not learned yet?** It comes at Grandmaster 5. If that's too far, put **Solidarity** last (Tactician 10).
:::

4. A third of Robin's and Chrom's stats counts for her too. Use stat boosters meant for them now.
5. Save in **slot 1**, and a copy in **slot 2**.
6. The list can't be changed during the battle, so a skill she learns there comes too late.

Done when: the right skill is at the bottom of Robin's list and the game is saved.
::::

::::step{#22-chapter-13-items at="Turns 2–12" kind=collect priority=recommended est=4m learn="hb:11-money-and-forging#who-gets-the-rare-items" missable="The map ends the moment the leader falls. Drops not taken by then are lost" ifSkipped="A Longbow, two silver weapons and a Skill booster less"}
### Take four drops before the leader falls
- **Archer** on the cliffs in the **northwest**: [Longbow](db:items/item-longbow).
- **Sniper** on the cliffs in the **east**: [Silver Bow](db:items/item-silver-bow).
- **Warrior** in the valley, just south of the bridge: [Silver Axe](db:items/item-silver-axe).
- The **leader** himself: [Secret Book](db:items/item-secret-book), for Chrom.

The Warrior comes at you on turn 2. The other two stay on their cliffs until **turn 7**, then come down. So don't end the map before that.

Sparkling tiles: the valley floor just below the **east half of the bridge**, and the cliffs in the **east**, beside the Sniper.

:::variant{when="pass:lunatic"}
In this run the drops are nice to have. If the leader is an easy target earlier and your team is hurt, take the win.
:::

Done when: the first three are yours and only the leader and stragglers are left.
::::

:::::step{#22-chapter-13-clear at="Turns 1–12" kind=boss priority=required est=50m learn="hb:16-dangerous-weapons#skills-that-hit-back,hb:05-lunatic#reinforcements" risk="Reinforcements arrive on five turns in a row, on forts behind and beside you. Archers on the cliffs shoot three tiles into the valley"}
### Defeat the Risen Chief
The map ends when the **Risen Chief** falls. He stands on the **bridge** at the top of the valley and never moves. You lose if Chrom or Robin falls. Map facts: [Chapter 13](db:maps/map-chapter-13).

- **The valley:** you start in its middle. North of you it narrows to **two tiles**. In the south it opens onto a plain with **three forts in a row**. From that plain one-tile paths lead up to the cliffs in the **southwest** and **southeast**.
- [Henry](db:units/unit-henry) appears among your units on turn 1. He's a mage with dark tomes and yours to command. Pair him with someone sturdy. If everyone is in a pair, **Separate** your healer and let him ride there instead.
- :spoiler[[Lucina](db:units/unit-lucina)] joins after the win.

::::threats
:::variant{when="!mod:rebalanced-awakening"}
- **Turn 1:** two Fighters, two Myrmidons and two Archers charge from the south. Five more come down from the north on **turn 2**.
- **Myrmidons** (41 HP) hit for 28 and double anyone under **20 Speed**. **Fighters** (49 HP) hit for 38. **Warriors** (61 HP) hit for 45 to 49.
- **All arrivals act at once, in the enemy phase:**
  - **Turn 3:** two Myrmidons and a Fighter on the three southern forts.
  - **Turn 4:** one enemy on the west cliffs, one on the east.
  - **Turn 5:** three **Warriors** on the southern forts, two **Snipers** with Longbows on the cliffs.
  - **Turn 6:** the two on the cliffs and the southern three again.
  - **Turn 7:** four on the cliffs, three Warriors in the south, and everyone who has waited so far charges.
- **The Chief** (67 HP, 17 Defence, 9 Resistance) throws his axe for 43 at one or two tiles. He has **Counter**: damage from the next tile comes back in full.
:::
:::variant{when="mod:rebalanced-awakening"}
- **Turn 1:** two Fighters, two Myrmidons and two Archers charge from the south. Five more come down from the north on **turn 2**.
- **Myrmidons** (38 HP) hit for about 27 and double anyone under **16 Speed**. **Fighters** (41 HP) hit for 38.
- **Arrivals come at the start of your turn:**
  - **Turn 3:** two Myrmidons and a Fighter on the three southern forts.
  - **Turns 4 and 6:** one enemy on the west cliffs, one on the east.
  - **Turn 5:** three **Warriors** on the southern forts.
  - **Turn 7:** four on the cliffs, the three of turn 3 again, and most who have waited so far charge.
- **The bridge is guarded:** five **Snipers** with Longbows and two **Sorcerers** with Nosferatu, who heal themselves with every hit. Two of the Snipers stand on the bridge and never leave it.
- **The Chief** (52 HP) hits at one or two tiles. His axe **Hauteclere** gives him 5 more Defence and Resistance, and **Sol** heals him.
:::
- Archers and Snipers on the cliffs shoot at **two or three tiles**, over the edge.
::::

::::plan
1. **Turns 1 and 2:** turn **south** with everything and kill the six. One sturdy pair stays behind in the northern narrows.
2. **End of turn 3:** put a sturdy pair **on each of the three southern forts** and leave them there until turn 8. That should keep every arrival in the south away. Missing one? Then that fort's enemy attacks from behind: nobody frail near it.
3. **North:** one pair, better two side by side, plug the two-tile narrows. Mages and bows shoot past them.
4. **Healers and weak units** stand in the **middle** of the valley floor, four or more tiles from either cliff.
5. Enemies from the cliffs come through the one-tile paths in the southwest and southeast. Kill them as they step out.
6. **After turn 7** hold for a turn or two until the charge has broken. Heal, and collect the drops.

:::variant{when="!mod:rebalanced-awakening"}
7. **The Chief:** stand on the valley floor **straight below him**, two tiles away, and use tomes. He throws back, so attack from full health. With a **Longbow** from three tiles he can't answer at all. Never hit him from the next tile with anyone who couldn't survive their own damage.
:::
:::variant{when="mod:rebalanced-awakening"}
7. **The bridge guards:** draw them out one or two at a time. Step into their reach with one sturdy pair, then kill what followed. **Next to a Sniper** you're safe from that Sniper. Sorcerers die in one turn or not at all.
8. **The Chief:** go up the cliff path and take the Sniper at that end of the bridge first. Then three or four strong hits on him in one turn.
:::
:::variant{when="pass:lunatic-plus"}
**Pass** runs through the narrows and the paths. Keep healers paired. Check the first six for **Luna+** before you turn south.
:::
:::variant{when="pass:lunatic & !mod:rebalanced-awakening"}
**Short way:** the Chief can fall in the first turns. A flying pair reaches a spot two tiles from him, **Olivia** dances for them, and two rounds of strong magic do it. Only try it if the forecast adds up to 67.
:::
::::

Done when: the Chief is beaten and everyone, Henry included, is alive. Save in slot 1.
:::::

::area[After Chapter 13]{ends="you enter the next map"}

::::step{#22-chapter-13-after at="World map" kind=prep priority=recommended est=3m learn="hb:10-children#when-they-appear"}
### Shop and look around after Chapter 13
Look at the new unit: [Lucina](db:units/unit-lucina) comes as a Lord at level 10 and can use a [Master Seal](db:items/item-master-seal) at once.

:::variant{when="!mod:rebalanced-awakening"}
1. This chapter's place, **Carrion Isle**, now sells [Nosferatu](db:items/item-nosferatu) (980 gold). It heals its user by half the damage dealt. Two for every Dark Mage or Sorcerer who fights.
:::
:::variant{when="mod:rebalanced-awakening"}
1. This chapter's place, **Carrion Isle**, now sells [Physic](db:items/item-physic). It heals from far away. One for a healer with staff rank D.
:::

:::variant{when="pass:lunatic-plus"}
2. View every new support talk. Side maps of married couples now appear on the world map.
3. Give :spoiler[Lucina] the **All Stats +2** book.
:::
:::variant{when="pass:lunatic"}
2. Side maps on the world map can stay closed in this run.
:::

Done when: the healing is bought and you've saved in slot 1.
::::
