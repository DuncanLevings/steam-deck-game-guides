---
id: 106-conquest-chapter-26
title: "Conquest Chapter 26: Treason"
spoilerTitle: "Conquest Chapter 26"
summary: "Locked rooms, one after the other. You decide which door opens."
est: 90m
deathRisk: high
repeat: [conquest]
---

Every enemy waits behind a closed door until you open it, and there's no turn limit. Go round through the east, rest after every room, and seize only when the chests are empty.

::area[Chapter 26, preparations]{ends="the battle starts"}

::::step{#106-conquest-chapter-26-prepare at="Castle and preparations" kind=prep priority=recommended est=12m learn="hb:08-classes#seals,hb:13-money#what-to-buy" risk="Eight enemies carry a Wyrmslayer. It kills Corrin, Camilla and Beruka in one or two hits"}
### Buy two Entrap staves and look at Corrin's class
1. Watch every waiting talk and persuade your prisoner. Give Xander the [Dracoshield](db:items/item-dracoshield). Copy your save to slot 2.
2. **Corrin:** has she learned [Life and Death](db:skills/skill-life-and-death)? Then make her a [Swordmaster](db:classes/class-swordmaster) with the [Heart Seal](db:items/item-heart-seal) from Chapter 16. Two more level-ups there bring Astra and [Swordfaire](db:skills/skill-swordfaire). At level 19 or 20 there's no room for both: once she's at 20, an [Eternal Seal](db:items/item-eternal-seal) from the Staff Store adds five levels. If not, she stays Master of Arms and changes after this map.
3. **Two [Entrap](db:items/item-entrap) staves** (4,200 each, rank B): one for this map, one untouched for the last battle. The Rescue and Silence staves stay in storage.
4. Keep the rest of your savings, about **25,000 gold**, for the last two battles.
5. **Sixteen:** Xander + Peri, Benny + Beruka, Leo + Charlotte, Camilla + Keaton, Corrin + Gunter, Azura, Elise, Forrest, Jakob, Selena and **Kaze**, who opens doors and chests.
6. Place Kaze, Xander and Benny nearest to the **south door**. Xander holds Siegfried. Elise or Jakob carries Entrap.
7. Resistance tonics for Kaze and Leo, Defence for Xander and Benny. Save in slot 1.

Done when: one Entrap staff is in the team and one is in storage.
::::

::area[Chapter 26, the battle]{ends="one of your units takes the throne"}

:::::step{#106-conquest-chapter-26-items at="Before you seize the throne" kind=collect priority=recommended est=10m missable="Seizing ends the map and locks the chests for good" ifSkipped="Up to 20,000 gold and a Seraph Robe less, just before the last shopping trip"}
### Empty the throne room and the side rooms
**In the throne room:**

:::variant{when="!mod:abyssal-bloodline"}
- Far left: **20,000 gold**.
- Next to the throne: [Bifröst](db:items/item-bifrost). It brings back a unit that fell on the same map. You don't need it. Sell it (5,000).
- Far right: [Seraph Robe](db:items/item-seraph-robe). For Azura.
:::
:::variant{when="mod:abyssal-bloodline"}
Four chests: **10,000 gold**, a [Seraph Robe](db:items/item-seraph-robe) for Azura, [Bifröst](db:items/item-bifrost) and the tome [Mire](db:items/item-mire). Bifröst brings back a unit that fell on the same map. You don't need it.
:::

**Elsewhere:**

- **East side room:** [Venge Naginata](db:items/item-venge-naginata). For Xander or Peri with lance rank **A**, else sell it (2,000).
- **West side room:** [Spy's Shuriken](db:items/item-spys-shuriken). For Kaze.
- **Iago:** the tome [Excalibur](db:items/item-excalibur). **Hans:** the axe [Aurgelmir](db:items/item-aurgelmir). Both need rank **S**, which nobody in this team reaches.
:::variant{when="!mod:abyssal-bloodline"}
  Sell them for 5,000 gold each.
:::

::::plan
1. The Naginata comes along the way. The throne room is free once Iago is dead.
2. **The west room comes last, from the south hall.** Opening the hall's west door calls monsters into the west corridor. They're behind other closed doors: leave those shut.
3. In the small room behind that door kill the Maid with the Entrap staff and her guard. Heal.
:::variant{when="!mod:abyssal-bloodline"}
4. Open the north door there and step back at once. The Faceless (30 Strength, 31 Defence) are faster than the Stoneborn (34 Strength, throw rocks), so they arrive first. Kill them with magic. Most Stoneborn send magic damage back from any distance, so use weapons on those.
5. Does it look bad? Leave the room closed. The Spy's Shuriken is the only loss.
:::
:::variant{when="mod:abyssal-bloodline"}
4. Open the north door there and step back at once. Wyvern Lords (32 Defence, 12 Resistance) and Bow Knights (20 Defence) come out. Use magic on the Wyvern Lords. Each Bow Knight dodges either tomes or bows, so look at his skills first. The Wyvern Lords fly **through** your line, so keep healers far away.
5. Does it look bad? Leave the room closed. The Spy's Shuriken is the only loss.
:::
::::

Done when: all chests are open, the western one if it was safe.
:::::

:::::step{#106-conquest-chapter-26-clear at="From turn 1 to the throne" kind=boss priority=required est=68m learn="hb:05-lunatic#reinforcements-and-blocking,hb:05-lunatic#dangerous-skills" risk="The man on the throne uses staves over ten tiles. One of them halves the maximum HP of a unit for the whole map"}
### Clear Chapter 26
**Goal:** any unit takes the **throne** in the central room, where **Iago** stands. You lose if Corrin falls.

**The way:** north hall → the room behind its south door → the **east** corridor → a narrow passage south → the big east room → a small room → the **south hall** → the throne room, from below. The west has the same rooms. Leave them closed.

- Kaze opens a door from the tile in front of it.
- After each room, wait until lost stats are back and everyone is healthy.

Map facts: [Chapter 26](db:maps/map-conquest-chapter-26).

::::threats
- **Iago** reaches ten tiles from the throne. He always goes through the same order: **Enfeeble, Freeze, Silence, Hexing Rod**, and starts again. The last one halves maximum HP.
- **All Maids** cast over ten tiles without end, some through closed doors.
- **First room:** eight **Heroes** (51 HP, 28 Strength, 28 Speed), all with a **Wyrmslayer**. The front four send damage back when hit from the next tile. A **Maid with a Hexing Rod** (42 HP) stands behind those four.
- **East corridor:** a Maid with **Entrap**. She pulls away people in the first room.
- **Big east room:** eight **Sorcerers** (32 Magic, 22 Defence) and two Maids. A ninth waits in the small room.
- **South hall:** five **Berserkers** (36 Strength, 18 Defence) with Hammers, mostly in the west, five **Generals** (33 Strength, 37 Defence) with Beast Killers, mostly in the east, two Maids with Freeze.
- **Hans** (65 HP, 40 Strength, 20 Defence) at the hall's north side, a General on each side. Blows from the next tile come back at you, and magic does from **any distance**. The Generals beside him return magic too. When he wakes, four more arrive at the south edge, and both Generals among them return magic as well.
- **New enemies** come up stairs when the big room is opened, and on two turns after the hall's east door is.
:::variant{when="mod:abyssal-bloodline"}
- The Sorcerers **strike first when hurt**. No staff works on Hans or Iago.
:::
::::

::::plan
1. **Turn 1:** Kaze opens the door. **Xander + Peri** go two tiles in and hit the Maid with Siegfried over the heads of the Heroes. If she lives, Elise pulls her out with **Entrap** and everyone finishes her. Azura sings for Xander, and he goes back into the doorway.
2. **Fill the doorway**, two tiles wide, with **Xander + Peri** and **Benny + Beruka**. Benny is in front. Finish the Heroes with Leo, Selena and Kaze from two tiles away. Corrin and Camilla stay at the back.
3. **East door:** kill the Entrap Maid at once. Then put one sturdy unit on **each of the two stair tiles** at the corridor's east end. Nobody can arrive there now.
4. **The big east room:** watch which staff Iago used last. Open its door on a turn when **Enfeeble or Freeze** comes next. Only **Kaze**, in the doorway, is in reach. He takes the volley, then all others kill the Sorcerers. Then the Maids. Take the Naginata and rest here, far from Iago.
:::variant{when="!mod:abyssal-bloodline"}
5. **Hans:** from the **south end of the narrow passage** he's six or seven tiles away, behind the wall. **Entrap** drops him beside the caster. Kill him **the same turn, from two tiles**, with Selena, Kaze, Xander's Siegfried and Azura's song. No Entrap left? Do it like his Generals in step 6, but never let him attack anyone below 60 HP.
6. His Generals come to the doors and throw spears. Let Xander answer until they're dead.
:::
:::variant{when="mod:abyssal-bloodline"}
5. **Hans can't be pulled.** Keep more than seven steps away from him until the rest of the hall is empty.
6. Then kill him in **one turn, from two tiles**, with Selena, Kaze, Xander's Siegfried and Azura's song. He hits for about 64 before Defence, so he must not get a turn.
:::
7. **South hall:** go through the big room's south door and kill the ninth Sorcerer. Keep a unit on each stair tile at the corridor's east end while Kaze opens the hall's **east door**. **Next turn** put a unit on each of the two stair tiles at the **south end of the narrow passage**. Both waves are cancelled.
8. **Hold the east door** with Xander, rallied and healed every turn. The Generals come first: no Beast Killer hit may be deadly, so look at the forecast. For the Berserkers put Beruka there. No armour against Hammers. Then the Maids. Last the throne room's door: kill **Iago** in one turn with weapons (50 HP, 25 Defence).
::::

Then the [chests](step:106-conquest-chapter-26-items@conquest), then the throne. **Corrin** changes to Swordmaster in the castle, if she hasn't and knows Life and Death.

Done when: the chests are empty and a unit has seized the throne. Save in slot 1.
:::::
