---
id: 108-revelation-chapter-19
title: "Revelation Chapter 19: Hidden Strings"
spoilerTitle: "Revelation Chapter 19"
summary: "Eight units, twenty turns, and a map in two halves."
est: 75m
deathRisk: high
repeat: [revelation]
---

A town split in two, with no way on foot between the halves. A Dragon Vein makes a copy of your whole team on the other side. You have twenty turns, and most of them are needed in the south.

::area[Castle after Chapter 18]{ends="you start Chapter 19"}

::::step{#108-revelation-chapter-19-castle-fuga at="My Castle, after Chapter 18" kind=recruit priority=required est=4m learn="hb:12-castle#castle-recruits"}
### Recruit Fuga in the castle
[Fuga](db:units/unit-fuga), the old wind master from Chapter 9, comes to your castle by himself.

:::variant{when="!mod:abyssal-bloodline"}
1. Raise the **Hot Spring** to **level 3** now. It costs one point per level.
2. He arrives after a later battle, usually the next one. Look for a scene when you come home.
3. With a second point raise the **ballista** to **level 3** as well. :spoiler[Another recruit needs it after Chapter 22.]

He joins as a [Master of Arms](db:classes/class-master-of-arms) at level 10 with 29 Strength and 29 Defence. That makes him a good spare wall.

Done when: the Hot Spring is at level 3. Greet Fuga when he comes.
:::
:::variant{when="mod:abyssal-bloodline"}
He needs no building, but he only comes **after Chapter 23**. There's nothing to do for him now. Spend free castle points as you like.

Done when: you know not to expect him before Chapter 23.
:::
::::

::::step{#108-revelation-chapter-19-prepare at="Castle and preparations" kind=prep priority=recommended est=7m learn="hb:18-revelation-team#early-middle-late"}
### Pick eight for Chapter 19
1. Watch every waiting support talk. Copy slot 1 to **slot 2**.
2. **Only eight places**, the first name in front:
   - **Corrin + Jakob** and **Ryoma + Kagero**
   - **Camilla** with the Hammer, **Leo**
   - **Azura** and **Elise**
3. A [Speed Tonic](db:items/item-speed-tonic) for Corrin, Camilla and Leo.
4. Two Vulneraries each. Leave **two free places** in the bags for loot.
5. You start in the north, left of the middle. Put Leo and Ryoma on the tiles furthest **left**.

Map facts: [Chapter 19](db:maps/map-revelation-chapter-19).

Done when: the eight are chosen. Save in slot 1.
::::

::area[Chapter 19, the battle]{ends="the leader falls"}

:::::step{#108-revelation-chapter-19-items at="Turns 5 to 18, southern half" kind=collect priority=recommended est=12m missable="Everything is lost when the leader falls, when you leave by the east side, or when turn 20 ends" ifSkipped="You lose gold for the staves and seals of the next chapters"}
### Take the map's items
There are no chests. **Everything is carried by enemies in the southern half.** The ones in the north have nothing.

:::variant{when="!mod:abyssal-bloodline"}
**Worth going for:**

- **General above the leader:** **10,000 gold**. The **General below** him: [Dual Naginata](db:items/item-dual-naginata), for Oboro.
- **Two Sorcerers** right of the middle: [Ragnarok](db:items/item-ragnarok), for Leo, on the left one, and **5,000 gold** on the right one.
- **Paladin** in the upper middle: **5,000 gold**. The **Bow Knight** beside him: [Heart Seal](db:items/item-heart-seal). The **Great Knight** beside him: [Killing Edge](db:items/item-killing-edge).
- **Two Berserkers** in the middle: [Bolt Axe](db:items/item-bolt-axe) and [Hammer](db:items/item-hammer), both for Camilla.
- **The leader:** [Bolt Naginata](db:items/item-bolt-naginata), for Hinoka. It comes with the victory.

**Riders and fighters in the southwest:** [Friendship Seal](db:items/item-friendship-seal) (Paladin), [Beast Killer](db:items/item-beast-killer) (Great Knight), [Dual Yumi](db:items/item-dual-yumi) (Bow Knight), [Killer Axe](db:items/item-killer-axe) (Hero at the left edge).

**Four who come to you:** [Steel Axe](db:items/item-steel-axe) (Hero), [Steel Katana](db:items/item-steel-katana) (Swordmaster), [Thunder](db:items/item-thunder) and [Steel Sword](db:items/item-steel-sword) (two Dark Knights).

**Only for sale value:** [Steel Yumi](db:items/item-steel-yumi) and [Illusory Yumi](db:items/item-illusory-yumi) (two Snipers at the bottom), [Mend](db:items/item-mend) (Adventurer) and [Soldier's Knife](db:items/item-soldiers-knife) (Maid) near them, [Dual Club](db:items/item-dual-club) and [Steel Club](db:items/item-steel-club) (two Oni Chieftains, left of the middle), [Practice Katana](db:items/item-practice-katana) (Swordmaster in the west).
:::
:::variant{when="mod:abyssal-bloodline"}
- **Lower Berserker** in the middle: **5,000 gold**.
- **Paladin** in the upper middle: **5,000 gold**.
- **The leader:** **10,000 gold**. It comes with the victory.

Nobody else carries anything for you.
:::

::::plan
Go from east to west, in the order of the battle plan. From **turn 15** on, leave everyone who isn't on the way to the leader.
::::

Done when: the gold is yours, or turn 15 has come.
:::::

:::::step{#108-revelation-chapter-19-clear at="The whole map" kind=boss priority=required est=52m learn="hb:02-basics#dragon-veins,hb:05-lunatic#luring" risk="A unit and its copy share their HP. If one of the two falls, treat both as lost"}
### Copy your team and defeat the leader
**Goal:** defeat the leader in the **far southwest** before **turn 20** ends. You lose if Corrin falls or the time runs out. Leaving the map with everybody through the east side of the north counts as a win too, but gives up all items.

- A **Dragon Vein** glows about eight tiles **left** of your start. When a royal uses it, a copy of each unit appears in the **far southeast**.
- **Unit and copy share their HP.** Heal one, and both are healed.
- Azura's copy can't sing.
- Use the vein by about **turn 4**.

::::threats
- **Nobody in the north charges.** They wait until you're in reach.
- **Two Swordmasters** just southeast of your start reach it on the first turn.
- **At the vein:** two Generals (49 HP, 32 Strength, 32 Defence, 13 Resistance) and two Sorcerers (30 Magic).
- **The strip along the east edge of the north is an alarm:** step into it and everyone in the northeast comes.
- **In the south** four charge once you're there: a Hero, a Swordmaster and two Dark Knights. The others wait in groups.
- **New enemies**, only after the vein is used, at the **left edge beside the leader**: three each at the end of turns **3, 6, 9, 12 and 15**. They hunt you, and nobody can block them.
- One Great Knight has a **Beast Killer**, a danger for Leo's horse.
:::variant{when="!mod:abyssal-bloodline"}
- **Fastest:** Swordmasters with 25 Speed. Berserkers have 52 HP and 34 Strength.
- **The leader** (45 HP, 25 Strength, 23 Defence, 21 Resistance) never moves and hits from two tiles.
:::
:::variant{when="mod:abyssal-bloodline"}
- **Fastest:** Swordmasters with 27 Speed. Berserkers have 25.
- **Generals return magic damage.** **Adventurers return melee damage.**
- Many enemies are hard to hit with one kind of weapon: Generals and Great Knights with lances, Sorcerers and Paladins with swords, Swordmasters and Dark Knights with axes, Heroes and Maids with magic.
- The Hero who charges has a **Wyrmslayer**, against Corrin and Camilla.
- **The leader** (50 HP, 26 Magic, 25 Defence and Resistance) can't be struck twice.
:::
::::

::::plan
1. **Turn 1:** everyone goes **left**, at least eight tiles away from the Swordmasters. Leo and Ryoma end nearest to the vein, just where the two Sorcerers can reach them and the Generals can't.
2. **Turns 2 and 3:** kill the Sorcerers when they come. Then the Generals:
:::variant{when="!mod:abyssal-bloodline"}
   Leo's and Corrin's magic, and Camilla's Hammer.
:::
:::variant{when="mod:abyssal-bloodline"}
   Camilla's Hammer and Ryoma. No magic.
:::
3. **Turn 4:** split the pairs, so that everybody stands on the map alone. Heal all to full. Then Camilla or Leo uses the vein. Waiting for turn 4 saves you the first new group.
4. **The originals** stay beside the vein from now on, out of every reach. **Elise's original heals the originals**, and the copies in the south get well.
5. **Copies, turns 5 to 8:** form pairs again. Hold the southeast corner. The two Sorcerers come first, then the four who charge. Kill the Sorcerers before they strike twice.
6. **Turns 8 to 12:** go west through the middle. Wake the Berserkers, then the riders in the upper middle, one group at a time. Ryoma takes the hits.
7. **Turns 12 to 16:** the group around the leader. Generals as above. Look at the left edge before every end of turn: someone new may stand there.
8. **By turn 17 at the latest** the leader: Ryoma, Camilla and Corrin in one turn. Don't plan with Azura's song.
9. **A copy below half?** Pull it back **and** heal its original. Never let both stand in someone's reach.
::::

Done when: the leader is beaten by turn 20 and nobody fell. Save in slot 1.
:::::
