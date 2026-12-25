---
id: 35-paralogue-10
title: "Paralogue 10: Severa"
spoilerTitle: "Paralogue 10"
summary: "Someone must reach a conversation of their own before the enemy leader falls."
est: 60m
deathRisk: high
repeat: [lunatic-plus]
---

A fortress full of sellswords, and Cordelia's child runs into it alone. The child joins only through a talk with one certain enemy, so read the conditions first.

::area[Paralogue 10, preparations]{ends="the battle starts"}

::::step{#35-paralogue-10-parents at="Preparations" kind=prep priority=required est=6m learn="hb:10-children#setting-up-the-parents" missable="Both skills are fixed for good when you press Fight, and this map can be won only once"}
### Set Cordelia's and Libra's last skills
1. Their **S** talk must be viewed.
2. Take the skill off the parent's list, then put it back on. It moves to the last place.

:::variant{when="!mod:rebalanced-awakening"}
- **Cordelia:** [Galeforce](db:skills/skill-galeforce). Not learned yet? Rally Movement, then Relief. This child can become a Dark Flier and learn Galeforce later.
- **Libra:** [Renewal](db:skills/skill-renewal). Not learned yet? Rally Luck, then Miracle.
:::
:::variant{when="mod:rebalanced-awakening"}
- **Cordelia:** [Lancefaire](db:skills/skill-lancefaire). Not learned yet? Rally Speed, then Relief.
- **Libra:** [Renewal](db:skills/skill-renewal). Not learned yet? Rally Luck, then Miracle.
:::

3. **Two full [Rescue](db:items/item-rescue) staves** for your healer with the most Magic. A Rescue reaches half the user's Magic in tiles, so 16 Magic reach 8.
4. **Gaius** with **Locktouch** equipped opens the chests and the door. Without him, bring two Chest Keys.
5. **Team, 13 places:** Chrom is fixed. Robin and the pairs **Sumia and Gaius**, **Tharja and Henry**, **Cherche and Virion**, **Olivia and Lon'qu**. The last three: the Rescue user and two sturdy fighters.
6. Check both parents' lists once more. Save in **slot 1**, then in **slot 2**.

Done when: the right skill is last for both parents, and both slots hold the same save.
::::

::area[Paralogue 10, the battle]{ends="the enemy leader falls"}

:::::step{#35-paralogue-10-severa at="Turn 1 to the end" kind=recruit priority=required est=34m missable="Lost for good in three ways: the child dies, the enemy Holland dies, or the leader Nelson falls before the two have talked" risk="The child walks alone through a fortress where every enemy kills them in one or two hits"}
### Bring :spoiler[Severa] to Holland
:spoiler[Severa], a green **Mercenary**, starts **outside the fortress**, six tiles **east** of your last unit. **Holland** is an enemy **Villager** in the walled room in the **north-east** corner.

- **Only :spoiler[Severa] can start the talk that counts.** The child walks to Holland alone and talks by itself.
- A talk with **Chrom** or **Cordelia** is a scene. It does **not** recruit anyone.
- **Never attack Holland.** Whoever stands in his reach has no weapon equipped, so that no counter-attack kills him.
- Don't touch **Nelson**, the mage in the north-west, until the talk is done. There is no second chance at the end of the map.
- The talk wakes **every** enemy still waiting. Clear the way and take the chests first.

::::threats
- About 30 enemies wait in small groups and attack when you come into reach. Mages, thrown axes and bows also hit **over walls**.
- Right after the talk, eight more come up the stairs: four in the middle of the fortress, two beside Nelson, two in Holland's room.

:::variant{when="!mod:rebalanced-awakening"}
- They act at once. Four more climb the stairs in Nelson's and Holland's rooms on each of **enemy turns 2, 3 and 4**.
:::
:::variant{when="mod:rebalanced-awakening"}
- They appear at the start of your next turn. Four more climb the stairs in Nelson's and Holland's rooms at the start of **your turns 3, 4 and 5**. Holland has only 35 HP.
:::
::::

::::plan
1. **Turn 1:** the Rescue user walks east and pulls the child to your group.
2. The child sets off again every turn. Pull it back **each time** it gets ahead of your front line. One staff has five uses.
3. Clear the fortress as described below. Leave only Holland and Nelson.
4. Put four sturdy units **on the four stairs** in the middle of the north. That blocks them: nobody comes out of an occupied stair here.
5. Bring the Rescue user next to Holland's room and pull the child close to him. Then let it walk and talk.
6. On your next turn the new unit is yours. Walk it out or pull it out, and pair it up behind someone strong.
7. If Holland falls or the child does, press **L + R + Start** and load slot 1.
::::

Card: [Severa](db:units/unit-severa).

Done when: Holland has left the map and Severa is under your command.
:::::

:::step{#35-paralogue-10-items at="Before the talk" kind=collect priority=recommended est=6m missable="Both chests are gone when Nelson falls. After the talk there is little time for them" ifSkipped="5,000 gold or less, and a Levin Sword"}
### Open the two chests and take the Master Key
1. **Bullion (M):** in the **western half**, the second long room north of the first courtyard. You enter it from the **west** corridor, and the chest is at its far **right** end.
2. **Master Key:** dropped by a **Berserker with a Tomahawk** in the middle of the north, the left one of two.
3. **[Levin Sword](db:items/item-levin-sword):** the chest at the top left of Holland's room. The locked door is in that room's bottom left corner. Gaius or the Master Key opens it. The long way round goes through the east side.
4. Nelson drops a [Talisman](db:items/item-talisman), for Robin.
5. Sparkling tiles: in Holland's room, right of him and one row up, and outside, just right of the eastern entrance.

Done when: both chests are open.
:::

:::::step{#35-paralogue-10-clear at="Turns 1–15" kind=boss priority=required est=14m risk="Berserkers with a Hammer or Killer Axes, and Assassins nobody outruns"}
### Defeat Nelson
The map ends the moment **Nelson**, the Sage in the **north-west** room, falls. It's lost if Chrom or Robin falls. Only strike him when **Severa is yours** and both chests are open.

- You start **outside**, in the south-west. There are two entrances in the south wall: the western one right above you, and an eastern one.
- He never moves.

::::threats
:::variant{when="!mod:rebalanced-awakening"}
- **Berserkers:** 74 HP, 29 Speed, 54 to 59 damage before your Defence. Two have Killer Axes, one a Hammer that ruins armoured units.
- **Assassins:** 34 Speed, with sword and bow. **Tricksters** throw magic with Levin Swords, about 39 before your Resistance.
- **Nelson:** 55 HP, Defence 16, Resistance 24. Thoron, about 50 before your Resistance, at two tiles.
:::
:::variant{when="mod:rebalanced-awakening"}
- **Berserkers:** 55 HP, 22 Speed, still more than 40 damage before your Defence. Two have Killer Axes, one a Hammer that ruins armoured units.
- **Assassins:** 27 Speed, with sword and bow. **Tricksters** throw magic with Levin Swords.
- **Nelson:** 47 HP, Defence 14, Resistance 22. Thoron, more than 40 before your Resistance, at two tiles.
:::
::::

::::plan
1. Go through the western entrance into the **first courtyard**. Its only way north is a gap **two tiles wide**, near the right end.
2. Hold that gap to the **end of turn 5** with two pairs. Let the small groups come to you. Fight from two tiles where you can.
3. Keep everyone else out of line with the mages in the west wing.
4. Then clear the middle corridor, the west wing and the east side, one group at a time.
5. Chests, stairs and the talk, as above. Beat the last wave.
6. **Nelson:** swords, axes or lances. His Defence is low. Send someone with good Resistance and full HP.
::::

Map facts: [Paralogue 10](db:maps/map-paralogue-10).

Done when: Nelson is beaten, Severa is in your army and everyone lives. Save in slot 1. View new support talks: **Sumia and Gaius** need their S next.
:::::
