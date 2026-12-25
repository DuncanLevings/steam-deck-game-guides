---
id: 13-chapter-8
title: "Chapter 8"
spoilerTitle: "Chapter 8"
summary: "Desert map. Gregor and Nowi start surrounded."
est: 60m
deathRisk: high
repeat: [lunatic, lunatic-plus]
---

A desert that slows riders and most foot units. Two new allies begin alone in the middle of the enemy, and your team starts far to the north. No reinforcements come.

::area[Chapter 8, preparations]{ends="the battle starts"}

::::step{#13-chapter-8-prep at="Before the battle" kind=prep priority=required est=6m learn="hb:09-supports#chrom"}
### Bring fliers for the sand
Fliers and mages cross sand freely. Riders and armour crawl, except on the **strips of plain** in the middle.

:::variant{when="pass:lunatic"}
1. Bring **Robin with Chrom**, **Sumia** with Frederick behind her, **Cordelia** with Lon'qu behind her, **Lissa**, **Maribelle**, **Gaius** and Miriel. The two who join on the map don't need a place.
:::

:::variant{when="pass:lunatic-plus"}
1. View new talks under **Support**. Chrom and Robin's **S talk** can open around now. It is their wedding: copy your file to **slot 2**, then view it.
2. Couples on this map: **Chrom and Robin**, **Sully and Kellam**, **Miriel and Stahl**, **Maribelle and Frederick**. The last three stay on the plain in the north. Chrom and Robin go south.
3. Add **Cordelia** and **Lissa**.
4. Read the enemies' skills. **Luna+** and **Hawkeye** near the two new allies mean: run, don't fight.
:::

- Put **Robin and Chrom** on the start tiles furthest **south**.
- There are no Archers here.

:::variant{when="!mod:rebalanced-awakening"}
- Two mages have **Arcwind**, triple might against fliers: one by the west village, one near the leader. Keep fliers away from them.
:::

- Save in **slot 1**.

Done when: Robin starts in the south and at least one flier is with you.
::::

::area[Chapter 8, the battle]{ends="the map is won"}

:::::step{#13-chapter-8-nowi at="Turns 1–4" kind=recruit priority=required est=12m learn="hb:06-pair-up#pairing-and-switching" missable="Gregor and Nowi are lost for good if they fall on this map" risk="Both start side by side among about eight enemies, and only you can move them"}
### Bring Gregor and Nowi to safety
**Gregor** and **Nowi** are yours from **turn 1**. They stand side by side **on the right-hand side, a little below the middle** of the map. No talk is needed. Cards: [Gregor](db:units/unit-gregor), [Nowi](db:units/unit-nowi).

- Nowi turns into a dragon but is only level 3. Don't use her as a wall.
- Gregor is a solid level 10 swordsman.
- Robin comes from the north to meet them.

::::threats
- **Myrmidons** strike twice. One stands right above Gregor, another comes from the southwest. And mages ignore the Defence that Nowi's dragonstone gives her.
- Most of the enemies nearby move on turn 1.

:::variant{when="mod:rebalanced-awakening"}
- Two mages with **Mire** hit them from turn 1, for 22 magic damage each: one **two tiles from Gregor**, down to the right, and one far to the north. Mire reaches 3 to 10 tiles. Gregor has little Resistance. The other two sit in the northwest and by the west village.
- Two extra enemies on foot start **right next to Nowi**, one on her left, one below her.
:::
::::

::::plan
1. **Turn 1:** select **Gregor** and pair him with **Nowi**. The pair is one target instead of two, and Nowi can still move.
2. Run **north** with Nowi in front. She moves 6 tiles, one more than Gregor.
3. End the turn where **X** shows the fewest enemies.
4. When you're caught, end your move, then **Switch** so that Gregor is in front. He strikes back.
5. **Robin and Chrom** go south down the strip of plain from turn 1 and kill the Cavaliers on the way.
6. When the two groups meet, Robin goes in front. The pair retreats behind her line and heals.

:::variant{when="mod:rebalanced-awakening"}
**No tile on the way north is safe from Mire on turn 1.** Pair them up and go **east** instead: the tile **three to the right of Nowi's start** is too close for the near mage and too far for the northern one. Press **X** first to see who else gets there. End with **Gregor in front**. Next turn kill that mage. Walk north only when the northeastern mage is dead too.
:::
::::

Done when: Gregor and Nowi stand behind Robin and no enemy reaches them.
:::::

::::step{#13-chapter-8-items at="Turns 3–14" kind=collect priority=recommended est=8m learn="hb:07-classes#second-seal" missable="All three villages and the drops are gone when the map is won" ifSkipped="Without the seals Robin's class change waits for a merchant"}
### Visit three villages and take the drops
No enemy destroys villages here. The only deadline is the end of the map.

1. **Northeast village:** [Rescue](db:items/item-rescue) staff. A flier gets there first.
2. **West village:** [Master Seal](db:items/item-master-seal). A Fighter and a mage beside it wait until you are near.
3. **Southeast village:** [Second Seal](db:items/item-second-seal). It's close to the leader's guards. Kill those first.
4. **[Steel Lance](db:items/item-steel-lance):** the Cavalier nearest to your start.
5. **[Killing Edge](db:items/item-killing-edge):** the Myrmidon right beside the leader.
6. **[Energy Drop](db:items/item-energy-drop):** the leader, **Chalard**. Use it on **Chrom**.
7. **Event tiles:** the right end of the plain in the very middle of the map, and the **northeast edge of the oasis** in the southwest.

:::variant{when="mod:rebalanced-awakening"}
**The map ends with Chalard.** Villages, Steel Lance and Killing Edge come first. A Swordsman also waits beside the west village.
:::

Done when: you have the staff, both seals and the two weapons.
::::

:::::step{#13-chapter-8-clear at="Turns 1–16" kind=story priority=required est=30m learn="hb:16-dangerous-weapons#long-range-magic" risk="Myrmidons strike twice at nearly everyone. Mages wear down armour"}
### Win Chapter 8
:::variant{when="!mod:rebalanced-awakening"}
**Defeat every enemy.**
:::

:::variant{when="mod:rebalanced-awakening"}
**Defeat Chalard.** Take the villages and drops first.
:::

- The map is lost if Chrom or Robin falls. Gregor and Nowi must live too.
- The leader's group in the south and the pair at the west village wait until you come into reach. Nearly all others attack at once.

::::threats
- **Chalard** never moves. He casts at one and two tiles for about 25 magic damage, and heals himself with it. His Resistance is 13, his Defence only 8.

:::variant{when="!mod:rebalanced-awakening"}
- **Myrmidons** have 19 Speed: anyone with 14 or less is struck twice. **Fighters** hit for 32 with Silver Axes. Mages hit for 17 to 21, and those with Nosferatu heal.
:::

:::variant{when="mod:rebalanced-awakening"}
- **Four mages with Mire** never move and hit from **3 to 10 tiles** away for 22 magic damage, from turn 1. They sit in the **northwest**, just south of the **northeast village**, by the **west village** and in the **east**. Each has ten shots.
- Myrmidons have 16 Speed. Fighters hit for up to 26.
- **Chalard** has Vantage and Vengeance: once below half HP he strikes first, and harder.
:::
::::

::::plan
1. **Main group:** form up on the small **plain just south of your start** and let the first wave come over the sand. The sturdy pairs stand outside, healers in the middle.
2. **Robin and Chrom** go south for Gregor and Nowi.
3. **Cordelia** waits until the Fighter and the Myrmidon in the northeast have walked to your line. Then she takes the mage there, who does little against her Resistance, and the village.
4. Heal to full. Go to the west village, then southeast.
5. Draw the leader's guards out one or two at a time. Stop a tile inside their reach and wait.
6. **Chalard:** blades, never magic. Bows and thrown weapons work too.

:::variant{when="mod:rebalanced-awakening"}
**Mire first.** On turn 1 send Cordelia to the northeastern mage and a sturdy pair to the northwestern one. They have 28 HP and fall to two blade hits. Never leave a weak unit in reach of two of them. **Chalard** has to fall within one turn: start him with your hardest hits.
:::

:::variant{when="pass:lunatic-plus"}
Against a mage with **Counter**, attack from two tiles.
:::
::::

Map facts: [Chapter 8](db:maps/map-chapter-8).

Done when: the map is won, with Gregor, Nowi and everything from the villages. Save in **slot 1**.
:::::

::area[After Chapter 8]{ends="you enter the next map"}

::::step{#13-chapter-8-seals at="World map" kind=prep priority=recommended est=4m learn="hb:07-classes#when-to-change,hb:14-who-to-raise#robin" ifSkipped="Robin falls behind in the next chapters"}
### Give Robin the right seal
Copy your file to **slot 2** first. Robin needs **level 10**. If they aren't there yet, do this as soon as they are.

:::variant{when="pass:lunatic & !mod:rebalanced-awakening"}
1. **Second Seal:** Robin becomes a **Dark Mage**. Tomes stay, swords go. The next map brings a tome that heals its user, and only Dark Mages can use it.
2. **Master Seal:** keep it. It makes Robin a **Sorcerer** at Dark Mage level 10. Chrom gets the next one.
:::

:::variant{when="pass:lunatic-plus & !mod:rebalanced-awakening"}
1. **Second Seal:** Robin becomes a **Pegasus Knight**. That is the way to **Dark Flier** and its skill Galeforce, which she'll pass on to her children.
2. She can only use lances then, and only a **Bronze Lance** at first. Buy two at the Prologue's shop. Bows do triple might to her.
3. The next map has several Archers. If Robin is your strongest fighter, make the change **after Chapter 9**.
4. **Master Seal:** keep it for Robin's next step, at Pegasus Knight level 10. Until she's a Dark Flier she has **lances only**: no tomes, no swords.
:::

:::variant{when="mod:rebalanced-awakening"}
1. You hold **three Master Seals**: two renown gifts and this chapter's. The first makes Robin a **Grandmaster** at once. Swords and tomes stay, and every stat rises.
:::

:::variant{when="pass:lunatic & mod:rebalanced-awakening"}
2. The other two Master Seals: **Chrom** at level 10, then **Cordelia** or **Sumia**.
3. **Second Seals:** keep all three. Nothing in this run needs them yet.
:::

:::variant{when="pass:lunatic-plus & mod:rebalanced-awakening"}
2. The other two Master Seals: **Sully** and **Vaike** at level 10 (Great Knight, Hero).
3. **Second Seals:** keep all three. **Ricken** and **Panne** change class later for the skills they pass on.
:::

Border Sands, this chapter's place on the map, now sells **Speed Tonics** and **Concoctions**. Buy some for the next map.

Done when: Robin has changed class, or you know at which level it happens.
::::
