---
id: 008-revelation-chapter-7
title: "Revelation Chapter 7: Unspeakable World"
spoilerTitle: "Revelation Chapter 7"
summary: "A dark map of hidden rooms, with six chests on the way round."
est: 60m
deathRisk: high
repeat: [revelation]
---

A dark place made of rooms. Each room, with its enemies, only appears when somebody steps to its edge. So you decide when the next fight starts.

::area[Chapter 7, preparations]{ends="the battle starts"}

:::step{#008-revelation-chapter-7-prepare at="Castle and preparations" kind=prep priority=recommended est=4m learn="hb:18-revelation-team#early-middle-late,hb:10-supports#couples-in-revelation"}
### Prepare Corrin, Jakob and Azura
There are four places, and you have three units.

1. Watch the support talk between Corrin and Jakob if it's waiting. They want to marry early in this campaign.
2. **Corrin in front, Jakob behind her.** Azura walks alone.
3. Two Vulneraries for Corrin, one for each of the others. Jakob needs his staff.
4. Give Corrin the Yato **and** the Dragonstone.
5. Save in slot 1, and a copy in slot 2.

Done when: all three have something to heal with.
:::

::area[Chapter 7]{ends="Corrin seizes the fort"}

::::step{#008-revelation-chapter-7-items at="During the whole map" kind=collect priority=recommended est=8m missable="Seizing the fort ends the map. Open all six chests first" ifSkipped="A good sword, a Rescue rod and 5,000 gold less"}
### Empty six chests
Every chest needs a [Chest Key](db:items/item-chest-key). Enemies drop exactly six, and anyone can use them. Nobody steals here.

- **Southwest room**, three chests from north to south: [Armorslayer](db:items/item-armorslayer), [Mend](db:items/item-mend), [Rescue](db:items/item-rescue). Keys: its two **Archers** and its **Spear Fighter**.
- **Northwest room:** [Steel Sword](db:items/item-steel-sword). Key: a **Cavalier**.
- **North-centre room:** **5,000 gold**. Key: the **Knight**.
- **East room:** [Killing Edge](db:items/item-killing-edge). Key: the northern **Archer**.

:::variant{when="!mod:abyssal-bloodline"}
Four [Vulneraries](db:items/item-vulnerary) drop too: from the **Oni Savage** in the southwest, the **Ninja** in the north-centre, the **Fighter** in the east, and the **Samurai** beside the leader.
:::
:::variant{when="mod:abyssal-bloodline"}
One [Vulnerary](db:items/item-vulnerary) drops, from the **Samurai** beside the leader. Be done with all chests by about turn 18.
:::

**Mend** goes to Jakob. The swords are for Corrin once her sword rank allows them. Rescue is for a healer who joins soon.

Done when: all six chests are open.
::::

::::step{#008-revelation-chapter-7-gunter at="When his room appears" kind=recruit priority=required est=2m learn="hb:18-revelation-team#core-team"}
### Welcome Gunter
[Gunter](db:units/unit-gunter) comes back by himself, as a Great Knight at the level he had after Chapter 3.

:::variant{when="!mod:abyssal-bloodline"}
He stands in the **long corridor along the north edge** and joins as soon as you open it, coming from the northwest room.
:::
:::variant{when="mod:abyssal-bloodline"}
He stands in the **first room you open**, west of your start, and can act at once. Pull him back to you in the same turn: that room's enemies appear around him at the end of it.
:::

He's a wall. He can take hits and hold a doorway, but he builds no support here and won't stay for ever. Leave the kills to Corrin and Jakob, and give him nothing rare.

Done when: Gunter is one of your units.
::::

:::::step{#008-revelation-chapter-7-clear at="The whole map" kind=boss priority=required est=46m learn="hb:05-lunatic#luring,hb:07-stances#guard-stance" risk="Opening two rooms at once, or walking into a room instead of waiting in the corridor, brings up to five enemies onto one unit"}
### Clear Chapter 7
**Goal:** **Corrin** seizes the fort in the **northeast**. You lose if she falls.

- The way: from the southeast start **west** through three rooms along the south edge, then **north**, then **east**.
- Corridors that end nowhere throw you back to the start of the room. That costs a turn and nothing else.
- **One room at a time.** Everybody at full health before the next one opens.

:::variant{when="!mod:abyssal-bloodline"}
There's no turn limit.
:::
:::variant{when="mod:abyssal-bloodline"}
Seize by **turn 20**. Something dangerous comes after that.
:::

Map facts: [Chapter 7](db:maps/map-revelation-chapter-7).

::::threats
- Enemies stay in their room and strike only what they can reach in that turn.
- **Room by room:** first an Outlaw, a Fighter, a Cavalier. Then a Samurai, a Fighter, an Outlaw. **Southwest:** an Oni Savage, a Spear Fighter, two Archers. **Northwest:** a Knight, two Cavaliers. **North-centre:** a Ninja, a Cavalier, a Knight. **East:** two Archers, a Fighter, a Samurai, a Ninja. **Centre:** four more and no chest.
- **At the fort:** a Samurai, an Oni Savage (16 Strength), an Archer, and the leader. They're there from the start.
:::variant{when="!mod:abyssal-bloodline"}
- **A room's enemies attack in the same turn it appears.**
- Ninjas have 14 Speed, the Samurai 12. Slower units get hit twice.
- **The leader** is a Berserker with 35 HP, 19 Strength and only **2 Resistance**. He never moves and reaches one tile. Critical hits are more likely than usual.
:::
:::variant{when="mod:abyssal-bloodline"}
- **A room's enemies appear at the end of that turn and attack one turn later.** You always have a turn to strike first or step back.
- Ninjas have 16 Speed. Some of them, and the Outlaws, **walk through your units**, so a blocked doorway doesn't stop them.
- The Samurai in the **second room** has a **Wyrmslayer**. Corrin must not be the one he reaches, dragon or not.
- A Fighter and a Ninja appear in the northern corridor.
- **The leader** is a Mercenary with 32 HP, 14 Strength, 16 Speed and 4 Resistance. He throws his blade two tiles and hits harder when attacked.
- **End of turn 20:** a dragon with 40 HP and 20 Strength appears at your start and hunts you.
:::
::::

::::plan
1. **Turn 1:** the first room lies **west**. It appears when someone steps to the left end of the lit ground. That someone is Corrin with Jakob behind her, **Dragonstone** in hand. Azura stays three tiles back.
2. Let them come to the corridor. Only one can stand next to Corrin there. In your turn: Corrin strikes, Azura sings, Corrin strikes again, Jakob heals when needed.
3. Clear the room, heal, and walk to its **northwest** corner, then west and south. The turn-off **further north** there leads to the centre room. Skip it.
4. Second room: same way. Its exit is on the **west** side, not the short path north.
5. **Southwest room:** four enemies, two of them with bows. Kill the Archers as soon as they step near. Take the three chests, then leave **north**. The little path **east** in the middle is a dead end.
6. **Northwest room:** Corrin's dragon attack is magic and goes straight through the **Knight**. Take the chest and leave by the **northeast**.
7. **Northern corridor:** its west end and the short path south near its east end are dead ends. The path south in the **middle** opens the north-centre room.
8. **North-centre and east:** clear, take the gold, go east along the path and open the last room. Hold the path there: five enemies come, one at a time. The short path west in its southern half leads to the centre room, so leave it. After the Killing Edge walk **back** the way you came.
9. **The fort:** come from the northern corridor. Draw the Oni Savage and the others one by one to its east end.
:::variant{when="!mod:abyssal-bloodline"}
10. **The leader:** he can't answer from two tiles away, so Jakob may throw first. Then Corrin as a **dragon**, the song, Corrin again, with Gunter beside her. Kill him in one turn, since the fort heals him.
:::
:::variant{when="mod:abyssal-bloodline"}
10. **The Wyrmslayer Samurai in the second room:** Gunter takes his attack, then Corrin kills him.
11. **The leader:** he answers at both distances. Gunter in front of him first, then Corrin as a dragon, the song, Corrin again. If turn 16 begins and the east room is still closed, go to the fort without it.
:::
**Too many at once?** Step back into the corridor and let Azura and Jakob go behind Corrin. The enemies don't follow far.
::::

Done when: Corrin has seized the fort with everyone alive. Save in slot 1.
:::::
