---
id: 023-forest-village
title: "Forest Crossroads and Forest Village"
spoilerTitle: "Forest Crossroads and Forest Village"
summary: "Three dangerous riders, then a village with a smithy."
est: 75m
deathRisk: high
---

Only three enemies stand at the Crossroads, but they are the strongest you have met. Behind them lies the first smithy on Alm's side.

::area[Forest Crossroads]{ends="the last enemy falls"}

:::::step{#023-forest-village-clear-forest-crossroads at="Forest Crossroads, north of Zofia Forest" kind=story priority=required est=45m learn="hb:04-zero-loss#before-you-end-a-turn,hb:02-basics#terrain" risk="The leader rides eight tiles and goes for Alm. He strikes slower units twice and can kill Alm in one fight"}
### Clear Forest Crossroads
**Goal:** defeat all three enemies. You lose if Alm falls.

- **The start is split in three.** Alm's group stands in the **south**, three units on the **northern edge**, two on the **east side**. Open the unit list: [Clair](db:units/unit-clair) goes in the **middle** of the northern three, with a fighter or archer on each side of her. Clive, both Knights and one healer start with Alm. The other healer and the mages may take the east side.
- **Places:** Alm and ten more. Bring both Knights, Clive with the [Ridersbane](db:items/item-ridersbane), every mage and both healers.
- **You have four quiet turns, but only out of their reach.** The northern three, the two in the east and the one standing alone northeast of Alm **start inside it**. Move all of them out on turn 1, or the three charge at once.
:::variant{when="!mod:lunatic"}
- **Drops:** the leader has a [Blessed Ring](db:items/item-blessed-ring), Fernand a Honey. Both leave when beaten and you still get the items. **Faye** wears the ring.
- Lukas wears the [Dracoshield](db:items/item-dracoshield) if you own it.
:::
:::variant{when="mod:lunatic"}
- **Drop:** the leader has an [Angel Ring](db:items/item-angel-ring).
- Lukas and Forsyth wear your two best shields. Everybody should be in the second class by now.
:::

Map facts: [Forest Crossroads](db:maps/map-forest-crossroads). Save in slot 1.

::::threats
- **Berkut**, a Paladin, heads for **Alm**.
- **Fernand** heads for **Clive**.
- **A Paladin** beside them picks the weakest unit in reach.
- They wake up together: on turn 5, or at once if any of the three can reach somebody. Paladins move 8 tiles.
:::variant{when="!mod:lunatic"}
- Berkut (39 HP) does 17 minus Defence, twice against anyone with less than 12 Speed. The other two do 13 minus Defence.
:::
:::variant{when="mod:lunatic"}
- Berkut (52 HP) does 28 minus Defence, twice against nearly everybody. Without 14 Defence that kills. Fernand does 27, the Paladin 31, and both strike slow units twice too.
:::
::::

::::plan
1. **Turn 1, north:** the left unit walks three tiles or more to the left along the edge, the right one goes beyond the tree on its right. Clair flies four tiles or more to the left.
2. **Turn 1, east and southeast:** the two in the east walk four tiles south, the one northeast of Alm walks two. Press **A** on each rider: nobody may stand in his reach.
3. **Turns 2 and 3:** the eastern two join Alm. In the north only Clair can get past the riders. The other two wait in their corners and strike from behind later.
4. **Turn 4:** look for the single forest a few tiles north of your group, in the middle column of the map. Lukas stands in it. Trees make a rider miss about half the time.
5. Alm stands far behind, where none of the three can reach him: more than nine tiles away. Clive waits behind Lukas.
6. **As soon as you end turn 4** they charge, because Lukas is in reach. Expect them on him.
:::variant{when="!mod:lunatic"}
7. **Your turn:** Clive hits Berkut with the Ridersbane, the mages follow. He has only 5 Resistance. Then kill the other two.
8. If Lukas is weak, use Forsyth. Fernand does next to nothing to a Knight.
:::
:::variant{when="mod:lunatic"}
7. Add the three attacks up before you end turn 4: each may strike twice. If Lukas alone can't survive all of them, let Forsyth stand beside him in the southwest corner, with the rest behind the two.
8. **Your turn:** kill Fernand and the Paladin first, with arrows, magic and Clive. That leaves one attacker.
9. **Berkut:** magic only. He has 24 Defence but 14 Resistance. Heal the front man every turn. Alm doesn't join in.
10. If it isn't enough, choose **Retreat** from turn 3 on. Take Alm's army through the extra map [Band of Bandages](db:maps/map-band-of-bandages) once or twice, then come back.
:::
::::

:::variant{when="!mod:lunatic"}
A safe battle takes about 7 turns. Add this battle's turns to your count.
:::

Done when: all three are beaten and nobody fell. Save in slot 1.
:::::

::area[Forest Village]{ends="you leave for Desaix's Fortress"}

:::step{#023-forest-village-ask-luthier-to-join at="Forest Village, the square" kind=recruit priority=required est=6m missable="Must be in your army before the battle at the Sluice Gate" ifSkipped="A strong mage less, and somebody he knows is harder to win over"}
### Ask :spoiler[Luthier] to join
1. From the Crossroads, take the road **up** to Forest Village and go to the **square**.
2. Talk to the young mage, :spoiler[[Luthier](db:units/unit-luthier)], and say **yes**.
3. He joins as a Mage of level 7 with [Fire](db:magic/spell-fire) and [Excalibur](db:magic/spell-excalibur). Put him into the party at once.

He learns [Thunder](db:magic/spell-thunder) at level 10, which reaches three tiles, and becomes a Sage at level 12.

Done when: he is in Alm's army.
:::

::::step{#023-forest-village-collect-the-village-and-forge at="Forest Village, all rooms" kind=collect priority=required est=19m learn="hb:08-forging#what-to-forge,hb:08-forging#silver-and-gold,hb:05-two-armies#parcels"}
### Search the village and forge the Ridersbane
1. **Entrance:** Orange. **Square:** Drinking Water, Flour. **Smithy:** Drinking Water. **First house:** Orange.
2. **Second house:** **Memory Prism 9**.
3. **Smithy:** choose the forge and raise the **Ridersbane** by one step, for 50 silver marks. Against riders each point of its power counts three times.
4. **Keep 30 silver marks** if you can. Someone in Desaix's Fortress will ask for them. If you're short, 100 silver lie in the same room.
5. Swap bows: **Python** takes the Steel Bow, Tobin the Iron Bow. If silver is left, raise the Steel Bow by one step for 15. The **Rusted Shield** and **Rusted Sword** from the Southern Outpost cost 10 silver each to clean. The shield becomes a Steel Shield for **Forsyth**.
:::variant{when="mod:lunatic"}
6. **Keep all five Gold Marks** from the gifts. At the end of this act they turn the Ridersbane into a better lance and a Steel Bow into a Longbow. A second step now would be lost in the change.
:::

**The blue peddler in the square** carries one item to Celica, once. Send her a [Steel Lance](db:items/item-steel-lance): she needs five for a quest.
:::variant{when="!mod:lunatic"}
Use the one **Clive brought with him** when he joined. He fights with the Ridersbane now. The next one lies in Desaix's Fortress, and he takes that.
:::
:::variant{when="mod:lunatic"}
You own several: the leader in Southern Zofia and the Knight at Zofia Gate dropped one each, and Clive brought his own. Send one that nobody uses.
:::
Don't forge or sell a Steel Lance. The one in Zofia Castle's Great Hall was Celica's own, so it doesn't count here.

Done when: the prism is taken, the Ridersbane has its first step, and the Steel Lance is on its way.
::::

:::step{#023-forest-village-accept-goylenapped at="Forest Village, second house" kind=prep priority=required est=5m}
### Accept Goylenapped and get ready
1. In the **second house**, talk to the **older man** and accept **Goylenapped**. A girl is missing. She only appears in the Sylvan Shrine while you have this quest.
2. Read the new base conversation of :spoiler[Luthier].
3. Go **straight to Desaix's Fortress** afterwards: back to the Crossroads, then down. Riders keep coming out of the fortress until you take it.

Done when: Goylenapped is in your quest list and you have saved in slot 1.
:::
