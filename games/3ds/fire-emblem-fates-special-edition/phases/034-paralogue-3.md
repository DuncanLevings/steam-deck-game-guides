---
id: 034-paralogue-3
title: "Paralogue 3: Shigure"
spoilerTitle: "Paralogue 3"
summary: "A child joins the army."
est: 60m
deathRisk: high
repeat: [birthright, conquest, revelation]
---

Your ship drifts between two enemy ships that ram it in turn. Hold both rails, then cross at the right moment.

::area[Paralogue 3, preparations]{ends="the battle starts"}

::::step{#034-paralogue-3-marry at="My Castle, then the preparations" kind=prep priority=required est=9m learn="hb:11-children#what-a-child-inherits" missable="What the child inherits is settled before the battle. Arrange both parents' skills first"}
### Check Azura's marriage and choose the team
The map opens when Azura has watched an **S** talk. Azura and Corrin must take part.

:::variant{when="pass:birthright"}
1. Azura's husband is **Saizo**. **Not there yet?** Play the next chapter first with Azura riding behind him, then come back.
2. Last skill slot: **Inspiring Song** for Azura from level 10, else **Luck +4**. **Poison Strike** for Saizo from level 10.
3. **Team:** Azura and Saizo, Takumi and Oboro, Orochi and Hayato, Hinata and Setsuna, Corrin and Kaze, Hana and Subaki.
4. Six fights each for Takumi and Oboro, Orochi and Hayato, Hinata and Setsuna. Hana and Subaki too, if they aren't at **S** yet.
5. One attempt with a prisoner in the Prison.
:::
:::variant{when="pass:conquest"}
1. Azura's husband is **Odin**. **Not there yet?** Play **Paralogue 19** first with the two as a pair, then come back. Do both before Chapter 13.
2. Last skill slot: a song skill or **Luck +4** for Azura, **Malefic Aura** for Odin.
3. **Team:** Azura and Odin, Corrin and Camilla, Kaze and Nyx, Selena and Laslow, Niles and Mozu, Silas and Elise.
4. Six fights each for Kaze and Nyx, Selena and Laslow, Niles and Mozu, Silas and Elise.
:::
:::variant{when="pass:revelation"}
1. Azura's husband is **Kaze**. **Not there yet?** Play the next maps first with the two as a pair and come back before Chapter 13.
2. Last skill slot: **Poison Strike** for Kaze, **Luck +4** for Azura.
3. **Team:** Corrin and Jakob, Takumi and Rinkah, Oboro and Hinata, Hana and Hayato, Kaze, Subaki, Azura and Sakura.
4. Six fights each for Takumi and Rinkah, Oboro and Hinata, Hana and Hayato.
:::

Copy your save to **slot 2**. **Swords and magic** beat the axes from the north. **Shuriken, daggers and high Resistance** beat the magic from the south.

Done when: Azura is married, the skills are arranged and the team is chosen.
::::

::area[Paralogue 3, the battle]{ends="the battle is won"}

::::step{#034-paralogue-3-shigure at="The whole battle" kind=recruit priority=required est=3m}
### Win with Shigure on your side
[Shigure](db:units/unit-shigure) is a Sky Knight who flies and carries a naginata.

:::variant{when="!mod:abyssal-bloodline"}
He isn't on the map. He joins when the battle is won, whatever happens in it.
:::
:::variant{when="mod:abyssal-bloodline"}
He stands with your team **from turn 1** as an extra unit, at the northern rail, and you command him. **If he falls, he is lost.** Turn 1: fly him to the middle of the deck, three tiles from both rails. If a sturdy unit there has no partner, let him ride behind it. Arrows kill fliers, and both ships have bows. He also brings a [Blessed Lance](db:items/item-blessed-lance).
:::

Done when: the battle is won and Shigure is in the army.
::::

::::step{#034-paralogue-3-items at="When the leader falls" kind=collect priority=recommended est=3m when="mod:abyssal-bloodline" missable="This map is played once, and only its leader carries the seal" ifSkipped="A spare class change less"}
### Take the leader's seal
The leader at the **east end of the northern ship** drops a [Heart Seal](db:items/item-heart-seal). Keep it: it changes a unit to another class of its own.

:::variant{when="pass:conquest"}
Corrin needs a Heart Seal twice late in this campaign. This is one of them.
:::

Done when: the Heart Seal is in the convoy.
::::

:::::step{#034-paralogue-3-clear at="The whole map" kind=story priority=required est=45m learn="hb:05-lunatic#before-you-end-a-turn" risk="Ten enemies come at once from turn 1, seven of them mages from the south. A unit that boards an enemy ship is cut off for a turn"}
### Clear Paralogue 3
:::variant{when="!mod:abyssal-bloodline"}
**Goal:** defeat the leader, an Adventurer with a bow. The map ends when he falls. You lose if Corrin falls.
:::
:::variant{when="mod:abyssal-bloodline"}
**Goal:** defeat every enemy. The leader's fall doesn't end the map. You lose if Corrin falls.
:::

Your ship lies in the middle. Map facts: [Paralogue 3](db:maps/map-paralogue-3).

- The **northern** ship touches yours on **odd** turns: 1, 3, 5.
- The **southern** ship touches yours on **even** turns: 2, 4, 6.
- They move at the start of your turn. Then the way back is gone until they return. Fliers cross at any time.

::::threats
- **North:** five Fighters, two **Berserkers** (38 HP, 20 Strength, a thrown axe), two Outlaws with bows and the leader. Three Fighters come on turn 1. The others wait until **turn 5**, or until **one of your units enters the northern waters**.
- **South:** five **Dark Mages** and two **Sorcerers**, all on their way from turn 1. They hit from two tiles away. Two Outlaws and an Adventurer stay on board and shoot.
- **Arrivals** come up the stairs at the ends of the ships and act one turn later. **South:** turns 7, 11, 15, 19. **North:** turns 8, 12, 16, 20. Two each time. A unit of yours **standing on the stairs** stops that one.
:::variant{when="!mod:abyssal-bloodline"}
- **The leader:** 33 HP, 14 Defence, 19 Resistance. He heals others, and his bow can't answer from the next tile. He strikes twice below 12 Speed.
:::
:::variant{when="mod:abyssal-bloodline"}
- **The leader:** 38 HP, 24 Speed. He strikes twice below 20 Speed, and his hits lower yours.
- **Fighters** can swap places with their target and **drag it out of your line**. Never let a frail unit stand right behind the front.
- **Sorcerers** have 21 Magic and strike first when they are hurt.
:::
::::

::::plan
1. **Turn 1:** two groups. The smaller one takes the **northern rail**, the larger one the **southern**. Frail units stand in the middle of the deck, three tiles from both rails.
:::variant{when="pass:birthright"}
2. **North:** Hinata and Setsuna, Hana and Subaki. **South:** Kaze in front of Corrin, Takumi and Oboro, Orochi and Hayato, Saizo with Azura.
:::
:::variant{when="pass:conquest"}
2. **North:** Selena and Laslow, Corrin with Camilla. **South:** Kaze and Nyx, Odin with Azura, Niles and Mozu. Silas and Elise go where someone is hurt.
:::
:::variant{when="pass:revelation"}
2. **North:** Hinata in front of Oboro, Corrin and Jakob. **South:** Kaze, Hana and Hayato, Takumi and Rinkah. Sakura and Azura stay in the middle, Subaki helps where it's needed.
:::
3. **Don't board the southern ship.** Let the mages come over. When their ship has left, the ones on your deck are alone: kill them then.
4. North: one pair in front takes the axes. Attack side by side in your own turn.
5. **After turn 5** the Berserkers come over too. Use magic on them: 5 Resistance.
6. When your deck is empty, cross north on an **odd** turn: two strong pairs along the side of the ship to its **east end**. Kill the leader with blades from the **next tile**, best before the turn 8 arrivals.
:::variant{when="mod:abyssal-bloodline"}
7. Then clear the ships one after the other. Put a sturdy unit on each pair of stairs you hold. For the southern ship, wait until few mages are left and board on an even turn with the whole southern group.
:::

**If a rail breaks**, fall back to the middle of the ship and fight around the walls there. The enemy ship leaves after a turn and takes the help with it.
::::

Done when: the battle is won, Shigure is yours and everyone is alive. Watch the support talks and save in slot 1.
:::::
