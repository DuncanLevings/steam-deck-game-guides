---
id: 55-chapter-23
title: "Chapter 23"
spoilerTitle: "Chapter 23"
summary: "Robin and Chrom fight alone at first, cut off from the army."
est: 75m
deathRisk: high
repeat: [lunatic, lunatic-plus]
---

The army is split. Robin and Chrom start alone in the northwest, everyone else in the southwest behind a barrier. Things change on this map after the first fight, so keep something in reserve.

::area[Chapter 23, preparations]{ends="the battle starts"}

::::step{#55-chapter-23-prep at="Before the battle" kind=prep priority=required est=10m learn="hb:06-pair-up#what-a-partner-gives,hb:11-money-and-forging#what-to-buy"}
### Pack for two separate teams
There are **15 places**. Robin and Chrom have to come and start apart from the others. No staff can reach over the barrier.

:::variant{when="pass:lunatic"}
1. **In the southwest:** Frederick and Sumia, Cordelia and Lon'qu, Tharja and Gaius, Lucina, Say'ri, Lissa, Maribelle, Olivia. Fill the last places with anyone who can heal or carry a bow.
:::
:::variant{when="pass:lunatic-plus"}
1. **In the southwest:** Inigo and Cynthia, Owain and Kjelle, Lucina and Laurent, Severa and Brady, Noire and Yarne, **Morgan with Nah behind**, and Maribelle. Brady or Laurent carries a second **Physic**.
2. View the new talks. **Severa and Brady**, **Noire and Yarne** and **Inigo and Cynthia** fight together here for the last time before their **S**. Four or five fights a pair.
3. Read the extra skills. Keep one physical and one magical attacker behind every wall unit.
:::

- **Robin and Chrom** carry their own healing: a **Concoction** or **Elixir** each. Chrom's Falchion never breaks.
- **Healers** need **Physic**. Chapter 18's place sells it. The shop here opens only after the battle.
- Front units want **Speed Tonics**. Robin wants a **Resistance Tonic** too.
- Save in **slot 1**.

Done when: Robin and Chrom can heal themselves and the southern team has two healers.
::::

::area[Chapter 23, the battle]{ends="the map is won"}

::::step{#55-chapter-23-items at="Turns 1–12" kind=collect priority=recommended est=15m missable="Every drop is gone when the map is won" ifSkipped="A few good weapons and a Resistance booster fewer"}
### Take the drops
1. **[Arcfire](db:items/item-arcfire):** a Sorcerer in the **southwest**, close to the southern team.
2. **[Silver Bow](db:items/item-silver-bow):** an Assassin in the **east**, level with the middle of the map.
3. **[Silver Sword](db:items/item-silver-sword):** an Assassin in the **southeast**.
4. **[Silver Lance](db:items/item-silver-lance):** a General in the **southeast corner**.
5. **[Talisman](db:items/item-talisman):** the last leader. Use it on **Robin**.
6. **Event tiles:** the two stairs **left and right of the centre**, level with each other. Stand on them after the waves.

:::variant{when="!mod:rebalanced-awakening"}
7. **[Wyrmslayer](db:items/item-wyrmslayer):** a Hero in the **middle** of the map.
8. **[Silver Axe](db:items/item-silver-axe):** a Berserker who comes on **turn 5** out of the stair **left of the centre**, one of the two event tiles. Leave that stair **empty** until he is out.
:::
:::variant{when="mod:rebalanced-awakening"}
**The last leader ends the map.** The two Assassins and the General come first.
:::

Done when: you have the drops, and only the last leader is left.
::::

:::::step{#55-chapter-23-clear at="Turns 1–14" kind=boss priority=required est=50m learn="hb:05-lunatic#reinforcements" risk="About forty enemies walk towards the southern team, which has no way out"}
### Defeat Validar
- The map is lost if Chrom or Robin falls. Chrom and Robin start in the **northwest corner**, two tiles apart.
- **Validar** stands at the **altar** in the north, in the middle. Defeat him first. That also opens the barrier. **Two allies** appear beside the altar when he falls and are yours at once. They can be killed, so **pair them up in the same turn**.

::::threats
:::variant{when="!mod:rebalanced-awakening"}
- This Validar has 39 HP and is no danger. When he falls, :spoiler[a second, real Validar appears in the southeast]. From then on you must **defeat every enemy**.
- :spoiler[The second Validar]: 80 HP, 34 Defence and Resistance, and he takes **half damage** from everything. He heals each turn and never moves.
- About twenty enemies in the west and centre walk on **turn 1**, the rest on turns 2 and 3, nearly all towards the south team. Berserkers hit for 68, mages for 52, Assassins have 38 Speed.
- **Reinforcements act at once.** Turn 4: three from the stairs in the **east**. Turn 5: three in the west, three in the east. Turn 6: three on each side.
:::
:::variant{when="mod:rebalanced-awakening"}
- This Validar is no danger. When he falls, :spoiler[a second, real Validar appears in the southeast], and **his defeat ends the map**.
- :spoiler[The second Validar]: 60 HP, 26 Defence, 28 Resistance. He takes **half damage** from everything and never moves.
- Many enemies raise each other's stats with Rally skills. Kill those first.
- New enemies appear at the **start of your turn**. Turn 4: three from the stairs in the east. Turn 6: three on each side.
- **Turns 7, 8 and 9:** three mages at once, in the **northeast, northwest and southwest corners**. They cast **Mire** ten tiles far. Have no healer near those corners.
- One Hero carries Sol Katti, a sword against dragons. Keep every unit that turns into a dragon away from him.
:::
::::

::::plan
1. **Turn 1, north:** pair **Robin and Chrom**, Robin in front, and walk **east** to the altar. Few enemies stand there.
2. **Turn 1, south:** go **back into the southwest corner**. The pillars leave only two or three ways to you. A strong pair stands in each, healers right behind.
3. **Turn 2, north:** kill Validar. :spoiler[**Basilio** and **Flavia** appear beside the altar and are yours at once. Cards: [Basilio](db:units/unit-basilio), [Flavia](db:units/unit-flavia).]
4. They can be killed. **Pair the two new allies up in the same turn**, the one with the sword in front, and keep them next to Robin and Chrom.
5. **Until turn 4 the south doesn't advance.** Let the enemies break on the wall. Swap a wounded front unit for its partner, and heal with Physic.
6. **From turn 4** the northern four come down the west side and hit the attackers from behind. Then strong pairs step **on the western stairs**: a blocked stair lets nobody out here.
7. Clear the map from west to east. Go only as far as your healers can follow.
8. **The last leader:** full HP, then everyone in one turn. Pairs that strike along with their partner, and dragon breath, hurt him most.

:::variant{when="!mod:rebalanced-awakening"}
Leave the stair **left of the centre** open for the Silver Axe on turn 5, with a wall pair beside it.
:::
:::variant{when="mod:rebalanced-awakening"}
The axe fighter of the two has **Counter** here: a strong enemy who hits him hurts himself. Use him in front once he's healed. Don't let the map run past turn 9 without need.
:::
:::variant{when="pass:lunatic"}
**With this small team** let the south hold the whole time. Robin's four do the walking.
:::
:::variant{when="pass:lunatic-plus"}
Enemies with **Counter**: only from two tiles. With **Vantage+**: only when the blow kills.
:::
::::

Map facts: [Chapter 23](db:maps/map-chapter-23).

Done when: the map is won with :spoiler[Basilio] and :spoiler[Flavia] alive. Save in **slot 1**. The shop here now sells **Physic**, **Recover** and **Elixirs**: fill up.
:::::
