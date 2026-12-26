---
id: 040-rigel-forest
title: "Rigel Forest"
spoilerTitle: "Rigel Forest"
summary: "Ten enemies, and all of them come to you at once."
est: 60m
deathRisk: high
---

A short, sharp battle. Six Witches can stand beside you after your first turn, so who you bring matters more than where you walk.

::area[Rigel Forest]{ends="the forest is quiet"}

:::::step{#040-rigel-forest-clear-rigel-forest at="The small fort at the start, east of the centre" kind=story priority=required est=59m learn="hb:04-zero-loss#witches-and-summoners,hb:02-basics#terrain" risk="All six Witches can pick the same person in the first enemy turn"}
### Win in Rigel Forest
**Goal:** defeat every enemy. You lose if Alm falls. You may bring fourteen, but **bring only people who can take magic**.

- **The map:** you start around a **small fort** east of the centre. Its tile heals. The rest is thick forest.
- **Drop:** [Pegasus Cheese](db:items/item-pegasus-cheese) from **Xaizor**, the leader, who comes from the northwest.
:::variant{when="!mod:lunatic"}
- **Who may come:** a Witch does 18 minus Resistance, two of the six do 19. Bring those who survive **three** casts. With 4 Resistance that means more than 44 HP, with 10 Resistance more than 26.
- Alm wears the [Coral Ring](db:items/item-coral-ring) here. It takes the place of his sword, so he stays in the middle and leaves the fighting to the others.
:::
:::variant{when="mod:lunatic"}
- **Who may come:** a Witch does up to 25 minus Resistance, some from three tiles. Bring those who survive **three** casts: 49 HP with 8 Resistance, 43 HP with 10. That counts for units with 17 attack speed or more. Slower ones are struck twice by each Witch. About one cast in ten is critical, for triple damage. Dread Fighters halve magic and are perfect.
- **Fight it in two visits.** First without the armoured walls, unless they pass this test. When all six Witches are dead, **Retreat** (from turn 3, before anyone acts): they stay dead. Then come back with Lukas and Forsyth, shields and full HP, for the swordsmen.
- A second drop: the **Silver Sword** from the northeastern Dread Fighter.
:::

Map facts: [Rigel Forest](db:maps/map-rigel-forest). Everyone at full HP. Save in slot 1.

::::threats
- **Six Witches.** They teleport anywhere from turn 1. High Resistance, low Defence.
:::variant{when="!mod:lunatic"}
- **Two Myrmidons, a Dread Fighter and Xaizor** arrive on turns 3 to 5. Xaizor has 41 HP and does 18 minus Defence, often twice.
:::
:::variant{when="mod:lunatic"}
- **Four Dread Fighters** arrive on turns 2 to 4. Two have 50 HP, 29 Defence and do 42 minus Defence, most people twice.
- **The third carries a Golden Sword:** 46 minus Defence, twice against everybody, and **about seven blows in ten are critical**, for triple damage. 51 HP, 31 Defence. He starts in the northwest near Xaizor, reaches eight tiles and **kills any wall in one attack**.
- **Xaizor:** 52 HP, 34 Defence, 35 Resistance, 42 Speed. He strikes everybody twice.
:::
- Dread Fighters take only **half from magic**. Bows and lances are the answer.
::::

::::plan
1. **Turn 1: don't go north.** Form a tight block around the fort, with no free tile inside it. Healers and the lowest HP stand in the middle.
2. **Turn 2:** kill at least **four Witches** with swords, lances, bows and Clair. Magic is wasted on them. Then heal whoever was hit.
3. **Turn 3:** the last Witches. Close the block again.
4. **The swordsmen:** your best Defence stands to the front. Leave **no free forest tile** next to it, or the enemy gets the cover.
5. Shoot each one the moment he has attacked: the archers you brought, then the lances. One enemy dies before you touch the next.
:::variant{when="!mod:lunatic"}
6. **Xaizor** strikes the front unit first. Your best Defence with the best shield holds him. Then everyone hits him in one turn.
:::
:::variant{when="mod:lunatic"}
6. **Never let the one with the Golden Sword attack.** From turn 2 end your turns with nobody within **eight tiles** of him. When he has come close, Python holds him with [Encloser](db:arts/art-encloser) from five or six tiles, and Faye stands ready to pull Python back with [Rescue](db:magic/spell-rescue) after a miss. Python can hold only one enemy a turn. Are Xaizor and this one both close at the start of your turn? **Retreat** and come back: your kills stay.
7. **Wound from two tiles, lance last.** All four answer twice, for 39 to 46 minus Defence, and hardly any lance user survives that. Bows, spells and Alm's long arts take at least 1 HP a hit. Then [Dragonhaze](db:arts/art-dragonhaze), only when the forecast **kills**. It adds the user's Speed: with the Rhomphaia +3, 20 Attack and 19 Speed it does 21 to Xaizor and 24 or more to the rest.
8. **Xaizor last and alone.** Python holds him with Encloser every turn, as at [the Border](step:039-border-win-at-the-border). In the open it hits about seven times in ten, in the forest less. After a miss Faye pulls Python out of his eight tiles. He can't heal, so take as many turns as you need.
:::
::::

**Fallback:** nobody has to be brave here. If a turn leaves two people under half HP, **Retreat** from turn 3 and come back for the rest.
:::variant{when="mod:lunatic"}
**Front unit falling in one turn?** Train on [Lords of the Grave](step:035-levels-2-level-on-lords-of-the-grave-with-alm) until Gray has 40 HP or more as a Dread Fighter and Mathilda knows Dragonhaze.
:::

:::variant{when="!mod:lunatic"}
A safe battle takes about 6 turns. Add this battle's turns to your count.
:::

Done when: all ten are beaten and the Pegasus Cheese is in the convoy. Alm eats it after his next class change. Save in slot 1.
:::::

:::step{#040-rigel-forest-turn-to-fear-mountain at="World map, north of Rigel Forest" kind=story priority=required est=1m risk="Rigel Plains must wait. A battle there now would cost you two allies for good"}
### Go to Fear Mountain, not to the plains
From Rigel Forest one road leads on to **Rigel Plains**, another up to **Fear Mountain**.

1. Take the road to **Fear Mountain**.
2. **Stay off Rigel Plains** until the abode behind the mountain is cleared. The route brings you back there.

Done when: Alm stands before Fear Mountain and Rigel Plains is still untouched.
:::
