---
id: 077-paralogue-7
title: "Paralogue 7: Shiro"
spoilerTitle: "Paralogue 7"
summary: "A child joins the army."
est: 60m
deathRisk: high
repeat: [birthright, revelation]
---

Bandits are spread over a desert that slows everyone on foot. Ryoma's son stands in the middle of them, so his father flies to him while the others hold the green ground at the start.

::area[Paralogue 7, preparations]{ends="the battle starts"}

::::step{#077-paralogue-7-marry at="My Castle, before you open the map" kind=prep priority=required est=8m learn="hb:11-children#what-a-child-inherits" missable="What Shiro inherits is fixed when the map starts"}
### Check the marriage and what Shiro inherits
The map is on the world map once **Ryoma** is at **S**.

1. Watch every waiting support talk. Ryoma's list must show **S**.
2. **Ryoma:** [Astra](db:skills/skill-astra) in **slot 5** if he has it, else [Vantage](db:skills/skill-vantage).
3. **Kagero** is the mother: [Poison Strike](db:skills/skill-poison-strike) in her slot 5.
4. Save in slot 1, then open the map.

**Twelve units.** Corrin and Ryoma must come. Front unit first:

:::variant{when="pass:birthright"}
- Hinoka + Ryoma, Corrin + Kaze, Takumi + Oboro, Orochi + Hayato, Kagero, Azama, Azura, Sakura.
- One cell in the **Prison** must be free.
:::
:::variant{when="pass:revelation"}
- Hinoka + Ryoma, Corrin + Jakob, Xander + Effie, Camilla + Leo, Kagero, Takumi, Azura, Elise.
- This is the last child of the campaign. Chapter 18 makes these maps much harder, so go back for any you skipped **before** it.
:::

**Hinoka** starts on the tile furthest **right**, with **Ryoma** and **Azura** beside her. Ryoma gets a **Defence** tonic and a Concoction or Vulneraries.

Done when: Ryoma shows S, both skills are in slot 5 and the game is saved.
::::

::area[Paralogue 7, the battle]{ends="the battle is won"}

:::::step{#077-paralogue-7-shiro at="Turns 1 to 5" kind=recruit priority=required est=12m missable="Shiro is lost for good if he falls. Talk to him while enemies are left: don't count on him joining by himself" risk="He stands alone among the enemies, about ten rows north and eight tiles right of your start"}
### Recruit Shiro
[Shiro](db:units/unit-shiro) fights in green in the **middle of the map**. Only **Ryoma** can talk to him. On foot the sand makes that far too slow, so **Hinoka** carries him.

:::variant{when="!mod:abyssal-bloodline"}
Shiro attacks the nearest enemy by himself from turn 1. He is sturdy and lasts a few turns. Be there on turn 2 or 3.
:::
:::variant{when="mod:abyssal-bloodline"}
Shiro stands still until turn 5, and the enemies around him wait until **turn 4**. Talk to him by then.
:::

::::plan
:::variant{when="!mod:abyssal-bloodline"}
1. **Turn 1:** Ryoma boards Hinoka. She flies three tiles, **Azura** follows and sings, and Hinoka flies on towards Shiro.
2. End the turn where few enemies reach. Press **X** to see it. **Switch**, so that **Ryoma is in front**: bows kill Hinoka.
3. **Turn 2:** Switch back, fly to Shiro and land beside him. Switch, then **Talk**. Is he too far? Then turn 3.
:::
:::variant{when="mod:abyssal-bloodline"}
1. **Turns 1 and 2:** Ryoma helps at the camp against the first ones from the north.
2. **Turn 3:** he boards Hinoka. She flies towards Shiro. End the turn where few enemies reach. Press **X** to see it. **Switch**, so that **Ryoma is in front**: bows kill Hinoka.
3. **Turn 4:** Switch back, land beside Shiro, Switch, then **Talk**.
:::
4. **Next turn:** Ryoma steps off and Shiro pairs up **behind Ryoma**. Nobody can hit him there. Hinoka flies back west, out of every bow's reach.
5. Ryoma holds his ground and strikes back until the army arrives. Below half health he drinks and doesn't attack.

**If you come too late:** a [Rescue](db:items/item-rescue) staff pulls Shiro to its user from up to ten tiles away. Use it only if he would die otherwise. Ryoma still has to talk to him.
::::

Done when: Shiro is blue and stands behind Ryoma.
:::::

:::::step{#077-paralogue-7-prisoner at="The northeast, last" kind=collect priority=required est=6m when="pass:birthright" learn="hb:14-prisoners#who-can-capture" missable="He appears only here. He must be captured, not killed" risk="His axe has a high critical rate, and a critical hit deals four times the damage"}
### Capture Tarba
[Tarba](db:units/unit-tarba), the leader, waits in the **northeast corner** with four guards. Beat the rest of the map and the guards first.

1. **Orochi** in front, **Hayato** behind her, both at full health.
2. Weaken him with someone who doesn't kill, then finish with Orochi's command **Capture**.
3. **Persuade** him once after every battle you win. It takes three tries or more.

::::plan
He has 53 HP, 12 Defence and 7 Resistance. His [Killer Axe](db:items/item-killer-axe) reaches only the next tile, so attack from **two tiles away**: Takumi first, then Orochi. Nobody ends a turn in his reach.
:::variant{when="mod:abyssal-bloodline"}
He can also throw a [Tomahawk](db:items/item-tomahawk) at exactly two tiles. Press **A** on him to see what he holds. Capturing him ends the battle.
:::
Too few hits for one turn? Move everyone out of his reach and come again.
::::

Done when: the game says he was captured.
:::::

::::step{#077-paralogue-7-items at="With the leader, last" kind=collect priority=recommended est=2m when="mod:abyssal-bloodline" missable="Only the leader carries it, and he appears only here" ifSkipped="One throwing axe less"}
### Take the leader's Tomahawk
**Tarba**, the leader in the northeast corner, carries a [Tomahawk](db:items/item-tomahawk). It's the only item on this map. Beating him gives it to you.

:::variant{when="pass:birthright"}
You also want him as a prisoner. **Capturing** him gives you the axe too.
:::
:::variant{when="pass:revelation"}
It's for **Camilla**, as soon as her axe rank is **B**.
:::

Done when: you've checked the convoy for the Tomahawk.
::::

:::::step{#077-paralogue-7-clear at="The whole map" kind=story priority=required est=34m learn="hb:02-basics#dragon-veins,hb:05-lunatic#enemy-orders" risk="Two waves reach your start in the first turns, and more groups set out until turn 6"}
### Clear Paralogue 7
:::variant{when="!mod:abyssal-bloodline"}
**Goal:** defeat every enemy.
:::
:::variant{when="mod:abyssal-bloodline"}
**Goal:** defeat **Tarba**, the leader. The battle ends at once, so [talk to Shiro](step:077-paralogue-7-shiro) first.
:::

You lose if Corrin falls. You start in the **southwest**, he stands in the far **northeast corner**. Map facts: [Paralogue 7](db:maps/map-paralogue-7).

- **Sand** slows everyone on foot and on horseback. Fliers and most mages aren't slowed.
- **Eleven Dragon Veins** each turn a piece of sand into firm ground, for the **enemy too**. Two lie on your start: the upper one frees the ground north of you, the right one the ground east of you.
- Nobody new arrives in this battle. Whoever is dead stays dead.

::::threats
:::variant{when="!mod:abyssal-bloodline"}
- **Turn 1:** a Ninja and an Archer from the northwest corner. A Mercenary beside Shiro.
- **Turn 2:** thirteen at once, from the north and the east: four Oni Savages, three Diviners, two Fighters, two Mercenaries, an Archer, a Dark Mage. Most of them come to your start.
- **Turn 4:** three Ninjas, two Archers, a Diviner and an Outlaw.
- **Turn 6:** two Outlaws, two Fighters and a Dark Mage from the east.
:::
:::variant{when="mod:abyssal-bloodline"}
- **Turn 1:** a Ninja and an Archer from the northwest corner, and a Diviner just north of your start.
- **Turn 2:** three Oni Savages and a Diviner from the north.
- **Turn 3:** two Fighters, an Oni Savage, a Mercenary and a Dark Mage from the east.
- **Turn 4:** three Ninjas, three Archers, two Diviners, two Mercenaries and an Outlaw. Some of them stand near Shiro.
- **Turn 6:** two Outlaws, two Fighters and a Dark Mage from the east. The Fighters beat lances.
- **Ninjas** take a fifth of your health after an attack. Oni Savages and mages are stronger than they look.
:::
- Anyone attacks earlier if you step into reach.
- **Tarba** and his four guards stay in their corner until you are in reach. His critical hits deal **four times** the damage.
:::variant{when="pass:birthright & !mod:abyssal-bloodline"}
- Ninjas hit twice anyone under **14 Speed**. Fighters have 16 Strength plus 12 for the axe. Tarba: 53 HP, 23 Strength, 14 Speed.
:::
:::variant{when="pass:birthright & mod:abyssal-bloodline"}
- Ninjas hit twice anyone under **16 Speed**. Fighters have 19 Strength plus 12 for the axe. Tarba: 53 HP, 23 Strength, 17 Speed, and he takes 6 Speed after a fight.
:::
:::variant{when="pass:revelation & !mod:abyssal-bloodline"}
- Ninjas hit twice anyone under **18 Speed**. Fighters have 20 Strength plus 12 for the axe. Tarba: 59 HP, 27 Strength, 18 Speed.
:::
:::variant{when="pass:revelation & mod:abyssal-bloodline"}
- Ninjas hit twice anyone under **20 Speed**. Fighters have 23 Strength plus 12 for the axe. Tarba: 59 HP, 27 Strength, 21 Speed, and he takes 6 Speed after a fight.
:::
::::

::::plan
1. **Turns 1 to 3:** everyone but Hinoka and Ryoma stays on the **green ground** at the start, sturdy pairs on the north and east edges, healers and Azura inside. Leave the veins alone.
2. The sand spreads the enemies out. Kill whoever arrives first: **Oni Savages** with magic, they have little Resistance. **Ninjas** with sturdy units, **Fighters** with swords or from two tiles away.
3. When the first waves are dead, Corrin uses **both veins at the start**. Now your walkers get out too.
4. **Turns 4 to 7:** the army goes to Ryoma in the middle, close together, and lets the next groups come. Don't use the veins in the east while enemies live there.
5. Two fast pairs clear the stragglers in the north and southeast. Fliers stay clear of Archers and Outlaws.
6. **Tarba's corner:** a sturdy pair steps into the reach of one or two guards only. Kill them, step back, repeat.
7. **Tarba last,** from **two tiles away** with bows and magic, all in one turn. Nobody with low Luck stands beside him.
:::variant{when="pass:birthright"}
Orochi has to land the last blow with the command **Capture**.
:::
:::variant{when="pass:revelation"}
Leo, Elise and Takumi do most of it, Ryoma the rest.
:::

**If the green ground gets crowded,** pull back into its lower left corner, so that only two sides can be attacked.
::::

Done when: the battle is won, Shiro is in the army and nobody fell. Save in slot 1.
:::::
