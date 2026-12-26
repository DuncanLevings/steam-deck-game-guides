---
id: 110-revelation-chapter-21
title: "Revelation Chapter 21: Going Forward"
spoilerTitle: "Revelation Chapter 21"
summary: "Red and blue rooms, and two thieves who come for the chests."
est: 75m
deathRisk: high
repeat: [revelation]
---

A building of red and blue rooms. Red makes enemies stronger, blue makes them weaker, and you decide which is which. Only the thieves put you under time pressure.

::area[Chapter 21, preparations]{ends="the battle starts"}

::::step{#110-revelation-chapter-21-prepare at="Castle and preparations" kind=prep priority=recommended est=8m learn="hb:13-money#what-to-buy"}
### Pick fourteen for Chapter 21
1. Watch every waiting support talk. Copy slot 1 to **slot 2**.
2. **Fourteen places**, the first name in front:
   - **Corrin + Jakob**, **Ryoma + Kagero**, **Xander + Effie**, **Camilla + Keaton**
   - **Takumi**, **Leo**, **Azura**, **Elise**
   - new: **Kaze** and **Hinoka**
3. **Kaze** and **Kagero** open chests without a key. Check that both still have [Locktouch](db:skills/skill-locktouch).
4. Leo gets his strongest tome, Camilla the Hammer, Takumi a bow for two tiles. Three Vulneraries for each front unit.

:::variant{when="!mod:abyssal-bloodline"}
5. Don't buy a Master Seal now. A chest here holds one.
:::
:::variant{when="mod:abyssal-bloodline"}
5. Buy a [Master Seal](db:items/item-master-seal) (2,000) for a partner who still needs one: **Kagero**, **Effie** or **Keaton**. You won't find any on the next maps.
6. A [Speed Tonic](db:items/item-speed-tonic) for Corrin, Xander and Camilla.
:::

Map facts: [Chapter 21](db:maps/map-revelation-chapter-21).

Done when: fourteen are chosen, with Kaze and Kagero among them. Save in slot 1.
::::

::area[Chapter 21, the battle]{ends="the leader falls"}

:::::step{#110-revelation-chapter-21-items at="From turn 5, all before the leader falls" kind=collect priority=recommended est=17m missable="Two thieves run for one chest in the southeast and one in the southwest and carry the contents off the map. Everything else is lost when the leader falls" ifSkipped="A pair of Boots, a rise in weapon rank and several weapons less"}
### Open five chests and catch the thieves
**Chests:**

- **East room**, near its right edge, lower half: [Arms Scroll](db:items/item-arms-scroll), for **Leo** or **Takumi**, whoever holds a weapon he can't use yet.
- **West**, the second room from the top at the left edge: [Boots](db:items/item-boots), for **Xander**.
- **Southwest room**, left side: [Aurgelmir](db:items/item-aurgelmir). Nobody in this team can use an axe of rank S. **Leave it if time or units run short.**
- **The leader's hall** in the southeast, right edge, upper part: [Barb Shuriken](db:items/item-barb-shuriken), for **Kaze**.

:::variant{when="!mod:abyssal-bloodline"}
- **The leader's hall**, bottom right corner: [Master Seal](db:items/item-master-seal), for **Kagero**, **Effie** or **Keaton**.

**Drops:**

- The **upper General** at the left side of the leader's hall: [Silver Lance](db:items/item-silver-lance), for **Xander**.
- The **Adventurer** beside the Boots: [Shining Bow](db:items/item-shining-bow) and a [Chest Key](db:items/item-chest-key).
- Two more keys: the **Sniper** in the leader's hall, and a **Maid** who appears when you enter the southwest room.

**The thieves** appear at the end of **turn 12** at the right edge, in the red room **above** the east room.
:::
:::variant{when="mod:abyssal-bloodline"}
- **The leader's hall**, bottom right corner: [Shining Bow](db:items/item-shining-bow). It uses Magic, so only sell it.

**Drops:**

- **The leader:** [Seraph Robe](db:items/item-seraph-robe), for **Corrin**. It comes with the victory.
- Three [Chest Keys](db:items/item-chest-key): the **Adventurer** beside the Boots, the **Sniper** in the leader's hall, and a **Maid** who appears when you enter the southwest room.

**The thieves** appear at the end of **turn 8** at the right edge, in the red room **above** the east room.
:::

::::plan
1. That room has only two ways out: a gap in the **left** wall and one in the **bottom** wall, each two tiles wide. **Four units standing in the gaps shut the thieves in.** Be there one turn before they come.
2. Ryoma and Kaze stand inside, two tiles from the right edge. Kill both thieves on your next turn. They have about 40 HP and 16 Defence but more than 20 Resistance, so use blades and bows.
3. **One gets away?** The first goes to the leader's hall, the second southwest. Hinoka and Camilla fly after him. Kill him before he reaches an edge and you get back what he took.
4. The two chests in the leader's hall come last, while the leader is busy. See the battle plan.
::::

Done when: the Boots and the Arms Scroll are yours, both thieves are dead, and the two chests in the leader's hall are open.
:::::

:::::step{#110-revelation-chapter-21-clear at="The whole map" kind=boss priority=required est=50m learn="hb:02-basics#dragon-veins,hb:05-lunatic#luring" risk="Red rooms hold Berserkers with 34 Strength and Sorcerers with 32 Magic. New enemies keep coming at the edges until turn 20 and later"}
### Clear the coloured rooms and defeat the leader
**Goal:** defeat **Anthony** in the big hall in the **southeast**. You lose if Corrin falls. There is no turn limit, but [take the chests](step:110-revelation-chapter-21-items) first.

- You start in the hall in the **northeast**. Its only way out leads **left**, into an empty **blue** room.
- An enemy that **ends its move in a red room** has its advanced class. In a **blue room** it falls back to its basic class and loses about 5 in its main stats. Your own units don't change.
- **Two Dragon Veins** swap all red and blue rooms, as often as you like: one in the lower right corner of the **east room**, one at the **left edge**, about halfway down.
- **The way:** blue room → red room below it → right, through a small blue room, to the red room at the **right edge** → down into the **east room** → left, through a small red room, into the **centre room** → down to the corridors. The west rooms lie left of the centre room. The leader's hall opens to the corridors at its left side.

::::threats
- **Red room below the first blue one:** two Onmyoji and two Basaras. **Right edge:** two Masters of Arms. **East room:** two Berserkers. **Centre room:** Sorcerers, about 25 Magic in blue and well over 30 in red, but only 16 Defence. **Corridors:** two Master Ninjas.
- Most of them wait for reach, then keep coming.
- **Anthony** hits hard, and whoever he hits can't move for a turn. He comes for you once somebody enters his hall. Colours don't change him. **Two Sorcerers** appear at the right edge of his hall the first time you enter its lower half or the corridor beside that.
:::variant{when="!mod:abyssal-bloodline"}
- **Four come to you** from turn 1: a Merchant, a Sniper, a Sorcerer and a Maid.
- **New enemies**, all hunting you: turn **5** a Swordmaster in the red room below the first blue one. Turn **8** two Masters of Arms in the top left corner. Turn **10** a Sniper in the west, turn **15** a General in the lower middle. Turn **16** two Basaras at the right edge of the east room. Turn **20** three Berserkers at the left edge. A few more on 25 and 30.
- **Fastest:** Master Ninjas and Swordmasters, 27 Speed in red, 24 in blue.
- **Anthony:** 54 HP, 26 Strength, 16 Speed, 29 Defence, 22 Resistance.
:::
:::variant{when="mod:abyssal-bloodline"}
- **Nobody comes to you** on turn 1.
- **New enemies**, all hunting you: turn **4** two Masters of Arms in the top left corner. Turn **12** two Basaras at the right edge of the east room. Turn **16** three Berserkers at the left edge. On turns **6, 10 and 14** three at once: a Swordmaster in the red room below the first blue one, a Sniper in the west, a General in the lower middle. Two each on 18 and 22.
- **Wyrmslayers:** several Swordmasters, also the new ones. Corrin stays out of their reach.
- **Beast Killers:** the Basaras, against Xander, Leo and Hinoka.
- **Onmyoji and Maids return melee damage.** Hit them from two tiles. **Swordmasters return magic damage.**
- **Fastest:** Master Ninjas 33 Speed, Swordmasters 32.
- **Anthony** is a dragon: 55 HP, 32 Strength, 26 Speed, 31 Defence, 24 Resistance. After a fight with him your stats drop. The two Merchants and the Sniper in his hall wake with him.
:::
::::

::::plan
1. **Turns 1 and 2:** go left to the **corridor** between your hall and the blue room, three tiles wide. Xander, Ryoma and Camilla fill it, the others stand behind.
2. **Turn 3:** one tank steps to the blue room's **bottom door**, into the reach of one or two in the red room. Then back to the corridor. They follow, end their move on **blue**, and you kill them weakened.
3. **Go right at once.** Two Masters of Arms in the room at the right edge, then its [two gaps](step:110-revelation-chapter-21-items) and the thieves.
4. **East room:** it's blue at first, so its two Berserkers are weak. Fight them **there**. Don't touch the Dragon Vein before both are dead. Open the chest.
5. **Centre room:** it's blue as well. Stand in the doorway on its right side. Xander and Camilla don't like magic, so **Ryoma, Hinoka and Kaze** take the Sorcerers. Kill all you can see in one turn.
6. **West:** one group of six with a healer, Kaze among them, takes the Boots. The rest holds the centre room. Look at the edges at the end of the turns named above. New arrivals keep their full strength until they end a move on blue.
7. **Before the leader's hall** Corrin uses the **Dragon Vein** in the east room. Now the hall is blue, but the east room is red, so nobody stays there.
8. **Anthony:** lure from the corridor on the left side, in the **upper** half. Kill the Generals with Leo's magic and the Hammer. Then Xander + Effie, freshly healed, keep Anthony busy while Kaze opens both chests along the right edge.
:::variant{when="!mod:abyssal-bloodline"}
9. **Finish him** in one turn: Leo and Corrin with magic, Ryoma strikes twice.
:::
:::variant{when="mod:abyssal-bloodline"}
9. **Finish him** in one turn with Leo, Corrin's sword, Ryoma and Camilla, and Azura's song for the best of them. A [Wyrmslayer](db:items/item-wyrmslayer) in Ryoma's hand counts three times. If he survives, pull everyone but Xander out of his reach.
:::
**Overrun?** Go back into the nearest blue room and hold its door with two pairs. Leave the southwest chest.
::::

Done when: Anthony is beaten and nobody fell. Save in slot 1.
:::::
