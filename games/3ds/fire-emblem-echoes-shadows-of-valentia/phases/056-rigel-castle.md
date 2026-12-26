---
id: 056-rigel-castle
title: "Rigel Castle"
spoilerTitle: "Rigel Castle"
summary: "One commander, and the battle ends with him. Then don't rush through the giant door."
est: 90m
deathRisk: high
---

This battle isn't about beating everybody. It ends the moment the commander falls. Everything you want from the others has to happen before that.

::area[The battle for the castle]{ends="the commander has fallen"}

:::::step{#056-rigel-castle-win-at-rigel-castle at="The gate in the south, the courtyard, the throne floor in the north" kind=boss priority=required est=70m learn="hb:04-zero-loss#enemy-orders,hb:08-forging#what-to-forge" missable="The chest with the Royal Sword in Desaix's Fortress is gone for good after this win" risk="Around turn 8 or 9 the whole castle attacks at once"}
### Win at Rigel Castle
**Before you go: does Alm have the Royal Sword?** If not, fetch it from the war room of Desaix's Fortress now.

**Goal:** defeat **Rudolf**. You lose if Alm falls. Up to sixteen units.

- **The map:** you start in the **south**. The way in is **two tiles wide**, between moats. Behind it lies a snowy courtyard, and stairs lead up to the throne floor in the north. Archers stand on the walls at both sides.
- **Who:** Alm, Lukas, Forsyth, Mathilda, Zeke, Clive, Delthea, Luthier, Gray, Python, Tobin, Silque, Faye, Tatiana.
- **Three Arcanists each drop Mana Herbs.** Kill them before Rudolf if you want the herbs.
:::variant{when="!mod:lunatic"}
- **Gear:** **Ridersbane +3** on Zeke or Mathilda, Mage Ring on Delthea, Royal Sword on Alm.
- **Drop:** [Angel Ring](db:items/item-angel-ring) from Rudolf.
:::
:::variant{when="mod:lunatic"}
- **Gear:** the **Rhomphaias +3** on your best lance users, who know [Knightkneeler](db:arts/art-knightkneeler). The [Longbow](db:items/item-longbow) on Python. Mage Ring on Delthea.
- Rudolf drops nothing.
:::

Map facts: [Rigel Castle](db:maps/map-rigel-castle). Save in slot 1.

::::threats
- **Four Gold Knights, four Barons, eight Bow Knights, three Arcanists.** A Gold Knight in the western courtyard starts on turn 5. The rest waits, then **everyone comes around turn 8 or 9**, Rudolf too.
:::variant{when="!mod:lunatic"}
- **Rudolf:** 52 HP, 25 Defence, 16 Resistance, 24 Speed. He heals 5 HP a turn and hits everyone else twice for 15 to 20. **He never strikes Alm,** not even when Alm attacks him.
:::
:::variant{when="mod:lunatic"}
- **Rudolf:** 64 HP, 44 Defence, 42 Resistance, 35 attack speed. He does **62 minus Defence, twice**, with about half his hits as criticals, and **more criticals below half HP**. He takes only half from bows.
- **He strikes Alm too.** Nothing holds him back here. He attacks whoever comes within about ten tiles.
- Gold Knights throw spears for 54 from two tiles. Bow Knights shoot **seven** tiles far. Barons do 60.
:::
::::

::::plan
1. **Turns 1 to 7: hold the gate.** Lukas and Forsyth fill the two tiles. Mages and archers stand behind them, **south** of what the wall archers reach.
:::variant{when="!mod:lunatic"}
2. The first Gold Knight comes alone. Use the turns after him to heal and to pull one or two more from the courtyard.
3. **When all come,** stay at the gate. Magic for Barons, Ridersbanes for riders, Python and Tobin for the Bow Knights. Two enemies at a time can reach your walls.
:::
:::variant{when="mod:lunatic"}
2. **The first Gold Knight** comes alone, from turn 5. He strikes twice for 54 minus Defence, and about one blow in three is critical: even a wall with 31 Defence falls every second time. So nobody ends turn 4 or later within **eleven tiles** of him. He stops in the open. Python holds him with Encloser from five or six tiles, the others wound him from **three tiles** or more, and a lance strikes only when it kills. Heal before you pull the next one.
3. **Retreat on turn 7,** before anyone acts. From turn 8 Rudolf comes with the others, and he kills a wall in one attack. Your kills stay. Come back and repeat until he is alone.
:::
4. Kill the **Arcanists** when they step up.
:::variant{when="!mod:lunatic"}
5. **Rudolf:** Alm stands nearest to him, everybody else behind Alm and out of his reach.
6. **One turn is enough:** Alm's [Double Lion](db:arts/art-double-lion) about 14, Delthea's Aura 18 from two tiles, Zeke's Ridersbane +3 24. That makes 56 against 52. **Alm and Delthea first,** the lance strikes last and kills.
7. **Or the slow way:** when all others are dead, Alm fights him alone, about five turns. He is in no danger from Rudolf.
:::
:::variant{when="mod:lunatic"}
5. **Everybody else must be dead before Rudolf.** Keep all units, Alm above all, **eleven tiles** away from him until then. He came along with the others? **Retreat** at the start of your next turn: your kills stay.
6. **A lance that doesn't kill him costs you its user:** he answers twice for 62 minus Defence. So the lance comes **last**, once he has no more HP than one hit takes: 32 with 28 Attack, 34 with 30.
7. **First hold him.** He reaches only one tile. Python, then Tobin, shoot [Encloser](db:arts/art-encloser) with the Longbow from five or six tiles. It hits about three times in four. If it hits, he can't move for a turn, and nobody two tiles away is in danger. Repeat it **every turn** before anything else. Whoever has shot can't walk away any more, so **Faye waits twelve tiles from him** with [Rescue](db:magic/spell-rescue).
8. **Then wear him down from two tiles or more,** over several turns: [Ragnarok](db:magic/spell-ragnarok) with 28 Attack does 6, with 32 it does 10, Alm's [Scendscale](db:arts/art-scendscale) with 29 Attack 5. He doesn't heal.
9. **He has 32 HP or less?** [Knightkneeler](db:arts/art-knightkneeler) with the Rhomphaia +3 ends it. A second lance user stands ready for a miss.
10. **Python missed?** Then choose: Faye pulls him back, everybody else stays out of reach, and you try again next turn. That is the safe way. If Tobin shoots too and also misses, about one time in twenty, one of the two archers stays in reach and usually dies. In that case soft reset.
:::
::::

**Fallback:** walk back through the gate and close it again. **Retreat** works from turn 3.
:::variant{when="mod:lunatic"}
**The forecast says 22 to 24 instead of 32?** Then wear him down further before the lance strikes. **Too slow even so?** Go back to [the lance training](step:055-levels-4-bring-three-lance-users-to-30-attack), and add two levels for each.
:::

:::variant{when="!mod:lunatic"}
A safe battle takes 12 to 15 turns. Add this battle's turns to your count.
:::

**Rewards:** the accolade **Armistice** for this win. By now your renown has also passed 1,300 (**Renowned Knight**) and, a little earlier or later, 13,148 (**Renowned General**). Both come by themselves.

Done when: the battle is won, nobody fell and **Armistice** is in the list of accolades. Save in slot 1.
:::::

::area[Inside Rigel Castle]{ends="Alm is back outside the castle"}

::::step{#056-rigel-castle-collect-the-castle at="The great hall, the throne room and the basement" kind=recruit priority=required est=20m learn="hb:05-two-armies#points-of-no-return" risk="The giant door in the basement shuts the world behind you until Act 6. Answer no for now"}
### Take Mycen along and empty the castle
1. **Great hall:** Steel Lance, Steel Sword and Steel Bow. Talk to **Massena**. He opens the way to the throne room.
2. **Throne room:** after a long scene [Mycen](db:units/unit-mycen) **joins by himself**. He is a Gold Knight with 44 HP and 22 Attack. **Act 5 begins.**
3. Give him one of the steel weapons or a spare Silver Lance.
4. Go down to the **basement**, to the **giant door**. Pick up **Memory Prism 4** in front of it.
5. **Don't go through the door.** If the game asks, answer **no**. Walk back out to the world map.
6. **What the door closes:** all villages, smiths and shrines until Act 6. The next phase goes through the list.

Done when: Mycen is in the army, Memory Prism 4 is yours and Alm stands outside on the world map. Save in slot 1.
::::
