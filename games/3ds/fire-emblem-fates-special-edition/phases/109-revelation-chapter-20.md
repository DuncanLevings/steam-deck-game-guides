---
id: 109-revelation-chapter-20
title: "Revelation Chapter 20: Seeds of Doubt"
spoilerTitle: "Revelation Chapter 20"
summary: "Islands and moving bridges, with all the time you need."
est: 75m
deathRisk: high
repeat: [revelation]
---

Islands in the sky, joined by bridges that you move yourself. Hardly any enemy can reach you until you call a bridge, so you choose every fight.

::area[Chapter 20, preparations]{ends="the battle starts"}

::::step{#109-revelation-chapter-20-prepare at="Castle and preparations" kind=prep priority=recommended est=9m learn="hb:13-money#what-to-buy"}
### Shop and pick twelve
1. Watch every waiting support talk. Copy slot 1 to **slot 2**.
2. With the gold from Chapter 19 buy, in this order:
   - a [Freeze](db:items/item-freeze) staff (1,800) and a [Rescue](db:items/item-rescue) staff (3,800), if you have fewer than two of each. Keep them for the last chapters
   - a Master Seal (2,000) for a partner who still needs one

:::variant{when="!mod:abyssal-bloodline"}
3. A chest here holds a Master Seal for Elise, so don't buy hers.
:::
:::variant{when="mod:abyssal-bloodline"}
3. **Elise** at level 15 or higher: buy a [Master Seal](db:items/item-master-seal) and make her a **Strategist** now. You won't find one here.
4. A second [Beast Killer](db:items/item-beast-killer) (2,500) for Xander.
:::

**Twelve places**, the first name in front:

- **Corrin + Jakob**, **Ryoma + Kagero**, **Xander + Effie**, **Camilla + Keaton**
- **Takumi**, **Leo**, **Azura**, **Elise**

**Kagero** can open chests without a key. You start in two groups of six: Xander, Leo and Elise belong into the **right** one, with Ryoma and Kagero. Takumi goes into the **left** one with Corrin and Jakob.

Map facts: [Chapter 20](db:maps/map-revelation-chapter-20).

Done when: twelve are chosen, both groups have a healer and slot 1 is saved.
::::

::area[Chapter 20, the battle]{ends="the leader falls"}

:::::step{#109-revelation-chapter-20-items at="Before the leader falls" kind=collect priority=recommended est=16m missable="Chests and drops are lost when the leader falls" ifSkipped="Corrin loses her strongest stone"}
### Open four chests on three islands
Three enemies carry a [Chest Key](db:items/item-chest-key), one beside each group of chests. Kagero opens the fourth.

- **Northeast island**, upper right corner, two chests: [Dragonstone+](db:items/item-dragonstone-plus), for **Corrin**, and [Wakizashi](db:items/item-wakizashi), a spare for **Ryoma**. Key: the Berserker beside them.
- **Southwest island**, left end: [Waterwheel](db:items/item-waterwheel). Sell it for 5,000 or keep it for **Oboro**. Key: the General beside it.

:::variant{when="!mod:abyssal-bloodline"}
- **West island**, left edge: [Master Seal](db:items/item-master-seal), for **Elise** at level 15 or higher. Key: the General beside it.
- The **Malig Knight** on the leader's island: [Silver Axe](db:items/item-silver-axe), for **Camilla**.
- The upper **Onmyoji** on the island in the centre: [Sun Festal](db:items/item-sun-festal). You can leave it.
- **The leader:** [Silver Naginata](db:items/item-silver-naginata). It comes with the victory.
:::
:::variant{when="mod:abyssal-bloodline"}
- **West island**, left edge: [Beastcrystal](db:items/item-beastcrystal), for **Keaton** against armour. Key: the General beside it.
- **The leader:** [Secret Book](db:items/item-secret-book), for whoever misses most often. It comes with the victory.
:::

::::plan
The order is northeast, southwest, west. That's the way of the battle plan, and it needs the fewest bridges.
::::

Done when: all four chests are open.
:::::

:::::step{#109-revelation-chapter-20-clear at="The whole map" kind=boss priority=required est=50m learn="hb:02-basics#dragon-veins,hb:05-lunatic#luring" risk="Sorcerers hit for 32 Magic and Generals for 32 Strength. A unit alone on the far side of a bridge has no way back"}
### Move the bridges and defeat the leader
**Goal:** defeat the leader in the **northwest corner**. You lose if Corrin falls. There is no turn limit.

- **Eight bridges**, and each has two places. A royal on one of its **glowing tiles** moves it to the other place, **with everyone who stands on it**. It works as often as you like.
- Each bridge has a glowing tile at both landings, so you can always call it back.
- **At the start** one bridge joins your two islands. No other one touches them.

::::threats
- **Only fliers reach you at first:** a Kinshi Knight from the west, with a lance and a bow.
- **East island:** three Master Ninjas.
- **Island north of it:** four Swordmasters. One comes as soon as there's a way.
- **Northeast island:** three Berserkers (52 HP, 34 Strength).
- **Southwest and west islands:** Generals (49 HP, 32 Defence, 13 Resistance). One has a **Hammer** against Effie, one a **Killer Lance**.
- **Between them:** three more Kinshi Knights. Their bows hurt Camilla three times as much.
- **North and centre:** Malig Knights, Falcon Knights and mages. Most sleep if you stay away.
:::variant{when="!mod:abyssal-bloodline"}
- **Fastest:** Master Ninjas 27 Speed, Swordmasters 26.
- **The leader** (45 HP, 22 Strength, 24 Defence, 19 Resistance) flies, but stays on her tile. Two or three Generals and a Malig Knight stand around her.
- No new enemies come.
:::
:::variant{when="mod:abyssal-bloodline"}
- **Fastest:** Master Ninjas 30 Speed, Swordmasters 29. Two Swordmasters carry a weapon against axes.
- **Great Masters** in the centre return magic damage.
- **New fliers**, once each, at the end of the turn in which you go far enough **north**. They come in the lower quarter of the map, at the **left and the right edge**, three on each side, two of them paired:
  - when you enter the **upper two fifths** of the map: Falcon Knights and Kinshi Knights
  - when you enter the **top five rows**, such as the northeast island: Malig Knights and Wyvern Lords
- **The leader** (50 HP, 27 Strength, 29 Speed, 24 Defence, 25 Resistance) stays on her tile. **Bows don't hurt her more** than others.
:::
::::

::::plan
1. **Turns 1 to 3:** both groups meet on the **right** start island. Takumi shoots the Kinshi Knight when it comes.
2. **Call the bridge north:** Corrin uses the glowing fort in the middle of the right island. The bridge now leads to the **east island**. Xander stands at its end, alone in front, and lets the Ninjas come. The others keep at least eight tiles away from the Ninjas until they've attacked him.
3. **East island, then on north:** the next two bridges are already in place. One tank wakes one group, then steps back. Leo for the Swordmasters, Ryoma and Xander for the Berserkers.
:::variant{when="mod:abyssal-bloodline"}
   Go north with **everybody together**. The turn after you enter a new row, turn round: fliers come from behind. Takumi stands in the middle of the group with Azura and Elise. Wait until all six are dead before you go on.
:::
4. Open the two chests. Corrin takes the Dragonstone+.
5. **Walk back** to the right start island, move the same bridge back and cross to the left one.
6. **Southwest:** the glowing fort at that island's left edge brings a bridge **one tile wide**. The Generals come over it one by one. Xander takes the blows, Leo and Corrin kill them with magic, Camilla with the Hammer. The one on the fort beside the chest never moves. Kill him last and open the chest.
7. **North from there:** bring **everybody** onto the southwest island first. Then a royal on the glowing fort beside the chest turns the same bridge north. Let the Kinshi Knights come to you, Takumi shoots them. Cross together.
8. **West island:** the fort in the middle of the Kinshi Knights' island moves the next bridge north. Generals again. Open the chest.
9. **The leader's island** is already joined to it. Stop at the bridge, let her guards come to you, then heal everyone.
:::variant{when="!mod:abyssal-bloodline"}
10. **The leader:** Takumi's bow counts three times against her. Leo and Ryoma finish.
:::
:::variant{when="mod:abyssal-bloodline"}
10. **The leader:** Ryoma, Xander, Camilla and Takumi in one turn. Her Defence is a little lower than her Resistance.
:::
**Trouble on an island?** Go back over the bridge and move it away. Walkers can't follow.
::::

Done when: the leader is beaten, all four chests are open and nobody fell. Save in slot 1.
:::::
