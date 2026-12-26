---
id: 112-revelation-chapter-23
title: "Revelation Chapter 23: Arete Undone"
spoilerTitle: "Revelation Chapter 23"
summary: "Floating islands, and blocks that carry you across every other turn."
est: 85m
deathRisk: high
repeat: [revelation]
---

Five islands with nothing but sky between them. Floating blocks go back and forth like ferries, one trip each turn, and they carry the enemy as gladly as you.

::area[Castle after Chapter 22]{ends="you start Chapter 23"}

::::step{#112-revelation-chapter-23-castle-flora at="My Castle, after Chapter 22" kind=recruit priority=required est=4m learn="hb:12-castle#castle-recruits"}
### Recruit Flora in the castle
:::variant{when="!mod:abyssal-bloodline"}
[Flora](db:units/unit-flora), Felicia's sister, comes to your castle by herself after Chapter 22.

1. One of **ballista**, **launcher** or **fire orb** must be at **level 3**. Raise it now if it isn't. Each level costs one point.
2. She arrives after a battle, usually the next one. Look for a scene when you come home.
3. **No scene?** Play Chapter 23 and look again.

She joins as a [Maid](db:classes/class-maid) with daggers and staves. In this guide she's a spare healer and stays home.

Done when: Flora is in the unit list, or the building stands at level 3 and you greet her after Chapter 23.
:::
:::variant{when="mod:abyssal-bloodline"}
[Flora](db:units/unit-flora) has been with you since Chapter 17 and needed no building. Look for her in the unit list. She's a spare healer and stays home.

Done when: Flora is in the unit list.
:::
::::

::::step{#112-revelation-chapter-23-prepare at="Castle and preparations" kind=prep priority=recommended est=8m learn="hb:18-revelation-team#early-middle-late"}
### Pick twelve for the islands
1. Watch every waiting support talk. Copy slot 1 to **slot 2**.
2. **Twelve places**, the first name in front:
   - **Corrin + Jakob**, **Ryoma + Kagero**, **Xander + Effie**, **Camilla + Keaton**
   - **Takumi**, **Leo**, **Azura**, **Elise**
3. **Kagero** opens the chests. There are **no keys** on this map, so check that she has [Locktouch](db:skills/skill-locktouch).
4. Leo's strongest tome, a bow for Takumi, three Vulneraries for each front unit.

:::variant{when="mod:abyssal-bloodline"}
5. The Goddess Icon goes to **Xander**. Tonics for him: [Defense Tonic](db:items/item-defense-tonic) and [Speed Tonic](db:items/item-speed-tonic).
:::

Map facts: [Chapter 23](db:maps/map-revelation-chapter-23).

Done when: twelve are chosen, with Kagero behind Ryoma. Save in slot 1.
::::

::area[Chapter 23, the battle]{ends="Corrin seizes the corner fort"}

:::::step{#112-revelation-chapter-23-items at="Once the centre island is yours" kind=collect priority=recommended est=17m learn="hb:05-lunatic#luring" missable="Everything is lost when Corrin seizes the fort" ifSkipped="10,000 gold and a strong tome less"}
### Sail west for three chests
**Chests**, all on the left edge of the map:

- **West island**, near its top: **10,000 gold**.
- **Southwest island**, bottom left corner: [Chakram](db:items/item-chakram), for **Kaze** if he reaches weapon rank S.

:::variant{when="!mod:abyssal-bloodline"}
- **West island**, three tiles below the gold: [Ragnarok](db:items/item-ragnarok), for **Leo** or **Corrin**.

**Drops:**

- **Centre island:** the lower right **Spear Master**, near the block to your island: [Swordcatcher](db:items/item-swordcatcher), for **Xander** against swordsmen. The **Master Ninja** at the top right: [Silver Shuriken](db:items/item-silver-shuriken), for **Kaze**.
- **West island:** the **Sniper** beside the gold: [Spy's Yumi](db:items/item-spys-yumi), for **Takumi**.
- **Leader's island:** the **Sniper**, who may come to you: [Silver Yumi](db:items/item-silver-yumi), for **Takumi**. The **Onmyoji** near the leader: [Snake Spirit](db:items/item-snake-spirit), to sell.
:::
:::variant{when="mod:abyssal-bloodline"}
- **West island**, three tiles below the gold: [Mire](db:items/item-mire). Nobody in this team can use it. Sell it.

**Drop:** the leader's [Spirit Dust](db:items/item-spirit-dust), for **Elise**. You get it when she falls. Nobody else carries anything for you.
:::

::::plan
1. **Who goes:** Ryoma + Kagero, Camilla + Keaton, Leo and Elise. The others hold the centre.
2. **West island:** its block leaves from the **upper left** of the centre island. Step on in an **odd** turn, arrive in the **even** one.
3. **First trip as a lure:** only Ryoma rides. The enemies on the shore strike him, and the block brings him back a turn later. Heal, repeat. A third of them are Swordmasters, so Camilla rides only when they are thinned out.
4. When three or fewer are left, land with everybody and let Kagero open both chests.
5. **Southwest island:** its block leaves from the **bottom** of the centre island. Step on in an **even** turn. Three Spear Masters (33 Strength, but only 15 Resistance) wait there. Leo burns them, Ryoma stands in front.
6. **New enemies** also appear on these two islands. See the battle plan for the turns.
::::

Done when: all three chests are open and the group is back on the centre island.
:::::

:::::step{#112-revelation-chapter-23-clear at="The whole map" kind=story priority=required est=56m learn="hb:05-lunatic#reinforcements-and-blocking,hb:05-lunatic#before-you-end-a-turn" risk="A unit left on a block at the end of your turn is carried to the other side, alone if you don't watch out"}
### Cross the islands and seize the corner
**Goal:** defeat the leader on the fort in the **top left corner**. Then move **Corrin** onto it and pick **Seize**. You lose if Corrin falls. There is no turn limit.

You start on the island in the **southeast**. Five blocks, each two by two tiles, change sides **at the start of each of your turns**, from turn 2 on, with everyone on them:

| Block | Where it is |
|---|---|
| Your island and the centre | **odd** turns your left shore, **even** turns the centre |
| Centre and northeast | **even** centre, top right. **Odd** northeast |
| Northeast and the leader's island | **even** turns: closes the gap. **Odd** turns: gone |
| Centre and west | **odd** centre, top left. **Even** west |
| Centre and southwest | **even** centre, bottom. **Odd** southwest |

- Step on, end your turn, and next turn you're across and **can act at once**. The enemy's riders arrive the same way, **on your turn**, so you strike them first.
- A block holds **four** units or pairs.

::::threats
- **Centre island:** about nine enemies, among them four Spear Masters (32 Strength), Oni Chieftains (31 Defence) and a Master Ninja.
- **Fastest:** Swordmasters and Master Ninjas.
:::variant{when="!mod:abyssal-bloodline"}
- **Two fliers** are with you by turn 2: a Kinshi Knight with a bow, dangerous for Camilla, and :spoiler[**Scarlet**, risen from the dead: 39 HP, 27 Strength, 29 Defence, only 8 Resistance]. The second one can **change places** with the unit she hits.
- **Others who walk to the blocks** from turn 1: an Oni Chieftain and a Basara in the centre, a Mechanist, a Great Master and a Sniper in the north, a Swordmaster in the west. The rest wait for reach.
- **New enemies**, two each, all hunting you: turn **10** leader's island and west island. Turn **13** southwest island. Turn **16** northeast and centre. Turn **19** two on the left half of the centre. Turn **22** two Falcon Knights over the gap north of the centre.
- **The leader:** 44 HP, 27 Magic, 23 Defence, 30 Resistance. She never moves. Her tome hits from two tiles, and a staff lowers all stats of one unit within seven.
:::
:::variant{when="mod:abyssal-bloodline"}
- **Two fliers** set out on turn 3: a Kinshi Knight with a bow, dangerous for Camilla, and a strong rider with a Silver Axe who hits hard.
- **Nearly the whole centre, the west and the southwest** come from turn 1, up to four on each trip of the block. The first can land on your shore on **turn 3**.
- **Beast Killers:** three Spear Masters, against Xander and Leo. **Wyrmslayers:** two Swordmasters from the west. Corrin stays back from them.
- **Great Masters return melee damage.**
- **New enemies**, two each, all hunting you: turn **8** southwest island. Turn **11** two on the left half of the centre. Turn **14** west island and centre. Turn **17** leader's island and northeast. Turn **20** two Falcon Knights over the gap north of the centre.
- **The leader:** 50 HP, 32 Magic, 30 Speed, 23 Defence, 28 Resistance, and she takes only **half** damage. She never moves. Her rod **strikes with magic from up to ten tiles away**.
:::
::::

::::plan
1. **Turns 1 and 2:** stay on your island, away from the left shore. Takumi shoots the Kinshi Knight. **Leo and Corrin** burn the other flier with magic. Camilla stays behind Xander until the bow is gone.
2. **Hold the shore:** Xander and Ryoma three tiles in front of the block. Each odd turn, look who has arrived, and kill all of them before they act. Go on like that until two trips come empty.
:::variant{when="mod:abyssal-bloodline"}
   This is the hardest part of the map. Oni Chieftains and Spear Masters fall to Leo's and Corrin's magic, Swordmasters to Xander. Azura sings every turn.
:::
3. **To the centre:** in an **odd** turn Xander + Effie, Ryoma + Kagero, Camilla + Keaton and Leo step onto the block. In the next they get off, kill what's near and stand close together. The others follow two turns later.
4. **Clear the centre** group by group, from the lower right to the top. Then send the [chest party](step:112-revelation-chapter-23-items).
5. **New arrivals can be blocked** only by standing on their exact tile, so just be ready: nobody weak at the edges on the turns above.
6. **Northeast:** in an **even** turn step onto the block at the top right. Next turn you land beside a Master of Arms. Three of them and an Onmyoji live here. Xander and Ryoma first.
7. **The gap to the leader's island** is closed in **even** turns only. Let her guards come over to you: two Swordmasters stand right behind it. Then cross in an even turn, all at once, and **nobody stops on the block**.
:::variant{when="!mod:abyssal-bloodline"}
8. **The leader:** weapons, not magic. Ryoma, Camilla and Xander from the next tile end it in a turn.
:::
:::variant{when="mod:abyssal-bloodline"}
8. **The leader:** Ryoma, Camilla, Takumi and Corrin's sword in one turn, with Azura's song. Heal everybody she can reach first.
:::
9. All chests open? Then Corrin takes the fort.
**An island is too strong?** Step back on the block and ride home. Whoever follows arrives in your reach.
::::

Done when: the fort is taken and nobody fell. Save in slot 1.
:::::
