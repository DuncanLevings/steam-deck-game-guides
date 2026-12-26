---
id: 036-paralogue-13
title: "Paralogue 13: Caeldori"
spoilerTitle: "Paralogue 13"
summary: "A child joins the army."
est: 60m
deathRisk: high
repeat: [birthright, revelation]
---

Water cuts the battlefield into islands, and your team starts spread over three of them with enemies already among you. Clean your own island first, then hold the bridges.

::area[Paralogue 13, preparations]{ends="the battle starts"}

::::step{#036-paralogue-13-marry at="My Castle, then the preparations" kind=prep priority=required est=10m learn="hb:11-children#what-a-child-inherits" missable="What the child inherits is settled before the battle. Arrange both parents' skills first"}
### Check Subaki's marriage and place the team
The map opens when Subaki has watched an **S** talk. Watch every other waiting talk too. Subaki has nothing to teach that his daughter doesn't know.

:::variant{when="pass:birthright"}
1. Subaki's wife is **Hana**. **Not there yet?** Play Chapter 12 first with six fights as a pair, then come back.
2. Put **Vantage** in Hana's last skill slot, from level 10.
3. **Team:** Subaki and Hana, Takumi and Oboro, Orochi and Hayato, Hinata and Setsuna, Corrin and Kaze, Azura, Sakura. One place is free: Hinoka.
4. Six fights each for Orochi and Hayato, who can reach **S** here, and for Takumi and Oboro, Hinata and Setsuna.
5. **Start places:**
   - **North island** (five): Takumi, Oboro, Corrin, Kaze, Sakura.
   - **Southwest island** (five): Orochi, Hayato, Hinata, Setsuna, Azura.
   - **Eastern island** (three): Subaki, Hana, Hinoka.
:::
:::variant{when="pass:revelation"}
1. Subaki's wife is **Sakura**. **Not there yet?** Play Chapter 11 first with six fights as a pair, then come back.
2. Put **Miracle** in Sakura's last skill slot.
3. **Team:** Subaki, Sakura, Corrin and Jakob, Takumi and Rinkah, Oboro and Hinata, Hana and Hayato, Kaze, Azura. One place is free: Gunter.
4. Six fights each for Hana and Hayato, who can reach **S** here, and for Takumi and Rinkah, Oboro and Hinata.
5. **Start places:**
   - **North island** (five): Takumi, Rinkah, Oboro, Hinata, Sakura.
   - **Southwest island** (five): Corrin, Jakob, Hana, Hayato, Azura.
   - **Eastern island** (three): Subaki, Kaze, Gunter.
:::

Copy your save to **slot 2**. **Lances, naginatas and shuriken** beat the many swords here. Bring magic for the Heroes and a [Vulnerary](db:items/item-vulnerary) for everyone.

Done when: Subaki is married, the skills are arranged and the three groups are placed.
::::

::area[Paralogue 13, the battle]{ends="the last enemy falls"}

::::step{#036-paralogue-13-caeldori at="Turn 1" kind=recruit priority=required est=3m missable="Caeldori is lost for good if she falls" risk="She arrives three tiles from a Hero and a Mercenary who attack when someone is in reach"}
### Protect Caeldori
[Caeldori](db:units/unit-caeldori) flies in at the **south end of the eastern island** on turn 1 and is yours at once. She doesn't count against your thirteen. She carries a [Swordcatcher](db:items/item-swordcatcher), a naginata made to beat swords.

:::plan
1. **Turn 1:** a sturdy unit of the eastern group stands next to her and picks **Pair Up**, with the sturdy unit in front.
2. Let her out for a safe last hit now and then, and put her back on the same turn.
3. Keep her away from the mages: they hit from two tiles away.
:::

Done when: Caeldori rides behind someone, and she's alive at the end.
::::

::::step{#036-paralogue-13-items at="When the leader falls" kind=collect priority=recommended est=2m when="mod:abyssal-bloodline" missable="This map is played once, and only its leader carries the seal" ifSkipped="A spare seal less"}
### Take the leader's seal
The **leader**, a Sorcerer in the **northeast corner**, drops a [Partner Seal](db:items/item-partner-seal). It changes a married unit to a class of its partner. The plan doesn't need it: keep it in the convoy.

Done when: the Partner Seal is in the convoy.
::::

:::::step{#036-paralogue-13-clear at="The whole map" kind=story priority=required est=45m learn="hb:05-lunatic#enemy-orders" risk="Seven enemies stand on or right beside your islands at the start. Any of them attacks as soon as someone is in reach"}
### Clear Paralogue 13
**Goal:** defeat all 28 enemies. Nobody new arrives. You lose if Corrin falls. Map facts: [Paralogue 13](db:maps/map-paralogue-13).

**Your three islands:**
- **North:** four forts. One bridge west, one bridge east, both to the enemy's banks.
- **Southwest:** two forts. One bridge west, one bridge northeast to the eastern island.
- **East:** four forts. One bridge to the southwest island, one to the east bank.

A unit that starts its turn on a fort gets 20% of its health back.

::::threats
- **Already among you:**
  - North island: a Mercenary and a Dark Mage.
  - Southwest island: a Mercenary and a Dark Mage.
  - Eastern island: a Mercenary, a second Mercenary on the bridge to the east bank, and a **Hero** on the bridge to the southwest.
- **Turn 1:** three Mercenaries from the west bank, one from the east bank and a Dark Mage from the northwest.
- **Turn 2, west:** two **Heroes**, a Mercenary, a Paladin and a Dark Mage.
- **Turn 4, southeast:** a Hero, two Mercenaries and a Dark Mage.
- **Turn 6, east:** two Sorcerers and a Dark Mage. Anyone still standing among you moves too.
- **The leader's four** in the northeast wait until you are in reach: he, a Sorcerer, a Paladin with a javelin and a Hero at the end of the north island's eastern bridge.
:::variant{when="!mod:abyssal-bloodline"}
- **Heroes:** 37 HP, 18 Strength, 10 Resistance. They strike twice below 9 Speed.
- **The leader:** 37 HP, 24 Magic, 18 Resistance.
:::
:::variant{when="mod:abyssal-bloodline"}
- **Heroes:** 37 HP, 16 Defence, 10 Resistance. They strike twice below 14 Speed, and their hits lower yours. They carry axes too, so naginatas aren't always better.
- **Dark Mages** strike first when they are hurt. Kill them in one round.
- **The leader:** 39 HP, 26 Magic. He **throws melee damage back** at anyone on the next tile.
:::
::::

::::plan
1. **Turn 1, every island for itself:** kill the enemies on it, the mages first. On the southwest and eastern islands attack the **Hero on the bridge** from both sides, with magic if you can.
2. **North island, turns 1 to 5:** then one sturdy pair on the last tile **in front of each bridge**. Each bridge is one tile wide, so one enemy arrives at a time. Sakura stands between the two on a fort.
3. **Southwest island:** one pair at the western bridge. The other joins the eastern island when it's quiet, over the northeast bridge.
4. **Eastern island, turns 4 to 8:** the southeastern group and then the mages come over the bridge on its **east side**. Fighters with good Resistance stand on the forts. Attack whoever has just crossed.
5. Azura stays where two pairs can use her songs.
6. **The leader's four:** gather on the east bank when everyone else is dead. One pair with high Resistance steps just into reach of **one** of them, takes the hit and steps back. Kill the one who follows.
:::variant{when="!mod:abyssal-bloodline"}
7. **The leader last**, with blades: his Defence is only 12.
:::
:::variant{when="mod:abyssal-bloodline"}
7. **The leader last**, with bows and shuriken from **two tiles away**.
:::

**If the north island is overrun**, fliers carry the hurt units over the water. Everyone else holds a fort: it also makes you harder to hit.
::::

Done when: the battle is won and everyone is alive, Caeldori too. Watch the support talks and save in slot 1.
:::::
