---
id: 061-royal-vault
title: "The royal vault"
spoilerTitle: "The royal vault"
summary: "Alm fights three battles alone."
est: 60m
deathRisk: high
---

One door in the last hall lets only Alm through. He fights three battles in a row without help. They look worse than they are, because each field has a spot where only one enemy at a time can reach him.

::area[The royal vault]{ends="Alm holds Falchion"}

:::::step{#061-royal-vault-win-three-battles-with-alm at="Duma Temple, royal vault" kind=boss priority=required est=45m learn="hb:09-dungeons#food,hb:04-zero-loss#enemy-orders" risk="Alm is alone, can't retreat, and if he falls you start again from your last save. Save at the statue first"}
### Win three battles with Alm
Map facts: [first](db:maps/map-royal-vault-1), [second](db:maps/map-royal-vault-2), [third](db:maps/map-royal-vault-3).

**Goal, three times:** defeat every enemy. **You lose** if Alm falls. **The Retreat command is switched off.**

**Before you go in**

1. Alm drinks at the fatigue spring and eats until he's full. **Save in slot 1.**
2. The convoy holds 12 pieces of food or more, the Royal Sword, a bow for 1 to 3 tiles, and your best shield. **Not a Longbow:** it can't answer at 1 tile.
3. He can hold **one** item, but the convoy is open during the battles. Swapping doesn't end his turn. Eating does.

:::variant{when="!mod:lunatic"}
**Strong enough:** 40 HP, 16 Defence, 14 Speed. With 45 HP, 24 Attack and 19 Defence it's comfortable.
:::

:::variant{when="mod:lunatic"}
**Strong enough:** 50 HP, 35 Defence, 30 Speed, 40 Attack, and a forged Silver Bow. The bow weighs 4: with less Speed the Necrodragons strike twice. Put him into his Lost Altar's class before Duma Temple, not here.
:::

::::threats
**First battle:** six Bonewalkers come at once. Two Liches and a stronger one come later, by turn 3. They hit with clubs, from the next tile only. The inner walls vanish on turn 3 as well.

**Second battle:** everything flies. Five Gargoyles come at once, two of them from the southern corners. Four Deathgoyles follow on turn 3.

**Third battle:** two Necrodragons come at once. Two White Dragons follow on turn 3. An Arcanist stays back and heals them.

:::variant{when="!mod:lunatic"}
- Bonewalkers: 49 HP, 21 Attack. Liches: 51 and 58 HP, 25 and 28 Attack.
- Gargoyles: 52 HP, 19 Attack. Deathgoyles: 48 HP, 22 Attack. Both are faster than Alm and strike twice.
- Necrodragons: 60 HP, 24 Attack. White Dragons: 46 HP, 27 Attack.
:::

:::variant{when="mod:lunatic"}
- Bonewalkers: 52 HP, 41 Attack, Defence 39. Liches: 87 to 90 HP, 43 and 48 Attack.
- Gargoyles: 52 HP, 39 Attack. **Deathgoyles: 71 HP, 37 Attack, up to four hits per attack.** This is the hardest part.
- Necrodragons: 96 HP, 50 Attack, Defence 43. White Dragons: 89 HP, 51 Attack, Defence 40.
- All of them can land critical hits here, 10 to 40 in 100.
:::
::::

::::plan
**The spot:** on every field a corridor one tile wide leads south to the stairs. In the first two battles its first tile is three tiles south of Alm. Inside it, only the tile to his north touches him.

1. **First battle, Royal Sword.** Turn 1: walk into the corridor and end the turn. Let the Bonewalkers run into his counterattacks.
2. Eat whenever the next two hits could kill him. As a rule of thumb, below 25 HP.
3. **Liches** come to the corridor like the others. Defence counts against them, not Resistance.
4. **Before the last enemy of a battle falls,** take the weapon for the next one and eat until he's full. In the first battle that means the **bow**.
5. **Second battle, bow.** Into the corridor on turn 1, before the two from the corners shut it. A bow counts three times against anything that flies, and Alm shoots at 1 tile too. Ignore the healing tile: it jumps about.
6. **Third battle, bow.** Here the corridor starts two tiles south of Alm. Go in on turn 1 and stay. The healing tile north of his start is open on several sides.
7. The Arcanist comes last. Shoot him from 3 tiles.

:::variant{when="!mod:lunatic"}
A Silver Bow does about 25 a hit to the Gargoyles and just under 20 to the dragons. If the dragons strike Alm twice, his bow is too heavy: take a lighter one or the Royal Sword. Safe targets: 9, 9 and 7 turns. Add all three to your count.
:::

:::variant{when="mod:lunatic"}
**Turn order inside the corridor:** on your turn hold the bow or sword and strike. If Alm can't survive the next enemy turn that way, take the shield with the most **Defence** from the convoy instead and eat. A critical does three times the damage, so eat while Alm can still survive one. Deathgoyles come one at a time here, so take a whole turn to eat after each one. A Silver Bow forged to its last star makes the second and third battle much shorter.
:::

**If Alm falls:** load slot 1 at the statue. Train him on the groups in the loop, collect more food from the barrels, and try again. If it fails by a wide margin, load **slot 3**, the save before Duma Temple, and level him outside.
::::

Done when: all three battles are won.
:::::

:::step{#061-royal-vault-take-falchion at="Duma Temple, royal vault" kind=collect priority=required est=5m learn="hb:11-alm-team#equip-and-keep-act-by-act"}
### Take Falchion
1. After the third battle a scene plays and Alm receives [Falchion](db:items/item-falchion). It heals him every turn, hits monsters harder, and is made for the last boss. It can't be given away.
2. **Give it to Alm** now, in place of the bow.
3. Back in the last hall, a scene with :spoiler[Celica] plays. The door that was shut can be opened now. **Don't go through yet.**
4. Take the back door to the statue. Drink, eat and save in **slot 1**.

Done when: Alm holds Falchion and slot 1 is saved at the statue.
:::

::::step{#061-royal-vault-use-scendscale at="Duma Temple, any battle" kind=unlock priority=required est=10m learn="hb:07-arts-and-magic#arts-worth-having" ifSkipped="You can still do it in the last battle or in Act 6. Until then Alm lacks his strongest single hit"}
### Use Scendscale once
[Scendscale](db:arts/art-scendscale) is Alm's strongest combat art. Using it once earns the accolade **Duma Incarnate**.

- **Learned after 50 fights** with the Royal Sword. Falchion counts towards the same art.
- It costs **16 HP**, does 14 more damage, hits once and reaches up to 3 tiles.

1. Look at Alm's list of arts. If Scendscale is there, use it in the next battle, with **more than 16 HP** left.
2. The smallest groups behind the statue are good for it. Take all ten along and let Alm use the art on the first enemy that comes close.
3. Not learned yet? Let Alm fight with Falchion there until it is, or leave it for the last battle.

:::variant{when="!mod:lunatic"}
Each extra battle costs turns. With a tight count, use the art in the last battle on any enemy except the boss.
:::

:::variant{when="mod:lunatic"}
Groups here are dangerous. If Alm knows the art but no small group is near, use it in the last battle instead.
:::

Done when: Duma Incarnate shows as earned in the list of accolades, or you have decided to use the art in the last battle.
::::
