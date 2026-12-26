---
id: 012-pirate-throne
title: "The Pirate Throne"
spoilerTitle: "The Pirate Throne"
summary: "Three allies fight here on their own. All three must live."
est: 50m
deathRisk: high
---

Three strangers fight the pirates on their own, and all three can join you afterwards. The battle ends the moment the pirate leader falls.

::area[The battle]{ends="Barth falls"}

:::::step{#012-pirate-throne-win-with-all-three-allies-alive at="The whole battle" kind=boss priority=required est=35m learn="hb:04-zero-loss#retreating" missable="An ally who falls here can never join. If one falls, reset" risk="Nine of the fourteen pirates chase one of the green allies, and you can't give the three any orders"}
### Win with all three allies alive
**Goal:** defeat **Barth**, the leader. The map ends at once. You lose if Celica falls. **Valbar, Kamui** and **Leon** (green) must live.

- Bring all five. You start on a ship in the **south**, and two bridges lead to land. The three allies stand in the **north-west**.
- Barth is in a walled room in the **north-east**. Its only opening is on the **north** side.
- **Gear:** Leather Shield on **Saber**, food on everyone else. Saber starts on the tile right below the eastern bridge.

:::variant{when="!mod:lunatic"}
- Barth drops Dried Meat.
:::
:::variant{when="mod:lunatic"}
- Barth drops a [Splitting Axe](db:items/item-splitting-axe), the Archer an [Iron Bow](db:items/item-iron-bow). Beat the Archer first.
- Aim for Saber and Celica at level 7, Mae at 6. More rounds in Novis Cemetery help.
:::

Map facts: [Pirate Throne](db:maps/map-pirate-throne).

::::threats
:::variant{when="!mod:lunatic"}
- The pirates around the ships chase **Valbar**. Each hit does only 1, but many come: count on him lasting about **four turns**.
- They do 4 to 6 a hit to Leon and 2 to 4 to Kamui.
- **Barth** (43 HP) stays by the supplies in his room, heals 5 HP a turn there and attacks whoever comes near. He strikes Leon twice for 9 each.
- Two guards leave his room at once and come for the nearest unit.
:::
:::variant{when="mod:lunatic"}
- **Barth (49 HP, 24 attack) leaves his room on turn 1** and hunts the nearest unit. He kills Leon in one round and takes 13 to 15 off a shielded Saber.
- He walks out through the north, then down the **east** side towards you or **west** towards the allies. He can reach either by turn 3.
- The other pirates have 33 to 39 HP and do 10 to 12 damage before Defence.
:::
- An **Archer** near the western gap shoots three tiles or more.
::::

::::plan
1. **Turn 1:** everyone goes over the **eastern** bridge. Saber leads north, Celica behind him, then Mae and Boey, Genny at the back.
2. **Turn 2:** kill the Archer. Then hit the pirates who chase Valbar **from behind**: most ignore you.
3. **Every turn, press A on the three allies.** Send Genny if Valbar has less than 12 HP or Leon less than 10, and kill the pirates beside them first.
:::variant{when="!mod:lunatic"}
4. Saber takes the two guards one after the other.
5. **Barth last.** Mae stands just outside the room's **southern wall**, below its middle column. Thunder reaches over the wall there, and he can't answer.
6. Add Celica's Fire from the opening in the north, with Saber beside Barth to take his blows. Use magic: weapons mostly miss him on the supplies.
7. **An ally in trouble?** From turn 3, **Retreat** at the start of your turn. The three are healed when you return, and beaten pirates stay beaten. Two visits are a perfectly good plan.
:::
:::variant{when="mod:lunatic"}
4. **Be closer to Barth than the allies are.** By turn 2 or 3, Saber stands at full health on the open ground **south-east of the room**. Mae and Boey stay three tiles behind him.
5. When Barth has hit Saber, everyone attacks him in the same turn: Thunder first, Saber last. If he survives, pull Saber back and heal.
6. **If Barth turns west, Retreat at the start of turn 3.** The allies are healed when you return, and beaten pirates stay beaten. Each visit has fewer pirates, so he gets easier to surround.
:::
::::

:::variant{when="!mod:lunatic"}
Add this battle's turns to your count, retreats included. Safe target: 8.
:::

Done when: Barth is beaten and all three allies stand. Save in slot 1.
:::::

::area[Inside the hideout]{ends="you sail on"}

:::step{#012-pirate-throne-ask-all-three-to-join at="On arrival" kind=recruit priority=required est=5m}
### Ask Valbar, Kamui and Leon to join
1. Talk to [Valbar](db:units/unit-valbar) **first** and say **yes**. The other two refuse until he has agreed.
2. Ask [Kamui](db:units/unit-kamui), then [Leon](db:units/unit-leon). Say yes to both.

Done when: all three are in the army, which makes eight.
:::

::::step{#012-pirate-throne-collect-the-hideout at="Before you sail on" kind=collect priority=required est=10m learn="hb:12-celica-team#equip-and-keep-act-by-act,hb:07-arts-and-magic#how-arts-are-learned"}
### Search the hideout and share out the gear
1. **Entrance:** Dried Meat, Ham, Ale, 3 Leftover Ale.
2. **Treasury:** [Steel Sword](db:items/item-steel-sword), [Iron Sword](db:items/item-iron-sword), Rusted Shield, Ram Wine, [Golden Apple](db:items/item-golden-apple) and one more item.
:::variant{when="!mod:lunatic"}
   - The last one is a [Cog](db:items/item-cog).
:::
:::variant{when="mod:lunatic"}
   - The last one is a [Gold Mark](db:items/item-gold-mark).
:::
3. **Equip:** Steel Sword on **Saber**, Iron Sword on **Kamui**, Leather Shield on **Valbar**, Golden Dagger back to **Celica**. Leon has his own Iron Bow.
4. **Keep:** the Golden Apple (a whole level for one unit) and one **Dried Meat or Ham** for a hungry fisherman.
5. Read the first conversations of **Boey, Saber, Valbar, Kamui** and **Leon**.

Done when: both rooms are empty and everyone holds the right item.
::::

:::step{#012-pirate-throne-change-classes-at-the-priory when="mod:lunatic" at="Before Seaway 3" kind=prep priority=required est=10m learn="hb:06-classes#when-to-change"}
### Change classes at the priory
The enemies grow fast from here, and the nearest safe statue is behind you.

1. Look at Saber, Kamui and Leon. Anyone at **level 7** or higher is ready.
2. Sail back over the cleared maps to **Novis Priory** and use the **Mila statue**: Saber and Kamui become **Myrmidons**, Leon a **Sniper**.
3. If someone is one or two levels short, fight in Novis Cemetery on the way.

Done when: everyone at level 7 or higher has the new class. Save in slot 1.
:::
