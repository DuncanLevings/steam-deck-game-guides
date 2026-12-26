---
id: 087-birthright-chapter-21
title: "Birthright Chapter 21: Burning Falls"
spoilerTitle: "Birthright Chapter 21"
summary: "Four levels up a burning cliff, against the clock."
est: 75m
deathRisk: high
repeat: [birthright]
---

You climb four levels, one above the other. A glowing tile opens each way up, and the wrong tile right beside it floods the level with lava. Most enemies wait for you, so climb calmly, but keep an eye on the turn counter.

::area[Chapter 21, preparations]{ends="the battle starts"}

:::step{#087-birthright-chapter-21-prepare at="Castle, then the preparations" kind=prep priority=recommended est=9m learn="hb:12-castle#what-to-build"}
### Prepare the team for Chapter 21
1. In the castle, watch every waiting support talk. Copy your save to **slot 2**.
2. **Castle points:** raise the **Rod Shop** to level 3, then the **Dawn Armory**. From now on Master Seals never run out, at 2,000 gold each.
3. **Rinkah** gets the next [Master Seal](db:items/item-master-seal), from level 10.
4. **Fourteen places**, the first name in front:
   - Ryoma + Kagero, Corrin + Kaze, Takumi + Oboro, Hinoka + Azama, Orochi + Hayato
   - Azura, Sakura, Saizo, Jakob
5. **Magic is the key.** The rock throwers have high Defence and little Resistance. Orochi and Corrin carry their strongest scrolls.
6. Corrin needs 22 Speed here. A [Horse Spirit](db:items/item-horse-spirit) in her hand gives 3, a [Speed Tonic](db:items/item-speed-tonic) 2.
7. Put Ryoma and Orochi on the **eastern** start places, healers and Azura in the **west**.

Done when: fourteen are chosen, with Orochi and Corrin among them.
:::

::area[Chapter 21, the battle]{ends="the leader falls"}

::::step{#087-birthright-chapter-21-items at="On the way up" kind=collect priority=recommended est=8m missable="The map ends the moment the leader falls, and the way back down is long. Take each drop before you leave its level" ifSkipped="A few special weapons less for the front team"}
### Take the drops on every level
There are no chests.

:::variant{when="!mod:abyssal-bloodline"}
- **Second level:** the **Swordmaster** near its top edge, left of the middle: [Venge Katana](db:items/item-venge-katana). For Hana, or Ryoma as a second sword: it hits hard when striking back.
- **Third level, middle:** the **Onmyoji** nearest to the centre: [Sun Festal](db:items/item-sun-festal).
- **Third level, right half:** the **Stoneborn** (a stone giant) near the top: [Master Seal](db:items/item-master-seal).
- **Third level, far up on the right:** the **Sniper** in front of the last way up: [Silver Yumi](db:items/item-silver-yumi). For Takumi.
- **Top level:** the **leader**: a second [Master Seal](db:items/item-master-seal).

The seals are for whoever still waits for one.
:::
:::variant{when="mod:abyssal-bloodline"}
- **Second level:** the **Swordmaster** near its top edge, left of the middle: [Brave Sword](db:items/item-brave-sword). It hits twice when attacking. For Ryoma, as a second sword.
- **Top level:** the **leader**: [Beastjewel](db:items/item-beastjewel). For Kaden.
:::

Done when: the drops of a level are yours before you go up, and only the leader's is left at the end.
::::

:::::step{#087-birthright-chapter-21-clear at="The whole map" kind=boss priority=required est=58m learn="hb:05-lunatic#luring,hb:02-basics#dragon-veins" risk="Stone giants throw rocks five tiles far, even across the cliffs. Each level floods by itself if you take too long"}
### Clear Chapter 21
**Goal:** defeat the leader at the **top left** of the highest level. You lose if Corrin falls. You start in the **southwest corner** of the lowest level.

**The right tile.** On each of the three lower levels stand two glowing tiles side by side, below a statue. Use the one under the **hand that holds the orb**:

- **Lowest level:** the **left** one.
- **Second level:** the **right** one.
- **Third level:** the **right** one.

:::variant{when="!mod:abyssal-bloodline"}
**The clock:** open the lowest level by **turn 9**, the second by **turn 19**, the third by **turn 29**.
:::
:::variant{when="mod:abyssal-bloodline"}
**The clock:** open the lowest level by **turn 4**, the second by **turn 9**, the third by **turn 14**. Fliers can't cross the cliffs.
:::

Map facts: [Chapter 21](db:maps/map-birthright-chapter-21).

::::threats
- **Turn 1:** two Masters of Arms, a Master Ninja and a Stoneborn stand so near that they attack at once. Three more come from the southeast corner.
- **A flooded level** (wrong tile, or too late) burns for 10 HP a turn, and four to six enemies climb out of its holes at the end of **four** turns.
:::variant{when="!mod:abyssal-bloodline"}
- **Stoneborn** (43 HP, 23 Defence, 9 Resistance) move four tiles and throw for 31 before Defence. They are slow.
- **Swordmasters and Master Ninjas** attack twice below **22 Speed**, Heroes and Spear Masters below 17. The ninjas have 23 Resistance: use blades.
- Bows wait on the third level. They do triple damage to Hinoka.
- All these others wait for someone in reach and don't follow.
- **The leader** (55 HP, 25 Defence, 10 Resistance, 10 Speed) never moves, throws for 40 before Defence, five tiles far. **His first fight**, even one he starts himself, floods the top level and the lower ones too. Five enemies follow at the end of each of four turns.
:::
:::variant{when="mod:abyssal-bloodline"}
- **Once you are in an enemy's reach, he hunts you for the rest of the map.** Expect groups. Only the healers stay put.
- **Stoneborn** (49 HP, 28 Defence, 11 Resistance) throw for 35 before Defence, and nobody can attack twice in a fight with them.
- **Swordmasters** attack twice below **25 Speed**, Master Ninjas below **26**.
- One Master of Arms near your start has a **Wyrmslayer** against Corrin, the other a **Beast Killer** against Hinoka.
- **Snipers** return the damage of anyone who strikes from the next tile.
- Enemies from the lava give no experience.
- **The leader**, a priestess with a bow (50 HP, 22 Defence, 28 Resistance, 27 Speed), never moves. She shoots one or two tiles far for about 40 before Defence or Resistance, weakens you with a staff from ten tiles away, returns damage to neighbours and heals 15 HP every turn.
:::
::::

::::plan
1. **Turn 1:** stay in the corner. Kill the two Masters of Arms, Orochi and Ryoma from the front. Healers stand as far west as they can.
2. **Turns 2 and 3:** the ninja, the giant and the three from the southeast arrive. Blades on ninjas, magic on giants.
3. **Lowest level:** clear what is left, heal, then Corrin uses the **left** tile.
4. **Second level:** the bridge is two tiles wide. Ryoma waits on its **lower half**, inside the reach of only the nearest enemies, and they come down to him. Then lure the giants with one healthy unit and kill each with magic after it has thrown.
5. **Third level:** it starts on the **left**. Clear that half, use the **right** tile, then cross to the right half, where the way up begins.
6. **Top level:** you arrive on the **right**, the leader is on the far left. Lure the Spear Masters one by one to the top of the bridge.
:::variant{when="!mod:abyssal-bloodline"}
7. **Stay six tiles or more away from the leader** until everybody is up here, healed, and everyone except the two giants beside him is dead.
8. **One turn for him:** Orochi from two tiles away hits twice for about 30 each. Corrin with a scroll, and Azura's song for Orochi, make it safe.

**He survived?** Finish him next turn. Don't fight the arrivals first.
:::
:::variant{when="mod:abyssal-bloodline"}
7. Don't rest too long: the clock runs three times. If a level does flood, its way up opens as well. Go up and hold the bridge behind you.
8. **The leader:** strike **from two tiles away only**. Kagero and Saizo first, their shuriken lower her Defence. Then Takumi and Ryoma with [Raijinto](db:items/item-raijinto), and Ryoma again with a song. All in one turn, or she heals. Keep Hinoka away from her bow.
:::
::::

Done when: the leader is beaten, the drops are yours and nobody fell. Save in slot 1.
:::::
