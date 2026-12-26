---
id: 072-paralogue-18
title: "Paralogue 18: Velouria"
spoilerTitle: "Paralogue 18"
summary: "A child joins the army."
est: 60m
deathRisk: high
repeat: [conquest, revelation]
---

A mountain ridge splits the map, and mages, staves and Fire Orbs guard its only pass. Nobody comes for you, so you choose every fight. Keaton's daughter appears behind the enemy once you cross.

::area[Paralogue 18, preparations]{ends="the battle starts"}

::::step{#072-paralogue-18-marry at="My Castle, before you open the map" kind=prep priority=required est=8m learn="hb:11-children#what-a-child-inherits" missable="What Velouria inherits is fixed when the map starts"}
### Check the marriage and what Velouria inherits
The map is on the world map once **Keaton** is at **S**.

1. Watch every waiting support talk. Keaton's list must show **S**.
:::variant{when="pass:conquest"}
2. **Camilla** is the mother. Put [Savage Blow](db:skills/skill-savage-blow) in her **slot 5** if she has it, else Strength +2.
:::
:::variant{when="pass:revelation"}
2. **Camilla** is the mother. Put [Strength +2](db:skills/skill-strength-plus-2) in her **slot 5**.
:::
3. **Keaton:** [Better Odds](db:skills/skill-better-odds) in slot 5 if he has it. Otherwise his slots don't matter: Velouria knows his two other wolf skills.
4. Save in slot 1, then open the map.

**Twelve units.** Corrin and Keaton must come. Front unit first:

:::variant{when="pass:conquest"}
- Camilla + Keaton, Xander + Peri, Leo + Charlotte, Benny + Beruka, Corrin, Niles, Azura, Elise.
- Closest to their deadline: **Xander + Peri**. Six fights together here.
:::
:::variant{when="pass:revelation"}
- Camilla + Keaton, Corrin + Jakob, Ryoma + Kagero, Xander + Effie, Leo + Charlotte, Takumi, Elise.
- **Leo + Charlotte** must be at **S** after this map, because Paralogue 16 is next. Not there yet? Six fights together here.
:::

Bring bows or shuriken for the staff users, and a **Resistance** tonic for each front unit.

Done when: Keaton shows S, the skills are set and the game is saved.
::::

::area[Paralogue 18, the battle]{ends="the last enemy falls"}

::::step{#072-paralogue-18-velouria at="The turn after you cross the ridge" kind=recruit priority=required est=8m missable="Velouria is lost for good if she falls on this map" risk="She appears alone behind the enemy, close to two archers, a Faceless and a wyvern"}
### Bring Velouria to safety
[Velouria](db:units/unit-velouria) is yours from the moment she appears, and she can act at once. She comes at the start of your turn, after one of your units has crossed the ridge.

- **More of your units in the upper half** of the map: she appears in the **northwest corner**.
- **More in the lower half:** in the southwest corner.

:::plan
1. Cross with most units in the **upper** half, so you know where she'll be.
2. When she appears, don't attack. Walk her **west along the top edge**, into the woods, as far as she gets.
3. Press **X** to see where the enemies reach, and check that her tile is free.
4. Your strongest pairs go from the pass straight to the northwest guards: the two **Outlaws** first, then the Faceless and the Wyvern Rider.
5. Pair her behind the first unit that reaches her, before the third turn after the crossing.
:::

Done when: the northwest guards are dead and Velouria stands behind a sturdy unit.
::::

::::step{#072-paralogue-18-items at="With the leader's fall" kind=collect priority=recommended est=2m missable="Only the leader carries it, and he appears only here" ifSkipped="One strong stone less for Keaton or Velouria"}
### Take the leader's Beaststone+
The leader on the **west fort** drops a [Beaststone+](db:items/item-beaststone-plus). It's the only item here.

1. Give it to **Keaton** if his stone rank is **B**. After each fight it costs him 2 Strength and Skill for a while, so he keeps his old stone too.

Done when: the stone is in a bag or in the convoy.
::::

:::::step{#072-paralogue-18-clear at="The whole map" kind=story priority=required est=42m learn="hb:02-basics#dragon-veins,hb:05-lunatic#luring" risk="Crossing the ridge calls eight Faceless onto the two forts behind you, and five mages two turns later"}
### Clear Paralogue 18
**Goal:** defeat every enemy. You lose if Corrin falls. You start in the **northeast**. Map facts: [Paralogue 18](db:maps/map-paralogue-18).

- The **ridge** runs from top to bottom, left of the middle. Its low part in the centre is the **pass**. **Two forts** stand on your side, one north, one south.
- **Three Dragon Veins** on your side: north near the ridge, centre between the forts, south near the ridge. Each silences **everyone** for a turn, **you too**: no tomes, no staves. You can use each one once.
- **Crossing** means ending a move in the pass, on the ridge's western half or beyond. The tiles of the two front Faceless in the pass already count.
- Nobody moves until you step into reach. Take your time.

::::threats
- **Fire Orbs:** three on the ridge, north, centre and south, each with a Dark Mage behind it. They hit from three to seven tiles away.
- **Staves:** a healer in the pass has [Entrap](db:items/item-entrap) and pulls one of yours over to her from up to seven tiles away. Two behind her have [Freeze](db:items/item-freeze) and [Enfeeble](db:items/item-enfeeble).
- **In and behind the pass:** seven Faceless, four Dark Mages, two Wyvern Riders. They come when somebody is in reach. The Faceless lower your stats or poison you.
- **North and south ends:** two Outlaws, a Faceless and a Wyvern Rider each. **Bows kill Camilla.**
- **After the crossing,** at the end of the enemy's turn: four Faceless on **each** fort behind you. Two turns later five Dark Mages around the west fort.
- **The leader** and another mage stand on the west fort as a pair and never move. He heals himself when he hits, and strikes first below half his HP.
:::variant{when="pass:conquest"}
- Mages have 16 Magic plus 8 for the tome. Faceless hit twice anyone under **9 Speed**, Outlaws under **12**. The leader has 31 HP, 14 Defence and 17 Resistance.
:::
:::variant{when="pass:revelation"}
- Mages have 20 Magic plus 8 for the tome. Faceless hit twice anyone under **12 Speed**, Outlaws under **16**. The leader has 36 HP, 18 Defence and 22 Resistance.
:::
:::variant{when="mod:abyssal-bloodline"}
- The leader also carries [Ragnarok](db:items/item-ragnarok), a much stronger tome.
:::
::::

::::plan
1. **Safe ground:** the column of the two forts and everything east of it. Entrap and the centre orb don't reach that far. Weak units never go further west while the healer in the pass lives.
2. **First push:** let your own mages and healers act first. Then a royal uses the **centre vein**. Then two sturdy pairs with blades step out, three or four tiles from the pass. This turn only Faceless and wyverns can hurt them.
3. **Next turn:** kill what came, then pull back to the forts. The Dark Mages who follow you die on your ground.
4. Repeat with the **north** and the **south vein** until nobody else comes out. On such a turn, bows or shuriken kill the healer in the pass **from two tiles east of her**, without entering it.
5. **Before anyone crosses,** put one unit on **each fort**. While they stand there, not one of the eight Faceless appears. They must stay until the enemy's next turn is over. Anybody will do.
6. **Cross** through the pass with the strong pairs, all at full health. Kill the mage at the centre orb, then the healer to the north. Now [Velouria](step:072-paralogue-18-velouria) arrives.
7. **Three turns after the crossing** you get one free turn against the five new mages by the west fort. Be in reach with fast units, or stay two turns' walk away and let them come one by one.
8. Clear the south end. **The leader last,** with strong blades from the next tile, all in one turn.

**If somebody is pulled over** or frozen, send the nearest strong pair to that unit at once. Whether a vein also stops the orbs isn't known, so always count on them.
::::

Done when: every enemy is gone, Velouria is in the army and nobody fell. Save in slot 1.
:::::
