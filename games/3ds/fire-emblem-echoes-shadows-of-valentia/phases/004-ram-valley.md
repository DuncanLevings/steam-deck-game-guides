---
id: 004-ram-valley
title: "Ram Valley"
spoilerTitle: "Ram Valley"
summary: "The first enemy who can fell a healthy unit in one round."
est: 45m
deathRisk: high
---

One long battle in the mountains. Most enemies are ordinary Brigands, but one of them is much faster than all of you.

::area[Ram Valley]{ends="the last enemy falls"}

:::step{#004-ram-valley-learn-the-first-combat-arts at="Any quiet turn of the battle" kind=unlock priority=required est=5m learn="hb:07-arts-and-magic#how-arts-are-learned,hb:07-arts-and-magic#arts-worth-having"}
### Learn the first combat arts
A **combat art** is a stronger attack that costs a little health. A unit learns it by fighting with the right item, one point for each fight.

1. Alm holds the [Iron Sword](db:items/item-iron-sword) since the shrine. After **ten fights** with it he learns [Wrath Strike](db:arts/art-wrath-strike).
2. When he has it, choose **Attack** and switch from the normal attack to the art. It costs 1 HP and does 5 more damage.
3. Using any art once earns the accolade **Combat Artist**.
4. Not learned by the end of this battle? Leave the sword with Alm and do it in the next one.

Done when: Alm has attacked with Wrath Strike once.
:::

:::::step{#004-ram-valley-clear-ram-valley at="The whole map" kind=story priority=required est=40m learn="hb:02-basics#magic-costs-hp" missable="The Mercenary's Leather Shield drops only when you beat him in this battle" risk="The Mercenary strikes everyone twice. Silque falls to one attack from him, and so does Kliff once he is hurt"}
### Clear Ram Valley
**Goal:** defeat everyone. For the first time you see a preparation screen: you choose who fights, where they start and what they hold.

- **Take:** Alm, Lukas, Gray, Tobin, Kliff, Faye, Silque. That is everyone.
- You start in the **southwest**. The road runs **east**, then turns **north**. Mountains lie north of you.
- Put Kliff, Faye and Silque on the **right-hand** start tiles, away from those mountains.
- Alm holds the Iron Sword, the others food. Save first.
- The **Mercenary** in the far **northwest** drops the [Leather Shield](db:items/item-leather-shield).

Map facts: [Ram Valley](db:maps/map-ram-valley).

::::threats
- Everyone hunts you from turn 1. The Brigands and two Archers come along the road from the northeast.
- The **Mercenary** crosses the mountains and reaches you around turn 4 or 5, from the north. Mountains also make him hard to hit with weapons. Magic doesn't care.
:::variant{when="!mod:lunatic"}
- He does 5 a hit to Alm or Lukas, 6 to Kliff and 10 to Silque, always twice. Silque dies.
- Swords and axes do 1 to 3 to him. His Resistance is 1.
:::
:::variant{when="mod:lunatic"}
- He does about 6 a hit to Alm or Lukas, 7 to Kliff and 11 to Silque, always twice. Silque dies.
- His Defence is 11 with the shield and his Resistance 7, with 37 HP. Alm's Wrath Strike does about 7 a hit, everything else 4 or less.
- There are nine Brigands, one more than the road can hold back at once.
:::
::::

::::plan
1. **Turns 1 to 3:** Alm, Lukas and Gray go past the others and close the road two tiles **east** of the start tiles, where it is three tiles wide. Tobin shoots over them. Healers and Kliff stand right behind.
2. Kill the first Brigands and the first Archer as they come. Heal the front every turn.
3. **Turn 4:** look where the Mercenary is. Place **Lukas or Alm**, at full health, so that he can reach **only that one**. Everybody else stands at least six tiles from him.
:::variant{when="!mod:lunatic"}
4. **Your next turn:** Kliff's Fire does about 10, Faye's and Silque's [Nosferatu](db:magic/spell-nosferatu) about 7 each. It hits only six times in ten. Two rounds are enough.
5. If the spells miss, heal the one in front or swap Alm and Lukas. Don't follow him into the mountains.
:::
:::variant{when="mod:lunatic"}
4. **Your next turns:** Alm's Wrath Strike does the most, then Kliff's Fire. Tobin shoots from two or three tiles away, where the Mercenary can't strike back. Everyone else adds what they can.
5. This takes five turns or more. Swap Alm and Lukas whenever one is below **25 HP**: he has a critical chance near one in ten, and one critical plus a normal hit does 24. Keep both healers on them. If the eastern wave isn't beaten when he arrives, step back to the west edge so that fewer can reach you.
:::
6. **Then the rest:** a second wave and their leader, a stronger Brigand. Give the leader's last hit to **Silque** if she can take it safely. She learns [Warp](db:magic/spell-warp) at level 7.
7. **If it goes wrong:** from turn 3 you can Retreat. The enemies you beat stay beaten, and you come back at full health.
::::

:::variant{when="!mod:lunatic"}
Add this battle's turns to your count. Safe target: 8 turns.
:::

Done when: everyone is beaten and you hold the Leather Shield. Give it to **Lukas**. Save in slot 1.
:::::
