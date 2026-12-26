---
id: 031-conquest-chapter-11
title: "Conquest Chapter 11: Rainbow Sage"
spoilerTitle: "Conquest Chapter 11"
summary: "Six rooms joined by stairs, and no hurry at all."
est: 70m
deathRisk: high
repeat: [conquest]
---

Six rooms full of enemies, linked by stairs that only you can use. There's no turn limit and nobody comes from behind. Take one room at a time and rest in between.

::area[Chapter 11, preparations]{ends="the battle starts"}

::::step{#031-conquest-chapter-11-prepare at="Castle and preparations" kind=prep priority=recommended est=6m learn="hb:17-conquest-team#early-middle-late,hb:08-classes#seals"}
### Prepare the team for the six rooms
1. Watch every waiting support talk. Persuade your prisoner once, if he hasn't joined yet.
2. **Effie** at level 12 or more? Use the [Master Seal](db:items/item-master-seal) from the last chapter and make her a **General**.
3. **Eleven places.** Front unit first: **Odin + Azura**, **Niles + Mozu**, **Silas + Elise**, **Corrin + Jakob**, Camilla, Beruka, Effie.
:::variant{when="mod:abyssal-bloodline"}
   You have a twelfth place: **Arthur**, behind Effie.
:::
4. **Six fights together** for the first three pairs. Odin and Azura have the least time left: they need every point from this map and the next.
5. Give each front unit a [Vulnerary](db:items/item-vulnerary). Odin has [Nosferatu](db:items/item-nosferatu), Effie a [Javelin](db:items/item-javelin).
6. Save in slot 1.

Done when: the team is chosen, with Niles for the two chests.
::::

::area[Chapter 11, the battle]{ends="Hinoka falls"}

::::step{#031-conquest-chapter-11-items at="After both side rooms are clear, before the last room" kind=collect priority=recommended est=8m missable="Both chests are lost when Hinoka falls" ifSkipped="2 Magic for Corrin and one special item less"}
### Open both chests
There's no thief. Walk Niles over when the rooms are empty.

- **[Spirit Dust](db:items/item-spirit-dust):** top left corner of the **northwest** room. For **Corrin**: her dragon form fights with Magic.
:::variant{when="!mod:abyssal-bloodline"}
- **[Enfeeble](db:items/item-enfeeble):** top right corner of the **northeast** room. This staff takes 4 off every stat of an enemy. It has four uses. One is meant for the next chapter, the rest for much later.
:::
:::variant{when="mod:abyssal-bloodline"}
- **[Dual Yumi](db:items/item-dual-yumi):** top right corner of the **northeast** room. A bow for Niles once he has rank C.
:::

Done when: both chests are open.
::::

:::::step{#031-conquest-chapter-11-clear at="The whole map" kind=boss priority=required est=50m learn="hb:05-lunatic#luring,hb:07-stances#attack-stance" risk="Some enemies swap places with your unit and pull it into the middle of their room. One priest halves a unit's health for the rest of the map"}
### Clear Chapter 11
**Goal:** defeat **Hinoka** in the northern room. You lose if Corrin falls. Open the chests first. Map facts: [Chapter 11](db:maps/map-conquest-chapter-11).

- You start in the long room in the **south**. Its left stairs lead to the **southwest** room, its right stairs to the **southeast** room.
- Southwest leads on to **northwest**, southeast to **northeast**. Both of these lead into the **centre**, and the centre's upper stairs to **Hinoka**.
- **Stairs cost nothing.** A unit goes on walking with the movement it has left. Don't stop on a stair tile, or nobody else gets through.
- Enemies can't use stairs. Leave a room, and they walk back to their places.
- Lowered stats come back by 1 a turn. Waiting is free here.

::::threats
- **Southwest, Setsuna's room:** four Archers and a Diviner with **Counter**. Hit them from the next tile on your turn and you take the same damage. Setsuna has no Counter, but answers at one and two tiles.
- **Southeast, Rinkah's room:** four Onis take 6 **Resistance** from whoever fights them, a Ninja takes 6 Speed. Rinkah strikes at one and two tiles.
- **Northeast, Azama's room:** his **Hexing Rod** reaches ten tiles and halves a unit's maximum health until the map ends. Azama has Counter too. Next to him stand four Diviners and an Archer.
- **Northwest, Kaze's room:** four Ninjas and an Oni with **Lunge**. They swap places with you after a hit. The Oni's **Hammer** kills Effie.
- **Centre:** three pairs of Samurai with 16 Speed, a Ninja who takes 4 Defence and a fifth of your health, a Diviner. The left and right pairs have **Lunge**.
- **Hinoka** (34 HP, 11 Defence, 18 Resistance) hits at one and two tiles. Arrows do no extra damage to her. She and her five guards never move.
:::variant{when="!mod:abyssal-bloodline"}
- Azama's rod has only **three uses**. His Diviners and the Archer can survive a killing blow with 1 HP. Ninjas have 15 Speed, Kaze 21.
:::
:::variant{when="mod:abyssal-bloodline"}
- Azama's rod **never runs out**. His Diviners add damage to each other's magic. Ninjas have 17 Speed, Kaze 23.
- An **Archer** with Counter stands right at the centre's upper stairs. A second one rides behind Hinoka. Both are deadly to Camilla and Beruka.
:::
::::

::::plan
1. **Southwest:** Odin with Nosferatu goes in and lets them come. He heals with every hit, and Counter does nothing when **they** attack. Azura steps out to sing. Niles shoots from two tiles.
2. **Southeast:** Camilla waits just inside the stairs and kills Onis as they come. Elise and Corrin finish wounded ones with magic, for the experience. Then wait six turns until everyone's Resistance is back.
3. **Northeast:** go in from the southeast room. **Jakob** in front, Corrin behind him, with a [Resistance Tonic](db:items/item-resistance-tonic) and full health. He ends his turn at the edge of the Diviners' reach, so that only one or two come. If the rod hits him, it hurts less than on a fighter. Kill the Archer before Camilla or Beruka comes near.
4. **Azama:** two or three units in one turn, from two tiles away if you can.
:::variant{when="mod:abyssal-bloodline"}
   Don't try to use up his rod. Once the Diviners are dead, rush him.
:::
5. **Centre:** the hardest room. Your sturdiest pair takes a [Defense Tonic](db:items/item-defense-tonic), goes in from the lower right corner and stands **one tile beside the stairs**. Only one or two enemies should reach it. After their turn, kill what came, or walk out again.
6. Don't go deeper unless the unit still has the movement to get back to a stair. Keep a healer and Azura one room behind.
7. **Northwest, from behind:** the centre's **lower left** stairs come up right beside the Ninjas. Send your strongest hitters up in the same turn and kill as many as you can. A dead Ninja can't swap. If two or more are left, step back down and try again next turn.
8. The Oni with the Hammer is slow and has 4 Resistance: magic.
9. **Hinoka:** heal everyone to full first. Nobody here moves, so gather out of their reach. Every tile from which you hit a guard is in **Hinoka's** reach too, so only sturdy units go forward, and hurt ones step back. First the two Sky Knights, then the Samurai, then Hinoka in one turn. Use blades and bows, her Resistance is high.

**A unit got stuck in the centre?** Pair it up at once, with the healthier one in front. Azura's song gives it a second walk to the stairs.
::::

Done when: Hinoka is beaten, both chests are open and nobody fell.
:::::

::area[After Chapter 11]{ends="you leave the castle"}

:::step{#031-conquest-chapter-11-kaze at="As the battle ends" kind=recruit priority=required est=3m learn="hb:10-supports#couples-in-conquest"}
### Welcome Kaze
[Kaze](db:units/unit-kaze) joins by himself, whatever happened to him in the battle. He's back at level 9, faster than anyone else here, and opens doors and chests without a key.

1. From now on **Nyx** rides behind him. They have no map to spare, so give them six fights every time.
2. Watch the new talks and use the Spirit Dust.
3. Save in slot 1.

Done when: Kaze is in the army and the game is saved.
:::

:::step{#031-conquest-chapter-11-rinkah at="As the battle ends" kind=recruit priority=required est=3m when="mod:abyssal-bloodline"}
### Welcome Rinkah
[Rinkah](db:units/unit-rinkah) joins together with Kaze, as a level 10 Oni Savage with two clubs. The team is full, so she stays in the castle as a spare.

Done when: Rinkah is on your unit list.
:::
