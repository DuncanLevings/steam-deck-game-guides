---
id: 024-conquest-chapter-9
title: "Conquest Chapter 9: Another Trial"
spoilerTitle: "Conquest Chapter 9"
summary: "A fort with a trap in it. A recruit, a prisoner and a rare staff are inside."
est: 70m
deathRisk: high
repeat: [conquest]
---

A fort full of soldiers who wait for you to come close. There's no turn limit. Take it room by room and leave one room alone.

::area[Chapter 9, preparations]{ends="the battle starts"}

:::step{#024-conquest-chapter-9-prepare at="Castle and preparations" kind=prep priority=recommended est=7m learn="hb:10-supports#couples-in-conquest"}
### Check the Prison and pick eight
1. **The Prison must stand.** If it doesn't, build it now, before you leave the castle.
2. Watch all support talks. **Corrin + Jakob** may have reached talk **S**: copy to slot 2, then watch it.
3. **Eight places:** Corrin, Jakob, Silas, Elise, Arthur, Effie, Odin, Niles. A ninth unit waits for you on the map.
4. **Couples:** Corrin + Jakob, Effie + Arthur.
5. **Niles** brings his best bow and one free place in his bag. **Jakob** brings his dagger. **Effie** carries both her lances. Odin has Nosferatu.
6. Two Vulneraries for each front unit. Save in slot 1.

Done when: the Prison stands and Niles is in the team.
:::

::area[Chapter 9, the battle]{ends="one of your units takes the throne"}

:::::step{#024-conquest-chapter-9-items at="Turns 1 to 12" kind=collect priority=recommended est=18m learn="hb:02-basics#dragon-veins" missable="Everything is lost when the throne is taken. Azura is alone in the east from turn 1 and dies in two hits" ifSkipped="A Rescue staff the last battle of this campaign needs, one of only two"}
### Lead Azura to the chest and open both
**Azura** is yours again from turn 1. She stands alone in the **southeast corner**, with a Vulnerary and a **Chest Key** for one chest.

- **East chest**, in the narrow corridor north of her: Azura opens it.
:::variant{when="!mod:abyssal-bloodline"}
  Inside: [Brass Naginata](db:items/item-brass-naginata). Keep it. Late in this campaign it is Corrin's weapon for a duel.
:::
:::variant{when="mod:abyssal-bloodline"}
  Inside: [Dual Naginata](db:items/item-dual-naginata).
:::
- **North chest**, in the corridor along the north side: **Rescue**. **Niles** opens it. Put the [Rescue](db:items/item-rescue) staff into storage and never use it before the last battle.
:::variant{when="!mod:abyssal-bloodline"}
- **3,000 gold:** one of the paired Spear Fighters in the large east room.
- [Heart Seal](db:items/item-heart-seal): the enemy leader on the throne.
:::
:::variant{when="mod:abyssal-bloodline"}
- [Cherished Lance](db:items/item-cherished-lance): Corrin talks to Azura when they meet. If they don't, it comes at the end of the map.
:::

**None of your units may enter the four northern rows of the large east room.** That's the trap of this map.

::::plan
One weak Samurai walks a round past Azura: the corner north of her, the corridor further north, the big room, back. One round takes four turns. Tap him and end every turn outside his red area.

1. **Turn 1:** Azura waits. He leaves for the north.
2. **Turn 2:** west along her corridor to its end, then one tile north.
3. **Turn 3:** he's in the big room now. She goes on north, then **east to the end of the crossing** and one tile north.
4. **Turn 4:** open the chest just north of her.
5. **Turn 5:** he's back in the corner south of her. She runs on north and round to the west side of the same rooms.
6. **Turn 6:** up into the small room in the **northeast**. In its corner he never sees her.
7. **The glowing tile** is in that room. It rains acid on the big east room and leaves everyone in there with **1 HP**. Use it when your army stands in the south corridor, about turn 7 or 8. The back half of an enemy pair isn't hurt.
8. When the big room is empty she comes out along its **two southernmost rows** and joins the others.
::::

Done when: both chests are open, and Azura is safe or with the army.
:::::

:::::step{#024-conquest-chapter-9-nyx at="Turns 1 to 6" kind=recruit priority=required est=15m learn="hb:05-lunatic#luring" missable="Only Corrin can talk to her, and only before the throne is taken. Then this recruit and a child are lost" risk="Five soldiers behind the west gate wake together. Three hits with Seal Defense in a row can break even Effie"}
### Break the gate group and talk to :spoiler[Nyx]
[Nyx](db:units/unit-nyx) is a mage who stands in the woods **outside the fort, south of it**, about ten tiles east of your start. Nobody attacks her. When Corrin talks to her, she joins. [Azura](db:units/unit-azura) belongs to you already.

::::threats
- **Behind the west gate:** three Spear Fighters (25 HP, 9 Defence, 12 Strength) and two Archers. If one spear sees you, all three come.
- Two of the spears have **Seal Defense**: 6 Defence less after a fight.
- They don't attack someone they can't hurt.
::::

::::plan
1. **Turn 1:** **Corrin alone**, as a dragon, on the **wood one tile east and two north** of her start. Everybody else at least three tiles behind. One spear and one archer can reach her on the first turn. The others come closer.
2. If a spear stops beside her without attacking, she's too sturdy. That's fine, he stands in the open.
3. **Turn 2:** kill everyone who came: Odin and Corrin on spears, Niles, Silas and Arthur on archers. What's left mustn't be able to reach a wounded unit.
4. Rest one turn. Lowered Defence comes back by 1 a turn.
5. **Corrin + Jakob** now walk south around the fort, keeping to the south edge, to Nyx. **Talk.**
6. The others go in through the gate. Two **Samurai** on one tile stand in the far end of the hall: Effie and Arthur take them, lances beat swords.
7. East of Nyx, around the corner, the fort has a **cracked wall** with 15 HP. Break it. It leads into the **south corridor**, where both groups meet.
::::

Done when: Nyx is yours.
:::::

:::::step{#024-conquest-chapter-9-haitaka at="Before you take the throne" kind=collect priority=required est=15m learn="hb:14-prisoners#who-can-capture" missable="Only on this map, only by Niles, and only with a Prison. If anyone else lands the last blow, he is gone for this campaign"}
### Capture :spoiler[Haitaka]
The leader on the **throne** in the middle is one of the thirteen named prisoners. Save him for the very end, when nobody else is left.

He has 31 HP, 11 Defence and 6 Resistance. The throne adds 3 Defence, makes him hard to hit and heals him by a fifth every turn. He strikes at one and two tiles and harder when he answers. After a fight you have 6 less Defence.

::::plan
1. Everyone at full health. Everything must happen in **one turn**, because he heals.
2. **Jakob's dagger** first: a hit takes 3 Defence and 3 Resistance off him.
3. **Corrin** in dragon form next, about half his health. Then Odin or Nyx, until he has **less than Niles' damage** left.
4. Odin or Nyx should stand **next to him**: their skill makes him easier to hit.
5. **Niles** attacks from two tiles and picks **Capture**. The forecast must show that his damage is enough. Capture lowers his hit rate. No ally should stand beside Niles, or that helper may land the last blow.
6. Azura sings for Niles if he misses.
7. If he's too healthy for Niles, strike him once more with something weak. If he could die by accident, stop and wait a turn.
::::

Done when: the game says he's captured, and the throne is empty.
:::::

:::::step{#024-conquest-chapter-9-clear at="From turn 7 to the end" kind=boss priority=required est=15m learn="hb:05-lunatic#reinforcements-and-blocking" risk="Entering the northern part of the big east room calls nine more soldiers from three stairs. An enemy healer takes 4 off every stat of one unit, up to four times"}
### Clear Chapter 9
**Goal:** one of your units, anyone, takes the **throne**. You lose if Corrin falls. Before that: Nyx, both chests and the prisoner.

- **Azura + Odin:** let her sing for him **three times** on this map. It earns the one support point this couple is short of later.

Map facts: [Chapter 9](db:maps/map-conquest-chapter-9).

::::threats
- **The trap:** step into the northern part of the big east room, and four Spear Fighters appear at the north stairs, three Archers at the southeast stairs and two Samurai at the southwest stairs. They act one enemy turn later.
:::variant{when="mod:abyssal-bloodline"}
- The spears come one turn after the others.
:::
- **The healer** right behind the throne room casts **Enfeeble** seven tiles far: 4 less in every stat. Four uses. She never picks someone who is still weakened.
- **Three Archers** in the throne room. One has a **Shining Bow**: magic, 21 before Resistance. It kills Effie and Silas quickly.
- **South corridor:** a pair of spears, a Samurai and an Archer reach far into it. Many have Seal Defense.
::::

::::plan
1. **Enfeeble first.** Stand on the **second tile straight east of the cracked wall**, in the same row. There she can reach you, but no soldier can. One row further north the Archers shoot at you over the throne room's wall. End four turns there with **four different units**.
2. **Rain:** Azura uses the glowing tile now.
3. **The lure:** Effie + Arthur go **one tile further east**. The spears from the big room come out, many with 1 HP, and fall when she strikes back. Kill the rest on your turn from the corridor. The carrier of the gold comes out once someone stands **one more tile east**. Repeat until nothing comes.
4. **Archers, if you like:** the southeast corner of the great hall lies against the throne room's wall. Only **one** Archer at a time can shoot there. **Niles** takes the shot, Odin and Nyx answer over the wall.
5. **The way in:** from the great hall go **north**, then east along the north corridor. Kill the spear and the Archer in front of the chest. Niles opens it.
6. Just south of the chest is a second cracked wall. Behind it are the **north stairs** and the back door of the throne room. That way you never touch the trap. Leave one unit **on the stairs**: nobody can appear there.
7. Kill the spear at the door, then the healer, then the Archers.
8. **If the trap springs:** go back into the north corridor at once and fight at its one-tile entrance.
::::

Take the throne with anyone when the prisoner is safe.

**In the castle:** watch the talks. **Persuade** the prisoner once after every battle, it takes no luck. Build the **Lottery**. Save in slot 1.

Done when: the throne is yours, nobody fell and the prisoner sits in the cell.
:::::
