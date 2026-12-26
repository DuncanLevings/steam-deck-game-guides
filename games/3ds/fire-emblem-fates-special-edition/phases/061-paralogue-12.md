---
id: 061-paralogue-12
title: "Paralogue 12: Mitama"
spoilerTitle: "Paralogue 12"
summary: "A child joins the army."
est: 60m
deathRisk: high
repeat: [birthright, revelation]
---

A village cut up by streams, with an axeman on almost every bridge. Azama's daughter sleeps in the house in the middle and has to be woken three times.

::area[Paralogue 12, preparations]{ends="the battle starts"}

::::step{#061-paralogue-12-marry at="My Castle, before you open the map" kind=prep priority=required est=7m learn="hb:11-children#what-a-child-inherits" missable="What Mitama inherits is fixed when the map starts"}
### Check the marriage and what Mitama inherits
The map is on the world map once **Azama** is at **S**.

1. Watch every waiting support talk. Azama's list must show **S**.
2. **Hinoka** is the mother. Put **Rally Speed** in her **slot 5** if she has it, else **Darting Blow**.
3. **Azama's** slots don't matter if he only has Miracle and Rally Luck: Mitama knows both.
4. Save in slot 1, then open the map.

**Fourteen units.** Corrin and Azama must come. Front unit first:

:::variant{when="pass:birthright"}
- Hinoka + Azama, Ryoma + Kagero, Corrin + Kaze, Takumi + Oboro, Kaden + Mozu, Hana + Subaki, Azura, Sakura.
- All these couples should be at S already. If one isn't, it fights together here.
:::
:::variant{when="pass:revelation"}
- Hinoka + Azama, Corrin + Jakob, Ryoma + Kagero, Xander + Effie, Leo + Charlotte, Selena + Benny, Odin + Nyx.
- **Odin + Nyx** need six fights together here. They reach S with this map only if they rode in the second castle invasion and in Paralogues 11, 10 and 5 too. **One missed:** they make it up in Paralogue 17. **Two missed:** they ride in Paralogue 22 **and** Paralogue 17. **More:** Paralogue 20 has to wait, but it must be won before Chapter 18.
:::

Bring thrown weapons and tomes for the axemen on the bridges, and a **Resistance** tonic for Azama.

Done when: Azama shows S, the skill is in slot 5 and the game is saved.
::::

::area[Paralogue 12, the battle]{ends="the last enemy falls"}

:::::step{#061-paralogue-12-mitama at="Turns 4 to 6" kind=recruit priority=required est=12m risk="Four Outlaws walk to the house to wreck it. The first can be there around turn 7"}
### Recruit Mitama
[Mitama](db:units/unit-mitama) sleeps in the **house in the centre** of the map. Azama stands on its door, at the lower side, and picks **Visit**, **three times on three turns**.

- **Three visits:** she joins at once and brings a [Wane Festal](db:items/item-wane-festal), a staff that heals from up to ten tiles away.
:::variant{when="mod:abyssal-bloodline"}
- With three visits she also brings an [Enfeeble](db:items/item-enfeeble) staff.
:::
- **Fewer:** she joins after the battle with a plain [Bloom Festal](db:items/item-bloom-festal). She can't be lost, but the good staff is.

::::plan
1. **Clear the island first:** the axeman on the south bridge, the archer behind him and the Ninja just south of the house. See the [battle plan](step:061-paralogue-12-clear).
2. **Hinoka** carries Azama to the tile below the door. **Switch**, and Azama visits.
3. None of the enemies who stand still can reach the door. What comes from outside can, so stand sturdy units left and right of him.
4. He stays on the door and visits again on the next two turns.
5. **Outlaws:** the one from the north arrives first, about turn 7. The one from the southwest follows, then the two from the northwest and the east. Each dies to one strong unit. Kill them on the way, or be done by turn 6.
6. The house falls before the third visit? Go on if you can live without the staff. Otherwise reset.
::::

Done when: Mitama stands on the map in blue with the Wane Festal.
:::::

:::::step{#061-paralogue-12-clear at="The whole map" kind=boss priority=required est=41m learn="hb:02-basics#dragon-veins,hb:05-lunatic#enemy-orders" risk="Seven enemies set out on turn 4, seven on turn 6 and seven on turn 8, from all edges and from the middle"}
### Clear Paralogue 12
**Goal:** defeat every enemy. You lose if Corrin falls. You start at the **bottom, left of the middle**. The house stands straight north of you. Map facts: [Paralogue 12](db:maps/map-paralogue-12).

- Streams divide the map, and an axeman holds nearly every bridge. They never move.
- Four **Dragon Veins** freeze water so that everyone can walk on it, **enemies too**. You need only one: just **north of the first bridge** above your start, two rows up and one tile to the right. It opens the straight way to the house.
- Place Corrin or another royal near the front, and nobody within **two tiles** of a bridge with an axeman on it.

::::threats
- **Bridges:** twelve axemen with Hand Axes. They hit at one and two tiles.
- **South bridge of the house:** a stronger axeman, and an archer with a Silver Yumi right behind him.
- **The leader**, a General, holds the bridge just **east** of the house. He hits at one or two tiles.
- **Turns 1 to 3:** nobody else moves, unless you step into reach.
- **Turn 4:** seven from the edges: a Paladin and a Ninja from the north, three Archers and an Oni from the east, a Dark Mage from the west.
- **Turn 6:** two Ninjas, four Diviners and an Archer. One Ninja stands **on the house's island**.
- **Turn 8:** three Oni, three Dark Mages and a Paladin.
- **Outlaws** go for the house. They appear at the end of turn 2 in the **southwest corner**, on turn 3 in the northwest, on turn 4 in the east and in the north.
:::variant{when="pass:birthright & !mod:abyssal-bloodline"}
- Bridge axemen have 33 HP or more, and some may be Berserkers by now. The two at the south bridge hit twice anyone under **17 Speed**. The leader has 49 HP, 20 Defence and 9 Resistance.
:::
:::variant{when="pass:revelation & !mod:abyssal-bloodline"}
- Bridge axemen are Berserkers with 43 HP and 28 Strength. The two at the south bridge hit twice anyone under **20 Speed**. The leader has 55 HP, 24 Defence and 12 Resistance.
:::
:::variant{when="pass:birthright & mod:abyssal-bloodline"}
- Bridge axemen have 31 HP. Ninjas hit twice anyone under **16 Speed**. The leader has 49 HP, 23 Defence and 11 Resistance.
:::
:::variant{when="pass:revelation & mod:abyssal-bloodline"}
- Bridge axemen have 36 HP and 23 Strength. Ninjas hit twice anyone under **20 Speed**. The leader has 55 HP, 27 Defence and 14 Resistance.
:::
:::variant{when="mod:abyssal-bloodline"}
- Axemen and leader land more **critical hits** on whoever stands beside them. The archer at the south bridge **can move**, so no tile near the bridge is safe from him: only sturdy units end a turn there, never Hinoka. Nobody hits the leader twice. Diviners have **Counter**, and the Outlaws walk through your line.
:::
::::

::::plan
1. **Turn 1:** kill the axeman on the first bridge north of you with tomes and thrown weapons. If you have attacks left, the one on the bridge to its left too.
2. **Turn 2:** cross. Kill the Dark Mage who stands right beside the **vein**. Then Corrin or another royal steps on it.
3. **Turn 3:** walk north over the ice. The axeman on the south bridge can be hit from **three tiles the archer can't hit from his place**: two below him, and the two slanting below him left and right. Use tomes and thrown weapons.
4. Then someone steps **onto the bridge, right beside the archer**. Bows can't answer there.
5. Kill the Ninja on the island, and start the [three visits](step:061-paralogue-12-mitama).
6. **From turn 4 on** the island is your fortress: one pair on the south bridge, one on the west side, one facing north. Everyone else in the middle, out of the leader's two tiles.
7. One fast pair stays by the first bridge until the Outlaw from the southwest is dead.
8. **The leader:** Resistance is his weak side. Two mages in one turn.
9. After turn 8 nobody new comes. Take the last bridges one by one, from two tiles away.

**If turn 6 or 8 is too much,** pull everybody onto the island. All other veins stay unused, so there are few ways in.
::::

Done when: every enemy is gone, Mitama is in the army and nobody fell. Save in slot 1.
:::::
