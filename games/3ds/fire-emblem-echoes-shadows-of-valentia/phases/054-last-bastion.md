---
id: 054-last-bastion
title: "The Last Bastion"
spoilerTitle: "The Last Bastion"
summary: "Archers on five walls. Take them one lane at a time."
est: 65m
deathRisk: high
---

The last fortress before Rigel Castle is full of mounted archers. None of them hunts you, so you decide how many shoot at the same time.

::area[The Last Bastion]{ends="the walls are empty"}

:::step{#054-last-bastion-check-that-the-merchant-of-death-is-done at="World map, before the battle" kind=prep priority=required est=5m missable="The Merchant of Death closes for good when you win at the Last Bastion" ifSkipped="If the quest is still open, 300 renown and the quest are lost"}
### Check that The Merchant of Death is done
Celica had to bring five Steel Lances to **Alessio** in Grieth's Citadel.

1. Open the quest list. Is **The Merchant of Death** marked as finished? Then go on.
2. **Not finished?** Celica is gone from this save, so Alm can't repair it. **Slot 2** holds the moment before the tower roof.
3. Decide now: load slot 2, leave the tower, bring the lances, climb the tower again past all its guards, then play the roof, Rigel Falls and the shrine again. Or let the quest go. Then the quest list stays one short.
4. After this check, slot 2 is free again. Copy slot 1 over it.

Done when: the quest is finished, or you have decided to go on without it.
:::

:::::step{#054-last-bastion-win-the-battle at="The westernmost lane, then the hall behind the stairs" kind=boss priority=required est=60m learn="hb:06-classes#best-class-for-each-unit,hb:04-zero-loss#enemy-orders" risk="On the open snow several archers can reach the same unit in one turn"}
### Win at the Last Bastion
**Goal:** defeat every enemy. You lose if Alm falls. Up to sixteen units.

- **The map:** you start in the **south** on open snow. **Four lanes** run north to stairs. Between and beside them stand **five walls** with archers. The walls are closed in the south and open to the **hall in the north**.
- **Who:** Lukas and Forsyth as **Barons**: bows do only half damage to them. Python, Tobin, Delthea, Luthier, Mathilda with your lance against riders, Zeke, Gray, Alm, three healers.
- **Leave out Clair** until the walls are empty. Bows do triple damage to her.
:::variant{when="!mod:lunatic"}
- **Drop:** [Silver Bow](db:items/item-silver-bow) from **Mueller**.
:::
:::variant{when="mod:lunatic"}
- **Drop:** [Exotic Spice](db:items/item-exotic-spice) from **Slayde**. Keep it: it sells for 3 gold in Act 6.
:::

Map facts: [The Last Bastion](db:maps/map-last-bastion). Save in slot 1.

::::threats
- **Ten Bow Knights and five Arcanists** stand on the walls. They wait until you are in reach. **They can ride along their wall before they shoot,** so trust the reach the game marks, not the distance from where they stand. Every wall has a tile that heals.
- **Mueller** holds the **middle** wall. **Slayde** and the Barons wait at the lanes' north ends and in the hall.
:::variant{when="!mod:lunatic"}
- Bow Knights do 18, Mueller 28, five tiles far. Once The Merchant of Death is finished, Slayde and the Barons carry steel lances: 26 and **28**. The Arcanists cast from three tiles.
- **Barons** come at whoever is within five tiles. **Slayde rides at anyone within ten.**
:::
:::variant{when="mod:lunatic"}
- The Bow Knights hit for about **49 minus Defence**. The front ones **poison** and shoot five tiles, those behind and Mueller shoot **seven**. Mueller even reaches the middle of the western lane.
- **Barons:** 60 minus Defence, one tile far. They come at whoever is within five tiles.
- **Slayde:** 52 HP, 41 Defence, 40 Resistance, 40 Speed, with a Trident: 59 minus Defence, twice. **He rides at anyone within ten tiles.**
:::
::::

::::plan
1. **Take the westernmost lane.** It is the farthest from Mueller. Gather in the southwest, outside every reach. Count the tiles.
2. **Lukas alone** draws the first shots, at full HP. He stands on the snow **southwest of the westernmost wall**, just inside the marked reach of the **two archers on that wall** and outside all others. Everybody else stays outside every reach. On your turn the bows and mages kill the archers that came to the wall's end. Heal him to full every turn.
3. Then the Arcanist on that wall, with bows or magic. Nobody can climb up from the snow. With the first wall empty, walk up the lane and take the **second wall** the same way.
4. **The Baron at the lane's end:** magic, and enough of it to kill him in **one** turn. He walks up to whoever is within five tiles.
5. Climb the stairs and **empty the hall** from west to east.
6. Now each wall lies open from the **north**. Take one after the other: Mathilda and Zeke with your lances against riders, traded on after each attack.
:::variant{when="!mod:lunatic"}
7. **Slayde:** stay more than ten tiles away until everybody near him is dead. 48 HP. The Ridersbane does 16 or more a hit, Aura 24.
8. **Mueller last:** magic does about 25 a cast and ignores his cover.
:::
:::variant{when="mod:lunatic"}
7. A Rhomphaia +3 with [Knightkneeler](db:arts/art-knightkneeler) and 24 Attack does **45** to a Bow Knight. With **31 Attack** it kills at once, so that user goes first. Otherwise the first lance is **Forsyth's**: bows do only half to a Baron. The archer answers twice for half of 48 minus Defence, and more than half of those shots are critical, for triple damage. **The test:** four times one shot must be less than his HP, about 26 Defence. Two criticals in a row still kill him: then soft reset. The second lance finishes.
8. **Slayde:** stay more than ten tiles away until everybody near him is dead. Then Python holds him with [Encloser](db:arts/art-encloser) from five or six tiles, before anything else, **every turn**. Faye waits outside his reach: if the arrow misses, she pulls Python back with [Rescue](db:magic/spell-rescue) and nobody else goes near. While he is held, wear him down from two tiles or more: Ragnarok, Scendscale, arrows. He doesn't heal. The same strike with 28 Attack does 35. Use it only when it **kills**: he answers twice for 59 minus Defence.
9. **Mueller:** 29 Defence. The same strike with 24 Attack does 43. He too rides along his wall and answers like the others. Again Forsyth first from the hall side, by the same test, then the second lance. Heal everyone before you turn to him.
:::
::::

**Fallback:** two steps south and nobody reaches you. Heal and start again. The archers you've killed stay dead, also after a **Retreat**.
:::variant{when="mod:lunatic"}
**Can Lukas stand up to two archers?** Each strikes him twice, for half of 49 minus his Defence, and about every second shot is critical, for triple damage. **The test:** eight times one shot must be less than his HP. With 36 Defence and 49 HP that is 48: he survives two criticals, but a third kills him, about one time in four. Below that he usually falls. Give him the best shield you own or train first, and soft reset if it goes wrong.
:::

:::variant{when="!mod:lunatic"}
A safe battle takes about 14 turns. Add this battle's turns to your count.
:::

Done when: all twenty are beaten. Save in slot 1.
:::::
