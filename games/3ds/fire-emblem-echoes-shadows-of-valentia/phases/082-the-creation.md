---
id: 082-the-creation
title: "The Creation"
spoilerTitle: "The Creation"
summary: "The strongest enemy in the game. There is no retreat."
est: 90m
deathRisk: high
---

One battle is left between you and the end of the labyrinth. Once the last door opens you can neither leave nor retreat, so make every preparation before it.

::area[B10]{ends="the last enemy falls"}

::::::step{#082-the-creation-defeat-the-creation at="The last hall" kind=boss priority=required est=80m learn="hb:16-final-ten#finished-when" risk="No retreat and no evacuation once the battle starts. A loss costs the whole descent"}
### Defeat the Creation
**Goal:** defeat the big dragon in the **north**. The others don't have to fall. You lose if Alm or Celica falls.

**Before the last door**
1. Break the **three crates** where you land.
2. Eat until every face is fresh. Everybody needs **full HP**.
3. **Python** takes Parthia if he knows Trance Shot, and his Killer Bow goes in the convoy. If not, he takes the Killer Bow with the most stars. **Alm** takes the other one.
::::variant{when="mod:lunatic"}
   **Different here:** **Python and Leon** hold the two Killer Bows with the most stars, and Parthia stays in the convoy. Faye stands beside neither of them, but nine tiles from the boss.
::::
4. **Not sure?** Choose **Evacuate** now. The chests are yours, and you can save outside and come back stronger.

Map facts: [the last hall](db:maps/map-the-creation).

:::::threats
::::variant{when="!mod:lunatic"}
- **The Creation:** 185 HP, Defence 17, Resistance 15. It takes **half damage** from everything and heals 5 HP a turn. It walks two tiles.
- **Its breath** reaches **five tiles** and takes exactly **36 HP**. It strikes back at everyone who attacks from inside that reach.
- With three or more of you in reach it may use **spikes** instead: 10 to 30 damage to all of them. They never kill, but leave 1 HP.
- It **stands still** until somebody enters its reach.
- **Its weakness:** it counts as a flier, though no icon says so. Bows do triple might.
- **Six guards** start in pairs along the west and east sides. They have 60 to 87 HP and hunt you from turn 1. The **Cantor** in the northwest only summons.
::::
::::variant{when="mod:lunatic"}
- **The Creation:** 250 HP and **50 in every stat**. It takes **half damage** from everything and heals 5 HP a turn.
- **Its breath** reaches **five tiles** and takes **64 HP**. Nobody has that much, and no shield or class halves it. It strikes back at everyone who attacks from inside that reach.
- It comes **from turn 1**, two tiles a turn. Its danger zone is therefore **seven tiles**.
- **Its weakness:** it counts as a flier, though no icon says so. Bows do triple might. Magic barely scratches it.
- **Six guards** start in pairs along the west and east sides and hunt you at once. They have 80 to 120 HP and 42 to 52 Attack. The **Cantor** in the northwest only summons.
::::
- **More guards arrive without end:** two a turn while six or fewer are left, one with seven, none with eight. Summoned creatures don't count.
- They appear on the **white circles** along the sides. A unit of yours on a circle stops that arrival.
- **Turns 5, 10, 15:** another dragon may appear on the boss's first tile, once the boss has left it.
- Tiles of the red sign on the floor take 20 off your chance to dodge.
:::::

:::::plan
::::variant{when="!mod:lunatic"}
1. **The first turns:** stay together in the south, far from the boss. Let the guards come. Lukas, Gray and Saber take them, Celica and Delthea kill, Silque heals.
2. Kill the **Cantor** as soon as Python has a line to him.
3. Don't try to clear the hall. Two new guards come for every pair you kill. The others only keep them off your archer.
4. **Shoot from far away:** Python takes [Parthia](db:items/item-parthia) and uses [Trance Shot](db:arts/art-trance-shot) from **eight or nine tiles**. The boss neither moves nor answers. Each shot does about 30, a critical hit three times that, and it heals 5. Eight shots are enough even without a critical.
5. **Nobody else comes within seven tiles**, or the boss starts to walk. Silque heals the 8 HP each shot costs.
6. **The last blow:** when the forecasts of one turn add up to more than the HP it has left, you can end it at once:
   - **Python** uses [Hunter's Volley](db:arts/art-hunters-volley) with the Killer Bow from exactly **six tiles**. He swaps bows beside Alm or Celica first. No answer reaches him there. About 27 for each of two arrows, and most are critical.
   - Only then the others, each with 37 HP or more **after** the cost of an art. Count on no critical hit.

**Python can't use Trance Shot?** Then he shoots Hunter's Volley from six tiles, **alone** and at full HP. He survives one breath, also after the 8 HP for the art. Next turn Silque steps behind him and heals him. He shoots again only if he has 45 HP or more, otherwise he walks away. Two or three volleys usually finish it.

**When it goes wrong:** somebody attacked from inside the reach and the boss still lives. That unit has lost 36 HP and can't walk away any more. Silque, with 45 HP or more, steps beside it and sends it out of reach with [Warp](db:magic/spell-warp). She survives one breath herself. Or heal it above 36 HP before you end the turn.
::::
::::variant{when="mod:lunatic"}
1. **Every turn, before you end it:** count from the boss. Nobody stands within **seven tiles**, ever.
2. **Turns 1 to 3:** hold the south. Kill the guards that come: the Priestess and the Sage with swords, the Guardian with magic, the Deimos with [Seraphim](db:magic/spell-seraphim) or swords. Some drop strong weapons. The best is a **Trebuchet** from a Bow Knight, which may arrive later: it reaches **eight tiles** in Python's hands, outside the danger zone without any Rescue. After four fights with it he learns [Hailstorm](db:arts/art-hailstorm), five arrows from **nine tiles**. It costs 10 HP.
3. **Walk away from the boss** along the wall, always round the side with fewer guards. It is slow.
4. **Shoot and pull back:**
   - **Python** steps to exactly **six tiles** and uses [Hunter's Volley](db:arts/art-hunters-volley). No answer reaches him.
   - **Faye** stands nine tiles or more away and pulls him back with [Rescue](db:magic/spell-rescue).
   - **Leon** does the same if a second unit knows Rescue, for example **Shade** (Saint level 10).
   - With Parthia, [Trance Shot](db:arts/art-trance-shot) from eight tiles or more needs no Rescue, but does less.
5. One volley does only **about 16** without a critical hit, with three stars on the bow. But about half the arrows are critical, so it comes to 30 on average, and the boss heals 5 a turn. Expect about nine turns of shooting, five with two archers. Trance Shot does about 12 and takes far longer.
6. **Only the archers fight the boss.** Everybody else keeps the guards off them. An attack from inside its reach costs the attacker, even near the end.

**When it goes wrong:** the guards pin you while the boss comes near. Then send the archers past it to the far side, out of its seven tiles, and clear the guards there first. If the volleys do too little, the next trip needs more stars on both Killer Bows and archers at their Attack limit.
::::
:::::

**Reward:** the accolade **Thrum of Despair** and a [Rusted Ring](db:items/item-rusted-ring).

Done when: the Creation has fallen and nobody is lost.
::::::

::area[After the battle]{ends="you have saved at Furia Harbor"}

::::step{#082-the-creation-pick-up-the-last-memory-prism at="The last hall, then Furia Harbor" kind=collect priority=required est=10m missable="Leaving without the prism means the whole labyrinth again"}
### Pick up the last Memory Prism
1. Before you leave, walk to the shining [Memory Prism](db:items/item-memory-prism) on the floor of the hall. It's number **10**.
2. Take the transporter, or **Evacuate**.
3. **Save** at once, in slot 1, and copy it to slot 2.
4. At the **smithy** in Furia Harbor, clean two things:
   - the **Rusted Ring** for 50 silver. It becomes the [Demon Ring](db:items/item-demon-ring): 5 more Attack and Skill, 5 less Defence and Resistance.
   - the **Rusted Shield** from B9 for 1 gold. It becomes a [Dracoshield](db:items/item-dracoshield).
5. Any rusted sword, lance or bow you found? The smith shows what's inside. **Astra**, **Luna** and **Sol** cost 1 gold each: clean and keep them.

:::variant{when="mod:lunatic"}
The boss also leaves a shield, [The End](db:items/item-the-end): 5 Defence and 5 Resistance.
:::

You can fight the Creation again on any later trip. The ring and the prism come only once.

Done when: the prism and the Demon Ring are yours and the game is saved outside.
::::
