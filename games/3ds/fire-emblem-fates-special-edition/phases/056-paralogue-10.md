---
id: 056-paralogue-10
title: "Paralogue 10: Selkie"
spoilerTitle: "Paralogue 10"
summary: "A child joins the army."
est: 60m
deathRisk: high
repeat: [birthright, revelation]
---

Poachers have surrounded Kaden's daughter in a forest. She fights in the middle of them from the first turn, so Kaden has to reach her early.

::area[Paralogue 10, preparations]{ends="the battle starts"}

::::step{#056-paralogue-10-marry at="My Castle, before you open the map" kind=prep priority=required est=7m learn="hb:11-children#what-a-child-inherits" missable="What Selkie inherits is fixed when the map starts"}
### Check the marriage and what Selkie inherits
The map is on the world map once **Kaden** is at **S**.

1. Watch every waiting support talk. Kaden's list must show **S**.
:::variant{when="pass:birthright"}
2. **Mozu** is the mother. Put **Aptitude** in her **slot 5**.
:::
:::variant{when="pass:revelation"}
2. **Orochi** is the mother. Put **Magic +2** in her **slot 5**.
:::
3. **Kaden's** slots don't matter: Selkie already knows both of his fox skills.
4. Save in slot 1, then open the map.

**Fourteen units.** Corrin and Kaden must come. Front unit first:

:::variant{when="pass:birthright"}
- Kaden + Mozu, Ryoma + Kagero, Corrin + Kaze, Takumi + Oboro, Orochi + Hayato, Hinoka + Azama, Azura, Sakura.
- One cell in the **Prison** must be free.
- Closest to its deadline: **Ryoma + Kagero**. They need S before Paralogue 7.
:::
:::variant{when="pass:revelation"}
- Kaden + Orochi, Corrin + Jakob, Hinoka + Azama, Peri + Laslow, Setsuna + Niles, Charlotte + Leo, Nyx + Odin.
- Jakob and Azama heal. Corrin and Jakob, Hinoka and Leo do most of the killing. Nyx and Odin make room first if you want a stronger fighter. That's one of the five maps they need before Paralogue 20, and only **two** missed ones can be made up.
- Closest to its deadline: **Hinoka + Azama**. They need S before Paralogue 12.
:::

Put Kaden and Hinoka on the starting tiles furthest **northeast**.

Done when: Kaden shows S, the skill is in slot 5 and the game is saved.
::::

::area[Paralogue 10, the battle]{ends="the last enemy falls"}

::::step{#056-paralogue-10-selkie at="Turns 2 to 4" kind=recruit priority=required est=8m missable="Selkie is lost for good if she falls. The talk is only possible while enemies are left" risk="She has 25 to 28 HP and little Defence, and attacks the nearest enemy by herself every turn"}
### Recruit Selkie
[Selkie](db:units/unit-selkie) starts in green in the **middle of the map**. Only **Kaden** can talk to her.

:::plan
On foot Kaden needs four turns. **Hinoka** makes it in two.

1. **Turn 1:** kill the enemies next to your start, above all the **Archer** in the south. Bows kill Hinoka.
2. **Turn 2:** pair Kaden **behind Hinoka** (Azama steps off, or stays with another unit). Fly along the south, over the rocks, and end the turn where no enemy bow reaches.
3. **Turn 3:** land next to Selkie. She moves, so press **X** and choose a neighbouring tile no Archer reaches. Near her starting place that's the side **below** her. Pick **Switch**, then **Talk** with Kaden.
4. Selkie can act at once. Pair her behind Kaden, or keep her out of the Archers' reach. Kaden and Hinoka hold there until the others arrive.

If the way is still full of enemies on turn 2, wait one turn. The poachers walk past her towards Corrin, so she isn't in danger at once.
:::

Done when: Selkie is blue.
::::

::::step{#056-paralogue-10-prisoner at="The northeast, last" kind=collect priority=required est=6m when="pass:birthright" learn="hb:14-prisoners#who-can-capture" missable="He appears only here. He must be captured, not killed" risk="From late in the battle he leaves his place and comes to you by himself"}
### Capture Daichi
[Daichi](db:units/unit-daichi), the leader, waits in the **northeast**, in the woods near the edge. Leave him for last, or nearly last: the map ends with the last enemy.

1. Bring **Orochi** in front with **Hayato** behind her.
2. Weaken him with someone who doesn't kill, then finish with Orochi's command **Capture**.
3. **Persuade** him once after every battle you win.

:::plan
He has 46 HP and hits with magic at one or two tiles. Kaze, or Takumi with a plain bow, takes him down to what Orochi's forecast shows.
Reach him **before** he starts to move: turn 14, or turn 10 with a Beast Killer in his bag. If he comes earlier than you like, let a sturdy pair take him and bring Orochi up behind it.
:::

Done when: the game says he was captured.
::::

::::step{#056-paralogue-10-items at="With the leader, last" kind=collect priority=recommended est=2m when="mod:abyssal-bloodline" missable="Only the leader carries it, and he appears only here" ifSkipped="A strong stone for Kaden or Selkie less"}
### Take the leader's stone
**Daichi**, the leader in the northeast, carries a [Beaststone+](db:items/item-beaststone-plus). It's the only item on this map. Beating him gives it to you.

:::variant{when="pass:birthright"}
You also want him as a prisoner. **Capturing** him gives you the stone too.
:::

Done when: the Beaststone+ is in a bag or the convoy.
::::

:::::step{#056-paralogue-10-clear at="The whole map" kind=boss priority=required est=37m learn="hb:05-lunatic#before-you-end-a-turn" risk="Eighteen poachers head for Corrin in the first two turns, from the south, the north and the east"}
### Clear Paralogue 10
**Goal:** defeat every enemy. You lose if Corrin falls. You start in the **southwest corner**. The rest is woods and rocks, and paths are narrow. Map facts: [Paralogue 10](db:maps/map-paralogue-10).

No new enemies arrive on this map, and there are no Dragon Veins.

::::threats
- **Turn 1:** twelve set out: a **Ninja** and a Diviner from right above your start, the rest along the south edge and from the east: two Mercenaries, two Oni Savages, two Archers, an Outlaw, a Fighter, a Dark Mage and a second Diviner.
- **Turn 2:** six more from the northwest, down the west side. **Turn 3:** a Fighter and a Ninja from the east.
- **Eight Archers** stand in the woods of the middle and north and never leave their tiles. Bows hurt Hinoka three times as much.
:::variant{when="pass:birthright"}
- Ninjas hit twice anyone under **14 to 16 Speed**. The others are slower and have 23 to 29 HP.
:::
:::variant{when="pass:revelation"}
- They are level 20 by now, with 27 to 34 HP. Ninjas hit twice anyone under **18 to 20 Speed**, Fighters and Oni have 18 Strength or more.
:::
:::variant{when="!mod:abyssal-bloodline"}
- The leader leaves his place on **turn 14**, or earlier if somebody is in reach.
:::
:::variant{when="mod:abyssal-bloodline"}
- The leader leaves his place on **turn 10**. He carries a **Beast Killer**, deadly for Kaden, Selkie and all riders and fliers.
- One Mercenary from the northwest and one from the southeast carry a **Wyrmslayer** against Corrin. Their hits also lower Speed.
- Diviners have **Counter**: attack them from two tiles away.
:::
::::

::::plan
1. **Turn 1:** kill the Ninja and the Diviner above your start. They come alone.
2. End the turn in the corner with **two fronts**: one sturdy pair facing **north**, one or two facing **east**. Healers and singers stand in the corner behind.
3. **Turns 2 to 4:** stay. The southern group arrives in twos and threes, the northwestern one around turn 3 or 4. Kill what arrives, heal, close the gap.
4. Send Kaden to [Selkie](step:056-paralogue-10-selkie) as soon as the southern Archers are dead.
5. **When nobody comes any more,** walk to the middle. The still Archers can't answer from the **next tile**: go right beside them and strike. Two units per Archer.
6. Keep Hinoka three tiles or more away from all living Archers.
7. **The leader last.** Lure him with a pair that has good Resistance.

**If the corner gets crowded,** put the weakest units behind sturdy ones as partners. The back unit can't be hit.
::::

Done when: every enemy is gone, Selkie is yours and nobody fell. Save in slot 1.
:::::
