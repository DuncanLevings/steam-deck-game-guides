---
id: 28-paralogue-14
title: "Paralogue 14: Laurent"
spoilerTitle: "Paralogue 14"
summary: "Miriel's son waits in a desert village. Only Chrom or Miriel can bring him out."
est: 60m
deathRisk: high
repeat: [lunatic-plus]
---

A desert map with one village that matters on turn 1. Miriel's son is one of three children you can lose even though you win.

::area[Paralogue 14, preparations]{ends="the battle starts"}

:::step{#28-paralogue-14-parents at="On the world map, then in the preparations" kind=prep priority=required est=5m learn="hb:10-children#which-skill-to-pass-on" missable="Both inherited skills are fixed for good when you press Fight on this map"}
### Set the skills Miriel and Stahl pass on
1. View all new talks. The map only appears after the **S** talk of Miriel and Stahl.
2. Take each parent's skill below out of the list and equip it again, so it's **last**.
   - **Miriel:** [Tomefaire](db:skills/skill-tomefaire) (Sage 15). Not learned yet: **Rally Magic** (Sage 5).
   - **Stahl:** [Luna](db:skills/skill-luna) (Great Knight 5). Not learned yet: **Outdoor Fighter** (Cavalier 10).
3. Don't pass on Miriel's **Magic +2** or **Focus** if you have a choice. He brings both himself.
4. He can learn Tomefaire himself as a Sage, so don't wait for it.
5. Save in **slot 1** and copy to **slot 2**.

Done when: each parent's skill is last and both slots are saved.
:::

::area[Paralogue 14, the battle]{ends="the enemy leader falls"}

:::step{#28-paralogue-14-laurent at="Turn 1" kind=recruit priority=required est=4m missable="Lost for good if neither Chrom nor Miriel visits the south-west village before the leader falls, or if the village is destroyed" risk="He joins as a level 10 Mage on the west side, where axe fighters arrive within a turn or two"}
### Fetch :spoiler[Laurent] from the south-west village
The village is **just west of your start**, a little above your lower row.

1. In the preparations, put **Miriel** on the **left tile of your lower row**. From there she reaches the village in one move. Sand doesn't slow mages.
2. **Turn 1:** Miriel ends her move on the village. Choose **Visit**. Chrom can do it too, but the sand slows him, so not on turn 1. Anyone else only hears a talk, and the village stays open.
3. [Laurent](db:units/unit-laurent) appears on the spot and is yours. Pair him up behind someone right away.

Done when: Laurent is in your army.
:::

::::step{#28-paralogue-14-items at="Turns 2–14" kind=collect priority=recommended est=18m missable="Everything here is lost when the leader falls. One destroyed village ends the chain" ifSkipped="You lose the gifts of the villages. No character depends on them" verify="It is unclear whether any village beyond the north-east one can be visited. The map's files show nothing that opens the others, and written sources don't mention it. To be confirmed while playing" verifyWhen="mod:rebalanced-awakening"}
### Visit the villages in the right order
**North-east village:** a Strength Tonic. Five bandits run for it from turn 1. If one of them ends his turn there, it's gone.

:::variant{when="!mod:rebalanced-awakening"}
Each visit opens the next place, **one turn later**. Anyone can visit.

1. **North-east village**: Strength Tonic.
2. **North-west village**, at the left edge: [Speedwing](db:items/item-speedwing), Speed +2 for good. For **Robin**, or Chrom if hers is already high.
3. **South-east village**, close to your start: [Bullion (L)](db:items/item-bullion-l).
4. **A spot in the open sand** next to the leader: [Goddess Staff](db:items/item-goddess-staff). Count from the leader: **one tile left, two tiles down**. End a move there and choose **Visit**. He can't hit that far.

**Each village visit also brings about ten new enemies**, who act at once. So finish off everyone on the map before the next visit.
:::

:::variant{when="mod:rebalanced-awakening"}
The north-west and south-east villages look closed and may stay closed. Look at them one turn after the first visit. If one has opened, visit it: a [Speedwing](db:items/item-speedwing) in the north-west, a large bullion in the south-east. If nothing changes, go on without them.
:::

Sparkling tiles: at the **bottom left of the oasis lake**, and in the sand **well north of the north-west village**.

:::threats
- Two of the five bandits start in the **east**, about twelve tiles from the north-east village. The other three have farther to go.
- Two **Falcon Knights** stand beside the north-east village and two beside the north-west one. They wake when you come into reach.
:::

:::plan
1. **Turn 1:** a strong flying pair heads for the **eastern** two. Kill them by turn 3.
2. Kill the two Falcon Knights there with bows and blades. Then wait on or beside the north-east village for the other three, who come from the west and the lake.
3. A pair that stands **on** a village tile keeps bandits out. You can stand there without visiting.
4. Before each later visit, send a strong flying pair to the **next** village. The newcomers run for it.
:::

Done when: every village that opens has been visited, and you have whatever they gave you.
::::

:::::step{#28-paralogue-14-clear at="Turns 1–16" kind=boss priority=required est=33m learn="hb:16-dangerous-weapons#effective-weapons" risk="Winged riders cross the sand freely and go for mages and healers. Berserkers hit harder than anyone so far"}
### Clear Paralogue 14
Defeat **Nombry**, the leader at the **top edge in the middle**. He never moves, and the map ends at once. It's lost if Chrom or Robin falls.

- **13 places.** Pairs that need the points: **Cordelia + Libra**, **Sumia + Gaius**, **Tharja + Henry**, **Cherche + Virion**. Add Chrom, Robin, **Miriel + Stahl** and Lissa.
- You start on the **southern edge**. Sand slows soldiers, riders and armour. **Mages and fliers** move freely, and so does everyone on the grass around the lake.
- Pack bows for the winged riders.
- He drops a **Master Seal**. Use it on the next parent who still needs one.

::::threats
- **Turn 1:** the bandits run for the village. Three winged riders from the west and three from the east come at you, with Mages, Fighters and Warriors.
- A group around the lake and four Falcon Knights in the upper corners wait until you're in reach.

:::variant{when="!mod:rebalanced-awakening"}
- The visit to the **south-east village** sends that group at you too.
- **After the north-east village:** five bandits from the west edge, six more beside the leader. **After the north-west one:** five bandits from the north-east edge, and five winged riders from the **south edge, below your start**. **After the south-east one:** five axe fighters from the west edge, five Falcon Knights from the east edge.
- Berserkers have 69 HP and hit for 57 with an axe. Warriors shoot too.
- Falcon Knights have 31 Speed and 25 Resistance: use blades and bows on them.
- **Nombry:** 70 HP, 19 Defence, 11 Resistance, axe and bow. **Counter** returns damage from the next tile.
:::
:::variant{when="mod:rebalanced-awakening"}
- Berserkers have 50 HP and 20 Speed. Falcon Knights have 21 Resistance: use blades and bows on them.
- **Nombry:** 55 HP, 19 Defence, 9 Resistance, axe and bow. **Counter** returns damage from the next tile.
:::
::::

::::plan
1. After the first village, stay together on the **southern plain**. Tough pairs in front, bows behind them.
2. Kill the winged riders as they land, then the slower fighters. The sand brings them in one by one.
3. Go up to the **grass around the lake**, away from the map edges. Draw out the group there with one tough pair.

:::variant{when="!mod:rebalanced-awakening"}
4. Make this grass your base for the village visits. A flier visits and comes back, or a healer brings them back with **Rescue**.
5. Before the visit in the north-west, bring everyone up from the southern edge.
6. Clear the board, get the staff, then go for the leader.
:::
:::variant{when="mod:rebalanced-awakening"}
4. When the first wave and the lake group are dead, go for the leader.
:::

**Nombry:** tomes from two tiles, never blades from the next tile. He answers with his bow, so each attacker needs the health for one shot.
::::

Map facts: [Paralogue 14](db:maps/map-paralogue-14).

Done when: Nombry is beaten, Laurent is yours and nobody is lost. Save in slot 1, then view the new support talks.
:::::
