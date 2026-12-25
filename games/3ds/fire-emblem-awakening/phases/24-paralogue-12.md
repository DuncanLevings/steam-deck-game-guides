---
id: 24-paralogue-12
title: "Paralogue 12: Morgan"
spoilerTitle: "Paralogue 12"
summary: "Robin's child, two thieves, and the best stat booster in the game."
est: 60m
deathRisk: medium
repeat: [lunatic-plus]
---

A good first child map: most enemies aren't promoted yet. The child starts alone in the middle of the ruins, so the first turn counts.

::area[Paralogue 12, preparations]{ends="the battle starts"}

::::step{#24-paralogue-12-parents at="On the world map, then in the preparations" kind=prep priority=required est=6m learn="hb:10-children#setting-up-the-parents,hb:10-children#what-they-inherit" missable="The inherited skill is fixed for good when you press Fight on this map"}
### Set the skill Robin passes on
Every child gets the **last skill in the equipped list** of each parent. Chrom's gift to a son is fixed, so only Robin needs setting up.

1. View all new talks in the **Support** menu. The map only appears after the **S** talk of Robin and Chrom.
2. In Robin's skill list, take the skill below out and equip it again. That puts it **last**.

:::variant{when="!mod:rebalanced-awakening"}
3. Robin's skill: [Galeforce](db:skills/skill-galeforce) (Dark Flier 15). This child can never learn it himself.
4. Robin is a few levels short? The map waits for you. Play **EXPonential Growth** at the Outrealm Gate first. If you don't want to, use **Rally Movement** (Dark Flier 5).
:::

:::variant{when="mod:rebalanced-awakening"}
3. Robin's skill: [Ignis](db:skills/skill-ignis) (Grandmaster 5).
4. Not learned yet? Finish Grandmaster 5 first if you can. **Solidarity** is only a stopgap. The child can learn both later.
:::

5. Give Robin any stat boosters you meant for her. A third of each point reaches the child.
6. Save in **slot 1** and copy to **slot 2**. Then enter the map and check the list once more.

Done when: the skill is last in Robin's list and both slots are saved.
::::

::area[Paralogue 12, the battle]{ends="the enemy leader falls"}

::::step{#24-paralogue-12-morgan at="Turn 1" kind=recruit priority=required est=7m learn="hb:09-supports#earning-points" missable="If the child falls on this map, he is gone for good" risk="Two mages, a Myrmidon and a Swordmaster can all reach the child early. He walks into fights by himself"}
### Recruit :spoiler[Morgan]
[Morgan](db:units/unit-morgan) is a Tactician and stands on the **walkway in the centre**, four tiles right of and four tiles up from your starting group's right edge. **Chrom or Robin** talks to him.

1. In the preparations, bring a healer with a full [Rescue](db:items/item-rescue) staff. With **16 Magic** it reaches 8 tiles, enough from the **top right** starting tile. Swap the healer there. **Libra** can cast it: he joined with staves and about 16 Magic.
2. **Turn 1:** cast Rescue on Morgan before anything else.
3. Move Chrom or Robin next to him and choose **Talk**.
4. Put him behind a strong unit with **Pair Up**.

If he's alive at the end he joins even without the talk, but on his own he rarely lasts.

Done when: Morgan is in your army and safe behind someone.
::::

::::step{#24-paralogue-12-items at="Turns 1–8" kind=collect priority=recommended est=15m missable="Each thief leaves with what he took. The chests are lost when the leader falls" ifSkipped="You lose a Fortify staff, a Second Seal and 5,000 gold or less"}
### Stop two thieves and open the chests
**Gaius** opens chests without a key ([Locktouch](db:skills/skill-locktouch) must be equipped). Let **Sumia** carry him.

1. **Bullion (M)**, chest in the **south-east**, straight across the water from your start. A thief opens it on turn 1 and leaves by the **right edge** of those rooms on turn 2 or 3. Kill him on **turn 2** and he drops it.
2. [Fortify](db:items/item-fortify), chest in the **north-west room**. The second thief starts in the centre and leaves by the **left edge** of that room around turn 6. Kill him before that. This one matters most.
3. [Second Seal](db:items/item-second-seal), chest in the **north-east room**. No thief wants it. Take it after turn 7. It's for **Panne**, or for **Ricken** if she has hers.
4. Two sparkling tiles: on the **narrow walkway** just above your start, and at the **right end of the central walkway**.

:::variant{when="!mod:rebalanced-awakening"}
Two **Sages** in the south-east use [Rexcalibur](db:items/item-rexcalibur), which tears fliers apart. Fly there with a foot soldier as partner, land on the floor, **Switch**, and let the foot soldier attack.
:::

Done when: you have Fortify and the Second Seal, and the Bullion if you caught the first thief.
::::

:::::step{#24-paralogue-12-clear at="Turns 1–12" kind=boss priority=required est=32m learn="hb:05-lunatic#reinforcements" risk="Enemies appear on four stairs from turn 2 to turn 7 and hit whoever stands near"}
### Clear Paralogue 12
Defeat the **Risen Chief**, who never moves. The map ends at once, so take the chests first. It's lost if Chrom or Robin falls.

- **13 places.** Pairs that need the support points: **Miriel + Stahl**, **Panne + Ricken**, **Cordelia + Libra**, **Sumia + Gaius**. With Chrom, Robin and Lissa that leaves two.
- Four fights together fill a pair's points for one map.
- You start in the **south-west**. The leader hovers over the water at the **top, between the two northern rooms**.
- **Stairs:** in the north-west room, the north-east room, the centre and the south-east. Keep weak units at least eight tiles away until turn 7 is over.
- The win itself gives [Naga's Tear](db:items/item-nagas-tear): HP +5 and every other stat +2. Use it on **Robin**.
- The leader himself drops a [Goddess Icon](db:items/item-goddess-icon), Luck +2 for good. That's for Robin too.

::::threats
- **From turn 1:** four Wyvern Riders, two Myrmidons, two Mages just north of you, and two Sages with a Swordmaster in the south-east.
- More wake on turns 4 and 5.

:::variant{when="!mod:rebalanced-awakening"}
- **Stairs, on the enemy's turn, and they act at once.** Turn 2: a Mage in the south-east. Turn 4: Swordmaster, Myrmidon, Mage in the north and centre. Turn 5: two Wyvern Riders and a Griffon Rider. Turn 6: the same again and one more in the south-east.
- Swordmasters have 32 Speed and hit for 39 before Defence. Mages hit for about 30 before Resistance.
- **Leader:** 63 HP, 22 Defence, 8 Resistance. He hits for 45 at one or two tiles.
:::
:::variant{when="mod:rebalanced-awakening"}
- **Stairs, at the start of your own turn,** so you can hit first. Turn 3: a Mage in the south-east. Turn 5: Swordmaster, Myrmidon, Mage in the north and centre. Turn 6: two Wyvern Riders and a Griffon Rider. Turn 7: the same again and one more in the south-east. They carry better weapons than the rest.
- Swordmasters have 23 Speed and hit for about 27 before Defence.
- **Leader:** 53 HP, 21 Defence, 11 Resistance, one or two tiles.
:::
::::

::::plan
1. **Turn 1:** Morgan first. Then kill the Myrmidon and the Mages north of you, with the units that haven't moved. Keep one flying pair on the **right edge** of the start room.
2. **Turn 2:** that pair crosses the water and kills the first thief. By then the Sages and the Swordmaster have mostly left for your main group.
3. **Hold the narrow walkway** just above your start. It's three tiles wide. Two strong pairs in front, tomes and bows behind. Wyvern Riders have 1 Resistance and die to any tome.
4. **Turns 3 to 5:** a second strong flying pair goes up the **left side** to the north-west room and catches the Fortify thief on his way out.
5. After the last wave, go north together. Open what's left.
6. **Leader last:** tomes from the room beside him, or a bow. His skill helps him against lances, so don't use those.

If a Swordmaster has **Vantage+**, hit it from two tiles.
::::

Map facts: [Paralogue 12](db:maps/map-paralogue-12).

Done when: the leader is beaten, everyone lives and you have Naga's Tear and the Goddess Icon. Save in slot 1, then view the new support talks.
:::::
