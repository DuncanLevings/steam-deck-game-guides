---
id: 25-paralogue-8
title: "Paralogue 8: Kjelle"
spoilerTitle: "Paralogue 8"
summary: "Sully's daughter, locked in a hall while enemies pour from the stairs."
est: 60m
deathRisk: medium
repeat: [lunatic-plus]
---

Win a duelling hall room by room. Until turn 6 new enemies keep coming from stairs on both sides, and the girl you came for is locked in at the far end.

::area[Paralogue 8, preparations]{ends="the battle starts"}

::::step{#25-paralogue-8-parents at="On the world map, then in the preparations" kind=prep priority=required est=5m learn="hb:10-children#which-skill-to-pass-on" missable="Both inherited skills are fixed for good when you press Fight on this map"}
### Set the skills Sully and Kellam pass on
1. View all new talks. The map only appears after the **S** talk of Sully and Kellam.
2. For each parent, take the skill below out of the list and equip it again, so it's **last**.
   - **Sully:** [Luna](db:skills/skill-luna) (Great Knight 5). Not learned yet: **Outdoor Fighter** (Cavalier 10).
   - **Kellam:** [Pavise](db:skills/skill-pavise) (General 15). Not learned yet: **Rally Defense** (General 5), or Outdoor Fighter if he has been a Cavalier.
3. Don't pass on Kellam's **Defense +2** or **Indoor Fighter**. She brings both herself. Nothing else learned? Then leave his list as it is.
4. Save in **slot 1** and copy to **slot 2**.

She can learn Luna and Pavise herself later, so there's no need to wait for a missing one.

Done when: each parent's skill is last and both slots are saved.
::::

::area[Paralogue 8, the battle]{ends="the last enemy falls"}

::::step{#25-paralogue-8-kjelle at="Turns 2–3" kind=recruit priority=required est=10m missable="If she falls on this map, she is gone for good" risk="Two archers in the locked hall hunt her from turn 1, and more join them later. She holds out for about three turns"}
### Recruit :spoiler[Kjelle]
[Kjelle](db:units/unit-kjelle) is a Knight. She stands in the **locked hall at the top**, a little right of the door. **Chrom or Sully** talks to her.

1. Bring a healer with a full [Rescue](db:items/item-rescue) staff and **16 Magic** or more. The staff works through walls. **Libra** can cast it: he joined with staves and about 16 Magic. It reaches half the healer's Magic in tiles.
2. **Turn 1:** stay outside and take the first charge.
3. **Turn 2 if you can, turn 3 at the latest:** a rider or flier carries the healer to the **narrow corridor in the middle**. She moves about, so check the staff's range first. From halfway up the right lane 16 Magic is enough, from its foot 18, from the tile just below it 20. On turn 2 you only get that far, so aim for **20 Magic**: a mage paired behind the healer helps.
4. **Switch** to the healer and cast Rescue on Kjelle.
5. Next turn at the latest, **Sully or Chrom** talks to her. Then pair her up behind someone.

Without Rescue: the [Door Key](db:items/item-door-key) is with a **Mercenary right of the door**, and **Gaius** opens the door without one. That way is slower.

Done when: Kjelle is in your army.
::::

::::step{#25-paralogue-8-items at="After turn 6" kind=collect priority=recommended est=10m missable="Both chests are lost when the last enemy falls" ifSkipped="You lose a Short Spear and up to 5,000 gold"}
### Open both chests
There are no chest keys here. Bring **Gaius**, or two Chest Keys you saved.

1. [Short Spear](db:items/item-short-spear): the **small room at the top left**, at its left end. You get in from the wide passage below it.
2. **Bullion (M)**: the **second room from the top on the right**, at its right end.
3. Two sparkling tiles: in the **third room from the top on the left**, and at the **left end of the second room on the right**.
4. The leader drops a [Dracoshield](db:items/item-dracoshield), Defence +2 for good. Give it to **Robin** or **Lissa**, or whoever rides along with the least Defence.

Leave **one harmless enemy** alive until both chests are open.

Done when: you have the Short Spear and the Bullion.
::::

:::::step{#25-paralogue-8-clear at="Turns 1–14" kind=boss priority=required est=35m learn="hb:05-lunatic#reinforcements" risk="Units near the side stairs are attacked by newcomers from turn 2 on"}
### Clear Paralogue 8
Defeat **every enemy**, with the reinforcements about 50. It's lost if Chrom or Robin falls.

- **13 places.** Pairs that need the points: **Maribelle + Frederick**, **Panne + Ricken**, **Cordelia + Libra**, **Sumia + Gaius**. Add Chrom, Robin, Sully, Kellam and Lissa.
- You start in the **south**, in front of the entrance. A corridor leads up the middle to the locked hall, with gaps to rooms on both sides.
- **Stairs:** four on the far left, four on the far right, and one in each upper corner of the hall. Nobody weak within **eight tiles** of them before turn 7.
- Stock up on Vulneraries and staves. This map is long.

::::threats
- **Turn 1:** twelve enemies in the south come at you: Knights, Mercenaries, Archers, Dark Mages.
- The side rooms wake when you come into reach.

:::variant{when="!mod:rebalanced-awakening"}
- **Stairs, on the enemy's turn, and they act at once.** Turn 2: four. Turn 3: seven, with a **General** and a **Sorcerer** at the top. Turn 4: four. Turn 5: ten, with two Generals and two Sorcerers.
- Knights and Mercenaries hit for 32 to 38, Archers for 31. A few Dark Mages carry **Ruin**, which often lands a critical hit.
- **Cassius**, the leader, top left corner: 67 HP, 24 Resistance. **Waste** strikes twice for 38, but misses a lot.
:::
:::variant{when="mod:rebalanced-awakening"}
- **Stairs, at the start of your own turn,** so you can hit first. Turn 3: four. Turn 4: seven, with a **General** and a **Sorcerer** at the top. Turn 5: four. Turn 6: ten, with two Generals and two Sorcerers. They carry better weapons than the enemies already here.
- A few Dark Mages carry **Ruin**, which often lands a critical hit.
- **Cassius**, the leader, top left corner: 54 HP, 23 Resistance. **Waste** strikes twice for 38, but misses a lot.
:::
::::

::::plan
1. **Turn 1:** stay on the grass. Two or three tough pairs in front, everyone else behind them. Let the twelve come.
2. **Turns 2 and 3:** get Kjelle out, then pull the healer back to the middle.
3. **Until turn 6:** your group stands in the **central corridor and just below it**. Tough pairs plug the gaps to the left and right. Fight what comes, and don't enter a side room.
4. Kill newcomers with tomes first: Knights have 4 to 6 Resistance.
5. **From turn 7** nothing new comes. Clear one side, then the other. Take the chests on the way.
6. Go into the hall from below with a strong pair in front. **Cassius:** a unit with high Resistance, or arrows. He can't move, so back off and heal between rounds.

:::variant{when="!mod:rebalanced-awakening"}
New arrivals have extra skills you can't read in advance. Count each as if it ignored half your Defence.
:::
:::variant{when="mod:rebalanced-awakening"}
Read the skills of new arrivals before you attack them.
:::
::::

Map facts: [Paralogue 8](db:maps/map-paralogue-8).

:::variant{when="!mod:rebalanced-awakening"}
**Renown:** look in the **Wireless** menu. The **Beast Killer** (400) should be open. The **Spirit Dust** (470, for Robin) follows after the next chapter.
:::

Done when: the last enemy is beaten and nobody is lost. Save in slot 1, then view the new support talks.
:::::
