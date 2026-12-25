---
id: 30-chapter-15
title: "Chapter 15"
spoilerTitle: "Chapter 15"
summary: "A harbour battle. An ally stands alone among the enemies from turn 1."
est: 65m
deathRisk: high
repeat: [lunatic, lunatic-plus]
---

You land on a beach with one way up to the harbour. A future ally stands at the far end of the town, unarmed.

::area[Chapter 15, the battle]{ends="the battle is won"}

::::step{#30-chapter-15-sayri at="Turn 1, with preparation" kind=recruit priority=required est=10m learn="hb:16-dangerous-weapons#long-range-magic" missable="If she falls, she is gone for good as a fighter" risk="Two Knights attack her from turn 1. She has no weapon"}
### Save :spoiler[Say'ri] on turn 1
[Say'ri](db:units/unit-sayri), a **Swordmaster**, stands in the **top right corner** of the map. Pull her out with **Rescue**. All other enemies ignore her until she's yours.

1. **In the preparations:** a healer with a full [Rescue](db:items/item-rescue) staff and **16 Magic** goes on the **top right starting tile**, in the gap that leads off the beach. **Libra** can cast it: he joined with staves and about 16 Magic. A mage paired behind him helps. **Chrom** goes on the tile to the left.
2. **Turn 1:** first kill the **General with the Hammer**, on the harbour street to the right of the gap. Tomes work best, then your strongest pair.
3. The healer walks **two tiles right and two up** and casts Rescue on Say'ri. Not enough Magic? Standing one tile farther right saves 2.
4. **Chrom** steps next to her and **talks**. Then pair her up behind him.
5. Somebody strong who is still alone pairs up with the healer.

:::variant{when="pass:lunatic-plus"}
A Knight with [Luna+](db:skills/skill-luna-plus) hits her for 24. Two of those bring her down **on the first enemy turn**, so don't wait.
:::

:::variant{when="pass:lunatic"}
She survives the first enemy turn, but not the second for certain. Turn 2 is the last safe chance.
:::

Done when: Say'ri is in your army and behind a strong unit.
::::

::::step{#30-chapter-15-items at="After the first rush" kind=collect priority=recommended est=10m missable="The houses close when the battle is won. Visit all four first" ifSkipped="You lose a Second Seal, an Arms Scroll, a Physic staff and 10,000 gold or less"}
### Visit the four houses
All four stand along the **top street**. Nothing can destroy them, so clear the area first. End a move at the door and choose **Visit**.

1. **First from the left:** [Second Seal](db:items/item-second-seal).
2. **Second:** [Arms Scroll](db:items/item-arms-scroll), one weapon rank up.
3. **Third:** [Physic](db:items/item-physic), healing from afar.
4. **Fourth:** [Bullion (L)](db:items/item-bullion-l).
5. Drops: the General with the Hammer leaves a **Hammer**. A Knight and a Cavalier leave steel weapons, the Dark Knight on the beach an [Arcthunder](db:items/item-arcthunder).
6. Sparkling tiles: on the **beach** just below and right of your start, and in the **left half of the harbour**, just above the harbour street.

:::variant{when="pass:lunatic-plus & !mod:rebalanced-awakening"}
The Second Seal is for **Olivia**, the scroll for **Owain**.
:::
:::variant{when="pass:lunatic-plus & mod:rebalanced-awakening"}
The Second Seal is for **Sumia**, the scroll for **Owain**.
:::

Done when: you've visited all four houses.
::::

:::::step{#30-chapter-15-clear at="Turns 1–14" kind=boss priority=required est=45m learn="hb:06-pair-up#who-to-pair" risk="On turn 1 you're attacked from the harbour and along the beach. Mages reach two tiles into your group"}
### Clear Chapter 15
**13 places**, Chrom included. The map is lost if Chrom or Robin falls.

:::variant{when="pass:lunatic"}
Bring all your pairs: Robin with Chrom, Frederick with Sumia, Cordelia with Lon'qu, Tharja with Gaius. Lissa, Maribelle, Olivia, Lucina and **Libra** fill up. He casts Rescue on turn 1.
:::

:::variant{when="!mod:rebalanced-awakening"}
**Goal:** defeat **every enemy**, 37 in all. There are no reinforcements.
:::
:::variant{when="mod:rebalanced-awakening"}
**Goal:** defeat **Farber**, the commander at the **left end of the harbour street**. The map ends at once, so visit the houses first. There are no reinforcements.
:::

- You start on the **beach in the south**. The only way up is a gap **two tiles wide**, straight north of you.
- Pack tomes and an **Armorslayer** or a **Hammer** for Knights and Generals.

:::variant{when="pass:lunatic-plus"}
Pairs that need the support points: **Panne + Ricken**, **Cordelia + Libra**, **Sumia + Gaius**, **Tharja + Henry**. Add Chrom, Robin, a second healer, Owain and your best other fighter. Libra casts the Rescue.
:::

::::threats
- **Turn 1:** riders and a mage from the harbour street, Knights and riders from the top street, and a group along the **beach from the west**: two riders, two Knights, a General and a Dark Knight. Three Mages follow it on turn 2.
- As soon as Say'ri leaves her corner, two riders and two Generals nearby start moving. The Generals can throw a spear or an axe **over the harbour wall**.
- **Turn 4:** the whole western half of the town, 13 units.

:::variant{when="!mod:rebalanced-awakening"}
- Generals have 65 HP and 28 Defence. Mages and Dark Knights hit for 30 and more at two tiles. **Rexcalibur** tears fliers apart.
- **Farber**, the leader at the left end of the harbour street, never moves: 66 HP, 24 Defence, 20 Resistance. He hits for 42 before Resistance, at one or two tiles.
:::
:::variant{when="mod:rebalanced-awakening"}
- Four **Assassins** with Pass and 25 Speed wait for someone in reach. One stands near Say'ri and can shoot over the harbour wall at your healer. The one in the west wakes on turn 4 and carries a **Zanbato**, which is deadly for riders.
- **Farber** never moves, but his **Bolting** reaches 3 to 10 tiles. He has 52 HP, 21 Defence, 18 Resistance.
- Five Sages heal the others from afar.
:::
::::

::::plan
1. **Turn 1:** rescue Say'ri as described. One tough pair **plugs the gap**, facing north.
2. A second and third tough pair face **west on the sand**. Healers and mages stand between the two fronts.
3. The sand slows the western group, so it comes in pieces. Kill the riders first, then the armour with tomes.
4. When both fronts are quiet, heal to full. Move up through the gap before turn 4 only if everyone is healthy. Otherwise let the western half come to the gap.
5. Clear the harbour street to the left, then the top street. It's open to the harbour on the left of the wall.
6. Visit the four houses.

:::variant{when="!mod:rebalanced-awakening"}
7. **Farber last:** units with high Resistance, from two tiles or with a strong blade.
:::
:::variant{when="mod:rebalanced-awakening"}
7. Kill the Sages before the armour they heal, and keep riders away from the Assassin with the Zanbato.
8. Stay more than ten tiles from **Farber** until you're ready. Then rush him in one turn with blades and bows: up close he can't use Bolting.
:::
:::variant{when="pass:lunatic-plus"}
Enemies with **Pass** ignore the plug in the gap. Never leave a healer alone right behind it.
:::
::::

Map facts: [Chapter 15](db:maps/map-chapter-15).

:::variant{when="!mod:rebalanced-awakening"}
Farber drops a **Master Seal**.
:::
:::variant{when="mod:rebalanced-awakening"}
Farber drops **Bolting**, a tome that reaches ten tiles, and [Hammerne](db:items/item-hammerne), a staff that repairs one weapon.
:::

Done when: the battle is won and nobody is lost. Save in slot 1, then view the new support talks.
:::::
