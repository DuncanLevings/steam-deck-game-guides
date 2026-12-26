---
id: 075-paralogue-16
title: "Paralogue 16: Forrest"
spoilerTitle: "Paralogue 16"
summary: "A child joins the army."
est: 60m
deathRisk: high
repeat: [conquest, revelation]
---

Bandits hold Leo's child in a fortress. Nobody moves before your first blow, but from then on one of them walks to the cell to kill the prisoner.

::area[Paralogue 16, preparations]{ends="the battle starts"}

::::step{#075-paralogue-16-marry at="My Castle, before you open the map" kind=prep priority=required est=8m learn="hb:11-children#what-a-child-inherits" missable="What Forrest inherits is read from his parents' skill slots during this map"}
### Check the marriage and what Forrest inherits
The map is on the world map once **Leo** is at **S**.

1. Watch every waiting support talk. Leo's list must show **S**.
2. **Leo:** [Malefic Aura](db:skills/skill-malefic-aura) in **slot 5**. **Charlotte**, the mother: [HP +5](db:skills/skill-hp-plus-5) in slot 5.
3. Fill all five slots where you can. Then a skill learned in the battle can't take slot 5.
4. Save in slot 1, then open the map.

:::variant{when="pass:revelation"}
**Leo isn't at S yet?** Play [Paralogue 15](step:076-paralogue-15-clear) and [Paralogue 7](step:077-paralogue-7-clear@revelation) first, with Leo and Charlotte as a pair, and come back. It must happen before Chapter 18.
:::

**Twelve units.** Corrin and Leo must come. Front unit first:

:::variant{when="pass:conquest"}
- Leo + Charlotte, Xander + Peri, Benny + Beruka, Corrin + Gunter, Camilla, Niles, Azura, Elise.
- **Niles** opens the door and the chest, and he takes the prisoner. One cell in the **Prison** must be free.
- **Xander + Peri** must reach S with this map at the latest. Paralogue 15 is next.
:::
:::variant{when="pass:revelation"}
- Leo + Charlotte, Xander + Effie, Ryoma + Kagero, Corrin + Jakob, Camilla, Kaze, Azura, Elise.
- **Kaze** opens the door and the chest.
- **Xander + Effie** need S for Paralogue 15, which is next.
:::

Take a [Freeze](db:items/item-freeze) staff for Elise and something against armour: tomes or a [Hammer](db:items/item-hammer).

Done when: Leo shows S, the skills are set and the game is saved.
::::

::area[Paralogue 16, the battle]{ends="the last enemy falls"}

::::step{#075-paralogue-16-forrest at="From your first blow on" kind=recruit priority=required est=8m missable="Forrest joins at the end only if he is alive. If the Fighter gets into the cell, he is lost for good" risk="The Fighter appears at the end of the enemy's turn after the first fight on the map, whoever started it"}
### Keep Forrest alive
[Forrest](db:units/unit-forrest) sits in a locked cell at the **top** of the fortress. There is nobody to talk to: he joins after the battle.

Only **one enemy** goes for him, a [Fighter](db:classes/class-fighter) who opens locks. He starts on the stairs **outside** the wall, in the **southeast corner** of the fortress, and walks round the outside to the cell. He needs several turns.

:::plan
1. **Before the first blow** send **Camilla** along the south side, outside the wall, to those stairs. She waits two tiles away. Standing on them doesn't stop him.
2. **Then** let the others start the fight.
3. The Fighter has 36 HP, 12 Defence and 7 Resistance. He only cares about Forrest, so Camilla can hit him turn after turn.
4. **He got past her?** Freeze stops him for a turn. Or park a sturdy pair **on the tile right in front of the cell door**, on the door's east side. It's the only way in, so he can't get through. Two Cavaliers wait close by in the northeast and will attack that pair.
:::

:::variant{when="pass:conquest"}
**After the battle:** use the Master Seal from the second invasion on Forrest. You put that invasion off? Buy one (2,000). He's level 20 and becomes a **Strategist**, your third staff user for the last chapters.
:::

Done when: the Fighter is dead and Forrest is alive.
::::

::::step{#075-paralogue-16-items at="Before the last enemy falls" kind=collect priority=recommended est=5m missable="The battle ends with the last enemy, and the chest is lost" ifSkipped="5,000 gold less"}
### Open the chest
The chest with **5,000 gold** stands in the **treasure room** in the southeast of the fortress, at its lower left. The only way in is a corridor from the **south side of the boss hall**.

1. Clear the four Fighters in the room first.
:::variant{when="pass:conquest"}
2. **Niles** opens the chest.
:::
:::variant{when="pass:revelation"}
2. **Kaze** opens the chest.
:::

Two enemies also drop a [Door Key](db:items/item-door-key), one Knight north of the boss hall and one Fighter in the treasure room. You don't need them.

Done when: the 5,000 gold is yours.
::::

::::step{#075-paralogue-16-prisoner at="When his hall is empty" kind=collect priority=required est=6m when="pass:conquest" learn="hb:14-prisoners#who-can-capture" missable="He appears only here. He must be captured, not killed" risk="He hits at one and two tiles, with 29 Strength plus 12 for the axe, so he can kill Niles in one or two blows"}
### Capture Gazak
[Gazak](db:units/unit-gazak), the leader, sits on the throne at the **east end** of the boss hall and never moves. Open the chest first if he's the last enemy.

1. Weaken him with someone who doesn't kill.
2. **Niles** at full health finishes him with the command **Capture**.
3. **Persuade** him once after every battle you win.

:::plan
He has 46 HP, 17 Defence and 9 Resistance, and the throne heals him every turn, so do it all in **one turn**. Tomes and arrows are best: his [Pavise](db:skills/skill-pavise) can halve blows from swords, lances and axes.
Leo hits first, then Elise or Corrin, until Niles's forecast shows that he wins. Azura can sing for Niles if he misses. Too few hits left? Pull everyone more than two tiles back and start again next turn.
:::

Done when: the game says he was captured.
::::

:::::step{#075-paralogue-16-clear at="The whole map" kind=story priority=required est=33m learn="hb:05-lunatic#reinforcements-and-blocking,hb:05-lunatic#luring" risk="Entering the middle or the east of the fortress wakes the boss hall and calls eight more enemies at the end of the enemy's next turn"}
### Clear Paralogue 16
**Goal:** defeat every enemy. You lose if Corrin falls. Your team starts in two groups **south** of the fortress. Map facts: [Paralogue 16](db:maps/map-paralogue-16).

- **South gate:** a gap two tiles wide in the lower wall, just northeast of Corrin's group. From it a corridor runs straight **north**.
- **West side:** a room beside the lower corridor, and above it, behind a double door, the long **west hall**. The hall opens to the corridor halfway up.
- **East side:** the **boss hall**, with the treasure room below it.
- **Cracked walls** on the far west side can be broken. Leave them alone at first.
- No Dragon Veins. Before the first blow you have all the time you want.

::::threats
- All are about level 20. Fighters have 21 Strength, Dark Mages 19 Magic plus 5 to 8 for the tome, Knights 19 Defence. Mercenaries hit twice anyone under **12 Speed**.
- **Southwest room:** two Mercenaries, two Dark Mages, two Fighters. They come when you are in reach.
- **West hall:** three Fighters and a Dark Mage at its top, and nine more below. They stay and attack only what they can reach. A Knight stands where the hall meets the corridor.
- **Outside:** two Cavaliers in the northwest, two in the northeast.
- **Boss hall:** three Knights, a Fighter, four Dark Mages and the leader.
- **Treasure room:** four Fighters. Two have a [Killer Axe](db:items/item-killer-axe), whose critical hits deal **four times** the damage.
- **When one of yours enters** the upper corridor or the east, new enemies come at the end of the enemy's **next** turn: two Mercenaries and two Knights from the stairs at the corridor's **north end**, and four Dark Mages in the **boss hall**. One of them has a tome with many critical hits.
::::

::::plan
1. **Turns 1 to 3:** bring both groups to the south gate, and [Camilla to the outer stairs](step:075-paralogue-16-forrest).
2. **First fight:** two sturdy pairs fill the gate, everyone else behind them. One steps forward so that the southwest room sees him. Kill the six as they come.
3. **West hall:** open the double door at the top of that room. Fill the **doorway**, two tiles wide, and let them come to you. Leo and Elise shoot past the front.
4. Work north through the hall. Kill the Knight at the opening **from the west**. Don't step into the corridor there yet.
5. **Northwest Cavaliers:** break the cracked wall at the top of the hall and kill them in the gap.
6. **Rest.** Everyone at full health in the west hall, sturdy pairs in its opening to the corridor, which is three tiles wide.
7. **Now Xander** rides into the corridor and up to the **stairs at its north end**, in one turn. While he stands there, the four from these stairs don't appear. He stays until the enemy's **second** turn is over. Give him a Resistance tonic.
8. The boss hall comes to you in small groups, the four new mages last. High Resistance in front: Leo, Camilla. Kill mages first.
9. Then the hall, the northeast Cavaliers, and the treasure room: lure the four Fighters up the corridor one at a time and hit them from two tiles away. Nobody weak stays in their reach.
10. [Open the chest](step:075-paralogue-16-items) before the last enemy falls.

**If the boss hall is too much,** leave the opening and fall back to the double door. They have to follow you through it. If Xander drops below half, he comes back at once, and you take the four in the opening.
:::variant{when="pass:revelation"}
**The leader** has 46 HP, 17 Defence and 9 Resistance, and hits at one and two tiles for 29 Strength plus 12. He never moves and heals every turn. Leo, Elise and Ryoma kill him in one turn.
:::
::::

Done when: every enemy is gone, the chest is open and Forrest is in the army. Save in slot 1.
:::::
