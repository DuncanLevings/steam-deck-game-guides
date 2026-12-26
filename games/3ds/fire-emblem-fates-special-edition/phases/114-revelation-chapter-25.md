---
id: 114-revelation-chapter-25
title: "Revelation Chapter 25: Blades Drawn"
spoilerTitle: "Revelation Chapter 25"
summary: "Two teams, two moving rooms and three locks."
est: 85m
deathRisk: high
repeat: [revelation]
---

Your army is split in two, and small moving rooms carry both halves from hall to hall. Three locks keep the leader's room shut, so nothing here is urgent.

::area[Chapter 25, preparations]{ends="the battle starts"}

::::step{#114-revelation-chapter-25-prepare at="Castle and preparations" kind=prep priority=recommended est=9m learn="hb:18-revelation-team#early-middle-late,hb:13-money#tonics" risk="The two groups can't help each other for most of the battle. A group without a healer or a sturdy front unit is lost"}
### Split fourteen units into two teams
1. Watch every waiting support talk. Copy slot 1 to **slot 2**.
2. You start in two rooms with seven places each. Swap places on the map until it looks like this, the first name of a pair in front:
   - **Upper left room:** Ryoma + Kagero, Takumi, Leo, Kaze, Hinoka, Sakura
   - **Lower left room:** Corrin + Jakob, Xander + Effie, Camilla, Azura, Elise
3. Slow units stand nearest to the **door on the right**.
4. **Rescue:** one staff each for Sakura and Elise. Three Vulneraries for each front unit.
5. **Tonics:** HP and Defence for Ryoma. Resistance and Defence for Xander. HP for Corrin.
:::variant{when="mod:abyssal-bloodline"}
6. Speed tonics for Corrin, Camilla and Hinoka. If you own a [Wyrmslayer](db:items/item-wyrmslayer), Ryoma takes it: a dragon waits in each hall.
:::

Map facts: [Chapter 25](db:maps/map-revelation-chapter-25).

Done when: both rooms have a healer and a sturdy pair, and slot 1 is saved.
::::

::area[Chapter 25, the battle]{ends="the leader falls"}

::::step{#114-revelation-chapter-25-items at="Alongside the battle" kind=collect priority=recommended est=10m missable="The map ends when the leader falls. Everything the others carry is lost then" ifSkipped="A strong group healing rod and some weapons less"}
### Take the drops before the leader falls
There are no chests.

:::variant{when="!mod:abyssal-bloodline"}
- **North hall:** the **left** one of the two **Spear Masters** at the exit of your moving room: [Venge Naginata](db:items/item-venge-naginata), for **Oboro**.
- **Centre hall:** the upper **Swordmaster** in the left half: [Venge Katana](db:items/item-venge-katana), a spare for **Ryoma**.
- **Northeast room:** the upper **Falcon Knight**: [Moon Festal](db:items/item-moon-festal), for **Sakura**. The **Oni Chieftain** just left of it: [Silver Club](db:items/item-silver-club), for **Camilla**.
:::
:::variant{when="mod:abyssal-bloodline"}
- **Centre hall:** the **dragon** beside the glowing tile at the left end: [Energy Drop](db:items/item-energy-drop). **Corrin** uses it at once. She needs the Strength for the last two maps.
:::
- **The leader's room:** the upper **Great Master**: [Great Festal](db:items/item-great-festal), for **Elise**. Keep it for the last battle.
- **The leader:** [Hagakure Blade](db:items/item-hagakure-blade), for **Ryoma** once he has weapon rank S. It comes with the victory.

Done when: only the leader still carries something.
::::

:::::step{#114-revelation-chapter-25-clear at="The whole map" kind=boss priority=required est=66m learn="hb:02-basics#dragon-veins,hb:05-lunatic#luring" risk="New enemies appear behind whoever goes for the northern or southern lock. Units left alone at the hall entrances are caught between two groups"}
### Open three locks and defeat the leader
**Goal:** defeat the leader, whose room lies at the **right edge, in the middle**. You lose if Corrin falls. There's no turn limit.

**The moving rooms:**

- On turn 1 a small room docks at each start room. It has **six tiles** inside, and a pair needs only one.
- At the start of each of your turns it moves on by one stop, and later back the same way:
  - **upper one:** start, **north hall**, centre hall
  - **lower one:** start, **centre hall**, south hall
- **It stays where it is as long as anyone stands in the doorway**, friend or enemy. The doorway is two tiles deep.

**The locks:** three glowing tiles, one at the **left end** of each hall: north, centre and south. Any royal can use them. After the third, the leader's room moves too: it opens to the **northeast room** at once, on the next turn to the **southeast room**, and so on.

::::threats
- **Some come at once:** a Swordmaster in the centre, a Falcon Knight in the northeast, a Kinshi Knight in the southeast, and others. Most others wait until you're in reach.
:::variant{when="!mod:abyssal-bloodline"}
- **The three guards beside each glowing tile** stay until one of them can reach you. Then all three of that hall come together.
:::
:::variant{when="mod:abyssal-bloodline"}
- **The two Swordmasters beside the centre lock** come at once too. In the other two halls the guards stay until one of them can reach you, then all three come together. The dragons wait until you're in their own reach.
:::
- **Spear Masters** (33 Strength or more) stand by the exit of the upper room, and two more in the narrow passage to the northeast.
- **Onmyoji** hit for 32 Magic from two tiles away. Three wait in the south hall.
- **New enemies**, nobody can block them. They appear at the end of the turn and act one turn later:
  - Someone enters the **left half of the north hall:** two Onmyoji and a Merchant in its right half, behind you.
  - Someone enters the **left half of the south hall:** two Master Ninjas and an Oni Chieftain at its right end, behind you.
  - After the **third lock:** three in the northeast corner on an even turn, three in the southeast corner on an odd one. Once each.
- **With the leader:** two Snipers, two Great Masters, two Masters of Arms. They come out as soon as somebody is in reach.
:::variant{when="!mod:abyssal-bloodline"}
- Master Ninjas and Swordmasters hit twice anyone under **25 Speed**.
- **Sumeragi**, the leader: 45 HP, 28 Strength, 27 Defence, 17 Resistance, 23 Speed. He reaches two tiles and strikes first below half. He leaves his place only to strike.
:::
:::variant{when="mod:abyssal-bloodline"}
- Master Ninjas hit twice anyone under **31 Speed**, Swordmasters under 30.
- **A dragon** guards each lock: 51 HP, 31 Strength, 31 Defence, 23 Resistance, two tiles of reach.
- The first Swordmaster in the centre has a **Wyrmslayer**, against Corrin and Camilla. A Spear Master in the north hall has a **Beast Killer**, against Leo and Hinoka.
- **Sumeragi**, the leader: 55 HP, 30 Strength, 25 Defence, 23 Resistance, 35 Speed. He takes only **half** damage and strikes first below half. **Magic damage comes back** at whoever deals it. His blade is made against **mounted units**.
:::
::::

::::plan
1. **Turn 1:** everybody walks into the small room. Not all of them make it? Leave one in the doorway, then the room waits.
2. **When the door opens to the first hall, stay inside for that turn**, with nobody in the doorway. Ryoma stands right behind it in the north, Xander in the centre, healers in the far corners. Only one or two enemies at a time can strike in. This is safe whether the lock guards come or not.
3. **Next turn:** kill whoever stands in the doorway, then put your sturdy pair there. It holds the room and fights only what fits in front of it. If nobody came, the room has moved on to its second stop. Stay inside, and a turn later it's back.
4. **Clear the first halls from the doorway.** The others step out, strike and end the turn behind the sturdy pair where they can. Heal every turn. The guards beside a lock come as a **group**: step into reach of one from the **right half**, then wait behind the sturdy pair.
5. **Northern lock:** when the hall is empty, all wait at the exit in the right half, sturdy ones outside. **Hinoka** flies to the glowing tile and uses it. When the three new ones appear, you strike first.
6. **Centre lock:** Corrin uses it when the hall is empty. **Elise** stays in the doorway the whole time, so that the room waits. Then all go back in, Elise last.
7. **South hall:** stay inside until the room gets there. If it goes back to the start first, that costs a few turns, nothing else. The door opens on **your** turn: Camilla and Corrin each attack an Onmyoji, Azura sings for one of them. Then Xander holds the doorway.
8. **Before the third lock:** the northern team clears the passage to the northeast from two tiles away, with Leo and Takumi, then the northeast room. After that it waits at the **left end of the passage**. Only then does Corrin use the southern lock.
9. **The last arrivals:** let them come to you, at your end of the passage in the north and in the hall in the south. Afterwards the southern team goes right, along the bottom edge.
10. **The escort:** one sturdy pair ends its turn at the edge of the Snipers' reach, near the open door. They come out. Hinoka and Camilla stay away until both Snipers are dead.
:::variant{when="!mod:abyssal-bloodline"}
11. **The leader:** when his room opens to you, all in one turn. Leo and Corrin with magic, then Ryoma, Takumi and Camilla. Bring him from above half to zero.
:::
:::variant{when="mod:abyssal-bloodline"}
11. **The leader:** Ryoma, Corrin's sword, Takumi and Kaze, with Azura's song. **No magic,** and riders and fliers stay away. Plan two turns. Someone in the doorway keeps his room in place. Heal before the second turn.
:::

**A team is in trouble?** Go back into the small room and clear the doorway. At the start of your next turn it carries you away from whoever is still outside.
::::

Done when: the leader is beaten, the drops are yours and nobody fell. Save in slot 1.
:::::
