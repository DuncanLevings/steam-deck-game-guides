---
id: 026-paralogue-2
title: "Paralogue 2: Kana"
spoilerTitle: "Paralogue 2"
summary: "A child joins the army."
est: 60m
deathRisk: high
repeat: [birthright, conquest, revelation]
---

Corrin's child waits in the middle of a moated town while enemies come from every side in turn. Hold the inner court and the map comes to you.

::area[Paralogue 2, preparations]{ends="the battle starts"}

::::step{#026-paralogue-2-marry at="My Castle, then the preparations" kind=prep priority=required est=9m learn="hb:11-children#what-a-child-inherits,hb:10-supports#how-points-work" missable="What the child inherits is settled by this map. Arrange both parents' skills before you start it"}
### Check Corrin's marriage and choose the team
The map opens when Corrin has watched the **S** talk with her husband.

:::variant{when="pass:birthright"}
1. Watch **S** with **Kaze**. **Not there yet?** Play [Chapter 11](step:028-birthright-chapter-11-prepare@birthright) first, with six fights as a pair, then come back. Nothing is lost.
2. In the skill list, put **Poison Strike** in Kaze's last slot. If Corrin has read **Paragon**, put it in hers.
3. **Cells:** the Prison must stand and have **two free cells**.
4. **Team:** Orochi and Hayato, Corrin and Kaze, Saizo and Azura, Silas and Sakura, Hinoka and Azama, Rinkah and Jakob. Saizo with Azura and Silas with Sakura need six fights each for **S**.
5. Orochi carries an [Ox Spirit](db:items/item-ox-spirit), the scroll that hits best.
:::
:::variant{when="pass:conquest"}
1. Watch **S** with **Jakob**. **Not there yet?** Play Chapter 10 first, with six fights as a pair, then come back.
2. In the skill list, put **Resistance +2** in Jakob's last slot. Corrin has nothing special to hand down yet.
3. **Team:** everybody fits. Corrin and Jakob, Effie and Arthur, Silas and Elise, Odin and Azura, Niles and Mozu, and Nyx.
4. Six fights each for Odin and Azura, Niles and Mozu, Silas and Elise. Odin and Azura have the least time left. Azura's songs for Odin count too.
:::
:::variant{when="pass:revelation"}
1. Watch **S** with **Jakob**. **Not there yet?** Play Chapter 10 first, with six fights as a pair, then come back.
2. In the skill list, put **Resistance +2** in Jakob's last slot. Corrin has nothing special to hand down yet.
3. **Team:** everybody fits. Corrin and Jakob, Kaze and Azura, Subaki and Sakura, Hana and Hayato, Gunter, Mozu and Rinkah.
4. Six fights each for Kaze and Azura, Subaki and Sakura, Hana and Hayato. Kaze and Azura have the least time left.
:::

Then, in every campaign: copy your save to **slot 2**, and give each fighter a [Vulnerary](db:items/item-vulnerary).

Done when: Corrin is married, the skills are arranged and the team is chosen.
::::

::area[Paralogue 2, the battle]{ends="the last enemy falls"}

::::step{#026-paralogue-2-kana at="From turn 1" kind=recruit priority=required est=3m}
### Keep Kana out of trouble
[Kana](db:units/unit-kana) stands at the **north end of the inner court** and acts by himself. He waits until an enemy comes near, then turns into a dragon and attacks. He joins when the battle is won, with a [Dragonstone](db:items/item-dragonstone).

:::variant{when="!mod:abyssal-bloodline"}
If he falls, he only retreats and still joins.
:::
:::variant{when="mod:abyssal-bloodline"}
**If he falls, the game is over.** Two enemies carry a **Wyrmslayer**, a sword that kills dragons. Heal him every turn he is hurt.
:::

The fewer enemies reach him, the more experience is left for your team.

Done when: the battle is won and Kana is in the army.
::::

:::::step{#026-paralogue-2-prisoner at="Turns 8 to 10" kind=collect priority=required est=9m when="pass:birthright" learn="hb:14-prisoners#who-can-capture" missable="The two brothers come only on this map, at the end of turn 8. If every other enemy is dead before that, the battle ends without them" risk="Each has 38 HP and 23 Strength before the axe is counted"}
### Capture Lloyd and Llewelyn
[Lloyd](db:units/unit-lloyd) and [Llewelyn](db:units/unit-llewelyn) come in together from the **east edge**, just below the middle. Both are captured by **Orochi**, and only her blow counts.

- She needs a **scroll** and must bring the target to 0 HP. Pick **Capture** in place of **Attack**. The forecast shows a lower chance to hit.
- Defence 14, Resistance 5. They strike twice below 14 Speed.
- **Keep an enemy alive until turn 8 is over.**

::::plan
1. Two sturdy pairs wait near the eastern bridge on turn 8, out of the brothers' reach. Orochi stands behind them.
2. **Weaken with small hits:** Jakob's dagger, or Saizo's or Kaze's shuriken. **Azama can't attack:** a Monk only carries staves. Never let a strong unit or a counter-attack finish one.
3. When the forecast says Orochi's hit is enough, use **Capture**. If she misses, she can try again after Azura's song.
4. Take the first one before you touch the second. Your sturdiest pair keeps him busy, best with a sword or a scroll: both beat axes.
:::variant{when="mod:abyssal-bloodline"}
5. **Llewelyn throws damage back**: blades from the next tile, and **magic from any distance**. Weaken him with **bows or shuriken from two tiles away**, never with scrolls, and send Orochi in with full health for the last blow only.
:::
::::

After each battle from now on, make **one attempt to persuade** a prisoner in the Prison. Each brother gives in after three.

Done when: both are in the Prison.
:::::

::::step{#026-paralogue-2-items at="Turns 7 to 10" kind=collect priority=recommended est=3m when="mod:abyssal-bloodline" missable="Lost if the battle ends before the carriers arrive or fall" ifSkipped="One Wyrmslayer and two spare seals less"}
### Take the sword and the two seals
- The **leader**, a Swordmaster at the south edge: [Wyrmslayer](db:items/item-wyrmslayer). Very strong against dragons and wyvern riders later on.
- The **two Berserkers** that arrive from the east at the end of turn 8: a [Friendship Seal](db:items/item-friendship-seal) each. Both are spare.

:::variant{when="pass:birthright"}
**Capturing the two matters more.** If a captured man doesn't hand over his seal, nothing you need is lost.
:::

Done when: the Wyrmslayer is yours and both Berserkers are beaten.
::::

:::::step{#026-paralogue-2-clear at="The whole map" kind=story priority=required est=36m learn="hb:05-lunatic#enemy-orders,hb:02-basics#dragon-veins" risk="Three Falcon Knights strike on the second enemy turn and fly over every moat. Fresh groups appear at the corners from turn 10"}
### Clear Paralogue 2
**Goal:** defeat all 27 enemies and whoever arrives later. You lose if Corrin falls. Map facts: [Paralogue 2](db:maps/map-paralogue-2).

- The town has an **inner court** (Kana and half of your start places) with a moat round it, a second moat further out, and a third across the south.
- **Glowing tiles** switch a moat between full and dry. The two for the inner moat lie left and right of Kana. **Full moats leave only bridges for enemies on foot.** If water is in the inner moat, leave its tiles alone. If it's dry, let Corrin fill it on turn 1.
- Over the full inner moat lead three narrow bridges: **south**, **east** and **northwest**.
- Bring bows and magic for the fliers.

::::threats
- **Every group has its turn.** It waits until then, or until you are in reach:
  - **Turn 1:** three Sky Knights from the south.
  - **Turn 2: three Falcon Knights** from the south (35 HP, 23 Resistance). When they attack, they strike twice below **22 Speed**.
  - **Turn 3, west:** a strong **Swordmaster** and three Samurai. He strikes twice below 19 Speed and hits first when he is hurt.
  - **Turn 4, west:** three Diviners.
  - **Turn 5, east:** a **Spear Master** (25 Strength) and three Spear Fighters.
  - **Turn 6, northeast:** three Archers.
  - **Turn 7, south:** the leader, a Swordmaster, with two Archers and two Diviners.
- **Arrivals** at the end of these enemy turns:
  - **Turn 8:** two **Berserkers** at the east edge.
  - **Turns 10 and 14:** three each in the southwest and southeast corners.
  - **Turn 11:** three at the east edge. **Turn 13:** three in the northwest corner.
- You can't block any of them.
:::variant{when="mod:abyssal-bloodline"}
- The **leader** and the **western Swordmaster** carry a Wyrmslayer. Keep Corrin and Kana away from both.
- **Diviners** throw melee damage back. Hit them from two tiles away. **Llewelyn**, one of the two Berserkers, throws back melee damage and also magic from any distance: use bows or shuriken from two tiles away.
:::
::::

::::plan
1. **Turn 1:** pull everyone into the inner court. One pair behind each of the three bridges, everyone frail in the middle, two tiles from the moat.
2. A strong pair may kill the **northeast Archers** and their healer first. They sleep until turn 6. Be back by turn 3.
3. **Turns 1 to 3, the fliers:** let them attack your sturdiest pairs, then shoot them down. The Falcon Knights have high Resistance: use bows and blades for them, magic for the others.
4. **Turns 3 to 5, west:** the Samurai and the Swordmaster arrive at the south and northwest bridges. Lances and naginatas beat swords. Kill the Swordmaster in one turn, from two tiles away if you can.
5. **Turns 5 to 7, east:** axes, clubs and bows beat the spears.
6. **Turn 8 on:** the leader's group comes up from the south. Meet it at the south bridge. Stay out of the Berserkers' reach until you strike.
:::variant{when="!mod:abyssal-bloodline"}
   They have 5 Resistance: use magic.
:::
:::variant{when="mod:abyssal-bloodline"}
   They have 5 Resistance, but use magic only on the one **without** Countermagic. Llewelyn needs bows or shuriken.
:::
:::variant{when="pass:birthright"}
7. **Capture both Berserkers** before you kill the last of the others.
:::
:::variant{when="!pass:birthright"}
7. If all others are dead before turn 8 is over, the battle is simply won.
:::
8. Try to finish by about **turn 10**. Later arrivals are strong but come in small groups: take them at the bridges, the same way.

**If a bridge falls**, step back one tile and close the gap in the court. Nobody runs to the corners, the arrivals appear there.
::::

Done when: the battle is won and everyone is alive. Watch the support talks and save in slot 1.
:::::
