---
id: "t14-eerie-lake"
title: "Eerie Lake"
spoilerTitle: "Trial Map 14"
summary: "Trial Map 14: check first whether you have any unit at all, then take the Factory by the lake."
est: 80m
---

You start with two HQs and no Factory. The map data gives you no unit either, so the first thing to find out is whether this map can be played at all.

::area[Trial Map 14: Eerie Lake]{ends="you leave the map"}

:::step{#t14-eerie-lake-prep kind=prep priority=required est=8m learn="hb:06-trial-maps#maps-without-a-day-limit,hb:01-basics#fog-of-war" at="Day 1, before any order" verify="The map record names no starting units, yet an unused file for this map holds a loaded Gunboat. To be confirmed while playing"}
### Check whether you have a Gunboat
**Win:** capture the enemy HQ, or destroy every enemy unit. **Lose:** your HQ is captured, or all your units are destroyed. **No day limit. Fog.**

1. On day 1, look at the **bottom edge** of the map, in the middle, below the narrow channel. A [Gunboat](db:units/unit-25) with an [Infantry](db:units/unit-1) aboard may be waiting there. **L** jumps to any unit you have.
2. If there's none, press **A** on each of your two HQs and see whether anything can be built.
3. **Nothing in either place?** Then you can never get a unit here. Leave through the battle menu and skip the rest of this phase.

If you can play:

- **You:** [Forsythe](db:cos/forsythe), whose zone reaches 5 tiles. Two HQs in the south.
- **Enemy:** [Brenner](db:cos/brenner), an HQ in the middle of the north edge, with a Factory 3 tiles to each side.
- Six Factories, 22 cities and two Com Towers are neutral.

Done when: you know whether you have a unit, or you've left the map.
:::

::::step{#t14-eerie-lake-open kind=story priority=recommended est=17m ifSkipped="You leave the map uncleared." at="Days 1 to 5, only if you have the Gunboat" verify="Rests on the starting Gunboat, which may not exist. To be confirmed while playing"}
### Sail up the channel and take the first Factory
This Infantry is your whole army. Quick Save every morning.

:::threats
- If the Infantry dies before a Factory is yours, start again.
- An enemy Tank needs 5 days to reach the lake's Factory. A second one won't be far behind.
:::

:::plan
1. Day 1: Gunboat 3 north, into the channel.
2. Day 2: Gunboat 3 north onto the beach. Drop the Infantry **north**.
3. Day 3: Infantry 1 north onto the neutral **Factory**, and capture. Day 4: finish it.
4. Day 5: about 11,000 funds are saved up. Build a second Infantry. The first one goes 1 north, 2 west onto the nearest city.
5. Then a [Tank](db:units/unit-7), and a Bike for the cities in the west.
:::

Done when: you own the Factory by the lake and have built your first unit there.
::::

::::step{#t14-eerie-lake-win kind=story priority=recommended est=45m learn="hb:04-commanders#every-commander-compared" ifSkipped="You leave the map uncleared." at="From day 6, only if you have the Gunboat"}
### Hold the lake Factory and capture the north HQ
Quick Save every morning.

:::threats
- Brenner starts just as poor as you, but owns two Factories from day 1.
- His power heals 3 HP across his whole army. Kill hurt units, don't leave them.
:::

:::plan
1. Hold the short road north of your Factory. Forsythe can also board at your HQs, but those are far behind. So board him here, on a [War Tank](db:units/unit-9) or Medium Tank from this Factory.
2. Take the four cities around the lake first, then the Factory and the cities on the west side.
3. A War Tank in the zone destroys Tanks, guns, Recons and foot soldiers in one hit. Medium Tanks take two, unless Forsythe's own tank hits one on a road.
4. When two waves are dead, drive round. From the lake Factory go north, then along the road to the **east** edge, up, and back west along the top road. That's 5 days for a Tank.
5. Stand a tank on each Factory beside the HQ, and capture the HQ with a Bike.

**If an enemy goes for your HQs:** an Infantry standing on each one is enough to prevent a capture.
:::

Done when: the enemy HQ is captured.
::::

:::step{#t14-eerie-lake-s-rank kind=achievement priority=recommended est=10m learn="hb:05-scoring#technique,hb:05-scoring#fixing-a-low-score" collects="s-rank-t14" ifSkipped="Trial Map 14 stays without an S rank. If the map gives you no unit, that can't be helped. No other map depends on it." at="On the results screen" verify="No S rank is known here, and going by the map data you may have no unit and no way to build one. To be confirmed while playing"}
### Earn the S rank on Trial Map 14
You need **300**. Speed is always 0 here, so you need **150 Power and 150 Technique**.

- **Technique:** 1.6 enemies for every unit you had, built or lost. The Gunboat and its Infantry count. Those two plus eight builds need **16** with no loss.
- **Power:** your attacks must average 150. Kill in one hit with the War Tank, and don't fire weak shots with the rest.
- Every living enemy counts when the HQ falls. If you're short, wait until Brenner has built more.

**No unit on this map?** Then you can't earn the rank on this map.

**Another way to try:** by the game's code, Hard and Normal share this place on the map screen, and the better score stays. The Normal map here is **Cat Island**. An S there should show here too. It's untested and this guide has no plan for it. To try, load the file holding **L**, and holding **R** to come back.

This map opens no other Trial Map.

Done when: the map shows an S rank, or you've found that it can't be played.
:::
