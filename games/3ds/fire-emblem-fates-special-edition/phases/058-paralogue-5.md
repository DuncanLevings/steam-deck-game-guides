---
id: 058-paralogue-5
title: "Paralogue 5: Sophie"
spoilerTitle: "Paralogue 5"
summary: "A child joins the army."
est: 60m
deathRisk: high
repeat: [birthright, conquest, revelation]
---

Bandits hold a riverside village. Six unarmed villagers walk straight into them, and what you earn depends on how many live.

::area[Paralogue 5, preparations]{ends="the battle starts"}

::::step{#058-paralogue-5-marry at="My Castle, before you open the map" kind=prep priority=required est=7m learn="hb:11-children#what-a-child-inherits" missable="What Sophie inherits is fixed when the map starts"}
### Check the marriage and what Sophie inherits
The map is on the world map once **Silas** is at **S**.

1. Watch every waiting support talk. Silas's list must show **S**.
:::variant{when="pass:birthright"}
2. **Sakura** is the mother. Put **Miracle** in her **slot 5**.
:::
:::variant{when="pass:conquest"}
2. **Elise** is the mother. Put **Resistance +2** in her **slot 5**.
:::
:::variant{when="pass:revelation"}
2. **Beruka** is the mother. Put **Strength +2** in her **slot 5**.
:::
3. **Silas's** slots don't matter if he only has Elbow Room and Shelter: Sophie knows both.
4. Save in slot 1, then open the map.

**Twelve units.** Corrin and Silas must come. Front unit first:

:::variant{when="pass:birthright"}
- Silas + Sakura, Ryoma + Kagero, Orochi + Hayato, Corrin + Kaze, Takumi + Oboro, Hinoka, Azura.
- One cell in the **Prison** must be free.
- **Ryoma + Kagero** should reach S with this map. They need it for Paralogue 7.
:::
:::variant{when="pass:conquest"}
- Silas + Elise, Benny + Beruka, Selena + Laslow, Kaze + Nyx, Niles + Mozu, Corrin, Camilla.
- Closest to their deadline: **Kaze + Nyx**. They need S before Paralogue 6, so give them six fights here.
:::
:::variant{when="pass:revelation"}
- Silas + Beruka, Corrin + Jakob, Camilla + Keaton, Xander + Effie, Leo + Charlotte, Odin + Nyx.
- **Hinoka and Azama** aren't at S yet? This is their last spare map before Paralogue 12. Bring them for Odin and Nyx, who then have one spare map less before Paralogue 20: only **two** missed maps can be made up.
:::

Done when: Silas shows S, the skill is in slot 5 and the game is saved.
::::

::area[Paralogue 5, the battle]{ends="the leader falls"}

::::step{#058-paralogue-5-sophie at="Turns 1 to 3" kind=recruit priority=required est=5m missable="Sophie is lost for good if she falls. The talk is only possible before the leader falls" risk="She rides alone towards the nearest enemies, a mage and an archer north of your start"}
### Recruit Sophie
[Sophie](db:units/unit-sophie) appears in green in the **northeast corner** and rides south at once. You start in the **southeast**.

1. **Turn 1:** Silas rides **north** with his partner, along the east side of the wood. Two others go with him and kill the **Outlaw** and the **Dark Mage** just north of your start.
2. **Turn 2:** Silas stands next to Sophie and picks **Talk**.
3. Pair her behind a sturdy unit, or keep her at the back.

If the talk doesn't work out, she also joins at the end, as long as she's alive.

Done when: Sophie is blue.
::::

:::::step{#058-paralogue-5-items at="From turn 1 until the leader falls" kind=collect priority=recommended est=10m missable="The gifts are counted when the battle ends. With four villagers lost there is nothing" ifSkipped="An Energy Drop and a Partner Seal less"}
### Keep five of six villagers alive
The villagers start in the **southwest**. They have 23 HP and no weapon, and they walk towards the **northwest corner**, across the island in the river. Your gifts come at the end:

- **None or one lost:** [Partner Seal](db:items/item-partner-seal) **and** [Energy Drop](db:items/item-energy-drop).
- **Two or three lost:** only the Energy Drop.
- **Four or more lost:** nothing.

:::variant{when="pass:birthright"}
The Energy Drop is for **Ryoma**.
:::
:::variant{when="!pass:birthright"}
The Energy Drop is for **Corrin**.
:::

::::plan
Their only short way is the **south bridge** onto the island. It is one tile wide and two tiles long.

:::variant{when="!mod:abyssal-bloodline"}
1. They reach that bridge on **turn 3**. Your fastest pairs must be there first: ride or fly west along the south edge of the wood on turns 1 and 2.
:::
:::variant{when="mod:abyssal-bloodline"}
1. They stand still until **turn 5** and reach the bridge two or three turns later. Use the time to clear the island first.
:::
2. Fill both bridge tiles and the two tiles north of it with your own units. The villagers can walk **through** you, but they can't stop on you, so they wait on the south bank behind you.
3. Kill what's on the island from there. Move forward only as fast as you clear.
4. **One loss costs nothing.** If a second villager is about to die, kill the leader at once, if you can.
5. Finish before they get to the far northwest corner. Nobody gains anything when they arrive.
::::

Done when: the battle is won and the gifts are shown.
:::::

::::step{#058-paralogue-5-prisoner at="The northwest, last" kind=collect priority=required est=5m when="pass:birthright" learn="hb:14-prisoners#who-can-capture" missable="He appears only here. He must be captured, not killed" risk="Capturing him ends the battle, just as his death does"}
### Capture Nichol
[Nichol](db:units/unit-nichol), the leader, stands on a fort in the **northwest** and never moves. **Talk to Sophie first.**

1. Weaken him with someone who doesn't kill.
2. **Orochi** in front, **Hayato** behind her: finish him with the command **Capture**.
3. **Persuade** him once after every battle you win. It takes five tries or a little more.

:::plan
He has 36 HP, 18 Defence and 15 Resistance, and the fort heals him each turn, so do it all in one turn. He uses an axe beside him and a spell from two tiles, so nobody frail stays near. A **bow** does triple damage: use a plain one, not Takumi's own, or he dies too soon.
Bring Orochi over the west bridge only when the two Fighters and the Strategist around him are dead.
:::

Done when: the game says he was captured.
::::

:::::step{#058-paralogue-5-clear at="The whole map" kind=boss priority=required est=33m learn="hb:05-lunatic#reinforcements-and-blocking" risk="New enemies arrive every few turns from turn 6 on, once right behind you"}
### Clear Paralogue 5
**Goal:** defeat **Nichol** in the northwest. The map ends at once, so Sophie and the villagers come first. You lose if Corrin falls. Map facts: [Paralogue 5](db:maps/map-paralogue-5).

- A wood lies northwest of your start. West of it a river flows round an **island** with two forts.
- The **south bridge** leads onto the island, the **west bridge** from there to the west bank. The **north bridge**, at the upper edge, passes the island by. All are one tile wide.
- Bring someone with a **bow**: the leader rides a wyvern.

::::threats
- **The wood:** a Paladin and two Cavaliers with Javelins, two Fighters. They wait until somebody is in reach.
- **The island:** a General on the north fort, a Berserker on the south fort, two Fighters, two Dark Mages, an Outlaw.
- **Turn 4:** two groups of riders set out, one from the **west bank**, one from the **north**.
- **Arrivals** at the end of the enemy's turn:
  - **Turns 6 and 14:** a Dark Mage and an Outlaw on the two island forts.
  - **Turn 8:** a Berserker and two Fighters in the northeast corner.
  - **Turns 10 and 16:** a Wyvern Lord and a Wyvern Rider at the north edge.
  - **Turn 12:** a Paladin and two Cavaliers in the southwest corner.
:::variant{when="!pass:revelation"}
- Paladins and Berserkers hit twice anyone under **12 to 13 Speed**. The General has 21 Defence. Nichol has 36 HP and hits at one or two tiles.
:::
:::variant{when="pass:revelation"}
- Paladins and Berserkers hit twice anyone under **14 to 16 Speed**. The General has 25 Defence. Nichol has 40 HP and hits at one or two tiles.
:::
:::variant{when="!mod:abyssal-bloodline"}
- The two guards on the forts never leave them. **Nichol** changes places with you after his attack.
:::
:::variant{when="mod:abyssal-bloodline"}
- **Nichol's** attack also takes a fifth of the health of everyone close to his target. The guards on the forts **can move**. Fighters and the Berserkers take a fifth of your health after a fight.
- Paladins **change places** with you after an attack. Those from the north and the southwest carry a **Beast Killer**: keep Silas, Sophie and other riders away.
:::
::::

::::plan
1. **Turn 1:** Silas's group goes north to [Sophie](step:058-paralogue-5-sophie). Everyone else kills the Fighter at the lower end of the wood and goes **west** along its south edge.
2. **Turn 2:** a sturdy pair takes the riders in the wood when they come out. The fastest pairs go on to the south bridge.
3. **Turns 3 to 5:** hold the bridge. Show yourself to only **one** mage at a time. Kill the Berserker with magic or from two tiles away, the General with magic.
4. The riders of turn 4 come to you over the other bridges. Take them at the west bridge, one at a time.
5. **Before the end of turn 6** put a unit on **each island fort**. Nobody appears there then.
6. **Turns 6 to 9:** over the west bridge, then north. Kill the healer, the two Fighters and the Strategist. Be done before the wyverns of turn 10, or keep a bow at the back for them.
7. **Nichol:** bows first, then a fast sword or a tome, all in one turn.

**If the group in the northeast** follows you from turn 8, leave one strong pair behind on the south bridge.
::::

Done when: the battle is won, Sophie is in the army and nobody fell. Save in slot 1.
:::::
