---
id: 27-paralogue-5
title: "Paralogue 5: Owain"
spoilerTitle: "Paralogue 5"
summary: "Lissa's son, three sages in danger, and a sword that only he can collect."
est: 60m
deathRisk: high
repeat: [lunatic-plus]
---

Three sages stand in three houses, and bandits come for them from turn 1. The best reward goes only to Lissa's son, so he has to reach the right sage in time.

::area[Paralogue 5, preparations]{ends="the battle starts"}

::::step{#27-paralogue-5-parents at="On the world map, then in the preparations" kind=prep priority=required est=5m learn="hb:10-children#which-skill-to-pass-on" missable="Both inherited skills are fixed for good when you press Fight on this map"}
### Set the skills Lissa and Vaike pass on
1. View all new talks. The map only appears after the **S** talk of Lissa and Vaike.
2. Take each parent's skill below out of the list and equip it again, so it's **last**.

:::variant{when="!mod:rebalanced-awakening"}
3. **Lissa:** [Galeforce](db:skills/skill-galeforce) (Dark Flier 15). A son can never learn it himself, so it's worth a wait.
4. If she's still far off, the map stays open: play **EXPonential Growth** now, or come back after the next growth phase. If you'd rather go on, use **Miracle**.
:::

:::variant{when="mod:rebalanced-awakening"}
3. **Lissa:** [Renewal](db:skills/skill-renewal) (War Cleric 15). Not learned yet: **Miracle**.
4. The map stays open, so you can also come back after the next growth phase.
:::

5. **Vaike:** [Sol](db:skills/skill-sol) (Hero 5). Not learned yet: **Zeal** (Fighter 10).
6. Save in **slot 1** and copy to **slot 2**.

Done when: each parent's skill is last and both slots are saved.
::::

::area[Paralogue 5, the battle]{ends="the last enemy falls"}

:::step{#27-paralogue-5-owain at="Turn 1" kind=recruit priority=required est=6m missable="If he falls on this map, he is gone for good" risk="Assassins, Barbarians and a Dark Mage reach him on the first enemy turn"}
### Recruit :spoiler[Owain]
[Owain](db:units/unit-owain) is a Myrmidon. He stands in the **middle of the map**, south-west of your start. **Chrom or Lissa** talks to him.

1. In the preparations, put a healer with a full [Rescue](db:items/item-rescue) staff on the **left tile of your second-lowest row** of starting tiles. With **16 Magic** the staff reaches him from there. **Libra** can cast it: he joined with staves and about 16 Magic.
2. Put **Chrom or Lissa** on a starting tile diagonally next to that healer.
3. **Turn 1:** cast Rescue on him, then talk.
4. Pair him up behind a **flier**. You need him in the south next.

Done when: Owain is in your army and rides with a flier.
:::

::::step{#27-paralogue-5-items at="Turns 1–5" kind=collect priority=recommended est=14m missable="A sage who falls takes the reward along. If anyone but the son talks to the south-east sage, the sword is lost for good" ifSkipped="You lose Owain's own sword, an Elixir and 2 points of Magic"}
### Bring Owain to the south-east sage
Each sage gives one thing to the first unit that talks to them. They stand inside small houses with **one door**.

| Sage | Gift |
|---|---|
| **South-east**, door on the north side | [Missiletainn](db:items/item-missiletainn), but only for **Owain**. Anyone else gets a Speed Tonic |
| **North**, door on the south side | [Elixir](db:items/item-elixir) |
| **South-west**, door on the east side | [Spirit Dust](db:items/item-spirit-dust), Magic +2 for good, for **Robin** |

- The **south-east** sage comes first: two enemies go straight for her, and an Assassin starts nearby.
- Sparkling tiles: just **south-west of the north house**, and in the open **west of the south-east house**.

:::threats
- A Myrmidon and a Barbarian reach the south-east sage on about turn 2. She lasts about two turns of blows.
- A Myrmidon and a Dark Mage go for the north sage. One Barbarian goes for the south-west one.
:::

:::plan
1. **Turn 1:** a strong flying pair, the best you have, starts south towards the south-east house.
2. **Turn 2:** that pair lands **in the doorway**. While it stands there, no blade reaches the sage.
3. The flier with Owain follows and stays behind them until the first attackers are dead.
4. Then the pair in the doorway moves off. The flier with Owain lands there, you **Switch** to Owain, and he **talks**.
5. The north sage is close to your line: send one pair on turn 1 or 2.
6. The south-west sage is far off. Send a flier once the first rush is over, and don't risk anyone for the Spirit Dust.

If the south-east sage falls before Owain gets there, start again from slot 1.
:::

Done when: Owain holds Missiletainn and you've talked to every sage still alive.
::::

:::::step{#27-paralogue-5-clear at="Turns 1–12" kind=boss priority=required est=35m learn="hb:15-lunatic-plus#the-seven-skills" risk="Assassins shoot from two tiles and strike twice. Berserkers take a third or more of a tank's health per hit"}
### Clear Paralogue 5
Defeat **all 29 enemies**. There are no reinforcements. It's lost if Chrom or Robin falls.

- **13 places.** Pairs that need the points: **Maribelle + Frederick**, **Panne + Ricken**, **Sumia + Gaius**, **Tharja + Henry**. Add Chrom, Robin, Lissa, and **Cordelia + Libra** as the second flying pair.
- You start in the **north-east**, among scattered woods. Woods make you harder to hit.
- Pack **bows** and **tomes**. Bows also bring down the six Wyvern Riders.
- The leader drops a [Second Seal](db:items/item-second-seal). It's for **Gaius**.

::::threats
- **22 enemies move on turn 1.** They come from the north-west, the south and the south-east.
- The leader, **Gecko**, waits with six guards in the **west** until you come close. **At half health or less** he strikes first when attacked. Pass lets him walk through your line.

:::variant{when="!mod:rebalanced-awakening"}
- **Assassins:** 32 Speed. They hit for 40 before Defence, 42 with the bow.
- **Berserkers:** 68 HP. They hit for 48 to 53, some at two tiles.
- **Gecko:** 59 HP, 17 Defence, 7 Resistance, 34 Speed. He hits for 44 to 46.
- With **Counter**, a Berserker's huge health makes your own blows deadly to you.
:::
:::variant{when="mod:rebalanced-awakening"}
- **Assassins:** 24 Speed, and 22 Resistance, so tomes hardly hurt them.
- **Berserkers:** 49 HP, some with axes for two tiles.
- **Gecko:** 50 HP, 15 Defence, 16 Resistance, 28 Speed, sword and bow.
:::
::::

::::plan
1. Everyone not on a sage errand stays in the **north-eastern woods**, in pairs. Tough pairs in front.
2. Let the rush come to you over turns 2 to 4. Weak units stand more than two tiles behind the front, out of bow reach.
3. **Wyvern Riders:** any tome. They have 1 Resistance.
4. **Berserkers:** tomes or bows from two tiles.
5. **Assassins:** swords, lances and axes on your own turn. Kill one completely before you start on the next.
6. When all is quiet, heal to full and gather in the middle.
7. One tough pair steps just inside the reach of Gecko's guards. Kill them as they come.
8. **Gecko last:** bring him from above half health to zero in one turn if you can. Whoever attacks him below half must survive his strike first. Don't leave him alive with a little health beside a healer.
::::

Map facts: [Paralogue 5](db:maps/map-paralogue-5).

Done when: the last enemy is beaten, Owain lives and has his sword. Save in slot 1, then view the new support talks.
:::::
