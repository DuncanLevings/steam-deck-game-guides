---
id: 063-paralogue-6
title: "Paralogue 6: Midori"
spoilerTitle: "Paralogue 6"
summary: "A child joins the army."
est: 60m
deathRisk: high
repeat: [birthright, conquest, revelation]
---

A thief with a precious herb runs through a thick forest towards the exit. Catch her before she gets there. Kaze's daughter fights on your side from turn 1.

::area[Paralogue 6, preparations]{ends="the battle starts"}

:::::step{#063-paralogue-6-marry at="My Castle, before you open the map" kind=prep priority=required est=8m learn="hb:11-children#what-a-child-inherits" missable="What Midori inherits is fixed when the map starts"}
### Check the marriage and what Midori inherits
The map is on the world map once **Kaze** is at **S**.

1. Watch every waiting support talk. Kaze's list must show **S**.
:::variant{when="pass:birthright"}
2. **Corrin** is the mother: **Draconic Hex** in her **slot 5**. **Kaze:** Lethality in slot 5 if he has it, else Poison Strike.
:::
:::variant{when="pass:conquest"}
2. **Nyx** is the mother: **Heartseeker** in her **slot 5**. **Kaze:** **Locktouch** in slot 5. Midori then opens chests too.
:::
:::variant{when="pass:revelation"}
2. **Azura** is the mother: **Luck +4** in her **slot 5**. **Kaze:** **Locktouch** in slot 5.
:::
3. Save in slot 1, then open the map.

**Thirteen units,** Midori included. Corrin and Kaze must come. Front unit first:

:::variant{when="pass:birthright"}
- Kaze + Corrin, Hinoka + Ryoma, Reina + Orochi, Takumi + Oboro, Kagero, Hayato, Azura, Sakura.
- One cell in the **Prison** must be free.
:::
:::variant{when="pass:conquest"}
- Kaze + Nyx, Beruka + Benny, Camilla + Keaton, Selena + Laslow, Leo + Charlotte, Corrin, Elise.
- Closest to its deadline: **Camilla + Keaton**. They need every map from here on, six fights each.
:::
:::variant{when="pass:revelation"}
- Kaze + Azura, Camilla + Leo, Corrin + Jakob, Ryoma + Kagero, Xander + Effie, Selena + Benny.
- **Charlotte** stays home this once. She and Leo have spare maps later.
:::

Resistance tonic for the one who blocks the road:
:::variant{when="pass:birthright"}
**Ryoma**.
:::
:::variant{when="pass:conquest"}
**Benny**.
:::
:::variant{when="pass:revelation"}
**Leo**. He has plenty, so take Defence instead.
:::

Place the **fliers** in the lower part of the camp.

Done when: Kaze shows S, both skills are in slot 5 and the game is saved.
:::::

::area[Paralogue 6, the battle]{ends="the thief falls"}

::::step{#063-paralogue-6-midori at="From turn 1" kind=recruit priority=required est=3m missable="Midori is lost for good if she falls on this map" risk="She is much weaker than your team, and three enemies appear right in your camp in the middle of the battle"}
### Keep Midori alive
[Midori](db:units/unit-midori) stands in blue beside **Kaze**, at the upper end of your camp. She's yours from turn 1 and stays after the battle.

1. **Turn 1:** pair her **behind** a sturdy unit that has no partner, or put her in the middle of the camp.
2. She never ends a turn in an enemy's reach. A late shot at a wounded enemy is fine.

Done when: the battle is won and Midori is alive.
::::

:::::step{#063-paralogue-6-prisoner at="When her escort is dead" kind=collect priority=required est=5m when="pass:birthright" learn="hb:14-prisoners#who-can-capture" missable="She appears only here. She must be captured before she leaves the map, not killed" risk="Capturing her ends the battle, just as her death does"}
### Capture Candace
[Candace](db:units/unit-candace) is the thief. She has 32 HP, 13 Defence and 15 Resistance.

1. Weaken her with someone who doesn't kill.
2. **Orochi** finishes her with the command **Capture**.
3. **Persuade** her once after every battle you win.

::::plan
:::variant{when="!mod:abyssal-bloodline"}
She is stuck above Ryoma's tile. **Reina** flies Orochi over the wood to the tile **directly below** Ryoma. From there Orochi's scroll reaches two tiles up. Her bow can't answer someone right beside her, so a weak hit from your main group behind her is safe. Ryoma himself hits too hard.
:::
:::variant{when="mod:abyssal-bloodline"}
Carry Orochi behind a rider or flier during the chase. Weaken the thief from **two tiles away**: she returns damage to anyone beside her. She answers with a bow, so Orochi needs full health.
:::
::::

Done when: the game says she was captured.
:::::

::::step{#063-paralogue-6-items at="With the thief's fall" kind=collect priority=recommended est=2m missable="Lost if the thief gets away, which also loses the battle" ifSkipped="One point of every stat for a leading unit less"}
### Take the Dragon Herbs
[Candace](db:units/unit-candace), the thief, carries [Dragon Herbs](db:items/item-dragon-herbs): one more point in every stat except HP. It's the only item here.

:::variant{when="pass:birthright"}
For **Ryoma**. You get them when she's **captured**, just as when she's beaten.
:::
:::variant{when="pass:conquest"}
Keep them for :spoiler[Xander], who joins in Chapter 16.
:::
:::variant{when="pass:revelation"}
For **Ryoma**.
:::

Done when: the herbs are used or in the convoy.
::::

:::::step{#063-paralogue-6-clear at="The whole map" kind=boss priority=required est=42m learn="hb:05-lunatic#enemy-orders,hb:02-basics#dragon-veins" risk="The battle is lost if the thief reaches the northeast corner. Three enemies also appear in your camp in the middle of the battle"}
### Clear Paralogue 6
**Goal:** defeat **Candace**, the thief. You **lose** if she leaves by the **northeast corner**, or if Corrin falls. You start at the **west edge**. She starts in the north, left of the middle, and runs from turn 1. Map facts: [Paralogue 6](db:maps/map-paralogue-6).

- **Her road** is long: south through the middle, down to the bottom edge, east along it, then north up the east side to the corner.
- **Thick wood** stops everyone on foot. Three **Dragon Veins** burn gaps into it. The one in the middle would save **her** a third of the way.
:::variant{when="!mod:abyssal-bloodline"}
- **Fliers cross the thick wood** and can carry a partner.
- She needs about **twelve turns** to the exit.
:::
:::variant{when="mod:abyssal-bloodline"}
- **Fliers can't cross** the thick wood here. Everyone uses the road.
- She moves only **four tiles** a turn and needs about **eighteen turns** to the exit.
:::

::::threats
- **Her escort:** two Fighters, two Dark Mages, an Outlaw with a bow and a healer. They run with her and attack whoever is in reach.
- **Close to you:** an Outlaw and a Fighter on the path north of your camp. **Bows kill fliers.**
- **Turn 3:** a Malig Knight and two Cavaliers from the northwest corner, towards your camp.
- **Waiting on her road:** two Knights in the middle, a Berserker and two Fighters in the southeast, a Wyvern Rider, an Outlaw, a Fighter and two Dark Mages in the east, a Berserker, a Fighter and a Wyvern Rider in the northeast. **Two Generals** and two Dark Mages guard the exit. One more Fighter from there walks towards you from turn 1.
:::variant{when="!mod:abyssal-bloodline"}
- **Arrivals** at the end of the enemy's turn: **turn 7** a Berserker and two Fighters at the west edge, **in your camp**. **Turn 10** a Paladin on the northwest fort, a Fighter on the fort in the middle. **Turn 12** one each on the two eastern forts. **Turn 15** three mages at the exit.
- She shoots only at exactly two tiles, and would rather run.
:::
:::variant{when="mod:abyssal-bloodline"}
- **Arrivals** at the end of the enemy's turn: **turn 5** a Berserker and two Fighters at the west edge, **in your camp**. **Turn 8** a Paladin on the northwest fort, a Fighter on the fort in the middle. **Turn 10** one each on the two eastern forts. **Turn 13** three mages at the exit.
- She **walks through your units**, so she can't be boxed in. Whoever hits her from **beside** her takes the same damage back.
:::
:::variant{when="pass:revelation"}
- They are level 20 by now. Her two mages hit for 27 and 22 Magic plus their tomes, the Fighters have 23 Strength.
:::
:::variant{when="!pass:revelation"}
- Her two mages hit for 21 and 18 Magic plus their tomes, the Fighters have 19 Strength.
:::
::::

::::plan
:::variant{when="!mod:abyssal-bloodline"}
**Close the road on turn 1.** It passes just east of your camp, behind three tiles of wood. In the **third row from the bottom** it is only **one tile wide**. There is no other way round.
:::
:::variant{when="!mod:abyssal-bloodline & pass:birthright"}
1. **Turn 1:** Hinoka, in the lower camp, carries **Ryoma** four tiles east onto that tile. **Switch**, so that Ryoma is in front.
:::
:::variant{when="!mod:abyssal-bloodline & pass:conquest"}
1. **Turn 1:** Beruka, in the lower camp, carries **Benny** four tiles east onto that tile. **Switch**, so that Benny is in front. Camilla and Keaton land right below them.
:::
:::variant{when="!mod:abyssal-bloodline & pass:revelation"}
1. **Turn 1:** Camilla, in the lower camp, carries **Leo** four tiles east onto that tile. **Switch**, so that Leo is in front.
:::
:::variant{when="!mod:abyssal-bloodline"}
2. The others kill the Outlaw and the Fighter north of the camp, from the side, on turns 1 and 2. Then they turn to the riders of **turn 3** in the narrow path. No other flier goes near until the Outlaw is dead.
3. **Around turn 4** the escort reaches the blocker. At most three can attack him: one beside him, two from two tiles away. He strikes back. Helpers stand on the two road tiles below him and shoot past him.
4. The thief stops above the blocker. Don't burn the **middle** or **eastern** gaps while she lives.
5. When the riders are dead, a royal burns the **western** gap: the vein is on the path north of your camp, right at the wood. Through it your main group comes at her from behind. The two Knights in the middle wake if you step into their reach.
6. **Before the end of turn 7** nobody weak is left in the camp. Meet the three from the west edge with your sturdiest pair.
7. Kill the escort first, mages and Outlaw before Fighters, then the thief. Swords and axes from right beside her get no answer.

**If the blocker drops below half,** heal him from the tile below, or swap him with another unit flown in on your turn. The tile is never left empty.
:::
:::variant{when="mod:abyssal-bloodline"}
1. **Turns 1 and 2:** everyone goes **north** up the path. Kill the Outlaw first, then the Fighter.
2. **Turn 3:** the three riders come from the northwest. Take them with a sturdy pair in front, together, in two turns.
3. Don't leave anyone in the camp at the end of **turn 5**.
4. **From turn 4 or 5** chase her: through the clearing in the northwest, then south down her road. Riders and fliers in front, each with a strong partner behind. She does four tiles a turn, they do seven or eight.
5. The first royal on her road burns the **western gap** from the vein beside it. The slow ones come through there and save half the way.
6. The escort turns back to fight. Kill it as it comes, mages and Outlaw first. The two Knights in the middle wait until you're in reach.
7. Catch her on the southern road or in the southeast, by about **turn 12**. Hit her from **two tiles away** only: bows, tomes, shuriken.
8. Still too far? In the clearing on the east side a vein burns a lane straight **north**. Use it only when she is already past it.
:::
::::

Done when: the thief is beaten or captured, Midori is alive and nobody fell. Save in slot 1.
:::::
