---
id: 43-paralogue-17
title: "Paralogue 17: Tiki"
spoilerTitle: "Paralogue 17"
summary: "Fliers from three sides, all after one ally who can't move."
est: 65m
deathRisk: high
repeat: [lunatic-plus]
---

Your army stands around a sleeping ally, and the sky is full of enemies who want only her. Close the ring on turn 1 and don't open it again.

::area[Paralogue 17, preparations]{ends="the battle starts"}

::::step{#43-paralogue-17-team at="Preparations" kind=prep priority=required est=8m learn="hb:06-pair-up#dual-strike-and-dual-guard"}
### Choose a team for a closed ring
No wedding is needed for this map. It opened with Chapter 18.

1. View all new support talks.
2. You have **13** places, already around :spoiler[Tiki]. Eight sturdy fighters make the outer ring, four helpers stand inside it, and one rides behind the weakest fighter.
3. **Ring:** Chrom, Robin, **Gregor** and your five sturdiest fighters in an **advanced class**. **Lucina**, **Owain**, **Kjelle** and **Inigo** stand here only once they're promoted, because two hits bring down a base-class unit. Not there yet? Use your Master Seals first, or play the next growth phase and come back. The map stays open.
4. **Inside:** **Nowi**, **Laurent**, a healer with **Physic** or **Fortify**, and a second healer, or Olivia if she's a dancer now. **Cynthia** rides behind someone in the ring.
5. Fighting **next to** a partner earns support points too, only fewer than riding along. So put Nowi beside Gregor, and Laurent beside Lucina if she's in the ring.
6. **Weapons:** two tiles of range for everybody in the ring: Javelins, Spears, Hand Axes, tomes. **Bows** for at least two. Wyvern Lords have hardly any Resistance.
7. No fliers in the ring. Enemies here bring magic made against them.

:::variant{when="!mod:rebalanced-awakening"}
That includes **Robin** as a Dark Flier: she rides behind **Chrom**. Then **Cynthia** stays at home, and a sixth sturdy fighter takes Robin's place in the ring.
:::

8. Give everyone a Concoction or Elixir, and the ring Defense Tonics.

:::variant{when="!mod:rebalanced-awakening"}
After the battle this map's shop sells [Nosferatu](db:items/item-nosferatu), a dark tome that heals its user. Good for **Tharja** or **Henry**.
:::

Done when: eight fighters have a range of two tiles. Save in **slot 1**, then in **slot 2**.
::::

::area[Paralogue 17, the battle]{ends="the map is won"}

:::step{#43-paralogue-17-tiki at="Turn 1, then every turn" kind=recruit priority=required est=6m missable="She is lost for good if she dies. The battle goes on without her, so restart yourself" risk="She can't move and has no weapon. Many enemies strike from two tiles away"}
### Close the ring around :spoiler[Tiki]
:spoiler[Tiki] stands in the **middle of the northern edge**. She joins by herself when the map is won.

**Outer ring**, eight tiles, each exactly **two steps** from her:

1. two **left**, two **right**, two **below** her, and two **above** her
2. the four **diagonal** tiles

**Inside**, the four tiles right **next to** her: healers and helpers.

With all twelve taken, nobody can stand close enough to strike her, not even with a spear or a bow.

- Can't your unit stand on a tile at the top? If fliers couldn't either, leave it. Check with the cursor on an enemy flier.
- Strongest fighters **below, left and right**.
- A ring unit may step out to attack only if it **ends its move on a ring tile** again. An empty tile must be filled in the same turn.

Card: [Tiki](db:units/unit-tiki).

Done when: all twelve tiles are taken at the end of your turn 1.
:::

::::step{#43-paralogue-17-items at="Turn 1, and at the end" kind=collect priority=recommended est=4m missable="The sparkling tiles are gone when the map is won" ifSkipped="A small bonus. The staff comes from the leader anyway"}
### Take the Hammerne and the sparkling tiles
1. **[Hammerne](db:items/item-hammerne):** the leader, a Griffon Rider at the bottom of the map, drops it.
2. **[Dragonstone+](db:items/item-dragonstone-plus):** :spoiler[Tiki] brings it when she joins.
3. **Two sparkling tiles** lie **outside** the woods around you: from her tile six left and five down, and six right and five down.

:::variant{when="!mod:rebalanced-awakening"}
Leave the tiles until only a last enemy or two are left. They aren't worth a hole in the ring.
:::
:::variant{when="mod:rebalanced-awakening"}
The map ends with the leader. Fetch the tiles when the sky is clear and he is the last one, or leave them.
:::

Done when: you have the Hammerne.
::::

:::::step{#43-paralogue-17-clear at="Turns 1–12" kind=story priority=required est=47m learn="hb:05-lunatic#reinforcements" risk="More than fifty fliers in five turns. The peak is turns 4 to 7"}
### Clear Paralogue 17
:::variant{when="!mod:rebalanced-awakening"}
**Defeat every enemy.** The map is lost if Chrom or Robin falls.
:::
:::variant{when="mod:rebalanced-awakening"}
**Defeat the leader**, the Risen Chief at the bottom of the map. The map is lost if Chrom or Robin falls.
:::

- Every enemy flies. They come from the **south**, the **west** and the **east**.
- As long as the ring is closed, they usually ignore the helpers inside it.
- You win this on the enemy's turn. Your own turns are for healing and for the wounded.

::::threats
- **Turn 1:** ten fliers. Then 8 on turn 2, 10 on turn 3, 12 on turn 4 and **14 on turn 5**.
- **Turn 5:** the leader leaves the southern edge and comes too.
- **Pass** goes through the ring. That's why the inner tiles must be full.

:::variant{when="!mod:rebalanced-awakening"}
- New fliers appear on the **enemy's turn** and move at once.
- **Griffon Riders:** 61 HP, 27 Speed, about 46 damage before your Defence. **Falcon Knights:** 55 HP, 32 Speed, Defence 15, Resistance 27. **Wyvern Lords:** 63 HP, 22 Speed, up to 51 damage, Resistance 9. **Dark Fliers:** 52 HP, about 39 magic damage at two tiles.
- **Leader:** 67 HP, 30 Speed, Defence 22, Resistance 11, Tomahawk for 48.
:::
:::variant{when="mod:rebalanced-awakening"}
- New fliers appear at the **start of your turn**, so you see them before they act.
- All of them have 41 to 45 HP. **Falcon Knights** have 24 Speed, **Wyvern Lords** 16 Speed and Resistance 7. **Dark Fliers** do about 34 magic damage at two tiles.
- **Leader:** 57 HP, 25 Speed, Defence 21, Resistance 14, Tomahawk.
- Both halves of the danger stay the same: no gap, no weak unit in the ring.
:::
::::

::::plan
1. **Every turn, in this order:** heal the ring, kill the wounded beside it, fill every tile, check for gaps.
2. **Bows** for all, **tomes** for Wyvern Lords and Griffon Riders, **blades** for Falcon Knights and Dark Fliers.
3. Is a ring unit below half HP and can't be healed? **Switch** it with its rider, or swap its place with a fresh one from inside.
4. Against **Counter** strike from two tiles.
5. After turn 5 nobody new arrives. Hold the ring until four or five enemies are left.

:::variant{when="!mod:rebalanced-awakening"}
6. Then go after the rest. Keep the inner four tiles filled until the last one falls.
:::
:::variant{when="mod:rebalanced-awakening"}
6. The leader flies into your reach by himself around turn 7. Bows and tomes finish him, and that ends the map. If you want the experience, take the others first.
:::
::::

Map facts: [Paralogue 17](db:maps/map-paralogue-17).

Done when: the map is won and Tiki has joined. Save in slot 1, then view new support talks. **Nowi and Gregor** need one more map.
:::::
