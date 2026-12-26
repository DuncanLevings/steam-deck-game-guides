---
id: 076-paralogue-15
title: "Paralogue 15: Siegbert"
spoilerTitle: "Paralogue 15"
summary: "A child joins the army."
est: 60m
deathRisk: high
repeat: [conquest, revelation]
---

Seven pools in a swamp send new enemies every turn, and only a Dragon Vein closes a pool. Xander's son stands alone in the middle, so fetch him on turn 1.

::area[Paralogue 15, preparations]{ends="the battle starts"}

::::step{#076-paralogue-15-marry at="My Castle, before you open the map" kind=prep priority=required est=8m learn="hb:11-children#what-a-child-inherits" missable="What Siegbert inherits is fixed when the map starts"}
### Check the marriage and what Siegbert inherits
The map is on the world map once **Xander** is at **S**.

1. Watch every waiting support talk. Xander's list must show **S**.
2. **Xander:** [Defender](db:skills/skill-defender) in **slot 5** if he has it. Siegbert already knows his two other skills.
:::variant{when="pass:conquest"}
3. **Peri** is the mother. If she only has Elbow Room and Shelter, her slots don't matter: Siegbert knows both.
:::
:::variant{when="pass:revelation"}
3. **Effie** is the mother. Put [Defense +2](db:skills/skill-defense-plus-2) in her **slot 5**.
:::
4. Save in slot 1, then open the map.

Corrin and Xander must come. **Only Corrin and royals** can close the pools, so bring many of them. Front unit first:

:::variant{when="pass:conquest"}
- **Twelve besides Siegbert:** Leo + Charlotte, Xander + Peri, Benny + Beruka, Corrin + Gunter, Camilla, Selena, Azura, Elise.
:::
:::variant{when="pass:revelation"}
- **Twelve besides Siegbert:** Leo + Charlotte, Xander + Effie, Ryoma + Kagero, Corrin + Jakob, Camilla, Takumi, Azura, Elise.
- **Ryoma + Kagero** need S for Paralogue 7, which is next. Not there yet? Six fights together here.
:::
:::variant{when="pass:conquest & mod:abyssal-bloodline"}
- Two more places: **Niles** and **Kaze**.
:::
:::variant{when="pass:revelation & mod:abyssal-bloodline"}
- Two more places: **Hinoka** and **Kaze**.
:::

You start in two camps. In the **eastern** one, put **Leo** on the upper right tile and **Camilla** on the upper left one, without a partner. **Xander, Corrin and Elise** go to the western camp.

Done when: Xander shows S, the skills are set and the game is saved.
::::

::area[Paralogue 15, the battle]{ends="the last enemy falls"}

::::step{#076-paralogue-15-siegbert at="Turn 1" kind=recruit priority=required est=5m missable="Siegbert is lost for good if he falls on this map" risk="Four Samurai and two Diviners go straight for him on the enemy's first turn. Together they can kill him"}
### Get Siegbert out of the middle
[Siegbert](db:units/unit-siegbert) is yours from turn 1. He stands alone in the middle of the map, nine rows north of your eastern camp.

:::plan
1. Siegbert goes first: one or two tiles **south**, still well above the two Samurai south of him.
2. **Camilla** flies north and lands next to him. Pair the two up, with **Camilla in front**. **Switch** if the forecast shows Siegbert.
3. The hunters attack her instead. Swords and spirits do little to her, and she strikes back. No enemy archer reaches this place on turn 1.
4. **Turn 2:** finish the wounded ones with Camilla and the units from the eastern camp, then fly south. Archers and an archer on a bird come from now on, and **bows kill Camilla**.
5. Siegbert stays behind a sturdy unit for the rest of the map.
:::

Done when: the six hunters are dead and Siegbert is back with the army.
::::

::::step{#076-paralogue-15-items at="Turns 2 to 4, and with the leader's fall" kind=collect priority=recommended est=3m missable="Both are lost when the battle ends without them" ifSkipped="A spare seal worth 500 gold and a small healing item less"}
### Take the two drops
1. [Vulnerary](db:items/item-vulnerary): the **leader of the five fliers**, the one with the bow. They come from the **northwest** on turn 2.
2. [Partner Seal](db:items/item-partner-seal): the **enemy leader** in the north. Nobody needs it now. Keep it as a spare.

Done when: you have both.
::::

:::::step{#076-paralogue-15-clear at="The whole map" kind=story priority=required est=44m learn="hb:02-basics#dragon-veins,hb:05-lunatic#reinforcements-and-blocking" risk="New enemies appear at the end of every enemy turn until all seven Dragon Veins are used. They give no experience"}
### Clear Paralogue 15
**Goal:** use all **seven Dragon Veins**, then defeat every enemy. You lose if Corrin falls. You start in the **south**. Map facts: [Paralogue 15](db:maps/map-paralogue-15).

Each vein closes one pool, burns woods and dries water. Fliers cross the thick woods at any time.

- **South:** four tiles right of the eastern camp.
- **West:** near the left edge, a little north of the western camp.
- **West-centre:** northeast of the western one.
- **East:** near the right side, level with the western vein.
- **North-centre, northeast,** and **the leader's tile** in the far north.

New enemies appear **right beside** the vein: above it, at the south vein to its right. **One of your units on that tile stops the whole group.**

::::threats
- **Hunters on turn 1:** four Samurai with 30 HP and 21 Speed, and two Diviners, all after Siegbert.
- **Turn 2:** five fliers from the northwest. Four throw or stab, one shoots.
- **Waiting:** two Diviners by the south vein. A Spear Master and three Samurai at the west vein. He takes 6 Speed after a fight. Three Archers near the west-centre vein. A Sorcerer and three Dark Mages at the east vein. Four Ninjas and four Cavaliers in the north.
- **Turn 10:** the Ninjas, two Cavaliers and the three Dark Mages set out for you.
- **The pools,** always in this order, one after the other:
  - south Spear Fighters, west Diviners, east Archers, west-centre Dark Mages,
  - northeast Ninjas with poison, north-centre Cavaliers with **Beast Killers**, the leader's Knights.
  - **Turns 1 to 3:** two pools a turn, up to three enemies each. Then two each, and from about turn 8 one pool a turn.
- **A closed pool is skipped,** so the next one comes sooner. A pool you **stand on** wastes its turn.
- **Beast Killers** do triple damage to riders: Xander, Leo, Siegbert.
- **The leader** has 43 HP, 24 Strength, 21 Speed, 17 Defence and 13 Resistance. He hits at **one and two tiles**, strikes first below half HP and can heal himself by hitting. His healer has [Freeze](db:items/item-freeze). A General guards them.
:::variant{when="mod:abyssal-bloodline"}
- Staves such as Freeze and Entrap miss the leader more often.
:::
::::

::::plan
1. **Turn 1, east:** Leo rides to the **water tile right of the south vein** and attacks one of the two Diviners from there. While he stands on it, no Spear Fighters come. Magic hardly hurts him.
2. **Turn 1, middle:** [Camilla fetches Siegbert](step:076-paralogue-15-siegbert). **West:** Xander's pair takes the front, Corrin and Elise behind him. Don't burn anything yet: the woods slow the enemy too.
3. **Turns 2 to 4:** beat the hunters and the fliers near the camps. Keep Camilla away from the one with the bow until it's dead.
4. **West vein:** Xander's pair draws the Spear Master and the Samurai one or two at a time. When they're dead, a unit stands on the tile **above the vein** and wastes that pool's turns. Corrin uses the vein when you move on.
5. **West-centre vein:** kill the Archers from the next tile, where bows can't answer. Corrin uses it.
6. **Leo** uses the south vein when the camp is empty, and joins the army. **Before turn 10** the whole army stands together in the middle, sturdy pairs in front, and takes the northern charge.
7. **East vein:** lure the mages one by one. High Resistance in front.
8. **North-centre, then northeast.** Someone **on foot** with high Defence meets the Cavaliers.
9. **The leader last:** kill the healer and the General. Then everything on him in **one turn**, magic first. A royal steps on his tile and uses the seventh vein.
10. Clear what is left. Nobody new comes now.

**If they become too many,** stop going forward. Two turns together with units on two arrival tiles thin them out. New enemies give no experience, so never wait for them.
:::variant{when="pass:revelation"}
Azura, Ryoma and Takumi can use veins too. Each closes the one they **stand on**.
:::
:::variant{when="pass:conquest"}
Azura, Elise and Camilla can use veins too. Each closes the one they **stand on**.
:::
::::

Done when: all seven veins are used, every enemy is gone and Siegbert is alive. Save in slot 1.
:::::
