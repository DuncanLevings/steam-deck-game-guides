---
id: 120-conquest-invasion-3
title: "Conquest castle invasion 3"
spoilerTitle: "Conquest castle invasion 3"
summary: "Enemies attack your castle. Fallen units are lost here too."
est: 40m
deathRisk: medium
repeat: [conquest]
---

The last attack on your castle and the last levels before the end. Forty-three enemies come from three sides, so strike the leader before he moves.

::area[Castle invasion 3]{ends="the last enemy falls"}

:::::step{#120-conquest-invasion-3-clear at="After Chapter 26, before Chapter 27" kind=story priority=required est=37m learn="hb:12-castle#invasions,hb:07-stances#guard-stance" missable="It can be fought once, and only before Chapter 27" risk="Twenty-two more enemies arrive on turns 3 to 5. Many swap places with the unit they hit, which can pull your guard off the throne"}
### Defend the castle
**Goal:** beat every enemy. You lose if one of them takes your **throne**, or if Corrin falls.

**Before you start:**

1. **Corrin** must be a [Swordmaster](db:classes/class-swordmaster) by now, even if she never learned Life and Death. The levels here can bring [Swordfaire](db:skills/skill-swordfaire).
2. Move buildings away from the straight way between the throne and the south edge.
3. Up to ten fight: **Xander + Peri**, **Corrin + Gunter**, **Benny + Beruka**, **Leo + Charlotte**, and **Camilla + Elise**. Elise is your only healer: she steps out behind the throne.
4. Strength and Defence tonics for Xander, a [Concoction](db:items/item-concoction) for each pair. The staves for the last battle stay in storage.
5. Save in slot 1.

:::variant{when="!mod:abyssal-bloodline"}
You can leave this battle out if all your fighters are at level 20 and Corrin knows Swordfaire. You only lose an Energy Drop.
:::
:::variant{when="mod:abyssal-bloodline"}
Don't leave it out: it pays 10,000 gold, the last money of this campaign.
:::

Map facts: [Invasion 3](db:maps/map-conquest-invasion-3).

::::threats
- **South, turn 1:** four Blacksmiths (31 Strength, 27 Defence, 13 Resistance), two Basaras.
:::variant{when="!mod:abyssal-bloodline"}
- With them three **Stoneborn**: 58 HP, 35 Strength, 37 Defence, 14 Resistance. They throw rocks up to five tiles, and Speed never gives you a second hit on them.
- **The leader**, a Paladin in the south: 60 HP, 31 Defence, 28 Resistance. He heals every turn, and so does everyone beside him. He sets out on **turn 5**. The more he's hurt, the harder he hits.
- **End of turn 3, south:** seven more, two of them Stoneborn that **swap places with you**.
- **End of turn 4, south:** nine riders.
:::
:::variant{when="mod:abyssal-bloodline"}
- With them three **Master Ninjas**: 35 Speed, 18 Defence, poison.
- **The leader**, a Paladin in the south: 60 HP, 31 Defence, 28 Resistance. He heals every turn, and so does everyone beside him. No stat loss works on him. The more he's hurt, the harder he hits.
- **End of turn 3, south:** seven more, two of them ninjas that **swap places with you**.
- **End of turn 4, south:** nine riders. They and the leader wait until **turn 7**.
:::
- **West:** three Paladins, two Bow Knights. **East:** three Dark Knights, two Strategists. Three more Paladins on each side at the end of turn 5. The Paladins and Dark Knights here swap places too.
::::

::::plan
1. **Turns 1 and 2: the leader.** Xander + Peri go south with Corrin and Camilla beside them, Charlotte close behind for her rally. All strike him in **one turn**. Never leave him half beaten.
:::variant{when="!mod:abyssal-bloodline"}
2. **Then the three Stoneborn** before the end of turn 3: Leo's magic, two units on each.
3. By the end of turn 3 everybody is back near the throne.
:::
:::variant{when="mod:abyssal-bloodline"}
2. Does the way south look too dangerous? Wait at the throne instead. He stays until turn 7, and you beat the first groups at home.
3. **The ninjas** die on Benny and Xander. By the end of turn 3 everybody is back near the throne.
:::
4. **At the throne:** Benny stands **on** it, a second pair right beside it. If one is dragged away, the other steps in.
5. Riders waste turns smashing buildings. Kill them there. A blow that kills the attacker also stops the swap.
6. Give Corrin the safe last blows until she has Swordfaire.
7. Heal every turn. If the line breaks, soft reset and load slot 1. Taking several tries here is normal.
::::

Done when: every enemy is beaten and nobody fell.
:::::

::::step{#120-conquest-invasion-3-items at="When the leader falls, and after the battle" kind=collect priority=recommended est=3m missable="The leader's item is lost if Lilith or a golem kills him instead of one of your units" ifSkipped="Two points of Strength less for the last battle"}
### Take the leader's Energy Drop
One of **your units** must land the last blow on the leader.

- [Energy Drop](db:items/item-energy-drop): for **Corrin** if her Strength is below its limit of **31**, else for Xander.

:::variant{when="mod:abyssal-bloodline"}
- He also drops **10,000 gold** and a [Divinestone](db:items/item-divinestone). The stone isn't needed: Corrin fights with her sword.
:::

Watch every waiting talk and save in slot 1.

Done when: the Energy Drop is used.
::::
