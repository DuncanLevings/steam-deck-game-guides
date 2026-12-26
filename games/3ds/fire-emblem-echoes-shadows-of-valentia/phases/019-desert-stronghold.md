---
id: 019-desert-stronghold
title: "Desert Stronghold"
spoilerTitle: "Desert Stronghold"
summary: "Free Jesse and take the shield that belongs to Alm."
est: 80m
deathRisk: high
---

A fort full of archers stands in the sand. The enemy waits for you here, so take your time.

::area[Desert Stronghold]{ends="Wolff and all his men are beaten"}

:::::step{#019-desert-stronghold-win-the-battle at="The whole map" kind=boss priority=required est=50m learn="hb:04-zero-loss#enemy-orders" risk="Bows triple their might against Palla and Catria. Several of them together kill a sister in one turn"}
### Win at Desert Stronghold
**Goal:** defeat all sixteen enemies. You lose if Celica falls. You may bring Celica and ten more.

- The fort is a walled box in the **north**. The only way in on foot is the **stairs in the middle of its south wall**. Almost everything outside is sand, and most of your people walk only two tiles a turn on it.
- [Leon](db:units/unit-leon) should be a **Sniper** (level 7). Then his bow reaches five tiles, as far as the enemy's best. **If he isn't one:** walk back to Zofia Harbor and sail to the statue in Novis Priory first.
- Bring Valbar, Celica, Mae, Boey, Genny, Saber, Kamui, Leon, Palla and Catria. Start most of them in the **centre** group, the sisters at the back.
- Two of the swordsmen at the gate drop things: **Drinking Water** and a **Cell Key**.
:::variant{when="mod:lunatic"}
- More drops: a [Lightning Sword](db:items/item-lightning-sword) (swordsman at the gate, second from the west), a [Coral Ring](db:items/item-coral-ring) (the western of the two mages there) and Wolff's [Steel Bow](db:items/item-steel-bow).
- Bring your people with the highest Resistance. A Dread Fighter, who takes half damage from magic, is the best front unit you can have here. Saber already is one.
:::
- Save in slot 1.

Map facts: [Desert Stronghold](db:maps/map-desert-stronghold).

::::threats
- **Four swordsmen and two mages** guard the gate, outside the wall. They strike whoever comes in reach, but don't chase you across the map.
- **Ten archers** stand inside the wall, their leader **Wolff** in the northwest part. They shoot four tiles far, Wolff and one more Sniper five. **They walk along the fort and onto the gate stairs before they shoot.** In front of those stairs up to eight can hit the same unit. Only two with shields leave the fort. Trust the reach the game marks.
- Wounded enemies walk to the **Supplies tiles** inside and heal.
:::variant{when="!mod:lunatic"}
- Four of the bows are dangerous to fliers: Wolff does 18 to Palla, the Sniper 13, two Archers 12 each.
- The mages do 14 to Valbar, who has no Resistance. The swordsmen do almost nothing to him.
:::
:::variant{when="mod:lunatic"}
- **All four swordsmen carry Lightning Swords.** They strike with magic from two tiles away, always for 15 before Resistance, and hit slower people twice. Valbar loses 30 HP to each of them. **He can't hold this gate.**
- **Eight** bows can kill a flier. Wolff hits for 26 before Defence.
:::
::::

::::plan
:::variant{when="!mod:lunatic"}
1. **Turn 1:** Valbar goes two tiles ahead of the others, Saber beside him, mages and Leon behind. The sisters stay at least seven tiles from the wall.
2. **The gate:** Valbar stops about three tiles south of the guards. Kill **both mages first**, with Leon and Boey's Thunder. Then the swordsmen, with magic.
3. **The wall:** Valbar stands in the archers' reach as their target. Wolff does 1 to 4 to him. Leon shoots back from five tiles: first the two Archers with Iron Bows in the lower row of the fort, then the Sniper in the northeast, then Wolff. Genny heals from behind.
4. **Only when those four are dead** do Palla and Catria fly in. They land on the Supplies tiles and finish the rest.
5. Valbar and Saber take the stairs. Block the Supplies tiles, so nobody heals.

**If Valbar is weak:** stay at the edge of their range and deal with one archer at a time. Genny's Invoke also gives the wall something else to shoot at.
:::
:::variant{when="mod:lunatic"}
1. **Don't walk up to the gate.** A guard on sand reaches four tiles: two on foot, two with the sword. Press **A** on each one to see his reach.
2. Leon shoots from **five** tiles. When a guard comes out onto the sand, everybody hits him with Thunder, Fire and bows. They have little Resistance.
3. Kill, step back, heal to full, repeat. The best bait is a Dread Fighter, who takes almost nothing here. Anybody else may stand in reach of **one** guard only, at full HP.
4. Kill the two mages when they show themselves.
5. **The wall:** now Valbar is right. Bows are ordinary attacks, so he stands with a shield where **only two or three** can reach him, at the west or east side of the fort and never in front of the stairs. Wolff does 26, the others about 21, each minus his Defence. Leon picks off one archer at a time.
6. Palla and Catria stay **out of the whole fight** until no bow is left.

**When it goes wrong:** from turn 3 on, **Retreat** at the start of your turn. The beaten ones stay beaten, and you come back with full HP. Use it after every good phase.
:::
::::

:::variant{when="!mod:lunatic"}
Add this battle's turns to your count. Safe target: 12.
:::

Done when: all sixteen are beaten.
:::::

::area[Inside the stronghold]{ends="Celica leaves the fort for the second time"}

:::step{#019-desert-stronghold-free-jesse-and-take-the-rion-shield at="Entrance, cell and war room" kind=recruit priority=required est=10m ifSkipped="One recruit less, and Alm can't finish Lord Rion's quest before Act 6"}
### Free Jesse and take the Rion Shield
1. **Entrance:** take the [Steel Lance](db:items/item-steel-lance) and two Drinking Waters. The lance is one of the five you need later.
2. **Cell:** take the Hard Bread and Dried Meat. Talk to [Jesse](db:units/unit-jesse) and say **yes**. He can become a **Myrmidon** at level 7.
3. **War room:** take the [Rion Shield](db:items/item-rion-shield), Steel Bow, Splitting Axe, Flour, Yogurt and Dried Meat.
4. Give the **Steel Bow** to Leon.
5. Leave the building once. A short scene plays.

Done when: Jesse has joined, the Rion Shield is in the convoy and you've stepped outside.
:::

:::step{#019-desert-stronghold-start-memories-of-a-father at="The cell, on your second visit" kind=prep priority=required est=5m ifSkipped="Graveyard battles don't count for this quest until you accept it"}
### Accept Memories of a Father
1. Enter the stronghold **again** and go to the **cell**.
2. Talk to the **Young Traveler** and accept **Memories of a Father**.
3. He asks for a hat that one of the dead at Mountain Graveyard carries. The thief shows up in the first to fifth battle you fight there from now on, which one is luck.

Done when: the quest is on your list.
:::

::area[Back to Mountain Village]{ends="the peddler has the shield"}

::::step{#019-desert-stronghold-send-the-rion-shield-to-alm at="The village square" kind=prep priority=required est=15m learn="hb:05-two-armies#parcels" missable="The peddler takes one single item from here, once, and he is gone after Act 5. Choosing anything else wastes him"}
### Send the Rion Shield to Alm
1. Walk back through the graveyard to **Mountain Village**. If the dead stand on the road, that fight already counts for the quest.
2. **House, Lumberjack:**
:::variant{when="!mod:lunatic"}
   - Give him the **Splitting Axe** and get a [Bear Carving](db:items/item-bear-carving). **Chopped!** is done.
   - Leave the village, enter again and talk to him once more. Accept **The Stolen Icon**.
:::
:::variant{when="mod:lunatic"}
   - If you haven't accepted **The Stolen Icon** yet, do it now.
:::
3. **Square:** talk to the **peddler** in green and give him the **Rion Shield**. Nothing else.
4. **Smithy:** forge Leon's Steel Bow once or twice, for 15 and 20 silver.
5. Read the first base conversations of Palla, Catria, Atlas and Jesse. New ones replace them once the next big fortress falls.
6. Save. The shield is already in Alm's convoy.

Done when: the peddler has taken the Rion Shield.
::::
