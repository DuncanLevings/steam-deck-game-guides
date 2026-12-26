---
id: 052-paralogue-11
title: "Paralogue 11: Hisame"
spoilerTitle: "Paralogue 11"
summary: "A child joins the army."
est: 60m
deathRisk: high
repeat: [birthright, revelation]
---

Hinata's son stands in the middle of a wasteland full of monsters. Fly his father to him early, then fight the rest from your own corner.

::area[Paralogue 11, preparations]{ends="the battle starts"}

:::::step{#052-paralogue-11-marry at="Castle, before you open the map" kind=prep priority=required est=8m learn="hb:11-children#what-a-child-inherits"}
### Check the marriage and what Hisame inherits
1. In the castle, watch **every waiting support talk**. **Hinata** must be married: rank **S**.
2. Save a copy in **slot 2**.
3. Hisame already knows [Duelist's Blow](db:skills/skill-duelists-blow) and [Vantage](db:skills/skill-vantage), so only his mother can add something.

:::variant{when="pass:birthright"}
**The mother is Setsuna.** Put [Quick Draw](db:skills/skill-quick-draw) in her slot 5 if she knows it.

- **Fourteen places:** Hinata, Setsuna, Ryoma + Kagero, Kaden + Mozu, Corrin + Kaze, Takumi + Oboro, Hinoka, Azama, Azura, Sakura.
- Ryoma + Kagero need six fights together. Kaden + Mozu too, if they aren't married yet.
:::
:::variant{when="pass:revelation"}
**The mother is Oboro.** Put [Seal Defense](db:skills/skill-seal-defense) in her slot 5.

- **Fourteen places:** Hinata, Oboro, Corrin + Jakob, and five couples who each need six fights: Hinoka + Azama, Silas + Beruka, Laslow + Peri, Niles + Setsuna, Odin + Nyx.
- If the map looks too hard, leave Odin and Nyx at home for Ryoma and Kagero. That costs them one of the five maps they need before Paralogue 20. Only **two** missed maps can be made up, the castle invasion included.
:::

4. Bring at least **three kinds of weapon**. Some enemies are hard to hit with one of them.
5. In the formation, **Hinata** stands next to **Hinoka**.

Done when: Hinata is married and Paralogue 11 can be chosen.
:::::

::area[Paralogue 11, the battle]{ends="the battle is won"}

::::step{#052-paralogue-11-hisame at="Turns 1 to 5" kind=recruit priority=required est=15m missable="Hisame is lost for good if he falls. Enemies stand near him from the start, and more arrive on both sides of him at the end of turn 6"}
### Recruit Hisame
[Hisame](db:units/unit-hisame) stands still in the **middle of the map**, about ten tiles west and eight south of Corrin's start. He fights back, but doesn't move until Hinata talks to him.

1. Bring **Hinata** next to him, choose **Talk**, and he is yours.
2. Get him out of the middle **before the end of turn 6**.
3. If the battle is won while he still stands there unharmed, he joins as well.

:::plan
1. **Turn 1:** Hinoka picks up Hinata. Walkers sink into the waste, a flier doesn't. Wait on your side of the walls until the strongest pair is ready to follow.
2. **Turns 2 to 4:** fly to the open ground **east of Hisame**. Don't land beside the Faceless just west of him. It has [Lancebreaker](db:skills/skill-lancebreaker), so Hinoka shouldn't fight it.
3. Land next to Hisame, **Switch** so that Hinata is in front, and talk.
4. **Next turn:** Hisame pairs up behind Hinoka or behind Hinata, and both fly or walk back northeast to the others.

If his HP drop below half on the way, take the direct flight at once and leave the fighting to the others.
:::

Done when: Hisame is in blue and back with the army, before the end of turn 6.
::::

:::step{#052-paralogue-11-items at="The leader's defeat" kind=collect priority=recommended est=3m when="mod:abyssal-bloodline" missable="Only the leader carries it. The map ends when he falls" ifSkipped="A small sword less that nobody in the team needs"}
### Take the map's items
The **leader** in the far **southwest corner** drops a [Practice Katana](db:items/item-practice-katana).

1. Keep a place free in the bag of the unit that beats him.

Done when: you hold the Practice Katana.
:::

:::::step{#052-paralogue-11-clear at="The whole map" kind=story priority=required est=34m learn="hb:05-lunatic#dangerous-skills,hb:05-lunatic#reinforcements-and-blocking" risk="The leader throws all melee damage back at the attacker. Sixteen more enemies arrive between turns 6 and 9"}
### Clear Paralogue 11
You start in the **northeast corner**. You lose if Corrin falls. All enemies are Faceless and fight only side by side. Pale, sandy ground slows everyone on foot.

:::variant{when="!mod:abyssal-bloodline"}
**Goal:** defeat every enemy.
:::
:::variant{when="mod:abyssal-bloodline"}
**Goal:** defeat the **leader** in the southwest corner. The battle ends at once, so let your couples finish their six fights and [bring Hisame in](step:052-paralogue-11-hisame) first.
:::

Map facts: [Paralogue 11](db:maps/map-paralogue-11).

::::threats
- **Six Faceless** come from turn 1: three from the northwest, one from the southwest, two from the south. The others wait until you are in reach.
- **Three near your start** each beat one weapon. The one **west** of you beats axes, the one **southwest** swords, the one **south**, by the eastern edge, magic.
- One inside the walls southwest of your start throws **magic** damage back.
- **Two in the west** are dangerous: one hits much harder and takes more, the other hits harder the more it is hurt.
- **New ones climb the stairs**, four at a time, at the end of the enemy's turn. They attack one turn later:
  - **turns 6 and 7:** two in the northwest, two inside the walls southwest of your start,
  - **turns 8 and 9:** two in the middle, south of Hisame, two in the southeast.
:::variant{when="pass:birthright & !mod:abyssal-bloodline"}
- They have 31 HP, 15 Defence, 12 Resistance and 13 Speed: units under 9 are hit twice. The leader has 52 HP, 13 Defence, 9 Resistance and 18 Speed.
:::
:::variant{when="pass:birthright & mod:abyssal-bloodline"}
- They have 33 HP, 15 Defence, 12 Resistance and 15 Speed: units under 11 are hit twice. The leader has 52 HP, 16 Defence, 9 Resistance and 18 Speed.
:::
:::variant{when="pass:revelation & !mod:abyssal-bloodline"}
- They have 37 HP, 19 Defence, 15 Resistance and 16 Speed: units under 12 are hit twice. The leader has 58 HP, 17 Defence, 12 Resistance and 21 Speed.
:::
:::variant{when="pass:revelation & mod:abyssal-bloodline"}
- They have 39 HP, 19 Defence, 15 Resistance and 18 Speed: units under 14 are hit twice. The leader has 58 HP, 20 Defence, 12 Resistance and 21 Speed.
:::
- **The leader** throws melee damage back and strikes first when he's below half HP.
:::variant{when="mod:abyssal-bloodline"}
- **The first fight with the leader wakes every enemy left on the map.**
:::
::::

::::plan
1. **Turns 1 to 3:** stay in the corner. Kill the three weapon breakers with something they don't beat: the western one with swords or magic, the southwestern one with lances or shuriken, the southern one with blades or arrows. The six hunters come to you.
2. **Turns 2 to 5:** Hinoka and Hinata bring Hisame in. Two strong pairs move southwest to meet them.
3. **End of turns 6 and 7:** a block near your corner, healers inside. If two strong pairs can stand **on the two stairs inside the walls**, nobody comes up there.
4. **Turns 8 to 10:** stay together and beat the last arrivals as they come.
5. Go southwest in one group. Lure the Faceless there one or two at a time, the two dangerous ones with arrows or magic at full HP.
6. **The leader:** kill the ones beside him first. Then hit him **from two tiles away** with bows, magic or shuriken. He has no answer to that. Nobody touches him in melee.
:::variant{when="mod:abyssal-bloodline"}
7. Attack him only when you can **finish him in one turn**. A flying strike before turn 6 skips all the arrivals, but only with Hisame safe and the six fights done.
:::

**If the block gets crowded:** pull back into the corner itself, with two pairs in front and everyone else behind them.
::::

Done when: the battle is won and Hisame is with you. Save in slot 1.
:::::
