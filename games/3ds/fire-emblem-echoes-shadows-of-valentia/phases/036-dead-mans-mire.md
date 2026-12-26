---
id: 036-dead-mans-mire
title: "Temple basement and Dead Man's Mire"
spoilerTitle: "Temple basement and Dead Man's Mire"
summary: "A last visit to the temple, then a battle in poisonous swamp."
est: 70m
deathRisk: high
---

Celica goes first in Act 4. The water in the temple is gone, so its second basement is open now, with one of the best rings in the game. Then the road leads north.

::area[The temple's second basement]{ends="the cleric has the platter and the basement is empty"}

:::step{#036-dead-mans-mire-ask-nomah-to-join-and-collect-the-basement at="Temple of Mila, down to the second basement" kind=recruit priority=required est=15m learn="hb:09-dungeons#springs,hb:12-celica-team#equip-and-keep-act-by-act" ifSkipped="No Mage Ring, no Nectar and one reserve mage less"}
### Empty the basement and recruit a sage
Switch to **Celica** with **L** on the world map. She stands at Zofia Harbor: walk her back north and enter the **Temple of Mila**. No enemies walk about in here.

1. Go down through the first basement to the **second**. Its far part was under water in Act 3.
2. **Chest in the passage:** a [Mage Ring](db:items/item-mage-ring). Its holder casts attack spells from two tiles further away. Give it to **Mae**.
3. **Two springs**, each with two drinks. **Attack:** Celica drinks both. **Experience:** whoever is just short of a class change, if you haven't used it yet.
4. **Landing at the bottom:** talk to the old man, :spoiler[[Nomah](db:units/unit-nomah)], and say **yes**. He's a finished [Sage](db:classes/class-sage), a reserve for your mages.
5. On the same landing, take the [Silver Platter](db:items/item-silver-platter).
6. **Mila's statue:** change everybody who has the level. Copy the save to slot 2 first.

Done when: the sage is in the army, Mae holds the ring and Celica has the platter.
:::

::::step{#036-dead-mans-mire-finish-the-clumsy-cleric at="Temple of Mila, Mila's Chamber" kind=collect priority=required est=5m ifSkipped="No Nectar and 100 renown less"}
### Finish The Clumsy Cleric
1. **Mila's Chamber:** talk to the flustered cleric and accept **The Clumsy Cleric**.
2. Hand over the Silver Platter. You get a [Nectar](db:items/item-nectar) and 100 renown.
3. **Celica** eats the Nectar.
4. Read the new base conversations. Genny, Saber, Leon, Palla, Catria, Est, Atlas, Jesse, the recruit from the desert and the new sage have one each.
:::variant{when="mod:lunatic"}
5. You own **two Mage Rings** now, with the one from the temple battle. Give the second to **Boey** for this battle. It gets a better use later.
:::

Done when: the quest is finished and the talks are read. Save in slot 1.
::::

::area[Dead Man's Mire]{ends="the last enemy in the swamp falls"}

:::::step{#036-dead-mans-mire-clear-dead-mans-mire at="The whole map" kind=story priority=required est=50m learn="hb:04-zero-loss#witches-and-summoners,hb:02-basics#terrain" risk="Three summoners send monsters while the swamp takes 5 HP a turn from everyone who stands in it"}
### Clear Dead Man's Mire
**Goal:** defeat every enemy. You lose if Celica falls. You may bring Celica and fourteen more.

- You start on the **southeastern** shore. **Swamp** fills the middle and gives no cover. The dry way runs along the **south** and then up the **west** shore, where the enemies stand.
- The boss, **Garcia**, sits on a dry island in the **northwest**.
- **Fliers and Saints** take no damage from the swamp. Everybody else loses 5 HP a turn, and riders wade slowest.
- Bring Genny with Physic, all swordsmen, Leon, your mages and the three sisters.
:::variant{when="!mod:lunatic"}
- **Garcia** drops a **Gold Mark**.
:::
:::variant{when="mod:lunatic"}
- The Cantor next to Garcia drops a **Gold Purse**. Garcia drops nothing.
:::
- Save in slot 1.

Map facts: [Dead Man's Mire](db:maps/map-dead-mans-mire).

::::threats
- **Three Cantors:** Garcia, one beside him, one at the southern end of the west shore. They summon Gargoyles, Bonewalkers and Revenants for as long as they live.
- The others wait until somebody is in reach: a **Dread Fighter**, two **archers**, four Arcanists.
:::variant{when="!mod:lunatic"}
- The Dread Fighter hits for 21 before Defence, twice against almost everyone. The two Snipers hit for 17 from up to five tiles.
- Spells from Garcia do 27 before Resistance if you attack him within three tiles.
:::
:::variant{when="mod:lunatic"}
- The Cantors also **attack**: Garcia for 43 before Resistance from up to **five** tiles, the others for 29 from two. They walk up to four tiles first, so Garcia reaches **nine** on dry ground, the others six.
- The archers are **Bow Knights**. They ride 8 tiles, shoot up to 5 and hit for 41. Fliers die to one arrow.
- The Dread Fighter hits for 46, twice. The southern Cantor wears a shield, 26 Defence and 33 Resistance.
:::
::::

::::plan
:::variant{when="!mod:lunatic"}
1. **Turn 1:** everybody on foot walks west along the south shore. Saber leads, Kamui and Jesse next, Valbar behind them. The sisters stay one row behind Saber.
2. **Turns 2 and 3:** Saber ends his turn in the **forest at the southwest corner of the swamp**. He halves magic, so he can take what comes. The enemies there wake a few at a time.
3. **Turns 3 and 4:** kill the southern Cantor, then the Dread Fighter, with two swords and a mage each. The sisters stay **more than ten tiles** from the archers, who wake, walk five and shoot five.
4. When both archers are dead or busy, the sisters land beside **Garcia** and kill him in one turn: 42 HP, 10 Defence. Then the Cantor next to him.
5. The Arcanists come last. They're weak.
:::
:::variant{when="mod:lunatic"}
1. **Turns 1 to 3:** move west along the south shore as **one block**. Dread Fighters outside, mages, Genny and all fliers inside. No flier goes ahead alone.
2. **Stay well away from the forest at the southwest corner of the swamp.** Both archers, the Dread Fighter and the southern Cantor all reach it. Let **Valbar** with the best shield stop on the south shore, about seven tiles from that Cantor, everyone else two or three tiles behind him. The archers wake together from 13 tiles away and ride to him. He must survive four arrows of 41 minus his Defence. Kill both on your next turn.
3. Then the enemy Dread Fighter, in the same way. Heal to full before you wake the next one.
4. The southern Cantor falls to swords. Two or three strikes in one turn.
5. **Garcia last:** only people with about 20 Resistance or half damage from magic go near him. Three strong strikes in one turn.
:::

**When it goes wrong:** walk back to the dry southern shore, where only the summoned monsters follow. Kill them for experience and heal. From turn 3 you can also **Retreat** at the start of your turn. No mage ends a turn in the swamp below half HP.
::::

:::variant{when="!mod:lunatic"}
Add this battle's turns to your count. Safe target: 8.
:::

Done when: the battle is won and everyone lives. Save in slot 1.
:::::
