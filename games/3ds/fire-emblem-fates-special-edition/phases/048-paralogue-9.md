---
id: 048-paralogue-9
title: "Paralogue 9: Asugi"
spoilerTitle: "Paralogue 9"
summary: "A child joins the army."
est: 60m
deathRisk: high
repeat: [birthright, revelation]
---

A race through a walled hideout. The leader has to be beaten in about eight turns, before Saizo's son is out of the door.

::area[Paralogue 9, preparations]{ends="the battle starts"}

:::::step{#048-paralogue-9-marry at="Castle, before you open the map" kind=prep priority=required est=9m learn="hb:11-children#what-a-child-inherits,hb:08-classes#seals"}
### Check the marriage and what Asugi inherits
1. In the castle, watch **every waiting support talk**. **Saizo** must be married: rank **S**.
2. Save a copy in **slot 2**.
3. Asugi already knows [Locktouch](db:skills/skill-locktouch) and [Poison Strike](db:skills/skill-poison-strike), so only his mother can add something.

:::variant{when="pass:birthright"}
**The mother is Azura.** Put [Inspiring Song](db:skills/skill-inspiring-song) in her slot 5 if she knows it.

- **Four promotions now.** Raise the Rod Shop and the Dawn Armory to level 2, then buy four [Master Seals](db:items/item-master-seal) for 8,000 gold. From level 10 on: Kagero and Saizo become Master Ninjas, Oboro a Spear Master, Hana a Swordmaster. If the gold is short, Hana waits. If the **Veteran Intuition** book is still in the convoy, she can read it from level 10 on.
- **Empty one Prison cell.** You want a prisoner here, and level 1 holds two.
- **Twelve places**, the first name in front: Saizo + Azura, **Ryoma + Kagero**, Kaden + Mozu, **Orochi + Hayato**, Corrin + Kaze, Takumi + Oboro.
- Ryoma + Kagero are a new couple. Kaden + Mozu need this map for their marriage. Six fights each.
- No healer comes along: two Vulneraries for every pair.
:::
:::variant{when="pass:revelation"}
**The mother is Mozu.** Put [Aptitude](db:skills/skill-aptitude) in her slot 5.

- **Twelve places**, the first name in front: Saizo + Mozu, Corrin + Jakob, Kaden + Orochi, Arthur + Elise, Silas + Beruka, Benny + Selena. The last four couples need six fights each.
- Elise and Jakob step out to heal.
:::

4. **Leave Rescue at home.** A Rescue staff could put Asugi beside another exit, and then the map is lost.

Done when: Saizo is married, the bags are packed and Paralogue 9 can be chosen.
:::::

::area[Paralogue 9, the battle]{ends="the leader falls"}

:::step{#048-paralogue-9-asugi at="The whole map" kind=recruit priority=required est=3m missable="If Asugi walks out, about turn 9, the battle is lost. If he falls, he is lost for good"}
### Recruit Asugi
[Asugi](db:units/unit-asugi) walks by himself. He starts in the **southeast room**, goes north through the eastern rooms and then west along the top corridor. The way out is a gap in the **middle of the north wall**.

- The enemies ignore him. You can't stop him by talking.
- When the leader is beaten in time, he joins as a [Ninja](db:classes/class-ninja).
- At the start of every turn, look where he is. **When he has reached the top corridor, one or two turns are left.** Then only the leader matters.

Done when: the battle is won and Asugi is in the army.
:::

::::step{#048-paralogue-9-prisoner at="The last blow on the leader" kind=collect priority=required est=5m when="pass:birthright" learn="hb:14-prisoners#who-can-capture,hb:14-prisoners#the-prison" missable="Funke can only be caught here, by Orochi, and only with a free Prison cell. If anyone else lands the last blow, he is gone"}
### Capture Funke
[Funke](db:units/unit-funke) is the leader. Catching him also wins the map.

1. Weaken him until **one hit from Orochi** beats him. Press **A** and compare: her damage has to be at least his HP.
2. Orochi stands in front of Hayato, attacks and picks **Capture** instead of a normal attack. An [Ox Spirit](db:items/item-ox-spirit) hits more surely than a stronger scroll.
3. Afterwards talk to him in the **Prison** after every battle.

:::variant{when="!mod:abyssal-bloodline"}
Three attempts win him over.
:::
:::variant{when="mod:abyssal-bloodline"}
Five attempts win him over. A bribe is quicker if you need the cell for the next prisoner.
:::

:::plan
At this point he has 41 HP, 13 Defence and 15 Resistance. Saizo's or Kaze's shuriken take little HP and lower his stats, so they're the best way to prepare him. Keep Ryoma away: he kills him by accident. If Funke falls to someone else, the prisoner is lost: load slot 1 and play the map again.
:::

Done when: Funke is in the Prison.
::::

::::step{#048-paralogue-9-items at="Before the leader falls" kind=collect priority=recommended est=5m missable="The map ends when the leader falls" ifSkipped="Nothing the route needs"}
### Take the map's items
Four enemies drop a [Door Key](db:items/item-door-key). Take what falls on your way, but don't make a detour. Saizo opens doors without a key.

- The **Diviner** in the first room north of your start.
- The **Ninja** in the northwestern room.
- The **Fighter** in the western room.
- The **Ninja** in the southwestern room.

:::variant{when="mod:abyssal-bloodline & pass:revelation"}
The leader drops a [Silver Bow](db:items/item-silver-bow). It's for Takumi.
:::
:::variant{when="mod:abyssal-bloodline & pass:birthright"}
The leader drops a [Silver Bow](db:items/item-silver-bow) when he's beaten. You get it when he's **captured** too.
:::

Done when: you've picked up the keys on your way.
::::

:::::step{#048-paralogue-9-clear at="The whole map" kind=boss priority=required est=38m learn="hb:02-basics#dragon-veins" risk="Asugi leaves about turn 9 and the battle is lost with him. Several groups of enemies can meet in the room where you fight"}
### Clear Paralogue 9
**Goal:** defeat the leader before Asugi escapes. You also lose if Corrin falls. The leader starts in the **northwest corner**. You start in the **south**, in a closed room.

- **Three glowing tiles break walls**, and each opens the way to the next room. Corrin uses them:
  1. In your start room, three tiles north of her. It opens the wall to the **first room**.
  2. In the **second room**, west of the first, at the top in the middle. It opens the wall to the **third room**, north of it.
  3. In the third room, at the top. It opens the wall to the **corridor** in the far north, where the leader is.

Map facts: [Paralogue 9](db:maps/map-paralogue-9).

::::threats
- **The leader and five companions** hunt you from turn 1, but walls and doors hold them in the northern corridor until you open the way. He shoots from two tiles away.
- **A second group** of eight does the same in the west and southwest. A third waits in the north and east.
- In the rooms on your way, enemies attack when you come into reach.
- **The second glowing tile** has two effects more. A thief opens the **southern door of the second room** and lets the southwestern group in. An Oni Savage comes up the **stairs in the middle of the first room**, behind you, and an Outlaw appears in the southwest.
- **The third one** calls a Fighter and a Mercenary behind the leader, and a Dark Mage and a Ninja in the room north of the first. A thief in the western room starts opening doors too.
- Those arrivals appear at the end of the enemy's turn and attack one turn later. **Count on the same arrivals once more on the next turn.**
:::variant{when="!mod:abyssal-bloodline"}
- The leader (41 HP, 13 Defence, 15 Resistance, 15 Speed) has only a Silver Bow. He **can't strike back at a unit right next to him**.
:::
:::variant{when="mod:abyssal-bloodline"}
- The leader (41 HP, 13 Defence, 15 Resistance, 21 Speed) also has a Mini Bow, so he strikes back **next to him too**, and he wounds everyone near his target.
- **Diviners throw melee damage back.** Beat them from two tiles away. Mercenaries hit hard when they strike back, and one in the second room carries a **Wyrmslayer** against Corrin.
:::
::::

::::plan
1. **Turn 1:** everyone moves up, then Corrin uses the first tile. The way out is two tiles wide.
2. **Turns 2 and 3:** the strongest pair goes in first and kills the enemies beside the opening. Then go **west** through the short passage at the height of the stairs. One pair stays **on the stairs**: nobody can come up while someone stands there.
3. **Turns 3 and 4:** clear the second room. Before Corrin uses its tile, a sturdy pair stands **right in front of the southern door**. Only one enemy can attack there.
4. **Turn 4 or 5:** use the second tile. The strong pairs go north and clear the third room.
5. **Turn 5 or 6:** when the third room is empty and everyone is healed, use the third tile. Place two sturdy pairs side by side in front of the gap. The leader's group runs into them.
6. **The leader comes too.** Kill his companions first, but only while Asugi is still in the eastern rooms.
:::variant{when="pass:birthright"}
7. **By turn 8:** weaken him and let Orochi capture him, as described above.
:::
:::variant{when="pass:revelation"}
7. **By turn 8:** beat him with Corrin and Saizo.
:::

**If you're late:** on turn 6 at the latest the third wall must be open. If he hangs back in the corridor, send your two fastest pairs after him and leave the rest to hold the gap.
::::

Done when: the leader is beaten and Asugi has joined. Save in slot 1.
:::::
