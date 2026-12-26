---
id: 115-revelation-chapter-26
title: "Revelation Chapter 26: The Vallite King"
spoilerTitle: "Revelation Chapter 26"
summary: "A throne room with ten chests and pools that must freeze in time."
est: 85m
deathRisk: high
repeat: [revelation]
---

The richest map of the campaign. Hold a ring first, then take the side halls one after the other, and go to the throne last.

::area[Chapter 26, preparations]{ends="the battle starts"}

::::step{#115-revelation-chapter-26-prepare at="Castle and preparations" kind=prep priority=recommended est=9m learn="hb:09-skills#boss-killers,hb:18-revelation-team#core-team" missable="Whatever Gunter carries stays out of reach during this battle"}
### Empty Gunter's bag and pick sixteen
1. Watch every waiting support talk. Copy slot 1 to **slot 2**.
2. **Gunter can't come along.** Take everything out of his bag now.
3. **Two units who open chests without a key:** **Kaze** and **Kagero**. Check that both have [Locktouch](db:skills/skill-locktouch). There are ten chests and no keys.
4. **Sixteen places**, the first name in front:
   - **Main team:** Corrin + Jakob, Ryoma + Kagero, Camilla + Keaton, Leo, Azura, Elise
   - **Home team:** Xander + Effie, Takumi, Oboro, Hinoka, Kaze, Sakura
5. A [Beast Killer](db:items/item-beast-killer) for **Oboro**, against the riders.
:::variant{when="!mod:abyssal-bloodline"}
6. A second Beast Killer for **Xander** and an [Armorslayer](db:items/item-armorslayer) for **Ryoma** (2,500 each, if you have none). Both are for the leader too.
:::
:::variant{when="mod:abyssal-bloodline"}
6. Good normal weapons for Ryoma, Corrin and Camilla. Beast Killers and Armorslayers do nothing special to the leader. Speed tonics for the front units.
:::

Map facts: [Chapter 26](db:maps/map-revelation-chapter-26).

Done when: Gunter's bag is empty and both chest openers are in the team. Save in slot 1.
::::

::area[Chapter 26, the battle]{ends="the leader falls"}

:::::step{#115-revelation-chapter-26-items at="From about turn 7, before the leader falls" kind=collect priority=recommended est=18m missable="Every chest and drop is lost when the leader falls" ifSkipped="Weapons that strike twice and staves for the last two battles less"}
### Open ten chests in three halls
**West hall**, from top to bottom:

- **Top end:** [Brave Sword](db:items/item-brave-sword), for **Ryoma**.
- **Beside the upper passage:** [Brave Lance](db:items/item-brave-lance), for **Xander**.
- **Lower half:** [Brave Axe](db:items/item-brave-axe), for **Camilla**.
:::variant{when="!mod:abyssal-bloodline"}
- **Bottom end:** [Blessed Bow](db:items/item-blessed-bow), for **Takumi**. It heals him every turn.
:::
:::variant{when="mod:abyssal-bloodline"}
- **Bottom end:** **10,000 gold**.
:::

**East hall**, from top to bottom:

:::variant{when="!mod:abyssal-bloodline"}
- **Top end:** [Nosferatu](db:items/item-nosferatu). Nobody in the team can use it. Sell it.
- **Beside the upper passage:** [Fortify](db:items/item-fortify), for **Elise**. Keep both charges for the last battle.
- **Lower half:** [Beaststone+](db:items/item-beaststone-plus), for **Keaton**.
:::
:::variant{when="mod:abyssal-bloodline"}
- **Top end:** [Dracoshield](db:items/item-dracoshield), for **Ryoma**.
- **Beside the upper passage:** [Freeze](db:items/item-freeze), for **Elise**. Keep it for the last battle.
- **Lower half:** [Beastcore](db:items/item-beastcore), for **Keaton** once he has rank S.
:::
- **Bottom end:** [Rescue](db:items/item-rescue), for **Elise**.

**Main hall**, in the upper third, beside the outer columns:

- **Right:** [Crescent Bow](db:items/item-crescent-bow), for **Takumi**.
:::variant{when="!mod:abyssal-bloodline"}
- **Left:** [Calamity Gate](db:items/item-calamity-gate). Sell it.
:::
:::variant{when="mod:abyssal-bloodline"}
- **Left:** [Dragon Spirit](db:items/item-dragon-spirit), a scroll against dragons. For **Leo** with tome rank A.
:::

**Carried by enemies:**

:::variant{when="!mod:abyssal-bloodline"}
- The **Sorcerer** who comes from the southwest: [Ginnungagap](db:items/item-ginnungagap), for **Leo** with tome rank A.
- The upper left **Adventurer** in the west hall: [Silver Bow](db:items/item-silver-bow), for **Takumi** or to sell.
:::
- **The leader:** [Bifröst](db:items/item-bifrost). It brings back somebody who fell on the same map, but only staff rank S can use it. It comes with the victory.

::::plan
The two chests in the main hall come **last**: they lie inside the line that wakes up the whole north. All others are safe before that.
::::

Done when: all ten chests are open.
:::::

:::::step{#115-revelation-chapter-26-clear at="The whole map" kind=boss priority=required est=58m learn="hb:02-basics#dragon-veins,hb:05-lunatic#reinforcements-and-blocking" risk="Four new enemies climb out of a pool every second turn from turn 6. On turn 8 it's the pool right at your start"}
### Freeze the pools and defeat the leader
**Goal:** defeat the leader on the throne in the **far north**. You lose if Corrin falls. There's no turn limit.

- You start in the **south, in the middle**. A long hall lies on the west side and one on the east side. **Passages** join them to the main hall at the bottom edge and about a third of the way down from the top.
- **Corrin and Azura protect others:** your units on the eight tiles around them are much harder to hit and get back 20 HP a turn. It moves with them.
- **Five pools:** one right at your start, and one near the top and one near the bottom of each side hall. Each has a **glowing tile**. A royal who uses it freezes the pool, and nobody comes out.
- The ice lasts about **five turns**. Then the tile can be used again.

::::threats
- **Pools, at the end of the turn, four enemies each:**
  - **6:** west hall, top: Great Knights
  - **8:** **your start:** Malig Knights
  - **10:** east hall, bottom: Heroes
  - **12:** west hall, bottom: Sorcerers
  - **14:** east hall, top: Berserkers
  - Then the same order again on 16, 18, 20, 22 and 24, without end.
- **The upper third of the main hall is an alarm.** If one of yours steps into it, everyone still alive charges.
- **Closest to you:** a Dark Knight on the right, a General and a Wyvern Lord above the start.
- **Berserkers** have 61 HP or more and 40 Strength. **Generals** have about 39 Defence and 20 Resistance. **Sorcerers** hit for 35 Magic.
:::variant{when="!mod:abyssal-bloodline"}
- **Thirteen come from turn 1**, from all sides: Paladins, Bow Knights, Wyvern Lords, Generals, a Dark Knight, a Sorcerer, a Hero.
- Adventurers hit twice anyone under **25 Speed**, Heroes, Berserkers and Bow Knights under 22.
- :spoiler[**Gunter**], the leader: 47 HP, 27 Defence, 22 Resistance, 17 Speed. He never leaves the throne and takes only **half** damage. The throne heals him 20 HP a turn.
:::
:::variant{when="mod:abyssal-bloodline"}
- **More than ten come from turn 1.** Four Bow Knights and two Wyvern Lords follow on **turn 5**.
- Adventurers hit twice anyone under **30 Speed**, Bow Knights under 28, Heroes and Berserkers under 27.
- Those who come out of the pools give **no experience**.
- **Four dragons** stand around the throne (55 HP, 32 Strength, 32 Defence, 24 Resistance, two tiles of reach). They come when you're in reach.
- :spoiler[**Gunter**], the leader: 60 HP, 35 Strength, 30 Defence, 24 Resistance, 26 Speed. He never leaves the throne, reaches **three tiles** and takes only **half** damage. The throne heals him 20 HP a turn.
:::
::::

::::plan
1. **Turns 1 to 5, the ring:** Corrin and Azura stand near each other at the bottom, all others close around them, sturdy pairs outside: Xander on the left, Ryoma on the right, Camilla below. Stay on the protected tiles. Leo and Corrin kill Generals, Oboro the riders, Takumi the Wyvern Lords.
2. **Turn 6:** four Great Knights set out from the northwest. Oboro and Xander wait for them on the left.
3. **Between turn 3 and turn 8:** a royal freezes the pool **at your start**. Not earlier, or the ice is gone again before the new enemies come.
4. **When the hunters are dead, split.** The **main team** goes **east** along the bottom passage. The **home team** stays and freezes the start pool again between turns 13 and 18.
5. **Main team, by turn 10:** a Berserker and an Adventurer wait at the bottom of the east hall. Lure them one at a time. Leo freezes the pool. For each chest switch Kagero to the front, open it, and switch back on your next turn.
6. **North through the east hall:** a General stands in the narrow place. Use magic. Then the others, one at a time. Freeze the upper pool by **turn 14**.
7. **Home team, by turn 12:** Hinoka or Takumi freezes the lower pool in the west hall. Kaze opens the chest at the bottom.
8. **You missed a freeze?** Don't run for it. Pull the team together, strike the four when they come, and go on afterwards. The same if one team has too many against it: both meet at the start.
9. **Both teams clear the west hall** together, from the bottom to the top. Freeze its upper pool by turn 16, or let its riders run into Oboro. When you cross the main hall, stay below the outer columns with the two chests.
10. **The alarm:** all healed and in a line just below the upper third. **Xander** steps one tile into it. Beat the others at your line. Then open the last two chests.
:::variant{when="!mod:abyssal-bloodline"}
11. **The leader:** Oboro and Xander with Beast Killers, Ryoma with the Armorslayer, Azura's song. All in **one turn**, or he heals. If he survives, everyone below half steps back two tiles and more, and you try again.
:::
:::variant{when="mod:abyssal-bloodline"}
11. **The dragons** come first. Lure them down, out of the leader's three tiles. **The leader:** Corrin, Ryoma, Camilla + Keaton, Leo and Azura's song. Two turns are normal. Only healed units stay in his reach.
:::
::::

Done when: all chests are open, the leader is beaten and nobody fell. Save in slot 1.
:::::
