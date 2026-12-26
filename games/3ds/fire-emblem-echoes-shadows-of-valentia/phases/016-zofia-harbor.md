---
id: 016-zofia-harbor
title: "Zofia Harbor and the castle"
spoilerTitle: "Zofia Harbor and the castle"
summary: "Everything Celica needs from Act 2, then the point of no return."
est: 80m
deathRisk: high
---

The harbor is safe. The castle after it is fought by Celica and Saber alone, and the stairs inside end Act 2.

::area[Zofia Harbor]{ends="you walk to the castle"}

:::step{#016-zofia-harbor-collect-the-harbor at="On arrival" kind=collect priority=required est=10m}
### Search the harbor
1. Watch the scenes at the pier and the entrance. The two sisters there only talk for now.
2. **Entrance:** Orange, Herring, **[Coral Fragment](db:items/item-coral-fragment)**.
3. **Pier:** Herring, [Black Pearl](db:items/item-black-pearl).
4. **Tavern:** 2 Ale, Cold Soup, Wine.
5. In the tavern, talk to the **Tavernkeep Wife** and start **Sweet Treats**. She wants Flour, Butter and Honey. You have the first two, so keep them. Honey comes later.
6. Keep the Coral Fragment and the Black Pearl.

Done when: all three places are empty.
:::

:::step{#016-zofia-harbor-finish-corraling-coral when="vanilla" at="Before you leave the harbor" kind=collect priority=required est=5m missable="The quest closes for good when Act 4 opens, and two later quests with it"}
### Finish Corraling Coral
1. Talk to **Alessio** on the **pier** and give him Coral Fragments, one at a time. Each pays 10 silver.
2. The **fifth** gives 200 renown.

Fewer than five? Hand in what you have. In Act 3 you can still sail back to Seabound Shrine for the rest, and the guide reminds you.

Done when: Alessio has five Coral Fragments.
:::

:::step{#016-zofia-harbor-train-saber-in-novis-cemetery at="Novis Cemetery and Novis Priory, before the castle" kind=grind priority=required est=40m when="mod:lunatic" learn="hb:06-classes#when-to-change" risk="Only Celica and Saber fight in the next battle, and it can't be left again. An untrained Saber dies there"}
### Train Saber and Celica
**Grants:** Saber as a [Dread Fighter](db:classes/class-dread-fighter), who takes **half damage from magic**. The next battle is five mages against two.

1. Sail back to Novis and fight in **Novis Cemetery**. Save in slot 1 after every visit.
2. Give the last hits to **Saber** first, then to **Celica**. The others wound and shield. Rest at a Mila statue when faces look tired.
3. **Saber level 10 as a Myrmidon:** go to the statue in **Novis Priory** and change his class.
4. Go on until **Celica** is level 10 with 28 HP or more.

**Rate:** about three or four visits, if Saber takes half the kills.

Done when: Saber is a Dread Fighter, and Celica is level 10 with 28 HP or more.
:::

::area[Zofia Castle]{ends="Celica takes the stairs"}

:::::step{#016-zofia-harbor-win-at-zofia-castle at="The whole battle" kind=boss priority=required est=40m learn="hb:04-zero-loss#before-you-end-a-turn" risk="Celica and Saber fight alone against five mages. There is no screen to prepare them once you walk in, and the Retreat command is switched off"}
### Win at Zofia Castle
**Celica and Saber** fight alone. A **Masked Knight** (green) helps by himself. **Goal:** defeat all five enemies. You lose if Celica falls.

**Do all this before you walk in:**

1. **Saber must be a Myrmidon** (level 7) or better. If he isn't, go back to a Mila statue.
2. **Blessed Ring** on Celica.
:::variant{when="!mod:lunatic"}
3. **Blessed Sword** on Saber. The statue is in Seabound Shrine. Celica should have 25 HP or more.
:::
:::variant{when="mod:lunatic"}
3. **Steel Sword** on Saber, and make him a **Dread Fighter**, who takes half from magic. Celica is level 10 with 28 HP or more. If not, go back to the step before this one.
:::
4. Put your best food in the convoy. In battle, Saber can take it out while he stands beside Celica.
5. Save in slot 1.

Map facts: [Zofia Castle](db:maps/map-zofia-castle).

::::threats
- Four **Arcanists** and a **Cantor** cast up to two tiles. Forests don't help against magic.
- A river lies between you and the castle, with **one bridge north-east of your start** and one far in the west. Two Arcanists stand on **your** side, to the west.
:::variant{when="!mod:lunatic"}
- The nearest one in the west and one from the north come at once. The other three wait until someone is in reach.
- An Arcanist takes 6 off Saber and 5 off Celica, the Cantor 10 and 9. Three at once is what kills.
:::
:::variant{when="mod:lunatic"}
- **The four Arcanists come at once.** The Cantor can't leave his tile, but casts two tiles far. An Arcanist (39 HP) takes about 3 off a Dread Fighter, 12 off a Myrmidon and 10 off Celica. The Cantor (51 HP) takes about 8, 20 and 18.
- They hold shields: Saber's hits do only 5 to 6 each.
:::
::::

::::plan
:::variant{when="!mod:lunatic"}
1. **Turn 1:** stay where you start. Only the Arcanist from the west can reach Saber.
2. Kill him with Saber's two hits and one spell. The one from the north crosses the eastern bridge next: same again.
3. Go west for the one who waits there. Heal to full.
4. Cross the **eastern** bridge with both at full health. The Arcanist by the wall comes first, the **Cantor last**. Saber strikes him, Celica adds Seraphim.
5. If the Cantor calls Revenants, ignore them and finish him.
:::
:::variant{when="mod:lunatic"}
1. **Turn 1:** stay where you start. Only the Arcanist from the west can reach Saber.
2. **From turn 2** Saber always stands nearer to the mages than Celica. Both attack the same one, the nearest. The knight helps.
3. **Celica never ends a turn in reach of two mages, or of the Cantor.** Check with **X**. If she would, she walks away to the south-east instead: they move only four tiles.
4. Hurt mages step back and heal each other. Only Saber follows them.
5. The Cantor last, when he is alone.
:::
6. **Saber below half?** He steps out of reach to the south-east and eats. You can't Retreat here. If it fails, gain more levels before the next try.
::::

:::variant{when="!mod:lunatic"}
Add this battle's turns to your count. Safe target: 7.
:::

Done when: all five are beaten. Save in slot 1, and **don't take the stairs yet**.
:::::

::::step{#016-zofia-harbor-last-check-before-act-3 at="After the battle, before the stairs" kind=prep priority=required est=25m learn="hb:05-two-armies#points-of-no-return" missable="The stairs in the castle end Act 2. The road from the harbor to the castle stays shut until Act 6"}
### Check everything, then take the stairs
1. **Great Hall:** take the [Steel Lance](db:items/item-steel-lance) that Alm left for Celica. Don't sell or change it: a later quest wants five.
2. Take anything else that still lies in the castle.
3. **Conversations read:** Mae, Boey, Genny, Saber, Valbar, Kamui and Leon, one each.
4. **Classes:** everyone who can change has done it. Saber, Kamui and Leon need level 7.
5. **In the bag:** Golden Dagger, Golden Apple (unless eaten), one Dried Shieldfish, Flour, Butter, Holey Cheeses, Black Pearl, Rusted Shield.
:::variant{when="!mod:lunatic"}
6. **Also in the bag:** two Cogs, one Mana Herbs, the Blessed Sword. Write down your turn count. With 130 or less for both acts you're on course for the 500-turn accolade. More is no reason to hurry.
:::
:::variant{when="mod:lunatic"}
6. **Also in the bag:** one Coral Fragment, one Dried Meat or Ham, two Steel Swords and the Splitting Axe. You go inside Seabound Shrine in Act 3.
:::
7. Save in slot 1.
8. Take the **stairs** in the castle. The scene ends Act 2.
9. When the map returns, save in slot 1 and copy the save to **slot 3** from the title screen: this is your start of Act 3.

Done when: Act 3 has begun and slot 3 holds its first save.
::::
