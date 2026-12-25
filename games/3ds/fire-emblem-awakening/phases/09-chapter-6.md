---
id: 09-chapter-6
title: "Chapter 6"
spoilerTitle: "Chapter 6"
summary: "Protect Emmeryn at night. Your counter-attacks can kill Gaius before he joins."
est: 65m
deathRisk: high
repeat: [lunatic, lunatic-plus]
---

Assassins attack the palace, and all of them want **Emmeryn**. She has about 20 HP and can't move. Your team starts split in two, and one of the intruders can be won over.

::area[Chapter 6, preparations]{ends="the battle starts"}

::::step{#09-chapter-6-prep at="Before the battle" kind=prep priority=required est=8m learn="hb:02-basics#reading-the-enemy-range"}
### Split the team into west and east
Ten units: five start in the **western room**, five in the **eastern room**. Swap their places on the map view.

**How the palace is built:**
- **Emmeryn's room** is at the top, in the middle. It has a **double door** in the south and a **gap one tile wide** in the west wall, towards your western room.
- South of it runs an **inner hall**. South of that lies the big **great hall**, where most enemies start.
- Three passages lead from the great hall to you: a **west corridor**, a **middle passage one tile wide**, and an **east corridor**.

:::variant{when="pass:lunatic"}
1. **West:** Chrom, Robin, Kellam if you have him, Lissa and Miriel.
2. **East:** Frederick with Sumia, two more sturdy units such as Sully and Stahl, and Maribelle.
:::

:::variant{when="pass:lunatic-plus"}
1. View new talks under **Support**. Couples on this map: **Chrom and Robin**, **Lissa and Vaike**, **Sully and Kellam**.
2. **West:** Chrom, Robin, Lissa, Vaike and Miriel.
3. **East:** Sully, Kellam, Frederick, Sumia and Maribelle.
4. Read every enemy's skills. Mark who has **Pass** (walks through your line) and **Counter** (attack it from two tiles).
:::

Then for both teams:

- **Defense Tonics** from the Longfort (Chapter 3) for the front units.
- Tomes for Robin and Miriel. The Fighters have next to no Resistance.
- Save in **slot 1**.

Done when: both teams have a healer and a sturdy front unit.
::::

::area[Chapter 6, the battle]{ends="the map is won"}

:::step{#09-chapter-6-gaius at="Turns 1–3" kind=recruit priority=required est=8m learn="hb:05-lunatic#whose-death-costs-you-content" missable="Gaius joins only on this map. He is lost if he falls or if the map ends before Chrom has talked to him" risk="Gaius has under 30 HP. One counter-attack by a strong unit can kill him"}
### Chrom talks to Gaius
**Gaius** is the enemy Thief with a name, on the **far west side**. He walks towards you by himself. Card: [Gaius](db:units/unit-gaius).

1. **Turn 1:** put **Chrom** in the western room on one of the two tiles **right behind the doorway in its west wall**, inside the room. Not in the doorway: too many reach that.
2. Put the cursor on Gaius and press **A** to see his range. Keep Robin and every other strong unit **out of it**, or unequip them. They would strike back at him.
3. **Turn 2:** move Chrom next to Gaius and choose **Talk**. If Chrom can't reach him yet, wait a turn on the same tile.
4. Gaius is yours at once. Pair him behind someone sturdy, or keep him behind the line. He opens the treasure chest next.

Done when: Gaius is blue.
:::

::::step{#09-chapter-6-items at="Turns 3–10" kind=collect priority=recommended est=6m missable="Everything left on the map is gone the moment it is won" ifSkipped="Two points less Skill for Chrom"}
### Take the chest and the drops
1. **[Secret Book](db:items/item-secret-book):** the chest in the **top right corner of Emmeryn's room**. **Gaius** opens it without a key. He gets in through the one-tile gap in the room's west wall. Use the book on **Chrom**.
2. **Event tile 1:** beside Emmeryn, one tile left and one down from her.
3. **Event tile 2:** in the great hall, on the **lower tile of the third pillar** from the left. Take it when only a few enemies are left.
4. **[Wind](db:items/item-wind):** the wind mage who starts furthest **southwest** on the west side.
5. **[Iron Lance](db:items/item-iron-lance):** one of the two Cavaliers from the **southeast**.
6. **[Heal](db:items/item-heal):** the leader, **Validar**.

:::variant{when="mod:rebalanced-awakening"}
Validar also drops a [Speed Tonic](db:items/item-speed-tonic). **The map ends with him**, and he starts walking on turn 4. Open the chest and beat the wind mage and the Cavalier first.
:::

Done when: you have the Secret Book, Wind and the Iron Lance.
::::

:::::step{#09-chapter-6-clear at="Turns 1–12" kind=story priority=required est=43m learn="hb:06-pair-up#who-to-pair" risk="Two or three hits kill Emmeryn, and that loses the map"}
### Protect Emmeryn and win the map
:::variant{when="!mod:rebalanced-awakening"}
**Defeat every enemy.** Take the chest and the event tiles before the last kill.
:::

:::variant{when="mod:rebalanced-awakening"}
**Defeat Validar.** The map ends with him, so take the chest, Gaius and the drops first.
:::

- The map is lost if **Emmeryn**, Chrom or Robin falls.
- **Panne** joins on **turn 2** in the western room, at the top. Card: [Panne](db:units/unit-panne). She hits hard and fast, but isn't sturdy.
- The masked swordfighter in front of the double door is a green ally. Losing them costs nothing.
- No enemy reinforcements come.

::::threats
- Everyone except Validar moves from turn 1, and all head for Emmeryn. One Fighter is already in the inner hall.
- **Validar** comes from **turn 4**. He casts at one and two tiles and nearly fells any unit you have. His Resistance is 14, his Defence much lower.

:::variant{when="!mod:rebalanced-awakening"}
- Eight **Fighters** hit for 27, two of those with Silver Axes for 31, before your Defence. Six **Dark Mages** hit for 13 to 16, most of them heal themselves with it.
- Four **Thieves** can open the double door. They have 19 Speed and strike twice against anyone with 14 or less. They rather attack than pick the lock.
- Four **Cavaliers** arrive around turns 3 to 5, on both sides.
- Validar has 43 HP, 10 Defence and hits for 25 magic damage.
:::

:::variant{when="mod:rebalanced-awakening"}
- **Four Assassins with Pass**, on any difficulty: they walk through your line and can open the double door. A plugged passage doesn't stop them. They hit for 16 and have only 3 Defence.
- Fighters hit for 19, Dark Mages for 11 to 14, Cavaliers for 15, before your Defence.
- Validar has 34 HP, 7 Defence and hits for **30** magic damage.
:::

:::variant{when="pass:lunatic-plus"}
- **Pass** can be on anyone here and makes every plug leak. With **Luna+**, Validar does about 25 to anybody, or more.
:::
::::

::::plan
1. **Turn 1, west:** Robin attacks the lone Fighter in the **inner hall** with magic, with a partner behind: Kellam if he's in the west, otherwise Miriel. Chrom waits for Gaius.
2. **Turn 1, east:** stand side by side in the **east corridor**, with one empty row between you and its narrow part. Fewer enemies reach you there.
3. **Turn 2:** plug the **middle passage** with your sturdiest free pair. At most one blade and one mage can hit it. Put another unit on the free tile **beside the masked fighter**: then nobody can stand at the double door.
4. Keep one unit in or beside the **one-tile gap** to Emmeryn's room, to catch what slips past.
5. If a front breaks, fall back to that gap. The last line is one tile wide.
6. **Validar:** meet him with a unit that has high Resistance or full HP, and hit him with **blades, not magic**, all in one turn. Nobody ends a turn in his reach with HP below his damage.
7. Kill the wind mage and the southeastern Cavaliers on the way.

:::variant{when="mod:rebalanced-awakening"}
**Assassins first.** They have so little Defence that two blade hits kill one. Keep two units **inside** Emmeryn's room, next to her, until all four are dead.
:::

:::variant{when="pass:lunatic-plus"}
Kill enemies with **Pass** as they arrive, and keep two units next to Emmeryn.
:::
::::

Map facts: [Chapter 6](db:maps/map-chapter-6).

:::variant{when="pass:lunatic-plus & !mod:rebalanced-awakening"}
**Renown:** you should have at least 330 now. Claim the **Energy Drop** in the **Wireless** menu of the world map and use it on **Chrom**.
:::

Done when: the map is won, and Gaius and Panne are in your army. Save in **slot 1**.
:::::
