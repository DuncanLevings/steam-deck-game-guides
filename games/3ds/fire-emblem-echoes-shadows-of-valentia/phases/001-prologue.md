---
id: 001-prologue
title: "Prologue and Ram Village"
spoilerTitle: "Prologue and Ram Village"
summary: "Win the first battle, then choose who leaves the village with Alm."
est: 35m
deathRisk: high
---

The first battle shows you how moving and fighting work, with a strong grandfather on your side. After it Alm is grown up, and you fill his party in Ram Village.

::area[The first battle]{ends="the last enemy falls"}

:::step{#001-prologue-start-the-file-on-hard-and-classic at="The title screen" kind=prep priority=required est=3m learn="hb:02-basics#goal-of-this-guide,hb:02-basics#saving-and-restarting" risk="Two of the settings decide three accolades at the ending. A file started on the wrong ones can't earn them"}
### Start the file on Hard and Classic
1. On the title screen, start a new game.
2. Difficulty: **Hard**. It is the highest one.
3. Mode: **Classic**. A unit who falls is gone for good, so this guide restarts from the last save instead.
4. Your main file goes into **slot 1**. The test file from the setup is in the last slot.
5. The game opens in a field of flowers with **Alm** as a child. Walk around with the Circle Pad and follow the story until a battle begins.

Done when: the battle map is on the screen and you chose Hard and Classic.
:::

:::::step{#001-prologue-win-the-first-battle at="The whole map" kind=boss priority=required est=12m learn="hb:02-basics#the-battle-screen,hb:02-basics#hit-damage-and-double-attacks,hb:02-basics#terrain" risk="One or two hits can fell a child. Only the old knight is safe at the front"}
### Win the first battle
You lead six children, Celica and Alm among them, and the old knight **Mycen**. They stand in the **south**, the enemy comes from the **north**. **Goal:** defeat all five enemies. Nothing from this battle carries over, not even experience.

- You move everyone once, then the enemies move. That pair is one **turn**.
- Press **A** on an enemy to see its stats and how far it can go.
- **Graves** in the grass make you much harder to hit.
- The children don't need to fight at all. The leader, **Slayde**, stands farthest north on a horse.

Map facts: [Prologue](db:maps/map-prologue).

::::threats
- **Two Soldiers** walk from turn 1, **two Cavaliers** ride from turn 1 or 2. All four aim only at Mycen and do 1 damage a hit to him.
- **Slayde** rides out on turn 3 and attacks **anyone**. He moves 8 tiles.
:::variant{when="!mod:lunatic"}
- He strikes everyone but Mycen twice: about 14 to Alm in one round, who has 18 HP. Faye dies at once.
:::
:::variant{when="mod:lunatic"}
- He does about 3 a hit to Mycen, twice, 9 with a critical hit. Mycen has about 49 HP. A child in his reach dies.
- Mycen does about 6 to him, once a fight, and Slayde has 52 HP. In the open Slayde wins that race. On a **grave** he misses two times in three, and Mycen wins.
:::
::::

::::plan
:::variant{when="!mod:lunatic"}
1. **Turn 1:** move Mycen one tile towards the Soldiers. Move the children south, behind him.
2. **Turn 2:** let the four come. Mycen strikes back twice at everyone who attacks him, and two hits fell any of them. Finish one yourself with Mycen.
3. **From turn 3:** keep every child more than 9 tiles from Slayde, with Mycen nearest to him. Mycen beats him in one round: 17 damage, twice.
4. If a child can't get out of reach, put them on a grave.
:::
:::variant{when="mod:lunatic"}
1. **Turn 1:** move Mycen onto the **grave** one tile to the right of him and three up. **He stays on it for the whole battle.** Send the children towards the far southwest corner.
2. **Turns 2 to 4:** let the four come to Mycen. He strikes back twice at each, and attacks one himself every turn. Three hits fell a Cavalier, four a Soldier.
3. **From turn 3:** Slayde attacks whoever he can reach, otherwise he rides at the nearest unit. Keep every child more than **9 tiles** away from him, with Mycen nearest. Fight him only from the grave. It takes about five more turns.
4. If Mycen falls, start again. After three failed tries use the way round in [Test the first battle](step:00-setup-test-the-first-battle), then come back to this step.
:::
::::

:::variant{when="!mod:lunatic"}
Add this battle's turns to your count. Safe target: 4 turns. Why it matters: [the turn count](hb:13-turn-count#what-counts).
:::

Right after the win the game opens its **save menu**. Save in **slot 1**.

Done when: the battle is won, slot 1 is saved and the story moves to **Act 1**.
:::::

::area[Ram Village]{ends="you leave for Ram Woods"}

:::step{#001-prologue-collect-everything-in-ram-village at="All three places in the village" kind=collect priority=required est=7m learn="hb:09-dungeons#food"}
### Collect everything in Ram Village
In towns you see each place from Alm's eyes. Move the pointer over things: when a name shows, press **A** to take it.

1. Follow the story: [Alm](db:units/unit-alm) speaks to Mycen, then to the visitor. Three people join by themselves, and only then may you leave.
2. **Entrance:** Flour, Hard Bread.
3. **Square:** Water, Carrot, Flour.
4. **Mycen's house:** [Splitting Axe](db:items/item-splitting-axe), two Oranges. Nobody uses the axe, it is only worth silver later.
5. Each unit holds **one** item. Give everyone a piece of food for now: eaten in battle, it heals and uses up the turn.

Done when: all eight items are yours.
:::

:::step{#001-prologue-take-all-four-friends-and-lukas at="Village entrance" kind=recruit priority=required est=5m learn="hb:11-alm-team#the-core-ten"}
### Take all four friends and Lukas
1. [Lukas](db:units/unit-lukas), [Gray](db:units/unit-gray) and [Tobin](db:units/unit-tobin) have joined in the story.
2. After you've spoken to Mycen, go to the **entrance**. Talk to [Kliff](db:units/unit-kliff) and say **yes**.
3. Talk to [Faye](db:units/unit-faye) there and say **yes**.

Both start weak, but Kliff becomes the only black mage Alm has for a long time, and Faye his second healer. If you said no by mistake, just ask again.

Done when: six people are in the party: Alm, Lukas, Gray, Tobin, Kliff, Faye.
:::

:::step{#001-prologue-accept-the-village-quests at="Square, then out and back in" kind=prep priority=required est=8m missable="Brigands you beat before accepting the second quest don't count for it"}
### Accept the village quests
1. In the **square**, talk to the **Greedy Old Man** and accept **The Sommelier**. He wants [Ram Wine](db:items/item-ram-wine).
2. Leave the village to the world map. Don't walk on: **enter it again** at once.
3. In the square there is now an **Indignant Woman**. Accept **The Wages of Sin**: beat 20 Brigands, the men with axes. Everyone you beat from now on counts.
4. If she isn't there yet, look for her again after the next battle.
5. Open the menu on the world map and save in **slot 1**. Then use **Copy** on the title screen to make a spare in **slot 2**.

Done when: both quests are in the quest list and the file is saved.
:::
