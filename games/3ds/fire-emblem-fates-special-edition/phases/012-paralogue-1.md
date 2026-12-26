---
id: 012-paralogue-1
title: "Paralogue 1: Mozu"
spoilerTitle: "Paralogue 1"
summary: "Mozu joins here if she survives."
est: 50m
deathRisk: high
repeat: [birthright, conquest, revelation]
---

A village has been overrun by Faceless, and one villager is still alive. The monsters come one or two at a time and only hit what stands beside them. That makes this a good map for weak units.

::area[Before the village]{ends="the battle starts"}

::::step{#012-paralogue-1-prepare at="My Castle, then the preparation screen" kind=prep priority=recommended est=7m learn="hb:10-supports#how-points-work"}
### Prepare the team
Paralogues are side battles on the world map. This one has **eight** places, and Corrin must go.

1. Copy slot 1 to **slot 2**.
2. In the castle, watch every waiting **support talk**.
3. Give each front unit a [Vulnerary](db:items/item-vulnerary).
4. Bring these pairs, front unit first:
:::variant{when="pass:birthright"}
- **Corrin + Kaze**, the couple to look after most
- **Rinkah + Jakob**
- **Saizo + Azura**
- **Silas + Sakura**
:::
:::variant{when="pass:conquest"}
- **Corrin + Jakob**
- **Effie + Arthur**
- **Silas + Elise**

You have only these six, and that's enough.
:::
:::variant{when="pass:revelation"}
- **Corrin + Jakob**
- **Kaze + Azura**
- **Subaki + Sakura**
- **Hana** and **Gunter** stand beside them
:::

Singers and healers step out of a pair to act. Put them back in when enemies are near.

Done when: the team is set and nobody in front is without a Vulnerary.
::::

::area[The overrun village]{ends="the last monster falls"}

::::step{#012-paralogue-1-mozu at="South, in the middle, by turn 5" kind=recruit priority=required est=3m missable="Mozu has 16 HP and is attacked from about turn 6. If she dies, she is gone for this campaign"}
### Corrin talks to Mozu
[Mozu](db:units/unit-mozu) stands still in the **middle of the southern edge**. You start in the north-east.

1. Clear the way as the battle step describes and move **Corrin** next to her by **turn 5**.
2. Pick **Talk**. She joins at once.
3. Put her into the back of a pair the same turn.

If she is still alive when the battle ends, she joins even without the talk. But then she stands alone among the monsters.
:::variant{when="mod:abyssal-bloodline"}

She brings a [Heart Seal](db:items/item-heart-seal), and she earns double experience.
:::

Done when: Mozu is under your control.
::::

:::::step{#012-paralogue-1-clear at="The whole map" kind=story priority=required est=40m learn="hb:05-lunatic#luring" risk="The monsters hit hard: a unit with little Defence survives two hits at most"}
### Clear Paralogue 1
**Goal:** defeat all 19 Faceless. You lose if Corrin falls. No chests, no Dragon Veins, no one comes later.

- They **never strike from a distance**. Everyone with a dagger, bow, spell or scroll attacks from two tiles away without a counter-attack.
- Kills are best shared between those with the lowest level.

Map facts: [Paralogue 1](db:maps/map-paralogue-1).

::::threats
- **Four hunt you from turn 1**, from the north, the north-west, the east and the south-east. The one in the **east** is there first.
- **Two on the western edge** set off on **turn 5**.
- **The others wait** until someone is in reach.
- **The boss** in the north-west has 17 Defence. Ordinary weapons hardly scratch him, magic does.
:::variant{when="!mod:abyssal-bloodline"}
- The common ones have 25 HP, 11 Strength and 9 Speed. With 5 Speed or more you aren't struck twice. You need 14 to strike twice.
- The boss never leaves his tile.
:::
:::variant{when="mod:abyssal-bloodline"}
- The common ones have 28 HP, 11 Strength and 12 Speed. With 8 Speed or more you aren't struck twice. You need 17 to strike twice.
- Some lower your Defence with a hit, others take a fifth of your health after the fight.
- **The boss moves** as soon as someone is in his reach. Fighting him costs Speed and a fifth of your health.
:::
::::

::::plan
1. **Turn 1:** go for the hunter from the **east** with everybody. Two units side by side should finish him.
2. **Turns 2 to 4:** move south as one group. Kill the one from the south-east, then pull the southern ones **one at a time**: a sturdy pair at the edge of the reach, the others behind.
3. The two hunters from the north arrive behind you. Keep a second sturdy pair at the rear, healers in the middle.
4. **By turn 5:** Corrin reaches Mozu and talks.
5. Stay in the south for the two from the western edge. Mozu may give the last hit to a monster that's nearly dead, from beside a strong partner. Then she goes back behind someone.
6. Go north along the **west** side and pull the rest one by one.
7. **The boss last.** Heal up, then strike him with spells or as a dragon, and pull back whoever has been hit.
8. **Two monsters reach a weak unit?** Pair the unit up behind a healthy one. The back unit can't be hurt.
::::

Done when: the last Faceless has fallen and Mozu is with you. Save in **slot 1**.
:::::

::area[After the village]{ends="Mozu has her place"}

::::step{#012-paralogue-1-after at="My Castle" kind=prep priority=optional est=2m ifSkipped="You choose the next building on your next visit instead"}
### Give Mozu a rest
She stays at home for now and comes along again when a later step asks for her.

:::variant{when="pass:birthright"}
1. Hold on to the new Dragon Vein Point. It pays for the **Prison** after Chapter 8.
2. Mozu will marry :spoiler[Kaden], who joins later.
:::
:::variant{when="pass:conquest"}
1. Spend the new point on the next open item in this order: Staff Store, Dusk Armory, Mess Hall.
2. Mozu will marry :spoiler[Niles], who joins in the next chapter.
:::
:::variant{when="pass:revelation"}
1. Spend the new point on the next open item in this order: both armories, Rod Shop, Staff Store, Mess Hall.
2. Mozu will marry :spoiler[Saizo], who joins later.
3. You now have eight fighters. This is the moment for the two maps you left out: [Boo Camp](step:009-supplies-1-levels) and [Ghostly Gold](step:009-supplies-1-gold).
:::
:::variant{when="mod:abyssal-bloodline"}

Keep her **Heart Seal** unused for now.
:::

Done when: the point is spent or saved as planned.
::::
