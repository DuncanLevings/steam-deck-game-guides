---
id: 40-paralogue-11
title: "Paralogue 11: Gerome"
spoilerTitle: "Paralogue 11"
summary: "Five villagers must live for every reward."
est: 60m
deathRisk: high
repeat: [lunatic-plus]
---

Three plateaus, wyverns overhead, and five villagers who can't run. One of the hardest side maps, so take the time to prepare.

::area[Paralogue 11, preparations]{ends="the battle starts"}

::::step{#40-paralogue-11-parents at="Preparations" kind=prep priority=required est=7m learn="hb:10-children#setting-up-the-parents" missable="Both skills are fixed for good when you press Fight, and this map can be won only once"}
### Set Cherche's and Virion's last skills
1. Their **S** talk must be viewed.
2. Take the skill off the parent's list, then put it back on. It moves to the last place.
   - **Cherche:** [Swordbreaker](db:skills/skill-swordbreaker), from Wyvern Lord 15. Not learned yet? Quick Burn, from Wyvern Lord 5. It's worth a Master Seal and a few levels first: this child already has her other two skills. The map stays open.
   - **Virion:** [Hit Rate +20](db:skills/skill-hit-rate-plus-20), from Sniper 5. Not learned yet? Prescience.
3. **Two healers, each with a [Rescue](db:items/item-rescue) staff:** one with at least **20 Magic** for the east side, one with **14** for the west. A Magic Tonic gives 2. A Rescue reaches half the user's Magic in tiles. One healer alone can't cross the plateau in time.
4. **Team, 13 places:** Chrom is fixed. Robin, **Cherche** with **Virion** behind her, and the pairs **Olivia and Lon'qu**, **Nowi and Gregor**, **Lucina and Laurent**, **Severa and Brady**. Brady can be one of the healers if he has the Magic. The last place is for the other. **Lucina** and **Severa** join at level 10, so give each a **Master Seal** now. A child still in a base class stays behind a partner.
5. **Pack bows.** Bows, a **[Wyrmslayer](db:items/item-wyrmslayer)** and Chrom's Falchion do three times their Might to wyverns. Strong tomes work well too, because their Resistance is low.
6. Put the healer with 20 Magic on the start tile furthest **right**, the other on the lowest one on the **left**.
7. Check both parents' lists once more. Save in **slot 1**, then in **slot 2**.

Done when: the right skill is last for both parents, and both slots hold the same save.
::::

::area[Paralogue 11, the battle]{ends="the last enemy falls"}

:::step{#40-paralogue-11-gerome at="Turn 1" kind=recruit priority=required est=3m missable="Lost for good if he dies. If nobody talks to him but he lives, he joins at the end"}
### Talk to :spoiler[Gerome] on turn 1
:spoiler[Gerome], a green **Wyvern Rider**, stands on **your own plateau**, at its **east edge**, two tiles right of your unit furthest right.

1. **Chrom** or **Cherche** walks up to him and chooses **Talk**. Both can do it on turn 1.
2. Pair him up behind Cherche, or behind another sturdy unit. He's too weak to stand alone here.

Card: [Gerome](db:units/unit-gerome).

Done when: Gerome is yours and out of danger.
:::

::::step{#40-paralogue-11-items at="Turns 1–2, then to the end" kind=collect priority=recommended est=14m missable="Rewards count the villagers alive at the end of the map. Dead villagers can't be brought back" ifSkipped="The fifth villager alone is worth a Seraph Robe. Every loss costs the best reward left"}
### Bring all five villagers to your plateau
Rewards add up: 1 alive gives a [Wyrmslayer](db:items/item-wyrmslayer), 2 an Arms Scroll, 3 a Recover staff, 4 a Bullion (M), 5 a [Seraph Robe](db:items/item-seraph-robe).

The villagers never move. Two already stand on your plateau: one near its **north-east**, one in the **south-west**. Fetch the others with **Rescue**:

1. **Turn 1, western healer:** the **south-west plateau**, from your plateau's **west edge**, 7 tiles, needs **14 Magic**. Enemies get there by turn 3.
2. **Turn 1, eastern healer:** the near villager on the **south-east plateau**, from the **east edge**, 7 tiles, needs **14 Magic**.
3. **Turn 2, eastern healer:** the far villager there, from the same edge two rows further up, 10 tiles, needs **20 Magic**.

Each one lands **beside the healer**. End as far inside your group as you can.

- Not enough Magic? Fly over with a healer behind a flier, and pull the villager from halfway. Never leave the two alone there.
- If one can't be saved, go on with the others. Only the reward for that number is lost.
- The leader drops a **Bullion (M)**.
- Two sparkling tiles: on the **outer plateaus** in the middle of the map, left and right.

Done when: five villagers stand on your plateau, with your units around them.
::::

:::::step{#40-paralogue-11-clear at="Turns 1–15" kind=boss priority=required est=36m learn="hb:16-dangerous-weapons#effective-weapons" risk="Wyverns ignore walls and bridges and arrive in waves up to turn 6. Berserkers do more than 60 before your Defence"}
### Clear Paralogue 11
Defeat **every** enemy. The map is lost if Chrom or Robin falls. You start on the **middle plateau in the south**.

- On foot there is only one way to you from the north: a **bridge two tiles wide** in the middle. A second one comes from the south-west plateau.
- Set up on **turn 1**. The first fight begins on the enemy's turn 2.

::::threats
- **Turn 1:** six **Wyvern Lords** and eleven fighters on foot. Those on foot run for the villagers, on all three bridges.
- **Turn 3:** ten more Wyvern Lords. **Turn 4:** the fighters from the far north. **Turn 5:** the leader.

:::variant{when="!mod:rebalanced-awakening"}
- **Enemy turns 4 and 5:** six more Wyvern Lords each time from the forts in the north, who fly at once.
- **Wyvern Lords:** 68 HP, 23 Speed, Defence 28, Resistance 11, more than 50 damage before your Defence. **Berserkers:** 31 Speed, about 65. **Swordmasters:** 38 Speed.
- **Morristan**, the leader: 80 HP, 33 Speed, Resistance 11. A Tomahawk for 63 at two tiles, and many criticals.
:::
:::variant{when="mod:rebalanced-awakening"}
- **Start of your turns 4 and 6:** six more Wyvern Lords each time from the forts in the north.
- **Wyvern Lords:** 46 HP, 16 Speed, Defence 26, Resistance 8. **Berserkers:** 57 HP, 23 Speed, about 50 damage before your Defence. **Swordmasters:** 30 Speed.
- **Morristan**, the leader: 70 HP, 27 Speed, Resistance 8. A Tomahawk for about 50 at two tiles, and many criticals.
:::
::::

::::plan
1. Bring everyone to the **south-west part** of your plateau, villagers in the middle.
2. Your best pair closes the **south end of the middle bridge**. Swords are good against the Berserkers, who are most of that group. A second pair closes the bridge from the south-west plateau.
3. **Bows and tomes** stand one step behind and shoot down the wyverns on your turn. Kill, don't wound: they come back.
4. Leave no free tile beside a villager or healer.
5. **Turns 3 to 7** are the worst. Heal everyone in front each turn and never go north.
6. Against [Counter and Aegis+](hb:15-lunatic-plus#the-seven-skills) pick another weapon for each wyvern.
7. When the sky is empty, look at the **south-east plateau**: fighters may stand there without a way to you. Fliers and archers finish them.
8. **Morristan:** let him come, then magic from two tiles, all in one turn.
::::

Map facts: [Paralogue 11](db:maps/map-paralogue-11).

Done when: the last enemy is beaten, everyone lives and the rewards arrive. Save in slot 1, then view new support talks.
:::::
