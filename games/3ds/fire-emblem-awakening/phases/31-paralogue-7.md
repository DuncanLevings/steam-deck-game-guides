---
id: 31-paralogue-7
title: "Paralogue 7: Brady"
spoilerTitle: "Paralogue 7"
summary: "Maribelle's son and five villagers in a shrine, with enemies on every side."
est: 60m
deathRisk: high
repeat: [lunatic-plus]
---

You start inside a shrine, around five villagers who can't move. More than 30 promoted enemies close in on them from turn 1, and each villager who lives is worth a reward.

::area[Paralogue 7, preparations]{ends="the battle starts"}

::::step{#31-paralogue-7-parents at="On the world map, then in the preparations" kind=prep priority=required est=5m learn="hb:10-children#which-skill-to-pass-on" missable="Both inherited skills are fixed for good when you press Fight on this map"}
### Set the skills Maribelle and Frederick pass on
1. View all new talks. The map only appears after the **S** talk of Maribelle and Frederick.
2. Take each parent's skill below out of the list and equip it again, so it's **last**.

:::variant{when="!mod:rebalanced-awakening"}
3. **Maribelle:** [Galeforce](db:skills/skill-galeforce) (Dark Flier 15). A son can never learn it himself, so it's worth a wait.
4. The map stays open. If she's still far off, play the next growth phase first and come back. If you'd rather go on, use **Demoiselle** (Troubadour 10).
:::

:::variant{when="mod:rebalanced-awakening"}
3. **Maribelle:** [Dual Support+](db:skills/skill-dual-support-plus) (Valkyrie 15). Not learned yet: **Demoiselle** (Troubadour 10).
4. The map stays open, so you can also play the next growth phase first and come back.
:::

5. **Frederick:** [Luna](db:skills/skill-luna) (Great Knight 5). Not learned yet: **Outdoor Fighter**.
6. Save in **slot 1** and copy to **slot 2**.

Done when: each parent's skill is last and both slots are saved.
::::

::area[Paralogue 7, the battle]{ends="the enemy leader falls"}

:::step{#31-paralogue-7-brady at="Turn 1" kind=recruit priority=required est=3m missable="If he falls on this map, he is gone for good" risk="He is a Priest with little health and walks towards the wounded by himself"}
### Recruit :spoiler[Brady]
[Brady](db:units/unit-brady) is a Priest and stands in the **middle of your units**. **Chrom or Maribelle** talks to him.

1. In the preparations, put one of the two on a tile next to him.
2. **Turn 1:** talk first, before anything else.
3. Pair him up behind a strong unit. He can heal, but not fight.

Done when: Brady is in your army and behind someone.
:::

::::step{#31-paralogue-7-items at="Decide before turn 1" kind=collect priority=recommended est=7m missable="The number of living villagers counts at the moment the leader falls" ifSkipped="Each villager lost costs one reward, from the bottom of the list up"}
### Keep all five villagers alive
The rewards add up. Five living villagers bring all of them.

| Alive | You also get |
|---|---|
| 1 | Mend |
| 2 | [Blessed Lance](db:items/item-blessed-lance) |
| 3 | Bullion (M) |
| 4 | [Seraph Robe](db:items/item-seraph-robe), HP +5 for good |
| 5 | [Fortify](db:items/item-fortify) |

- The enemies go for the villagers. **One attacker who strikes twice usually kills one**, so keep every villager out of their reach.
- [Rescue](db:items/item-rescue) works on villagers too: pull one from the edge into the middle.
- **Before you press Fight**, look at the leader's stats and skills with **View Map**, and decide how you want to win (next step).
- If you can't protect them yet, leave through the menu and come back stronger. The map stays open.
- The **Seraph Robe** goes to **Robin**, or to your thinnest rider.
- Sparkling tiles: inside the shrine on the **right**, and in the woods **north-west** of it. They aren't worth a villager.

Done when: the leader has fallen with as many villagers alive as you wanted.
::::

:::::step{#31-paralogue-7-clear at="Turns 1–10" kind=boss priority=required est=45m learn="hb:14-who-to-raise#the-second-run" risk="Eleven Snipers shoot up to three tiles, over your front line and through doorways"}
### Clear Paralogue 7
Defeat **Xalbador**, the leader north of the shrine. The map ends at once. It's lost if Chrom or Robin falls.

- **13 places.** Pairs that need the points: **Cordelia + Libra**, **Sumia + Gaius**, **Cherche + Virion**, **Olivia + Lon'qu**. Add Chrom, Robin, **Maribelle + Frederick** and Lissa.
- **Openings of the shrine:** west (two tiles), east (two tiles), south (two tiles) and a single tile in the south-east. The north side is solid wall.
- Bring **two Rescue staves** and healing for a long fight.
- You choose between two ways to win: a **quick strike** on the leader in the first turns, or **holding the shrine**. The quick strike saves the villagers best, but gives little EXP and few support points.
- For the quick strike, one unit (with a partner, or two units one after another) must be able to take the leader from full health to zero in one turn. Check the forecast numbers in the preparations.
- He drops a **Master Seal** for the next parent who needs one.

::::threats
- **31 enemies** come from every side on turn 1. All are promoted.
- The leader, two Swordmasters and two Snipers in the north wait until **turn 3**, or until you're in reach.

:::variant{when="!mod:rebalanced-awakening"}
- **Snipers** hit for 40 before Defence with a Longbow, up to three tiles. Heroes hit for 42 to 47, Swordmasters for 40 with 34 Speed.
- **Xalbador:** 66 HP, 23 Defence, 14 Resistance, 33 Speed. He hits for 46 at one or two tiles, and **Sol** heals him.
:::
:::variant{when="mod:rebalanced-awakening"}
- Snipers shoot up to three tiles. The others carry silver weapons. Swordmasters have 25 Speed.
- **Xalbador:** 58 HP, 20 Defence, 11 Resistance, 26 Speed, one or two tiles. **Sol** heals him.
:::
::::

::::plan
**Quick strike**
1. **Turn 1:** talk to Brady. Your fastest flier takes a healer as partner and leaves by the **west opening**. Fly **north along the shrine's outer wall**, as far as you get.
2. **Switch** to the healer and cast **Rescue** on your best killer, who waits in the west opening. With **14 Magic** it reaches 7 tiles.
3. The killer walks towards the leader and attacks from **two tiles**, with a partner behind.
4. Still standing? The next one attacks: a second killer brought by a second Rescue.
5. Everyone else guards the villagers in the meantime, as below.

Which weapon: with **Pavise+** use tomes, with **Aegis+** blades. With **Counter** stay at two tiles. With **Vantage+** the killer must survive his blow first. If his skills stop both your killers, hold the shrine.

**Holding the shrine**
1. **Turn 1:** pull the villager nearest the **west opening** into the middle with Rescue.
2. Tough pairs plug **all four openings**. Stand on the outer edge of each, so Snipers can't get within three tiles of a villager.
3. Kill **Snipers first**, whenever one is in reach. Then Swordmasters.
4. Healers stand in the middle and heal the front every turn. Switch front and back in a pair when one is hurt.
5. After the rush, heal to full and go north. **Xalbador:** tomes from two tiles, several units in one turn.
::::

Map facts: [Paralogue 7](db:maps/map-paralogue-7).

Done when: the leader is beaten, Brady lives and you have the rewards. Save in slot 1, then view the new support talks.
:::::
