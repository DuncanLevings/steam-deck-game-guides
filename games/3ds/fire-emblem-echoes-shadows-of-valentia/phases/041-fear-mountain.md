---
id: 041-fear-mountain
title: "Fear Mountain"
spoilerTitle: "Fear Mountain"
summary: "Hold a narrow neck of rock, then climb to the summit."
est: 60m
deathRisk: medium
---

The valley is long, and the enemies in it run to you. Right at the start the rock leaves a gap of only two tiles. Stand in it and most of the battle is already won.

::area[Fear Mountain]{ends="the mountain is clear"}

:::::step{#041-fear-mountain-clear-fear-mountain at="The narrow neck just east of the start, then the summit in the northeast" kind=story priority=required est=60m learn="hb:04-zero-loss#enemy-orders,hb:02-basics#terrain" risk="Snipers shoot five tiles far, and the Witch at the summit calls new Witches every turn"}
### Win on Fear Mountain
**Goal:** defeat every enemy. You lose if Alm falls. Up to fourteen units.

- **The map:** you start in the far **west**. Just east of you the valley narrows to a **neck two tiles wide** with rock on both sides. A second path climbs **north** to the summit. Only people on foot can stand on the mountain tiles, which give much cover.
- **Who:** both walls, all mages, Python and Tobin, two healers, Gray, Mathilda, Alm.
- **Drop:** [Soma](db:items/item-soma) from **Marla**, the Witch at the summit.
:::variant{when="mod:lunatic"}
- **More drops:** [Ridersbane](db:items/item-ridersbane) from the eastern Paladin, [Gradivus](db:items/item-gradivus) and a [Javelin](db:items/item-javelin) from two Barons, [Radiant Bow](db:items/item-radiant-bow) from the Sniper at the summit.
:::

Map facts: [Fear Mountain](db:maps/map-fear-mountain). Save in slot 1.

::::threats
- **The valley group** hunts you from turn 1: four Knights, three Snipers, two Paladins.
- **The summit group** waits: a Sniper and two Barons until turn 4, two stronger Barons until turn 7. Later they walk down the **northern** path, to your left side.
- **Marla** sits in a walled room in the northeast on a healing tile. Its door is in the south. She calls Witches nearly every turn. A new Witch acts one turn later. Marla herself walks out if someone is in reach.
:::variant{when="!mod:lunatic"}
- Knights do 25 minus Defence, Barons up to 28. Snipers do 17 or 18. Marla's Aura does 29 minus **Resistance**, but she has only 33 HP and 8 Defence.
:::
:::variant{when="mod:lunatic"}
- **Both Paladins carry a Ridersbane:** 38 minus Defence against your riders. Keep every horse in the second row.
- Knights do 40, Snipers 27 or 28. **Two Snipers shoot magic**, which goes against Resistance.
- Two Barons throw **Gradivus**: 51 minus Defence from one or two tiles.
- Marla has 46 HP, 13 Defence and 37 Resistance. Only weapons hurt her.
:::
::::

::::plan
1. **Turn 1:** Lukas and Forsyth close the neck side by side. Archers stand behind them, mages in the third row.
2. Kill what arrives in this order: **Paladins, Snipers, Knights.**
3. **Knights** are for the mages. Python and Tobin answer the Snipers.
4. **Around turn 6** move Forsyth and two mages to the **left**, to the foot of the northern path. The Barons come down there. Magic kills them, and they can't climb the rock.
:::variant{when="!mod:lunatic"}
5. The two stronger Barons have 20 Defence but only 7 Resistance. Mages from two tiles finish them.
:::
:::variant{when="mod:lunatic"}
5. **Gradivus Barons:** 35 Defence, 17 Resistance. Mages stay **three tiles** away: they reach only two. Luthier's [Sagittae](db:magic/spell-sagittae) does about 14, Thunder next to nothing. The unit closest to them needs full HP and **11 Speed after its shield's weight**. Slower ones are struck twice for 51 minus Defence. Delthea casts from two tiles only when that kills.
:::
6. **Climb with everybody together.** Kill the called Witches with bows and swords on the way.
7. **Marla:** shoot her over the wall, or put one unit with full HP and good Resistance in her reach. She comes out of the room, and in the open every weapon reaches her. Kill her in that turn.
:::variant{when="mod:lunatic"}
   Only **Gray as a Dread Fighter** at full HP should be the bait. She does 39 minus Resistance, twice to anyone with less than 18 attack speed, and he takes half. About one cast in seven is critical, for triple damage, so he needs 18 attack speed or more to be safe.
:::
::::

**Fallback:** step back west through the neck and heal. After a **Retreat** the called Witches are gone, and only the real enemies left alive are still there.
:::variant{when="mod:lunatic"}
**A wall falls in one turn?** Then its Defence is under 25. Train on [Lords of the Grave](step:035-levels-2-level-on-lords-of-the-grave-with-alm) and come back.
:::

:::variant{when="!mod:lunatic"}
A safe battle takes about 14 turns. Add this battle's turns to your count.
:::

Done when: the mountain is clear and the **Soma** is in the convoy. Alm eats it after his class change. Save in slot 1.
:::::
