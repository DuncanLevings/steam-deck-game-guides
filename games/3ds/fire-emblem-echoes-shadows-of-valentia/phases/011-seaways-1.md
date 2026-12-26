---
id: 011-seaways-1
title: "Novis Greatport and the first Seaways"
spoilerTitle: "Novis Greatport and the first Seaways"
summary: "A swordsman joins, then two battles on ships."
est: 60m
deathRisk: medium
---

A swordsman makes the army much safer. On the ships the enemy has to cross narrow bridges, and one strong unit at the foot of a bridge stops them all.

::area[Novis Greatport]{ends="you set sail"}

:::step{#011-seaways-1-hire-saber at="On arrival" kind=recruit priority=required est=8m learn="hb:06-classes#when-to-change"}
### Hire Saber
1. Talk to the **old man** on the **pier**.
2. Go to the **tavern**. [Saber](db:units/unit-saber) joins by himself and takes Celica's [Golden Dagger](db:items/item-golden-dagger) as payment.
3. Leave the dagger with him for now, because it's the only sword you have. **Never sell it.** Celica gets it back at the Pirate Throne.
4. Search everything before you sail:
   - **Entrance:** Dried Shieldfish, 2 Flour.
   - **Tavern:** Dried Shieldfish, Holey Cheese, Garlic, Sausage, 2 Wine, Ale, 2 Leftover Ale.
   - **Pier:** 2 Herring.
5. Keep **one Dried Shieldfish** and the Holey Cheeses for later quests.

Done when: Saber is in the army and the three places are empty.
:::

:::step{#011-seaways-1-make-a-medicinal-syrup at="In the tavern, before you sail" kind=collect priority=required est=2m}
### Start the Secret Menu quest
The **Tavernkeep** turns three [Mana Herbs](db:items/item-mana-herbs) into one [Medicinal Syrup](db:items/item-medicinal-syrup). You have none yet, so today you only start the quest.

1. Talk to the **Tavernkeep** and hear the offer.
2. From now on, **don't eat Mana Herbs**. Celica finds one at a time, beside the Mila statues of her dungeons.
3. Hand in three whenever you pass this tavern with them. The offer never closes, and the first syrup finishes the quest.

Done when: Secret Menu is in your quest list.
:::

::area[Zofia Seaway 1]{ends="the last pirate falls"}

:::::step{#011-seaways-1-clear-seaway-1 at="The whole battle" kind=story priority=required est=20m learn="hb:04-zero-loss#enemy-orders" risk="Eight pirates rush you at once. In the open, two of them can bring down Mae or Genny in one turn"}
### Clear Seaway 1
Bring everyone. The old man on the pier takes you to sea. **Goal:** defeat all eight pirates. You lose if Celica falls.

- You stand on the **southern** ship. The enemy ship lies north, joined by **one bridge, one tile wide**.
- **Before the fight:** put Saber on the starting tile furthest **west**. He holds the Golden Dagger, everyone else a food item.
- The leader drops [Bread](db:items/item-bread).

Map facts: [Zofia Seaway 1](db:maps/map-zofia-seaway-1).

::::threats
- Seven of the eight come from turn 1, but they must cross that bridge one behind the other.
- The **leader** stays near the supplies on the east side of the northern ship. That tile heals him and makes weapons miss.
:::variant{when="!mod:lunatic"}
- They hit Mae or Genny for 5 to 7, Saber for 3 to 4.
:::
:::variant{when="mod:lunatic"}
- They hit Mae or Genny for 6 to 9, Saber for 4 to 6. No single spell round kills one any more, so expect two units per pirate.
:::
::::

::::plan
1. **Turn 1:** Saber walks to the **deck tile at the foot of the bridge**, on your ship. Only one pirate can now reach him at a time.
2. Celica stands directly to his **right**, Boey directly to his **left**, Genny **behind** him, Mae diagonally behind him on the right. Those tiles close the gap, and Fire and Thunder reach the bridge from there.
3. Every turn: kill the pirate on the bridge with spells, then heal Saber.
4. If Saber is down to about 8 HP, he steps back and Boey takes his place for one turn.
5. When the bridge stays empty, cross with Saber in front.
6. Attack the leader with **magic**, which ignores his cover. If the tile next to him is free, put a healthy unit there.
::::

:::variant{when="!mod:lunatic"}
Add this battle's turns to your count. Safe target: 6.
:::

Done when: all eight are beaten. Save in slot 1.
:::::

::area[Zofia Seaway 2]{ends="the last pirate falls"}

:::::step{#011-seaways-1-clear-seaway-2 at="The whole battle" kind=story priority=required est=30m learn="hb:02-basics#hit-damage-and-double-attacks" risk="A fast Mercenary strikes everyone twice and can kill Mae or Genny in one turn. Pirates also come over a second bridge in the west"}
### Clear Seaway 2 and take the Leather Shield
Bring everyone. **Goal:** defeat all eleven enemies. You lose if Celica falls.

- **Two bridges** lead to your ship: one right where you start in the **east**, one in the **west**. A pillar halfway along your deck leaves a lane above it and a lane below it.
- **The Mercenary drops the [Leather Shield](db:items/item-leather-shield)** (Defence +3), your best item of this act. The leader drops Wine.
- **Before the fight:** Saber on the starting tile right below the eastern bridge. Give him and Celica your best food.

:::variant{when="mod:lunatic"}
- Come with Saber and Celica at **level 5** or higher. One or two more battles in Novis Cemetery get you there.
:::

Map facts: [Zofia Seaway 2](db:maps/map-zofia-seaway-2).

::::threats
- **East:** the leader, one pirate and the **Mercenary**. They reach the bridge around turn 2.
:::variant{when="!mod:lunatic"}
- The Mercenary (29 HP) strikes twice: 8 + 8 on Mae, 9 + 9 on Genny, 6 + 6 on Saber. His Defence is 9, his Resistance only 1.
:::
:::variant{when="mod:lunatic"}
- The Mercenary (35 HP) strikes twice: 10 + 10 on Mae, 11 + 11 on Genny, 8 + 8 on Saber. His Defence is 11 and his Resistance 7, so he takes two rounds of spells.
:::
- **West:** seven pirates and an **Archer** who shoots three tiles, also from his own deck. The first cross on turn 1 or 2 and reach you a turn later.
::::

::::plan
1. **Turn 1:** Saber stays at the foot of the eastern bridge. Mae stands directly to his right, Celica directly to his left. Boey stands one tile left of Celica, Genny below Saber.
2. **When the Mercenary steps on the bridge**, use magic: Mae's Thunder, then Celica's and Boey's Fire. Saber's dagger hardly scratches him.
3. **The moment he falls, get the Leather Shield to Saber:** **Trade** with whoever holds it, or **Convoy** beside Celica. He gives up the dagger for it. Pirates then barely hurt him.
4. Now turn west. Boey stands in the lane **above** the pillar, Celica in the lane **below** it, so each faces one pirate at a time. Genny goes between them, out of the Archer's reach.
5. Saber finishes the eastern pirates on the bridge. Then he helps in the west.
6. Kill the Archer with Thunder from three tiles, or with Saber.
7. **Someone in danger?** From turn 3, pick **Retreat** at the start of your turn. The enemies you beat stay beaten, and you come back at full health.
::::

:::variant{when="!mod:lunatic"}
Add this battle's turns to your count. Safe target: 7.
:::

Done when: all eleven are beaten and the Leather Shield is yours. Save in slot 1.
:::::
