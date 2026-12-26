---
id: 018-mountain-village
title: "Mountain Village"
spoilerTitle: "Mountain Village"
summary: "A new recruit, the first smithy and four small quests."
est: 60m
deathRisk: medium
---

North of the coast lies a graveyard, and behind it the first town with a smithy. Read the forging step before you spend any silver.

::area[Mountain Graveyard]{ends="the last of the dead falls"}

:::::step{#018-mountain-village-clear-mountain-graveyard at="The whole map" kind=story priority=required est=25m risk="Seven Revenants come at once. They hit hard side by side, and some poison their target"}
### Clear Mountain Graveyard
**Goal:** defeat all seven **Revenants**. You lose if Celica falls. You may bring Celica and nine more.

- You start along the **south** edge.
- Revenants are slow, walk four tiles and only strike side by side. Magic hurts them most.
- [Seraphim](db:magic/spell-seraphim) triples its might against them. Celica learns it at level 5.
- If Saber has the [Blessed Sword](db:items/item-blessed-sword), it's excellent here.
- A unit standing on a **grave** is hard to hit with weapons. So is an enemy: use magic on those.
- Nothing is dropped here. Save first.

Map facts: [Mountain Graveyard](db:maps/map-mountain-graveyard).

::::threats
- All seven walk at you from turn 1.
:::variant{when="!mod:lunatic"}
- They have 44 to 49 HP and hit for 11 to 14 before Defence. Some carry **Venin Claws**: poison costs 10 HP a turn, but it can't kill.
:::
:::variant{when="mod:lunatic"}
- Four have 52 HP and hit for 28 before Defence. **Three have 67 HP and hit for 43 with poison**, which kills most of your people in two blows. All of them have 17 Speed and strike slower units twice.
- Valbar can take one of them for a turn, two at most if neither has the claws.
:::
::::

::::plan
:::variant{when="!mod:lunatic"}
1. **Turn 1:** don't advance. Stand in a tight block at the south edge, Valbar in front with a shield, Saber and Kamui on his sides, mages behind.
2. **Turn 2:** shoot whatever stops in front of you. Fire, Thunder and Seraphim all work. Finish wounded ones with swords.
3. **Turn 3:** clean up. Heal anyone who is poisoned.

**When it goes wrong:** pull back along the south edge and let Genny heal.
:::
:::variant{when="mod:lunatic"}
1. **Turn 1:** stay on the south edge. Put your sturdiest unit on a **grave** in front, the others at least two tiles behind.
2. Kill **one Revenant at a time from two or three tiles away**. Two Seraphims take about 60 HP. Thunder reaches three tiles.
3. After shooting, step back so that the next one can't reach your mages. Palla and Catria strike the wounded and never end a turn next to a healthy one.
4. Leave the three with 67 HP for last.

**When it goes wrong:** from turn 3 on, pick **Retreat** at the start of your turn, before anyone acts. The beaten ones stay beaten. Heal, and attack the rest again. That's normal here.
:::
::::

:::variant{when="!mod:lunatic"}
Add this battle's turns to your count. Safe target: 3.
:::

Done when: all seven are beaten. More dead return to this spot later, so don't linger on it.
:::::

::area[Mountain Village]{ends="Celica leaves for the desert"}

:::step{#018-mountain-village-ask-atlas-to-join at="The house" kind=recruit priority=required est=5m missable="If nobody has spoken to the man in the house before Grieth's Citadel is cleared, he is gone for good" ifSkipped="One recruit less"}
### Ask Atlas to join
1. Go to the **house** and talk to [Atlas](db:units/unit-atlas). Say **yes**.
2. He's a **Villager** of level 10 and may change class at once. At your next Mila statue make him a **Mercenary**. There is no statue in this town.
3. Until then leave him on the bench. He only has to stay **alive and in the army** for a scene later in this act.

Done when: Atlas is in Celica's army.
:::

::::step{#018-mountain-village-finish-a-dried-delicacy-and-chopped at="The square, then the house" kind=collect priority=required est=10m ifSkipped="No Pegasus Cheese, 100 renown less, and The Stolen Icon stays shut"}
### Do A Dried Delicacy and Chopped!
1. **Square:** pick up Water, Flour and an Orange. Keep the Flour.
2. Talk to the **Fish-crazy Man** and give him the **Dried Shieldfish** from Novis Greatport. You get a [Pegasus Cheese](db:items/item-pegasus-cheese) and 100 renown for **A Dried Delicacy**.
3. Keep the cheese for Celica. She eats it after her class change at the end of this act.
4. **House:** pick up an Orange and talk to the **Lumberjack** about **Chopped!** He wants an axe and keeps it.
:::variant{when="!mod:lunatic"}
5. You have no axe yet. One lies in the next fortress, and you'll be back here right after it. Accept the quest and go on.
:::
:::variant{when="mod:lunatic"}
5. Give him a **Splitting Axe** from Barth or Garth. You get a [Bear Carving](db:items/item-bear-carving).
6. Leave the village, enter again and talk to him once more to accept **The Stolen Icon**.
:::

**No Dried Shieldfish left?** The quest stays open. Come back when you find one.

Done when: the cheese is yours and the Lumberjack's quest is on your list or finished.
::::

:::step{#018-mountain-village-accept-in-search-of-a-son at="The house" kind=prep priority=required est=5m ifSkipped="The journal this quest needs does not appear in Dragon Shrine later"}
### Accept In Search of a Son
1. In the same **house**, talk to the **Tired Lady** and accept **In Search of a Son**.
2. That's all for now. Only after this talk does her son's journal appear, in a shrine you visit later in this act.

Done when: the quest is on your list.
:::

::::step{#018-mountain-village-forge-one-weapon at="The smithy" kind=unlock priority=required est=15m learn="hb:08-forging#silver-and-gold,hb:08-forging#weapons-that-change-into-others" ifSkipped="The accolade Craftsmanship waits, and Celica's best sword comes later"}
### Forge the Golden Dagger
Celica's **Golden Dagger** is the cheapest weapon to forge, and it later turns into her own sword, [Beloved Zofia](db:items/item-beloved-zofia). That sword teaches an art after 25 fights, so start early.

:::variant{when="mod:lunatic"}
**No silver yet?** Celica has almost none. Play [Wretches and Riches](db:maps/map-wretches-and-riches) once with her army: on the world map **Connect**, **Manage DLC**, **Play DLC**. The enemies run away and leave about 240 silver. That pays for the forging here and for the swords you need later in this act.
:::

1. Take the [Golden Dagger](db:items/item-golden-dagger). Saber received it when he joined: look at what he holds, then in the convoy.
2. **Smithy:** pick up the Water, then forge the dagger **twice**. That's 5 silver each time. The first star earns the accolade **Craftsmanship**.
:::variant{when="!mod:lunatic"}
3. The change into Beloved Zofia costs **1 gold**, and you have none. The guide brings you back once you do. **Never swap 500 silver for a gold mark** for it.
:::
:::variant{when="mod:lunatic"}
3. Turn it into **Beloved Zofia** now. It costs **1 gold**: use one of the two Gold Marks from Novis Priory and the Pirate Throne. **Keep the other** for Saber's sword before the citadel.
:::
4. Give the dagger to **Celica** and leave it on her. The 25 fights only start counting once it has become Beloved Zofia. From then on every fight counts, also when she casts spells.
5. Clean the **Rusted Shield** from the Pirate Throne for 10 silver, if you haven't. It's a second shield for the front.
6. Next is Leon: a **Steel Bow** star costs 15 silver. If he still has an Iron Bow, wait. A Steel Bow lies in the next fortress.
7. Keep the rest of your silver. **Never sell a lance.** You need five Steel Lances for a quest in this act.

Done when: Craftsmanship is earned and Celica holds the forged sword.
::::
