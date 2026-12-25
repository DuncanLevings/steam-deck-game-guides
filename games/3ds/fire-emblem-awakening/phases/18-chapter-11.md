---
id: 18-chapter-11
title: "Chapter 11: Gangrel"
spoilerTitle: "Chapter 11"
summary: "The last map before Chrom marries. Settle it before you start."
est: 80m
deathRisk: high
repeat: [lunatic, lunatic-plus]
---

The big battle that ends the first part of the story. Hold the north against six turns of reinforcements, then go south for the leader. After it Chrom marries, whether you planned it or not.

::area[Chapter 11, preparations]{ends="the battle starts"}

::::step{#18-chapter-11-wedding at="World map, before anything else" kind=prep priority=required est=6m when="pass:lunatic-plus" learn="hb:09-supports#chrom,hb:09-supports#one-marriage-each" missable="The last chance is before you press Fight in Chapter 11. When the map ends, a single Chrom marries whoever has the highest viewed rank with him"}
### Marry Chrom and Robin
1. Save a copy in **slot 2**.
2. On the world map press **X** → **Support** → **Robin**. View every talk with **Chrom**, up to **S**. A talk that is ready but not viewed doesn't count.
3. **S isn't there yet?** They need 22 points in all. Fill the last ones:
   - Pair them and use a [Seed of Trust](db:items/item-seed-of-trust), if you own one.
   - **Listen In** at the Barracks. Some talks there give a couple a point.
   - Look in **Support** again after each one.

:::variant{when="!mod:rebalanced-awakening"}
The [renown gift](hb:12-renown-and-barracks#renown-rewards) at 210 is a Seed of Trust. You have that much already.
:::

4. **Don't** view Chrom's talks with Sumia, Sully or Maribelle.

If you have to start without S, make sure Robin's viewed rank with him is **higher than any other free woman's**. Then the game picks her at the end of the map. If it picks someone else, load slot 2: the plans for both of Robin's children build on this marriage.

Done when: Chrom's Support list shows **S** with Robin.
::::

::::step{#18-chapter-11-prep at="Preparations" kind=prep priority=required est=7m learn="hb:11-money-and-forging#tonics"}
### Pick thirteen for Chapter 11
A dancer joins on turn 1 as a fourteenth unit.

:::variant{when="pass:lunatic"}
1. **Team:** Robin + Chrom, Frederick + Sumia, Cordelia + Lon'qu, Tharja + Gaius, Lissa and Maribelle. Fill up with anyone who rides behind a fighter.
:::
:::variant{when="pass:lunatic-plus"}
1. View every new talk first.
2. **Couples who need this map:** Lissa + Vaike, Miriel + Stahl, Maribelle + Frederick. With them Robin + Chrom, Sully + Kellam and Sumia + Gaius. **Lon'qu** comes alone, for the dancer.
:::

3. **Gaius** opens the two chests. A flier or rider carries him.
4. Bring a **Rescue** staff, tomes and thrown weapons.
5. Tonics for the front pairs: Speed (150 gold, Border Sands) and Defense (150 gold, the Longfort).
6. Save in slot 1.

Done when: thirteen are chosen, with Gaius and one Rescue staff among them.
::::

::area[Chapter 11, the battle]{ends="the battle is won"}

::::step{#18-chapter-11-olivia at="Turn 1" kind=recruit priority=required est=3m learn="hb:06-pair-up#pairing-and-switching" missable="Olivia is lost for good if she falls. She has about 20 HP, and one hit can be enough" risk="Fliers reach your start area in the first two turns, and reinforcements arrive in the northwest on turns 4 to 8"}
### Take Olivia under protection
[Olivia](db:units/unit-olivia) walks on in the middle of your team and is yours from turn 1. Her **Dance** gives one neighbour who has already acted another turn.

1. Move a sturdy unit next to her and **Pair Up**, with the sturdy unit in front.
2. To dance, separate or switch on your turn, dance, then have a unit that hasn't acted pair with her again. Never leave her alone at the end of a turn.

:::variant{when="pass:lunatic-plus"}
Use **Lon'qu**: he's her husband in this guide, and every fight they share counts. Her child needs her alive.
:::
:::variant{when="pass:lunatic"}
Dance for **Robin**. That's worth more than any other attack.
:::

Done when: Olivia is paired and stays so until the last fight.
::::

:::::step{#18-chapter-11-items at="Turns 4–12" kind=collect priority=recommended est=14m learn="hb:11-money-and-forging#who-gets-the-rare-items" missable="A thief reaches the west chest around turn 4 and carries its Bullion off the east side about four turns later. Everything else closes when the map ends" ifSkipped="A Master Seal, a Speedwing, stat boosters and gold less"}
### Collect the seal, the boosters and two chests
**Chests** (Gaius opens them):

- **West**, on the open ground near the southwest mountains: [Bullion (L)](db:items/item-bullion-l).
- **South centre**, just west of a small wood: [Goddess Icon](db:items/item-goddess-icon). For Robin.

**Drops:**

- The **Hero** in the west: [Master Seal](db:items/item-master-seal).
- The **Sage** in the east: [Spirit Dust](db:items/item-spirit-dust). For Robin.
- Two arrivals in the **northwest corner**: [Armorslayer](db:items/item-armorslayer) (Mercenary) and [Speedwing](db:items/item-speedwing) (Hero). The Speedwing is for Robin or Chrom.
- The enemy leader: [Levin Sword](db:items/item-levin-sword) and [Dragonstone](db:items/item-dragonstone).

Sparkling tiles: the woods at the **east edge**, a third of the way down, and the **fort in the middle of the west half**.

:::variant{when="mod:rebalanced-awakening"}
**The map ends when the leader falls.** Take both chests and all other drops first. The western Hero also drops a Steel Sword.
:::

::::plan
1. The western and eastern groups come to you by themselves. You don't need to fetch their loot.
2. **West chest:** racing the thief means fighting the whole western group in the open. Let him take it. When that group has died at your line, send the flier with Gaius southwest and hit the thief with a thrown weapon on his way back **east**. He has about 30 HP.
3. If enemies stand in the way, let him go. It's only gold.
4. **South chest:** it's within reach of the leader's squad. After the last reinforcements, fly Gaius there, open it, and pull him back with **Rescue in the same turn**. The healer stands six or more tiles north of the chest. Nobody is in reach when the enemy moves, so the squad stays asleep.
5. Without Rescue, open it after the squad is beaten, with one enemy still alive.
::::

Done when: both chests are empty and the six drops are yours, or the thief is gone.
:::::

:::::step{#18-chapter-11-clear at="Turns 1–15" kind=boss priority=required est=50m learn="hb:05-lunatic#reinforcements,hb:16-dangerous-weapons#long-range-magic" risk="Fresh groups arrive nearly every turn from 3 to 8, on forts in the northwest, west and east. The leader hits twice with magic"}
### Defeat Gangrel and win Chapter 11
Your team starts in the **north, right of the middle**. **Gangrel** waits in the far south with six others. You lose if Chrom or Robin falls. Map facts: [Chapter 11](db:maps/map-chapter-11).

:::variant{when="!mod:rebalanced-awakening"}
**Goal:** defeat every enemy. Gangrel's fall doesn't end the map.
:::
:::variant{when="mod:rebalanced-awakening"}
**Goal:** defeat Gangrel. The map ends at once, so he comes last.
:::

- A river cuts off the **northwest corner**. One **bridge** crosses it about five tiles west of your start, a second leads out of it to the **south**.
- For the end you want someone with a strong blade and high Resistance, or 45 HP and more.
- Leave the south alone until the reinforcements stop.

::::threats
:::variant{when="!mod:rebalanced-awakening"}
- **Turn 1:** four Wyvern Riders fly in from the south. They hit for 34 to 36 and have 1 Resistance.
- **All arrivals act at once, in the enemy phase:**
  - **Turn 3:** two Fighters and a Mercenary in the west, two Mages in the east.
  - **Turn 4:** a Fighter, a Mercenary and a **Hero** in the northwest corner. The waiting groups in the west and east charge too.
  - **Turn 5:** two Wyvern Riders in the south.
  - **Turn 6:** the five of turn 3 again.
  - **Turn 7:** three more in the northwest corner, two Wyvern Riders in the south.
  - **Turn 8:** the five of turn 3 a last time.
- **Heroes** (54 HP) hit for 35 and double anyone under **21 Speed**. Mercenaries do it under 14. Mages hit for 27, one kind hurts fliers.
- **Gangrel** (49 HP, 11 Defence, 16 Resistance) hits for 29 with **magic** at one or two tiles and doubles anyone under **25 Speed**. He waits, but step into the reach of anyone in his squad and all seven come.
:::
:::variant{when="mod:rebalanced-awakening"}
- **Turn 1:** six Wyvern Riders fly in from the south. They have 33 HP and 1 Resistance.
- A Mercenary, two Fighters and two Mages already stand in the **northwest corner**. They charge on **turn 5**, with the groups in the west and east.
- **Arrivals come at the start of your turn:**
  - **Turn 3:** two Fighters and a Mercenary in the west, two Mages in the east.
  - **Turn 5:** a Fighter, a Mercenary and a **Hero** in the northwest corner.
  - **Turns 6 and 9:** two Mercenaries beside Gangrel.
  - **Turn 7:** a Fighter in the west, two Mages in the east.
  - **Turn 8:** three more in the northwest corner.
- **Heroes** have 43 HP. The one in the west has **Sol**, which often heals him when he hits.
- **Gangrel** (45 HP, 9 Defence, 20 Resistance) uses **magic** at one or two tiles and doubles anyone under **20 Speed**. Step into his reach and he comes. A counter-attack can kill him and end the map early.
:::
::::

::::plan
1. **Turns 1 and 2:** stay in the start area. Kill the Wyvern Riders with tomes and bows as they arrive.
2. **By the end of turn 3:** one sturdy pair at the **east end of the bridge**, facing the northwest corner. One pair faces south, one east. Everyone else stands between them. Nobody frail goes near the northwest corner. Some may take the southern bridge and come from the west.
3. **Turns 4 to 8:** hold. Mages kill Fighters and Mercenaries, blades kill Mages. The Hero with the Speedwing comes over the bridge: two strong units on him, in one turn.
4. Between waves heal everyone to full. Rotate the front pairs.
5. **After the last wave:** take the south chest as described above.
6. **The squad:** one sturdy pair ends its turn just inside the reach of the nearest one, then steps back towards your line. They follow. Kill them there.
7. **Gangrel:** hit him with **swords, lances or axes**, his Resistance is high. Don't stand Chrom or Robin where he hits twice. **Tharja** next to him makes him much easier to hit. Finish him in one turn.

:::variant{when="pass:lunatic-plus"}
8. Enemies with **Pass** walk through the line. Keep Olivia and the healers paired, not just behind someone.
:::
:::variant{when="mod:rebalanced-awakening"}
**Until the chests are open** nobody who could kill Gangrel by striking back stays in his reach. Two more Mercenaries appear beside him on turn 9, so wait for them first.
:::
::::

After the map come scenes, a wedding and a jump of two years.

Done when: the battle is won and everyone is alive. Save in slot 1.
:::::
