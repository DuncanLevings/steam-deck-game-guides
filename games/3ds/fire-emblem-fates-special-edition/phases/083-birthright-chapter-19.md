---
id: 083-birthright-chapter-19
title: "Birthright Chapter 19: Rainbow Sage"
spoilerTitle: "Birthright Chapter 19"
summary: "Small rooms joined by stairs. Nobody chases you, so take your time."
est: 60m
deathRisk: high
repeat: [birthright]
---

The calmest map of the campaign: no reinforcements, and nobody follows you. Split the army by weapon. Enemies in the west fall to steel, those in the east to magic.

::area[My Castle, before Chapter 19]{ends="you open Chapter 19"}

::::step{#083-birthright-chapter-19-castle-izana at="My Castle" kind=recruit priority=required est=4m learn="hb:12-castle#castle-recruits"}
### Recruit Izana in the castle
[Izana](db:units/unit-izana), the cheerful lord of Izumo, visits after Chapter 18. He joins for free.

1. Walk through the castle and talk to him.

:::variant{when="!mod:abyssal-bloodline"}
2. **He isn't there?** The **Hot Spring** must stand at **level 3**, and you must win one battle after building it. Build it now if it's missing. Then he comes after Chapter 19: look again before Chapter 20.
:::
:::variant{when="mod:abyssal-bloodline"}
2. He needs no building. **He isn't there?** Leave the castle, come back, and look again after the next battle.
:::

3. He is a promoted mage with 23 Magic. In this guide he stays home. Take him if **Orochi** or **Hayato** has fallen behind.

Done when: Izana is in the unit list.
::::

::area[Chapter 19, preparations]{ends="the battle starts"}

::::step{#083-birthright-chapter-19-prepare at="My Castle and preparations" kind=prep priority=recommended est=6m learn="hb:16-birthright-team#early-middle-late" ifSkipped="One side of the map takes much longer, because its enemies shrug off the wrong kind of attack"}
### Pick two teams of seven
1. Watch every waiting support talk. Persuade once in the Prison.
2. **West team, steel:** Ryoma + Kagero, Takumi + Oboro, **Hinoka**, **Saizo**, **Jakob** as healer.
3. **East team, magic:** Corrin + Kaze, Orochi + Hayato, Azama, **Sakura** as healer, **Azura** to sing.
4. **Saizo** and **Kaze** open one chest each. Corrin carries the [Horse Spirit](db:items/item-horse-spirit) or a tome, Orochi her strongest scroll.
5. On the map, put the west team on the left half of the start places and the east team on the right half.
6. Save in slot 1.

Kaden stays home this time. He strikes with claws, and the armoured east needs magic.

Done when: fourteen are chosen, with a chest opener and a healer on each side.
::::

::area[Chapter 19, the battle]{ends="the map's goal is met"}

:::::step{#083-birthright-chapter-19-items at="Alongside the battle, room by room" kind=collect priority=recommended est=8m learn="hb:16-birthright-team#core-team" missable="Both chests and every carrier must be done before the goal is met" ifSkipped="Two rare rods or staves, strong weapons and money or seals less"}
### Empty both chests and every bag
:::variant{when="!mod:abyssal-bloodline"}
**Chests:**
- **Northwest room**, top left corner: [Hexing Rod](db:items/item-hexing-rod). **Never use it before the last boss.**
- **Northeast room**, top right corner: [Wane Festal](db:items/item-wane-festal), for **Azama**.

**In the west:**
- Southwest room, top left: [Master Seal](db:items/item-master-seal).

**In the east:**
- Southeast room, beside the stairs where you arrive: [Rabbit Spirit](db:items/item-rabbit-spirit), for **Orochi**.
- Southeast room, on the stairs that lead on: a second Master Seal.
- Northeast room, the two at the top: [Silver Club](db:items/item-silver-club) and [Silver Katana](db:items/item-silver-katana), for **Rinkah** and **Hana**.

**In the middle:**
- The ninja on the right: [Flame Shuriken](db:items/item-flame-shuriken), for **Saizo**. The monk on the left: [Bloom Festal](db:items/item-bloom-festal).
- Last room, right of the leader: [Bolt Naginata](db:items/item-bolt-naginata), for **Hinoka**.
:::
:::variant{when="mod:abyssal-bloodline"}
**Chests:**
- **Northwest room**, top left corner: [Enfeeble](db:items/item-enfeeble), for **Sakura**. It lowers a boss's stats.
- **Northeast room**, top right corner: [Entrap](db:items/item-entrap), for **Sakura**. It pulls an enemy to you.

**In the west:**
- Southwest room, top left: **2,000 gold**. On the stairs that lead on: [Flame Shuriken](db:items/item-flame-shuriken), for **Saizo**.

**In the east:**
- Southeast room, on the stairs that lead on: **2,000 gold**.

**In the middle:**
- The monk on the right: [Bolt Naginata](db:items/item-bolt-naginata), for **Hinoka**.
- The leader: [Beaststone+](db:items/item-beaststone-plus), for **Kaden**. You get it when he falls.
:::

Two enemies, one in the northwest and one in the northeast room, also drop a [Chest Key](db:items/item-chest-key).

Done when: both chests are empty and the carriers are beaten.
:::::

:::::step{#083-birthright-chapter-19-clear at="The whole map" kind=boss priority=required est=42m learn="hb:05-lunatic#luring,hb:05-lunatic#dangerous-skills" risk="Four enemies stand right beside your start places. In the last room one enemy with 40 Strength waits at the top of the stairs"}
### Clear Chapter 19
You lose if Corrin falls. You start in the **south hall**. Map facts: [Chapter 19](db:maps/map-birthright-chapter-19).

:::variant{when="!mod:abyssal-bloodline"}
**Goal:** defeat every enemy.
:::
:::variant{when="mod:abyssal-bloodline"}
**Goal:** defeat the leader in the last room. The map ends at once, so [take everything](step:083-birthright-chapter-19-items) first.
:::

**The stairs:**

- **West:** the start hall's left stairs → southwest room → its top right stairs → northwest room → its right-hand stairs → middle hall.
- **East:** the start hall's right stairs → southeast room → its top left stairs → northeast room → its top left stairs → middle hall.
- **Middle hall:** the stairs at the top centre lead to the last room.

A unit that steps on stairs comes out at once and keeps its remaining movement. **Never end a turn on stairs:** the next one can't follow.

::::threats
- **Every enemy waits.** They step out for someone in reach, and don't follow.
:::variant{when="!mod:abyssal-bloodline"}
- **West:** no Defence at all, about 30 Resistance. Two Generals with 25 Strength beside your start, then archers, a Maid and healers.
- **East:** 25 to 33 Defence, no Resistance. Two riders beside your start, then archers, a mage, Heroes, and two with silver weapons.
- **Middle hall:** two ninjas with **0 Speed**, who strike from two tiles away, and two monks who heal.
- **Last room:** a **Berserker** right in front of the stairs: 40 Strength, but only 15 HP. Beside the leader two Spear Masters with 60 HP and no Strength. Behind him a Swordmaster with **35 Speed** and no Skill, who rarely hits.
- **The leader:** a General with 58 HP, 22 Defence, 13 Resistance. He never moves, and strikes from two tiles away.
:::
:::variant{when="mod:abyssal-bloodline"}
- **West:** no Defence, about 30 Resistance. They dodge **bows and shuriken**, and whoever hits them **from the next tile** takes the same damage.
- **East:** 25 to 33 Defence, no Resistance. Whoever hits them with **magic** takes the same damage, from any distance.
- **Beasts in between:** two foxes in the west (27 Defence, no Resistance, magic comes back) and two wolves in the east (no Defence, blows from beside them come back). They do far more damage to **Hinoka**, who rides, and to Kaden. A third fox waits in the middle hall.
- **Middle hall:** two ninjas with 0 Speed and two monks who lower your stats.
- **Last room:** a **Berserker** right in front of the stairs: 40 Strength, but only 15 HP. Beside the leader two Spear Masters with 60 HP and 29 Strength, who can halve hits on their neighbours. Behind him a Swordmaster with **35 Speed**.
- **The leader:** a General with 60 HP, 26 Defence, 16 Resistance. Nobody hits twice in a fight with him, and he heals every turn.
:::
::::

::::plan
1. **Turn 1:** each team kills the two beside it: Ryoma, Hinoka and Takumi in the west, Corrin and Orochi in the east. Stay in the hall until everyone is healed.
2. **Each new room:** the sturdiest pair goes first and steps off the stairs, the others follow in the same turn. Kill whoever is nearest, then form up around the arrival corner.
3. For the rest: one pair at the edge of an enemy's reach, step back, kill it when it comes. Heal, repeat. There's no hurry.
:::variant{when="mod:abyssal-bloodline"}
- **What comes back at you:** look at the forecast. Strike only if your unit has **more HP than the damage it deals**, and heal after each hit. In the west, Ryoma's own sword and a [Javelin](db:items/item-javelin) in Oboro's hands strike safely from **two tiles away**. Takumi and Saizo stay behind and guard. In the east, Corrin, Orochi and Hayato take turns, one hit each.
- Leave the foxes and wolves for last in each room, and keep Hinoka away from them. They carry nothing. The mages can deal with the western foxes later, or you leave them standing.
:::
4. Both teams meet in the middle hall. Kill the monks first, then the ninjas.
5. **Last room:** everybody at full health and waiting beside the stairs. **Ryoma** goes up first and kills the Berserker in the same turn. The others follow and step aside.
:::variant{when="!mod:abyssal-bloodline"}
6. Corrin and Orochi beat the leader with magic from two tiles away, healed after each answer. The rest finish the Spear Masters and the Swordmaster.
:::
:::variant{when="mod:abyssal-bloodline"}
6. Kill one **Spear Master** first, then the leader in one or two turns with everybody: Ryoma, Hinoka, Orochi, Corrin, Azura's song.
:::
::::

**After the map:** Corrin's sword changes into the [Noble Yato](db:items/item-noble-yato) by itself.
:::variant{when="!mod:abyssal-bloodline"}
The two Master Seals go to **Azama** and **Hayato**.
:::

Done when: the battle is won and everyone is alive. Save in slot 1.
:::::
