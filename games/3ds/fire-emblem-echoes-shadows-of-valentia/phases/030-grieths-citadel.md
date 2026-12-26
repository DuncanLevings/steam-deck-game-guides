---
id: 030-grieths-citadel
title: "Grieth's Citadel"
spoilerTitle: "Grieth's Citadel"
summary: "The longest battle of the act."
est: 90m
deathRisk: high
---

The bandit king of the desert sits in a walled fort. Most of his guards wait for you, so you can take them group by group.

::area[The road to the citadel]{ends="the battle begins"}

::::step{#030-grieths-citadel-level-before-grieth at="Mountain Village, then Lords of the Grave, with Celica" kind=grind priority=required est=55m when="mod:lunatic" learn="hb:07-arts-and-magic#how-arts-are-learned,hb:15-extra-maps#when-to-play-them" risk="The enemies grow stronger with every two you kill, and they come from several sides. Leave the map before they outgrow you"}
### Learn four arts and level up for Grieth
**Grants:** the only attacks that hurt Grieth and Blake. Normal blows do almost nothing to either of them.

1. **Smithy in Mountain Village:** forge a **Steel Sword** to two stars (15 and 20 silver) and turn it into a [Zweihänder](db:items/item-zweihander) for 1 gold. **Saber** holds it.
2. Forge the other **Steel Sword** once (15 silver) and turn it into a [Silver Sword](db:items/item-silver-sword) for 100. **Kamui** holds it. All this costs 150 silver and 1 gold. Short of silver? Play [Wretches and Riches](db:maps/map-wretches-and-riches) once, for about 240.
3. **Valbar** holds a Steel Lance and **Celica** Beloved Zofia. Don't hand the lances to the merchant before this is over.
4. Save in slot 1 and copy to slot 2. Then **Connect**, **Manage DLC**, **Play DLC**, [Lords of the Grave](db:maps/map-lords-of-the-grave), with Celica's army.
5. **On the map:** stay in the start room. Valbar stands next to the cracks on one side, Saber and Kamui on the other, the rest two tiles from every opening. One quick unit waits **next to the exit tile** at the south wall.
6. **Last hits** in this order: **Valbar, Saber, Kamui, Celica.** These four fight every turn with the weapon named here. Leon, Mae and Boey only wound.
7. **Leave** by the exit tile after 12 to 20 kills, or as soon as a wall could fall in one turn. Heal, save, start again.

**Class changes:** the nearest statue is in Seabound Shrine. Sail back between runs when Valbar (to Baron), Saber or Kamui (to Dread Fighter) reaches level 10 in the old class.

| Who | Level | Art, and fights it takes |
|---|---|---|
| Valbar | Baron 10: 46 HP, 30 Defence with the Silver Shield | [Tempest Lance](db:arts/art-tempest-lance), 20 |
| Saber | Dread Fighter 8 | [Tigerstance](db:arts/art-tigerstance), 25 |
| Kamui | Dread Fighter 8 | [Roundhouse](db:arts/art-roundhouse), 20 |
| Celica | 16 | [Ragnarok Omega](db:arts/art-ragnarok), 25 |

**Rate:** about 15 minutes a run. A kill is a full level up to level 7 and about half a level from level 10.

**Fallback:** after three runs, go on if Valbar has his numbers and three of the four arts are learned. Otherwise play one run more.

Done when: the table is reached, or three runs are over and the fallback holds. Save in slot 1.
::::

::::step{#030-grieths-citadel-prepare-with-atlas-already-spoken-to at="Celica's camp" kind=prep priority=required est=10m missable="If nobody ever spoke to the man in Mountain Village's house, he is lost once this battle is won" ifSkipped="A death or a retreat becomes much more likely"}
### Prepare the assault
1. **[Atlas](db:units/unit-atlas) must be alive and in Celica's army.** If he isn't, go back to Mountain Village's house now and say yes.
2. **Leave him on the bench** if he's weak. He only has to be alive.
3. Give **Saber** the best sword and **Leon** the best bow. Fill the food slots.
:::variant{when="!mod:lunatic"}
4. Saber holds the Brave Sword. Valbar takes your best shield and needs at least 35 HP.
:::
:::variant{when="mod:lunatic"}
4. **Saber** holds the Zweihänder, **Kamui** the Silver Sword, **Celica** Beloved Zofia: each art needs its own weapon in hand. Valbar takes the **Silver Shield**, and Genny or another helper carries a **Steel Lance** for him.
:::
5. Save in slot 1.

Done when: Atlas is in the army list and the gear is handed out.
::::

::area[Grieth's Citadel]{ends="Grieth and all his men are beaten"}

:::::step{#030-grieths-citadel-win-the-battle at="The whole map" kind=boss priority=required est=80m learn="hb:04-zero-loss#retreating,hb:04-zero-loss#enemy-orders" risk="Mages strike through the walls, and Grieth crosses seven tiles and strikes twice. Rushing the gate wakes several groups at once"}
### Win at Grieth's Citadel
**Goal:** defeat every enemy. You lose if Celica falls. There are twenty places, so you may bring everybody.

- The citadel is a **walled box**. Two gates lead in from the south, one in the **west**, one in the **east**. Behind them is a court, then stairs up to **Grieth's hall** in the north. Narrow corridors run along both sides.
- You start on the **southern grass**.
- Bring Valbar, Saber, Kamui, Leon, Celica, Mae, Boey, Genny, Palla and Catria, plus your next best.
:::variant{when="!mod:lunatic"}
- Grieth drops a **Gold Mark**, your first one. Keep it.
:::
:::variant{when="mod:lunatic"}
- **Drops:** Grieth's sword [Mercurius](db:items/item-mercurius), a Gold Mark from the summoner beside him, a purse of silver from the mage in his hall, and a [Steel Bow](db:items/item-steel-bow) from the court's Sniper.
:::

Map facts: [Grieth's Citadel](db:maps/map-grieths-citadel).

::::threats
- **They hunt you from turn 1:** three Witches who teleport, two Brigands from the hall in the north, and a Myrmidon from a hut in the east.
- **They wait until you're in reach:** everybody in the court, the corridors and the hall.
- **Arcanists** walk up to four tiles and strike with Mire from three tiles away, **through walls**. One stands in the court, one in each corridor, one in the hall.
- **Snipers** walk up to five tiles and shoot five more, also over walls. Fliers must not end a turn within ten tiles of one.
- **The Cantor** beside Grieth never fights. He summons Bonewalkers until he's dead.
- **Grieth** wakes when you trouble his hall. He walks seven tiles, strikes twice and takes half damage from magic.
:::variant{when="!mod:lunatic"}
- Damage before Resistance or Defence: Mire 20, Witches 15, Snipers 15 to 17.
:::
:::variant{when="mod:lunatic"}
- Damage before Resistance or Defence: Mire 29 to 33, Brigands 30, Snipers about 25, Witches 23, Myrmidons 30, Mercenaries 24.
- **Grieth hits for 41, twice,** and about one blow in four is critical, for triple damage. He has 47 HP, 25 Defence and 33 Speed.
:::
::::

::::plan
1. **Turn 1:** stay on the southern grass in a closed block. The Witches come to you.
2. **Turn 2:** kill all three with swords and bows.
3. **Turns 3 to 5:** one strong fighter goes a few tiles east and meets the Myrmidon from the hut. Valbar and Saber take the Brigands. Heal everybody.
4. **The west gate only.** Leon shoots the court's Sniper from five tiles, then the Arcanist. Until both are dead, everybody else stays ten tiles from that Sniper. The swordsmen at the gate then come out to Valbar. Stay out of the east gate's reach.
5. **The corridors:** from the stairs of the west gate Leon shoots the corridor's Arcanist over the wall, five tiles away. **That isn't out of reach:** the Arcanist can step closer and cast, and the corridor's Sniper can walk down and shoot. Leon must survive one Mire and one arrow. If he can't, take the Sniper first. Then Valbar draws the corridor's Sniper from inside the court, and Leon shoots him too. **No fliers:** the Sniper covers the tiles around the Arcanist. Then the same in the east.
6. **Heal to full.** Look at the court: nobody should be left.
7. **Grieth:** press **A** on him to see his reach.
:::variant{when="!mod:lunatic"}
   Put **Valbar alone** inside it, the others at least nine tiles away. He attacks Valbar. Then hit him with swords, bows and lances, all in one turn.
:::
:::variant{when="mod:lunatic"}
   **The bait** is Valbar at full HP with the Silver Shield, alone in Grieth's reach. **The test:** 41 minus his Defence, **times four**, must be less than his HP. Then he survives one critical blow and one normal one. If he fails it, Retreat and train.

   **Your turn:** Valbar first uses **Trade** with whoever stands next to him, the shield for a **Steel Lance**. Without the lance in hand he has no Tempest Lance. Then Celica, Saber, Kamui and Valbar strike with their [four arts](step:030-grieths-citadel-level-before-grieth), Saber first. Everybody else adds what they can. Look at the forecasts: the four together should show **70 damage or more**. He must fall in this turn.

   **Before you bait him,** Retreat, save on the world map and come back. If two critical blows come in a row, you lose only this last fight.
:::
8. **The hall:** Arcanist first, then the Mercenaries, the Cantor last. His Bonewalkers give good experience.

**When it goes wrong:** from turn 3 on, **Retreat** at the start of your turn. The beaten stay beaten, everybody comes back healed. The best moments are after point 3 and before Grieth.
:::variant{when="mod:lunatic"}
Plan at least one retreat after each group. Nobody expects this in one go.
:::
::::

:::variant{when="!mod:lunatic"}
Add this battle's turns to your count. Safe target: 18.
:::

Done when: the citadel is empty and Grieth is beaten.
:::::
