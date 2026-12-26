---
id: 005-southern-outpost
title: "Southern Outpost"
spoilerTitle: "Southern Outpost"
summary: "Take the outpost and open its prison."
est: 55m
deathRisk: medium
---

A small fort with a narrow door. Let the enemies come out to you, then take the best weapon of the act from inside.

::area[The fort from outside]{ends="the last enemy falls"}

:::::step{#005-southern-outpost-clear-the-outpost at="The whole map" kind=story priority=required est=45m learn="hb:02-basics#hit-damage-and-double-attacks" missable="The Archer in the east room drops a Steel Bow only in this battle" risk="Two Archers shoot over the walls, one of them four tiles far. Healers near the fort are in danger"}
### Clear the outpost
**Goal:** defeat all eight. You start on the grass in the **south**, the fort stands in the **north**.

- **Take** everyone: Alm, Lukas, Gray, Tobin, Kliff, Faye, Silque.
- **The fort:** a corridor one tile wide leads in from the south to a small hall. Beside it lie a **west room** and an **east room**. Their doors are on the **north** side, so you walk around the fort to enter them.
- Hall, west room and east room have one healing spot each.
- Lukas holds the [Leather Shield](db:items/item-leather-shield). Alm keeps the Iron Sword if he still needs Wrath Strike.
- The Archer in the **east room** drops a [Steel Bow](db:items/item-steel-bow). Beat him, don't leave him.

Map facts: [Southern Outpost](db:maps/map-southern-outpost).

::::threats
- **Three Soldiers** come out at once: two through the corridor, one around the east side.
- The rest hold their rooms and walk back to a healing spot when hurt.
:::variant{when="!mod:lunatic"}
- The **Steel Bow** does 11 to Silque and 8 to Kliff, from four tiles away, over the wall.
- The leader in the hall is a level 5 Soldier with 31 HP. He hits hard but only side by side.
:::
:::variant{when="mod:lunatic"}
- The **Steel Bow** does 13 or 14 to Silque and 10 to Kliff, from four tiles away, over the wall.
- The leader in the hall has 37 HP and a **Javelin**: he also hits from two tiles away, about 10 to Alm or Lukas. In the corridor the front unit takes him and both bows in one turn.
:::
::::

::::plan
1. **Turn 1:** stay where you are, well away from the fort's east side.
2. **Turns 2 and 3:** the three Soldiers arrive on open grass. Kill them there. Kliff's Fire ignores their armour.
3. **The Steel Bow:** Lukas walks up to the south wall below the east room and takes a shot. Then **Tobin** steps to within three tiles, **Kliff** to within two (Fire reaches no further), and they shoot over the wall. Next turn they step back behind Lukas. If the Archer walks to his healing spot, he's still in reach from the grass below it.
4. The other Archer stands at the inner end of the corridor, too deep to shoot from the grass. Lukas waits on the grass straight in front of the corridor: the Archer comes down it to shoot him. Now Tobin reaches him from the grass, Kliff from beside Lukas.
5. **The corridor:** Lukas goes in first, Alm behind him, healers out of reach outside. Finish the hall one by one, leader last. When someone leaves a healing spot, step on it.
6. The Soldier in the west room: go around the fort's west side, or shoot him from the south.
7. **If it goes wrong:** walk back south, heal, start again. Those inside don't follow far.
:::variant{when="mod:lunatic"}
8. Clear both bows before anybody enters the corridor. Swap the front unit every turn and never let a healer stand within four tiles of a living Archer.
:::
::::

:::variant{when="!mod:lunatic"}
Add this battle's turns to your count. Safe target: 8 turns.
:::

Done when: all eight are beaten and you hold the Steel Bow. Give it to **Tobin**. Save in slot 1.
:::::

::area[Inside the outpost]{ends="you leave for the north"}

:::step{#005-southern-outpost-collect-the-lightning-sword-and-free-clair at="Hall, war room, prison" kind=recruit priority=required est=10m learn="hb:11-alm-team#equip-and-keep-act-by-act"}
### Collect the Lightning Sword and open the cell
No enemies are inside. The road north stays shut until the cell is open.

1. **Hall:** [Iron Lance](db:items/item-iron-lance), [Rusted Shield](db:items/item-rusted-shield), Wine, Water.
2. **War room:** [Lightning Sword](db:items/item-lightning-sword), [Rusted Sword](db:items/item-rusted-sword), Wine, Cold Soup, Ale.
3. **Prison:** **Cell Key**, two Hard Breads, Leftover Ale, [Holey Cheese](db:items/item-holey-cheese). Keep the cheese, like the blue one.
4. Use the key on the cell. :spoiler[[Clair](db:units/unit-clair) the Pegasus Knight] joins at once. She flies over walls and rivers, but **bows** do terrible damage to her.
5. Hand out the gear:
   - **Gray:** Lightning Sword. It does 15 against Resistance whatever his Attack, from one or two tiles away. He keeps it: after 20 fights he learns [Foudroyant](db:arts/art-foudroyant), which you want for the last battle of this act.
   - **Lukas:** Leather Shield. **The new flier:** Iron Lance.
6. The rusted things wait for a smith in Act 3.

Done when: the cell is open, all rooms are empty and Gray holds the Lightning Sword. Save.
:::
