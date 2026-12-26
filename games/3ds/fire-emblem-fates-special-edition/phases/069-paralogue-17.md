---
id: 069-paralogue-17
title: "Paralogue 17: Ignatius"
spoilerTitle: "Paralogue 17"
summary: "A child joins the army."
est: 60m
deathRisk: high
repeat: [conquest, revelation]
---

Benny's son holds a village alone, on the far side of the map from you. Enemies march on it from turn 1, so two fliers have to be there by turn 3.

::area[Paralogue 17, preparations]{ends="the battle starts"}

::::step{#069-paralogue-17-marry at="My Castle, before you open the map" kind=prep priority=required est=8m learn="hb:11-children#what-a-child-inherits" missable="What Ignatius inherits is fixed when the map starts"}
### Check the marriage and what Ignatius inherits
The map is on the world map once **Benny** is at **S**.

1. Watch every waiting support talk. Benny's list must show **S**.
:::variant{when="pass:conquest"}
2. **Beruka** is the mother. Put **Strength +2** in her **slot 5**.
:::
:::variant{when="pass:revelation"}
2. **Selena** is the mother. Put **Good Fortune** in her **slot 5**.
:::
3. **Benny:** Ignatius already knows Defense +2 and Natural Cover. If Benny has **Wary Fighter**, put it in slot 5. Otherwise his slots don't matter.

**Twelve units.** Corrin and Benny must come. Front unit first:

:::variant{when="pass:conquest"}
- Beruka + Benny, Camilla + Keaton, Leo + Charlotte, Selena + Laslow, Corrin, Kaze, Azura, Elise.
- Closest to their deadline: **Camilla + Keaton**. They need S before Paralogue 18, so give them six fights here.
:::
:::variant{when="pass:revelation"}
- Hinoka + Benny, Camilla + Keaton, Ryoma + Kagero, Xander + Effie, Corrin + Jakob, Selena, Azura.
- **Benny** rides with Hinoka only for the trip.
- **Odin + Nyx** aren't at S yet? Bring them for Selena and Kagero. They need S before Paralogue 20. If this map isn't enough either, play Paralogue 18 before Paralogue 20.
:::

**Starting places.** In the lowest row of your camp, the tile furthest **right** goes to the flier who carries Benny:
:::variant{when="pass:conquest"}
**Beruka**.
:::
:::variant{when="pass:revelation"}
**Hinoka**.
:::
**Azura** stands on the tile left of that flier. Camilla and Benny stand just behind them.

A **Resistance** tonic for Benny, one for Camilla. Save in slot 1.

Done when: Benny shows S, the skills and places are set and the game is saved.
::::

::area[Paralogue 17, the battle]{ends="the last enemy falls"}

:::::step{#069-paralogue-17-ignatius at="Turns 1 to 3" kind=recruit priority=required est=10m learn="hb:07-stances#guard-stance" missable="Ignatius is lost for good if he falls. The village then lies open, and the battle is lost if an enemy takes it" risk="Two Ninjas and four Diviners go straight for him. They reach him around turn 3, and he has little Resistance"}
### Reach Ignatius by turn 3
[Ignatius](db:units/unit-ignatius) stands in green **on the village tile**, in the east, a little below the middle. You start in the far **northwest**. Only **Benny** can talk to him.

:::variant{when="mod:abyssal-bloodline"}
He also carries a [Guard Naginata](db:items/item-guard-naginata): 5 more Defence and Resistance while he holds it. Equip it as soon as he is yours.
:::

::::plan
1. **Turn 1:** Benny pairs up **behind** the flier. The flier moves five tiles **right**, Azura follows and sings. The flier goes on, to the **right and a little down**, over the high peaks, and stops about 13 tiles from its start.
2. Camilla flies the same way, eight tiles a turn. She arrives on **turn 4**.
3. **Turn 2:** on to the **east edge**, about seven rows above the village. Go no lower: two healers in the middle of the map cast **Freeze** up to seven tiles.
4. **Turn 3:** down the east edge to the tile **right of the village**. **Switch**, then **Talk** with Benny.
5. **The village tile is never empty** at the end of a turn. On turn 3 Ignatius stays there and drinks his Vulnerary if he's hurt. From **turn 4** he may step off and pair up behind Benny, but only if **Camilla** lands on the tile in the same turn.
6. Camilla kills the **Diviners** first. They have little Defence, she has plenty of Resistance. Then the two Ninjas.
7. Hold the village with these two pairs until the others arrive.

If Ignatius falls before turn 3, reset.
::::

Done when: Ignatius is blue and one of your units stands on the village.
:::::

::::step{#069-paralogue-17-items at="With the leader's fall" kind=collect priority=recommended est=2m missable="Only the leader carries it" ifSkipped="A spare class change less"}
### Take the Friendship Seal
The **leader**, a rider in the **southwest**, drops a [Friendship Seal](db:items/item-friendship-seal). It's the only item here. The drop goes to whoever beats him. No plan needs it, so keep it in reserve.

Done when: the seal is in your bags or the convoy.
::::

:::::step{#069-paralogue-17-clear at="The whole map" kind=boss priority=required est=40m learn="hb:05-lunatic#luring,hb:05-lunatic#enemy-orders" risk="Six riders and three Fighters come for your camp while your fliers are away"}
### Clear Paralogue 17
**Goal:** defeat every enemy. You **lose** if an enemy takes the village, or if Corrin falls. Nobody arrives later. Map facts: [Paralogue 17](db:maps/map-paralogue-17).

- Your camp is in the **northwest corner**. The village is in the **east**, a little below the middle.
- High peaks fill the northeast. Only fliers cross them.

::::threats
- **At the village:** two Ninjas from the southwest and four Diviners from the south edge, all from turn 1.
- **At your camp:** six Cavaliers from turn 1, three from the west edge and three from the south. They arrive around turn 3. Three **Fighters** just south of you set out on turn 2.
- **The middle** waits until you come into reach: two Mercenaries, three Diviners, three Cavaliers, one with a **Beast Killer**, and two Ninjas.
- **Two healers** in the middle cast **Freeze** up to seven tiles: the target can't move for a turn. They never leave their tiles.
- **The leader** in the southwest has four Diviners around him. **Aegis** can halve hits from bows, tomes and shuriken.
:::variant{when="pass:conquest"}
- The Diviners have about 15 Magic plus their scrolls, the Cavaliers 17 Strength. The leader has about 37 HP and 19 Defence.
:::
:::variant{when="pass:revelation"}
- They are level 20 by now. The Diviners have 17 Magic plus their scrolls, the Cavaliers 18 Strength. The leader is a **Paladin** with 40 HP, 22 Defence and 18 Speed.
:::
:::variant{when="mod:abyssal-bloodline"}
- The leader can't be weakened or held by staves.
:::
::::

::::plan
1. **Turns 1 to 3:** the two fliers go to [Ignatius](step:069-paralogue-17-ignatius). Everyone else stays in the camp, Azura back among them by turn 2.
2. **Meet the three Fighters** on turns 2 and 3. Swords beat axes. Magic is good too.
3. **The six riders** come next. Lances break on axes. One sturdy pair in front, the others hit from the side:
:::variant{when="pass:conquest"}
   - **Corrin** in front as a dragon, Charlotte with her axe. Selena takes the Fighters.
:::
:::variant{when="pass:revelation"}
   - **Xander** in front, with a lance and not his sword. Ryoma takes the Fighters.
:::
4. **Then the middle,** from the north. Step to the edge of one group's reach, let it come, kill it, repeat. Your units with high Resistance go first, because of the Diviners.
5. Kill the two healers as soon as you can reach them. A frozen unit gets one ally on each side.
6. Kill the Cavalier with the Beast Killer before a rider or a pegasus comes near.
7. The village group stays where it is until the middle is empty. Someone always stands on the tile.
8. **The leader last.** Draw out his Diviners from two tiles away, then hit him with axes or swords from beside him.
::::

Done when: every enemy is beaten, Ignatius is alive and nobody fell. Save in slot 1.
:::::
