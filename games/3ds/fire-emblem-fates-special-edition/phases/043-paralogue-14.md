---
id: 043-paralogue-14
title: "Paralogue 14: Rhajat"
spoilerTitle: "Paralogue 14"
summary: "A child joins the army."
est: 60m
deathRisk: high
repeat: [birthright, revelation]
---

The enemies here never run out by themselves. One talk stops them for good, so everything is about bringing Hayato to his daughter.

::area[Paralogue 14, preparations]{ends="the battle starts"}

::::step{#043-paralogue-14-marry at="Castle, before you open the map" kind=prep priority=required est=8m learn="hb:11-children#what-a-child-inherits,hb:10-supports#how-points-work"}
### Check the marriage and what Rhajat inherits
1. In the castle, watch **every waiting support talk**. **Hayato** must be married: rank **S**. Without it this map doesn't open.
2. Save a copy in **slot 2**.
3. Rhajat gets one skill from each parent, the one in the **lowest filled slot** of their list. She already knows [Magic +2](db:skills/skill-magic-plus-2) and [Future Sight](db:skills/skill-future-sight), so put something else in slot 5 of both parents if they have it. She isn't needed in the final team, so don't delay for it.

:::variant{when="pass:birthright"}
**The mother is Orochi.** Neither parent may know a new skill yet. That's fine.

- **Takumi** gets the second [Master Seal](db:items/item-master-seal) from the Rod Shop (2,000 gold, if you don't own it yet) at about level 13 and becomes a [Sniper](db:classes/class-sniper).
- **Fourteen places:** Hayato, Orochi, Hinoka, Azama, Hinata + Setsuna, Kaden + Mozu, Takumi + Oboro, Corrin + Kaze, Azura, Sakura. Hinata + Setsuna finish their marriage here: six fights together. Kaden + Mozu need six as well.
- **Hinoka** will carry Hayato.
:::
:::variant{when="pass:revelation"}
**The mother is Hana.** Put [Duelist's Blow](db:skills/skill-duelists-blow) in her slot 5.

- **Fourteen places:** Hayato, Hana, Camilla + Keaton, Kaden + Orochi, Saizo + Mozu, Takumi + Rinkah, Corrin + Jakob, Azura, Sakura. Camilla, Kaden and Saizo need six fights with their partners.
- **Camilla** will carry Hayato for two turns.
:::

Done when: Hayato is married and Paralogue 14 can be chosen.
::::

::area[Paralogue 14, the battle]{ends="the last enemy falls"}

::::step{#043-paralogue-14-rhajat at="Turns 1 to 8" kind=recruit priority=required est=22m risk="From the talk on she is one of yours and can fall like anyone else"}
### Recruit Rhajat
[Rhajat](db:units/unit-rhajat) stands on the doorstep of her **house in the north, exactly halfway between the west and east edges**. She counts as an enemy and never leaves that tile.

1. **Don't attack her.** She strikes back with strong magic. Keep everyone else three tiles away from her.
2. Bring **Hayato** to a tile next to her and choose **Talk**.
3. If you never get there, she still joins after the battle, even when you beat her. The talk only makes the map much easier.

:::plan
1. Break the first attackers in your own corner. That takes about four turns.
2. The flier takes Hayato as a passenger and flies northwest, just out of reach of what's left.
3. Land next to Rhajat, **Switch** so that Hayato is in front, and talk. Aim for **turn 6 to 8**.
4. Pair Rhajat up behind Hayato, or leave her on her doorstep with a strong pair in front.
:::

Done when: Rhajat is in blue, or the battle is won.
::::

:::::step{#043-paralogue-14-clear at="The whole map" kind=story priority=required est=30m learn="hb:02-basics#dragon-veins,hb:05-lunatic#reinforcements-and-blocking" risk="Ending a turn on a bog tile costs 10 HP. Four enemies stand right beside your start"}
### Clear Paralogue 14
**Goal:** defeat every enemy. You start in the **southeast corner**. You lose if Corrin falls. There are no items here.

- **Nine acid bogs** cover the map. Each has one glowing tile. A royal who uses it drains that bog.
- Corrin, Takumi, Azura and Sakura can use them.

:::variant{when="pass:birthright"}
Hinoka can too, and gets there fastest.
:::
:::variant{when="pass:revelation"}
Camilla can too, and gets there fastest.
:::

- The nearest glowing tile is **seven tiles west and one north** of Corrin's start. In the formation, put a royal on one of the two **westernmost** tiles, three tiles from it.

Map facts: [Paralogue 14](db:maps/map-paralogue-14).

::::threats
- **Twenty Faceless** walk towards you from turn 1, four from each of five bogs. Four of them come out of the bog next to your start.
- **New ones rise from every open bog, four at a time,** at the end of the enemy's odd turns. They attack one turn later. There is no last wave:
  - from **turn 1** the bog beside your start,
  - from **turn 3** the eastern and the southern one,
  - from **turn 7** the northeastern and the southwestern one,
  - from **turn 9** the four in the middle, north and northwest.
- Each group has a skill, some of them against one weapon: swords in the northwest, lances in the west, axes in the north, daggers in the middle, bows in the southwest, tomes in the northeast. Press **A** before you attack.
:::variant{when="pass:birthright & !mod:abyssal-bloodline"}
- They have 27 HP, 12 Defence, 10 Resistance and 11 Speed. Units under 7 Speed are hit twice.
:::
:::variant{when="pass:birthright & mod:abyssal-bloodline"}
- They have 29 HP, 12 Defence, 10 Resistance and 13 Speed. Units under 9 Speed are hit twice.
:::
:::variant{when="pass:revelation & !mod:abyssal-bloodline"}
- They have 31 HP, 15 Defence, 12 Resistance and 13 Speed. Units under 9 Speed are hit twice.
:::
:::variant{when="pass:revelation & mod:abyssal-bloodline"}
- They have 33 HP, 15 Defence, 12 Resistance and 15 Speed. Units under 11 Speed are hit twice.
:::
:::variant{when="mod:abyssal-bloodline"}
- The ones that rise later give **no experience**. Those from the southern bog throw magic damage back: don't hit them with tomes at low HP.
:::
::::

::::plan
1. **Turn 1:** kill the four Faceless beside you, magic and bows first. If a royal can then reach the nearest glowing tile and has cover, use it now. It saves you four enemies.
2. **Turn 2:** use it at the latest. Then form a block in the corner: strong pairs outside, Azura and Sakura inside, nobody on a bog tile.
3. **By the end of turn 3**, if it's safe, the flying royal drains the **eastern bog**. Its glowing tile is five tiles west and seven north of Corrin's start. Otherwise fight that wave from the block.
4. **Turns 3 to 5:** let the rest of the twenty come to you and break them there.
5. **Turns 5 to 8:** fly Hayato to Rhajat and [talk to her](step:043-paralogue-14-rhajat). **After the talk nothing rises from any bog again.**
6. Hunt down whoever is left.

**If the way to Rhajat stays closed:** drain the bogs one by one, the eastern, the southern, then northwards. Each one ends its own waves. Without the talk Rhajat counts as an enemy too: beat her last, with several units in one turn.
::::

Done when: every enemy is beaten, Rhajat is with you and nobody fell. Save in slot 1.
:::::
