---
id: 33-paralogue-13
title: "Paralogue 13: Yarne"
spoilerTitle: "Paralogue 13"
summary: "Two armed bands ask for your help. Side with neither to get everything."
est: 60m
deathRisk: high
repeat: [lunatic-plus]
---

Two bands of mercenaries fight over a town, and Panne's child is with one of them. For every reward you turn both down and fight them all.

::area[Paralogue 13, preparations]{ends="the battle starts"}

::::step{#33-paralogue-13-parents at="Preparations" kind=prep priority=required est=6m learn="hb:10-children#setting-up-the-parents" missable="Both skills are fixed for good when you press Fight, and this map can be won only once"}
### Set Panne's and Ricken's last skills
Their child inherits the **last** skill in each parent's list of five.

1. Their **S** talk must be viewed. Without it the map isn't there.
2. Take the skill off the parent's list, then put it back on. It moves to the last place.

:::variant{when="!mod:rebalanced-awakening"}
- **Panne:** [Deliverer](db:skills/skill-deliverer). Not learned yet? Tantivy. If she's still a Taguel, leave her list as it is.
- **Ricken:** [Luna](db:skills/skill-luna). Not learned yet? Outdoor Fighter, then Focus.
:::
:::variant{when="mod:rebalanced-awakening"}
- **Panne:** [Axefaire](db:skills/skill-axefaire). Not learned yet? Wrath, then Gamble. If she's still a Taguel, leave her list as it is.
- **Ricken:** [Luna](db:skills/skill-luna). Not learned yet? Outdoor Fighter, then Focus.
:::

3. **Team, 13 places:** Chrom is fixed. Robin, **Panne**, and the pairs **Cordelia and Libra**, **Tharja and Henry**, **Cherche and Virion**, **Olivia and Lon'qu**. The weaker half of each pair rides behind. Fill the last two places with your two sturdiest fighters.
4. **Pack:** a **Hammer** or **Armorslayer** for the armoured half, tomes, and a healing staff. A [Beast Killer](db:items/item-beast-killer) is worth its place against the riders.
5. Check both parents' lists once more. Save in **slot 1**, then in **slot 2**.

Done when: the right skill is last for both parents, and both slots hold the same save.
::::

::area[Paralogue 13, the battle]{ends="the last enemy falls"}

::::step{#33-paralogue-13-yarne at="Turns 1–4" kind=recruit priority=required est=16m missable="Lost for good if the fighter dies, whoever strikes the blow. Your own counter-attacks can do it" risk="The new fighter has little Defence and stands among 50 enemies"}
### Turn both bands down and recruit :spoiler[Yarne]
**The choice** comes before you can move. You're asked about **Gyral**, then **Dalen**, then about neither.

1. Answer **No** to Gyral and **No** to Dalen. Say **Yes** to helping neither, and **Yes** when you're asked again. If you say No by mistake, the questions start over.
2. This is worth **10,000 gold** and leaves all four villages open. Siding with one band costs two villages, one Bullion (M) and most of the gold.
3. :spoiler[Yarne], a **Taguel** (a rabbit warrior), starts in the **south-east corner of the walled town**, only three rows **north** of your front unit, and comes at you on **turn 2**, or already on **turn 1** if somebody ends in reach.
4. From **turn 1** on, nobody armed and strong ends a turn in reach. Give the unit in front of them a staff or no weapon, so that nobody strikes back.
5. **Chrom** or **Panne** walks next to them and chooses **Talk**. Do it as soon as you can reach.
6. In the same turn, pair the new unit up **behind** Panne or Chrom.

Card: [Yarne](db:units/unit-yarne).

Done when: Yarne is yours and rides behind someone strong.
::::

:::step{#33-paralogue-13-items at="After the first rush" kind=collect priority=recommended est=8m missable="The villages close when the last enemy falls. Leave one enemy alive until you have been to all four" ifSkipped="Less Defence for Robin and less Strength for Chrom. The Hammer and Beast Killer can be bought elsewhere"}
### Visit the four villages in the town
The town is walled. Go in through the wide gap in the **south wall**. Each of the four large buildings has its door in the middle of its **south** side. End a unit's move on the door and choose **Visit**.

1. **North-east:** [Dracoshield](db:items/item-dracoshield), for Robin.
2. **South-west:** [Energy Drop](db:items/item-energy-drop), for Chrom.
3. **North-west:** Beast Killer.
4. **South-east:** Hammer.
5. Two sparkling tiles: in the middle of the town, between the four buildings and one row below the northern doors, and near the east edge, level with the town's northern half.

The two leaders each drop a **Bullion (M)**.

Done when: you have been to all four doors.
:::

:::::step{#33-paralogue-13-clear at="All turns" kind=boss priority=required est=30m learn="hb:16-dangerous-weapons#effective-weapons" risk="Fifty advanced enemies, most of them on the move from turn 1"}
### Clear Paralogue 13
Defeat **every** enemy. The map is lost if Chrom or Robin falls. You start in the middle of the **south edge**.

- Everybody is there from turn 1. No more come later.
- **Gyral** and his armoured band hold the **west**, **Dalen** and his riders the **east**. They attack only you, not each other.
- If this fails again and again, side with **Gyral** (Yes to the first question). You then fight about 33 riders, and Panne's child is an ally who joins at the end if still alive. Talk early all the same. You lose the Energy Drop, the Hammer, one Bullion (M) and the 10,000 gold, and get 500 gold for each living ally.

::::threats
- Nearly all of them move on turn 1. Four Generals follow on turn 2, and both leaders on **turn 4**.

:::variant{when="!mod:rebalanced-awakening"}
- **Generals:** 72 HP, Defence 29, more than 50 damage before your Defence, but only 15 Speed and 12 Resistance.
- **Swordmasters** have 34 Speed. **Valkyries** and **Sages** do about 40 magic damage before your Resistance.
- **Paladins** and **Bow Knights** strike twice against anyone under 23 Speed.
:::
:::variant{when="mod:rebalanced-awakening"}
- **Generals:** 51 HP, Defence 28, only 10 Speed and 14 Resistance.
- **Swordmasters** have 26 Speed. **Valkyries** and **Sages** do about 40 magic damage before your Resistance.
- The riders have about 43 HP and 16 to 21 Speed.
:::

- Bow Knights are deadly for Cordelia, Cherche and every other flier.
- With **Pass**, some of them walk through your line. Nobody weak may stand alone.
::::

::::plan
1. **Turn 1:** draw back to the **south edge**, close together. Keep the woods just north of your start in front of you.
2. **West side:** mages and the Hammer user take the Generals. They're slow and weak to magic.
3. **East side:** your pair with the best Defence and Resistance. Kill **Valkyries** and **Bow Knights** first.
4. Put healers behind other units. Heal everyone in front each turn.
5. Against [Pavise+ and Aegis+](hb:15-lunatic-plus#the-seven-skills) change between blades and magic. Hit enemies with Counter from two tiles.
6. When the rush is over, take the riders first and keep one slow General for last.
7. Visit the villages, then finish the leaders and the last enemy.
::::

Map facts: [Paralogue 13](db:maps/map-paralogue-13).

Done when: the last enemy is beaten, everyone lives and 10,000 gold arrives. Save in slot 1, then view new support talks.
:::::
