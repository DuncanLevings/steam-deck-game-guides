---
id: 066-paralogue-21
title: "Paralogue 21: Soleil"
spoilerTitle: "Paralogue 21"
summary: "A child joins the army."
est: 60m
deathRisk: high
repeat: [conquest, revelation]
---

Bandits storm a walled town from all four sides. Laslow's daughter and four guards stand in the middle, and your gifts depend on how many guards live.

::area[Paralogue 21, preparations]{ends="the battle starts"}

::::step{#066-paralogue-21-marry at="My Castle, before you open the map" kind=prep priority=required est=7m learn="hb:11-children#what-a-child-inherits" missable="What Soleil inherits is fixed when the map starts"}
### Check the marriage and what Soleil inherits
The map is on the world map once **Laslow** is at **S**.

1. Watch every waiting support talk. Laslow's list must show **S**.
2. Soleil already knows **Good Fortune** and **Strong Riposte**. If Laslow has any other skill, put it in his **slot 5**. Otherwise his slots don't matter.
:::variant{when="pass:conquest"}
3. **Selena** is the mother. Put **Rally Skill** in her slot 5 if she has it. If not, her slots don't matter either.
4. One cell in the **Prison** must be free.
:::
:::variant{when="pass:revelation"}
3. **Peri** is the mother. Put **Elbow Room** in her **slot 5**.
:::

**Twelve units.** Corrin and Laslow must come. Front unit first:

:::variant{when="pass:conquest"}
- Selena + Laslow, Benny + Beruka, Leo + Charlotte, Camilla + Keaton, Niles + Mozu, Corrin, Elise.
- Closest to their deadline: **Niles + Mozu**. They need S before Paralogue 22, so give them six fights here.
:::
:::variant{when="pass:revelation"}
- Peri + Laslow, Corrin + Jakob, Ryoma + Kagero, Xander + Effie, Leo + Charlotte, Niles + Setsuna.
- Closest to their deadline: **Niles + Setsuna**. They need S before Paralogue 22, so give them six fights here.
:::

**You start in two groups.** One stands in the **north**, one at the **east side**, with Laslow. Put his partner and **Leo** next to him.

**Resistance** tonics for the front units. Save in slot 1.

Done when: Laslow shows S, the skills are set and the game is saved.
::::

::area[Paralogue 21, the battle]{ends="the last enemy falls"}

::::step{#066-paralogue-21-soleil at="Turns 3 and 4" kind=recruit priority=required est=6m missable="Soleil is lost for good if she falls. She never leaves her place by herself" risk="The first enemies from the south can reach her around turn 4"}
### Recruit Soleil
[Soleil](db:units/unit-soleil) stands in green just **south of the lake** in the middle of town, a little left of the bridge. Only **Laslow** can talk to her.

:::variant{when="pass:conquest"}
1. **Turn 1:** Laslow rides behind **Leo**, through the **east gate** beside them. On foot he and Selena would arrive too late. Selena takes Charlotte along for now.
:::
:::variant{when="pass:revelation"}
1. **Turn 1:** Laslow rides behind **Peri**, through the **east gate** beside them.
:::
2. **Turns 2 and 3:** west to the north side of the lake, then south over the **bridge** in the middle of it.
3. Stop next to Soleil, **Switch**, and pick **Talk** with Laslow.
4. Pair her behind a sturdy unit, or place her on the bridge between your own people.

If he can't get there, she also joins at the end, as long as she's alive.

Done when: Soleil is blue.
::::

::::step{#066-paralogue-21-prisoner at="From turn 8" kind=collect priority=required est=6m when="pass:conquest" learn="hb:14-prisoners#who-can-capture" missable="He appears only here. He must be captured, not killed" risk="He strikes back at magic with the same damage, and he may heal himself with every hit"}
### Capture Zhara
[Zhara](db:units/unit-zhara) leads the bandits. He waits in the far **southwest** and sets out on **turn 8**. If he is the last enemy, the battle ends with the capture.

1. Weaken him with someone who doesn't kill.
2. **Niles** in front, **Mozu** behind him: finish with the command **Capture**.
3. **Persuade** him once after every battle you win.

:::plan
He comes to you: he hunts the nearest unit and walks through your lines. Let him run into **Benny**. He has about 36 HP, 14 Defence and a sword that only reaches the next tile.
**No tomes on him.** Weaken him with one lance or axe hit, then Niles shoots from two tiles away, where he can't answer. Kill the four who come with him first.
:::

Done when: the game says he was captured.
::::

::::step{#066-paralogue-21-items at="Counted when the battle ends" kind=collect priority=recommended est=3m missable="The gifts depend on how many guards are alive at the end" ifSkipped="A Dracoshield, a Physic staff and a spare class change less"}
### Keep the four guards alive
Four **Lancers** in green stand around the lake: two north of it, one at its west side, one at its lower east side. They don't move, but they strike back.

- **All four alive:** [Dracoshield](db:items/item-dracoshield), [Physic](db:items/item-physic) and [Friendship Seal](db:items/item-friendship-seal).
- **Three:** Physic and the seal. **Two:** only the seal.
- **One:** a [Mend](db:items/item-mend) staff. **None:** a [Vulnerary](db:items/item-vulnerary).

One loss costs only the Dracoshield. Never risk a unit of your own for a guard.

:::variant{when="pass:conquest"}
The Dracoshield is for **Benny**, the Physic for **Elise**.
:::
:::variant{when="pass:revelation"}
The Dracoshield is for **Xander**, the Physic for **Elise**.
:::

Done when: the battle is won and the gifts are shown.
::::

:::::step{#066-paralogue-21-clear at="The whole map" kind=boss priority=required est=42m learn="hb:05-lunatic#reinforcements-and-blocking,hb:05-lunatic#enemy-orders" risk="Eighteen enemies attack from turn 1, and twenty-nine more arrive at the ends of turns 3 to 6. The last of them come in where you started"}
### Clear Paralogue 21
**Goal:** defeat every enemy, 58 in all. You lose if Corrin falls. Map facts: [Paralogue 21](db:maps/map-paralogue-21).

- A wall surrounds the town, with **two gates on each side**. A walkway runs around the outside.
- Both your groups stand on that walkway in the **northeast**, right beside a gate each. No enemy is there at first.
- The **lake** in the middle has one bridge, from north to south. The guards stand around it.
- Nobody can be blocked from arriving.

::::threats
- **From turn 1:** three Fighters from the north, three from the east, four Dark Mages and two Mercenaries from the west, four Mercenaries and two Dark Mages from the south. They reach the guards on turn 3.
- **Arrivals** at the end of the enemy's turn:
  - **Turn 3:** three Dark Mages in the west, two Mercenaries and a Dark Mage in the south.
  - **Turn 4:** three Fighters each in the north and east, two Mercenaries in the west, two Dark Mages in the south.
  - **Turn 5:** three Dark Mages in the west, a Mercenary and a Dark Mage in the south.
  - **Turn 6:** three Mercenaries and a Dark Mage at the north edge, three Dark Mages and a Fighter at the east edge. **Both groups land on your starting side.**
- **Turn 7:** three Dark Mages from the northwest corner, three Outlaws with bows from the southeast corner.
- **Turn 8:** the leader from the southwest, with two Fighters who each carry a Dark Mage.
- **Hammers** in the Fighter groups, an **Armorslayer** in the south. The leader has **Countermagic**: magic hurts the one who casts it.
:::variant{when="pass:conquest"}
- The mages have about 16 Magic plus their tomes, the Fighters about 18 Strength.
:::
:::variant{when="pass:revelation"}
- The mages have 19 Magic plus their tomes, the Fighters 21 Strength.
:::
::::

::::plan
1. **Turn 1:** everyone goes through the gate beside them into town. Leave nobody outside.
2. **Turn 2:** gather north of the lake. Mages are the danger to the guards, so your units with the most **Resistance** go west.
3. **Turn 3:** close the ways in from the **west**. There are three, each one tile wide and all in the same column, one to three steps left of the guards: beside the northwestern guard, beside the western guard, and on the street just below the lake.
:::variant{when="pass:conquest"}
   - **Camilla** and **Niles** with their partners take the two upper ways. **Leo** takes the street below the lake, once Laslow has talked to Soleil.
   - **Beruka** flies **Benny** to the tile south of Soleil. Then **Switch**: he holds, she rides.
:::
:::variant{when="pass:revelation"}
   - **Leo**, **Ryoma** and **Niles** with their partners take the west. **Xander** goes south of the lake, beside Soleil.
:::
4. The Fighters from the north come down the one-tile lane above the northwestern guard. Swords and tomes beat their axes. No Knights against their Hammers.
5. **Turns 3 to 6:** hold this ring. Kill mages first, they have about 10 Defence. The healer stands on the bridge and reaches everyone.
6. **At the end of turn 6** eight enemies land in the northeast, behind you. On turn 7 turn two strong pairs to face them, north and east of the lake.
7. **When it gets quiet** let the last groups come. Kill the leader with swords, axes, lances or bows, from two tiles away if you can.

**If the ring breaks,** pull everyone onto the bridge and its two ends. The guards may fall, your units may not.
::::

Done when: all enemies are beaten, Soleil is alive and nobody fell. Save in slot 1.
:::::
