---
id: 071-paralogue-20
title: "Paralogue 20: Ophelia"
spoilerTitle: "Paralogue 20"
summary: "A child joins the army."
est: 60m
deathRisk: high
repeat: [conquest, revelation]
---

An old city with four villages, each with a gift, and thieves who want to wreck them. Odin's daughter fights on your side from turn 1.

::area[Paralogue 20, preparations]{ends="the battle starts"}

::::step{#071-paralogue-20-marry at="My Castle, before you open the map" kind=prep priority=required est=7m learn="hb:11-children#what-a-child-inherits" missable="What Ophelia inherits is fixed when the map starts"}
### Check the marriage and what Ophelia inherits
The map is on the world map once **Odin** is at **S**.

1. Watch every waiting support talk. Odin's list must show **S**.
2. Ophelia already knows **Heartseeker** and **Malefic Aura**. If Odin has any other skill, put it in his **slot 5**. Otherwise his slots don't matter.
:::variant{when="pass:conquest"}
3. **Azura** is the mother. Put **Luck +4** in her **slot 5**.
4. One cell in the **Prison** must be free.
:::
:::variant{when="pass:revelation"}
3. **Nyx** is the mother. The same goes for her: any skill besides those two goes in slot 5.
4. **Not at S yet?** Then the map isn't there. Play Paralogue 18 first, and Paralogue 16 too if they need two more maps, with Odin + Nyx in place of Ryoma + Kagero. Then come back. It must happen before Chapter 18.
:::

**Twelve units** and Ophelia. Corrin and Odin must come. Front unit first:

:::variant{when="pass:conquest"}
- Camilla + Keaton, Xander + Peri, Leo + Charlotte, Beruka, Corrin, Niles, Odin, Azura, Elise.
- Closest to their deadline: **Camilla + Keaton**. They need S before Paralogue 18, so give them six fights here.
:::
:::variant{when="pass:revelation"}
- Camilla + Keaton, Ryoma + Kagero, Xander + Effie, Hinoka, Corrin + Jakob, Odin + Nyx, Azura.
:::

**Resistance** tonics for Camilla and Xander. Put these on the **upper right** starting tiles:
:::variant{when="pass:conquest"}
Camilla, Xander, Leo and Azura, each with the partner beside them.
:::
:::variant{when="pass:revelation"}
Camilla, Ryoma, Xander and Azura, each with the partner beside them.
:::

Save in slot 1.

Done when: Odin shows S, the skills are set and the game is saved.
::::

::area[Paralogue 20, the battle]{ends="the last enemy falls"}

::::step{#071-paralogue-20-ophelia at="From turn 1" kind=recruit priority=required est=3m missable="Ophelia is lost for good if she falls on this map" risk="She is much weaker than your team"}
### Keep Ophelia alive
[Ophelia](db:units/unit-ophelia) stands in blue at the upper right of your camp. She's yours from turn 1.

1. **Turn 1:** pair her **behind** a sturdy unit that has no partner:
:::variant{when="pass:conquest"}
**Corrin**.
:::
:::variant{when="pass:revelation"}
**Hinoka**.
:::
2. She never ends a turn alone in an enemy's reach. A late shot at a wounded enemy is fine.
3. When the battle is won, she gets [Missiletainn](db:items/item-missiletainn), a tome only she can use.

Done when: the battle is won and Ophelia is alive.
::::

:::::step{#071-paralogue-20-items at="Turns 2 to 6" kind=collect priority=recommended est=12m missable="A thief who reaches a village destroys it. The northeast one can fall on turn 3. Unvisited villages are lost when the battle ends" ifSkipped="A Spirit Dust, a tome that hits twice and two spells to sell less"}
### Visit the four villages
Stand on the door and pick **Visit**. A visited village can't be robbed any more.

- **Northeast**, up and right of your start, north of the centre: [Spirit Dust](db:items/item-spirit-dust).
- **Southwest**, about three tiles from the left side of your camp.
- **South**, right of your camp and a little below it: [Lightning](db:items/item-lightning).
- **Northwest**, straight up from the left side of your camp.

:::variant{when="!mod:abyssal-bloodline"}
The southwest one gives a [Horse Spirit](db:items/item-horse-spirit), the northwest one a [Calamity Gate](db:items/item-calamity-gate). Your team has little use for either: keep or sell them.
:::
:::variant{when="mod:abyssal-bloodline"}
The southwest one gives a [Fenrir](db:items/item-fenrir) for Odin or Ophelia, the northwest one a [Dog Spirit](db:items/item-dog-spirit) you can sell.
:::
:::variant{when="pass:conquest"}
Spirit Dust and Lightning are for **Leo**.
:::
:::variant{when="pass:revelation"}
The Spirit Dust is for **Elise**, Lightning for **Leo**.
:::

::::plan
1. **Northeast first.** A thief runs for it from the east edge on turn 1 and is there on **turn 3**.
   - **Turn 1:** three strong pairs go up and right and stop **six or seven tiles left** of the village. Closer wakes the enemies beside it.
   - **Turn 2:** **Camilla** flies in and visits. The other two pairs attack the three Samurai right of the village in the same turn, so that fewer can strike back.
   - Nobody weak goes along. Three Diviners stand behind the Samurai.
2. **Southwest, turns 2 to 4.** Two Diviners, three Wyvern Riders and a Knight wake up when you visit. Go with three or four units and kill the Diviners first.
3. **South, by turn 4 or 5.** Two Knights stand right beside it. The next thief breaks in from the southeast around then.
4. **Northwest, by turn 6.** Three Knights, two Fighters and an Archer wait there. **Bows kill fliers.** Come with magic, after you've beaten those who walk to you.
5. Any thief you can reach before he gets there is worth killing. They have little Defence.
::::

Done when: all four villages are visited, or gone.
:::::

::::step{#071-paralogue-20-prisoner at="After turn 7" kind=collect priority=required est=5m when="pass:conquest" learn="hb:14-prisoners#who-can-capture" missable="He appears only here. He must be captured, not killed" risk="If he is the last enemy, the battle ends with the capture"}
### Capture Senno
[Senno](db:units/unit-senno) leads the enemies. He starts at the **east edge** and comes for you from turn 5, or earlier if you go near him.

1. Weaken him with someone who doesn't kill.
2. **Niles** finishes him with the command **Capture**.
3. **Persuade** him once after every battle you win.

:::plan
He has about 40 HP, 15 Defence and 13 Resistance. His bow only reaches **exactly two tiles**, so weaken him from **right beside** him, where he can't answer.
Until **turn 7** he dodges far more easily. Keep him busy with a sturdy unit and capture him from turn 8. After a fight with him a unit loses 6 Magic for a while, so keep Leo off him.
A healer walks with him and undoes your work. Kill her first.
:::

Done when: the game says he was captured.
::::

:::::step{#071-paralogue-20-clear at="The whole map" kind=boss priority=required est=33m learn="hb:05-lunatic#reinforcements-and-blocking,hb:05-lunatic#enemy-orders" risk="From turn 5 every group on the map comes for you, and twelve more break in through the north and south walls"}
### Clear Paralogue 20
**Goal:** defeat every enemy. You lose if Corrin falls. You start **left of the centre**. Map facts: [Paralogue 20](db:maps/map-paralogue-20).

- **Two cracked walls** close the city: one in the middle of the **north**, one in the **southeast**.
- Enemies stand in groups around the edges. Until turn 5 a group only moves when one of you comes near.
- Bring a [Hammer](db:items/item-hammer) or strong magic for the Knights.

::::threats
- **East:** the leader with a Samurai, a Diviner, two Spear Fighters and a healer. The spears take **6 Defence** off whoever fights them.
- **Northeast**, beside the village: three Samurai and three Diviners.
- **Northwest:** an Archer, three Knights, two Fighters. **Southwest:** two Diviners, three Wyvern Riders, a Knight.
- **South:** two Knights, three Fighters, two Ninjas. Two of these Fighters have **Hammers**.
- **Arrivals** at the end of the enemy's turn, outside the walls. They can't be blocked:
  - **Turn 1, southeast:** an Apothecary with a bow, three Spear Fighters, a Fighter, a thief.
  - **Turn 3, north:** an Apothecary with a bow, three Mercenaries, a Diviner, a thief.
- They hack through the cracked walls in a turn or two.
:::variant{when="pass:conquest"}
- The Diviners have about 16 Magic plus their scrolls. The Samurai have 20 Speed and hit twice anyone with 15 or less.
:::
:::variant{when="pass:revelation"}
- They are level 20 by now. The Diviners have 17 Magic plus their scrolls. The Samurai have 21 Speed and hit twice anyone with 16 or less. The one beside the leader is a **Swordmaster** with 24 Speed.
:::
::::

::::plan
1. **Turns 1 and 2:** the three strong pairs go to the [northeast village](step:071-paralogue-20-items). The others stay near the camp and take the southwest village.
2. **Turn 3:** the northeast group should be nearly dead. Too much for you? Pull back to the camp after the visit and let them follow. The village is safe.
3. **From turn 4** gather around the **centre**, right of your camp. One strong pair faces north, below the cracked wall, one faces southeast. Kill whoever steps through the hole, one at a time.
4. **Turns 5 to 8:** everything comes to you. Hold a tight group, healer and singer in the middle. Order: Diviners and Archers, then Samurai, Knights last.
5. Kill the two healers when one is in reach.
6. Lances beat swords, swords beat axes, axes beat lances. Knights with **Wary Fighter** never strike twice, and neither do you: use magic or the Hammer.
7. The leader comes with the eastern group. Fight him with units that don't need Magic.

**If you're surrounded,** go back to the camp's left side. Villages can be given up, units can't.
::::

Done when: every enemy is beaten, Ophelia is alive and nobody fell. Save in slot 1.
:::::
