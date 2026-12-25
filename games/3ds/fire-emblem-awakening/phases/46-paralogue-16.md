---
id: 46-paralogue-16
title: "Paralogue 16: Nah"
spoilerTitle: "Paralogue 16"
summary: "Nowi's daughter, on one of the hardest children's maps."
est: 65m
deathRisk: high
repeat: [lunatic-plus]
---

A haunted house whose walls open and close by themselves. Nearly all enemies wait until you wake them, group by group. Whoever knows what wakes them can fight every group at the same safe spot.

::area[Paralogue 16, preparations]{ends="the battle starts"}

::::step{#46-paralogue-16-parents at="Preparations" kind=prep priority=required est=8m learn="hb:10-children#setting-up-the-parents,hb:16-dangerous-weapons#long-range-magic" missable="Both skills are fixed for good when you press Fight, and this map can be won only once"}
### Set Nowi's and Gregor's last skills
1. Their **S** talk must be viewed. One map short? Pair them and use a **Seed of Trust**, or play Chapter 20 first with them as a pair.
2. Take the skill off the parent's list, then put it back on. It moves to the last place.
   - **Nowi:** [Tantivy](db:skills/skill-tantivy), from Wyvern Rider 10. Not learned yet? Strength +2, from Wyvern Rider 1, then Odd Rhythm.
   - **Gregor:** [Sol](db:skills/skill-sol), from Hero 5. Not learned yet? Armsthrift.
3. **Team, 13 places:** Chrom is fixed. Robin, the pairs **Owain and Kjelle**, **Lucina and Laurent**, **Severa and Brady**, **Inigo and Cynthia**, then **Gaius**, a healer and one more tough fighter.
4. **Gaius** has **Locktouch** equipped. It opens every door and chest here.
5. The healer has a **[Rescue](db:items/item-rescue)** staff and at least **14 Magic**. A Magic Tonic gives 2.
6. **Tomes** for as many as possible, and full Concoctions. Buy them before you come: this map's shop opens only after the battle. It then sells Second Seals, Concoctions and Defense Tonics.
7. The healer, Chrom and your two best pairs start on the **lowest tiles in the right half**, near the exit. Weak units don't start on the far left.
8. Check both parents' lists once more. Save in **slot 1**, then in **slot 2**.

Done when: the right skill is last for both parents, and both slots hold the same save.
::::

::area[Paralogue 16, the battle]{ends="the enemy leader falls"}

::::step{#46-paralogue-16-nah at="Turns 1–4" kind=recruit priority=required est=10m missable="Lost for good if she dies. If nobody talks to her but she lives, she joins at the end" risk="At the end of turn 3 a wall opens and four enemies come only for her. She can't move"}
### Pull :spoiler[Nah] out of the south-east room
:spoiler[Nah] stands in the **south-east corner room**. You start in the **north-east**. A long passage leads straight south from your exit to a **guard room** with two monsters, and her room lies right below that.

1. **Turn 1:** everyone leaves through the **south exit**. Walk in the **two right-hand columns** of the passage: the left half is in reach of a mage with **Mire**.
2. **Turn 2:** stop near the end of the passage. The two guards, a **mage** who heals himself and a **Revenant**, come when you're close.
3. **Turn 3:** kill both. The mage first, in one round if you can.
4. **Same turn:** the healer stands in the **narrow gap** at the end of the passage, on its left tile, and uses **Rescue**. From there it takes **14 Magic**. Two rows further down 10 are enough, and right above her, at the bottom of the guard room, 6. The staff works through walls.
5. **Chrom** or **Nowi**, if you brought her, steps next to her and chooses **Talk**. Then she rides **behind** someone.

Card: [Nah](db:units/unit-nah).

Done when: Nah is yours and rides behind a tough unit.
::::

::::step{#46-paralogue-16-items at="After the second big fight" kind=collect priority=recommended est=10m missable="Chests and drops are lost when the leader falls" ifSkipped="A Second Seal, a Recover staff and 5,000 gold or less"}
### Open the three chests
Fight first, see the plan below. When both long lower halls are quiet:

1. **South-west room:** walk to the **left part** of the lower hall. An opening in its south wall leads down to a small room, and from there left into the chest room. Two chests at the left edge: [Recover](db:items/item-recover) above, [Second Seal](db:items/item-second-seal) below. A **General** with a **Door Key** guards them.
2. **North-west corner:** [Bullion (M)](db:items/item-bullion-m). It lies in the leader's hall, on the far left. Take it before the last fight.
3. **Drops:** two more **Door Keys**, one **Chest Key**, and [Spirit Dust](db:items/item-spirit-dust) from the leader, for **Robin**.
4. **Sparkling tiles:** in the passage south of your start, and at the left end of the lower hall.

The Second Seal goes to the unit whose class change comes next.

Done when: all three chests are open.
::::

:::::step{#46-paralogue-16-clear at="Turns 3–25" kind=boss priority=required est=37m learn="hb:15-lunatic-plus#the-seven-skills" risk="Wrong steps wake up to nineteen enemies at once. Six mages hit from up to ten tiles away"}
### Clear Paralogue 16
Defeat the **Risen Chief**, a mage at the **top of the house, right of the middle**. The map is lost if Chrom or Robin falls.

- Three long halls lie one above the other: **lower**, **middle** and **upper**. The leader's hall is above them.
- Your safe place is the **short passage, two tiles high,** between the guard room and the lower hall.
- There is no turn limit. Heal fully before every step that wakes someone.
- He never moves. Open all chests first.

::::threats
**What wakes whom:**

- **End of turn 3**, or earlier if you enter the guard room: a Revenant, an Entombed and two Dark Knights from the lower hall.
- **You enter the lower hall:** its ceiling wall starts to open, one of four gaps each enemy turn. Then **seven** from the middle hall charge.
- **You enter the middle hall:** **eleven** from the upper hall charge, and **eight** more from a closed room in the south.
- **You open the door at the left end of the upper hall:** the last **nine**, through three gaps.
- The gap where **most of your units stand** stays shut. An empty stretch opens.

**The mages with Mire:** six of them, never moving, **3 to 10 tiles**, ten shots each. In the safe passage they can't reach you.

:::variant{when="!mod:rebalanced-awakening"}
- **Mire** does 38 before your Resistance.
- **Generals:** 75 HP, Defence 32, Resistance 14, about 52 damage. **Warriors:** 73 HP, up to 59, axe and bow. **Dark Knights:** 70 HP, about 49 magic at two tiles.
- **Leader:** 71 HP, 22 Speed, Defence 26, Resistance 29. Waste strikes twice for 49 at one or two tiles. The more health he has lost, the harder he can hit.
:::
:::variant{when="mod:rebalanced-awakening"}
- **Mire** does 39 before your Resistance.
- **Generals:** 53 HP, 11 Speed, Defence 30, Resistance 15. **Warriors:** 49 HP, Resistance 7, axe and bow. **Dark Knights:** 47 HP, 13 Speed. **Revenants** have 5 HP, the **Entombed** 80 HP and no Defence.
- **Leader:** 56 HP, 22 Speed, Defence 21, Resistance 27. Waste strikes twice for 45 at one or two tiles. The more health he has lost, the harder he can hit.
:::
::::

::::plan
1. **First fight, turns 4 to 6:** two tough pairs side by side in the **safe passage**, everyone else in the guard room behind them. The four hunters come to you.
2. **Second fight:** one tough pair steps onto the **first column** of the lower hall, in one of its **two bottom rows**, and stays one enemy turn. Then back into the passage. The seven follow.
3. **Third fight, the big one:** wait in the passage until the gap at the **right end** of the ceiling is open. A fast pair goes through and ends its move in the middle hall. In the same turn pull it back with **Rescue**: that takes about 12 Magic from the passage. Nineteen enemies now come to your passage in two streams.
4. In each fight use **tomes and two-tile weapons** and rotate the front pairs. Heal every turn.
5. **The Mire mages:** attack from the **next tile** or from two tiles. Up close they use another tome, so finish them in one turn. Units with high Resistance go first.
6. Get the south-west chests. Then open the door at the **right end** of the middle hall. After that all gaps to the upper hall stay open.
7. **Fourth fight:** everyone waits at the **right end** of the upper hall, back to the wall. Your toughest fast pair, at full HP, opens the door at the **left end** with a **Door Key**, holds for one enemy turn and comes back to the others.
8. **Leader:** first the two mages in his hall and the last chest. Then **blades**, from full HP, all in **one turn**. Don't leave him wounded.
::::

Map facts: [Paralogue 16](db:maps/map-paralogue-16).

Done when: the leader is beaten, Nah is yours and nobody is lost. Save in slot 1, then view new support talks. From now on pair **Morgan** with **Nah**.
:::::
