---
id: 65-roster-rescue
title: "Roster Rescue"
spoilerTitle: "Roster Rescue"
summary: "None of the seven Revenants may escape, or Palla is lost for this attempt."
est: 60m
deathRisk: high
repeat: [lunatic-plus]
---

A maze of small rooms whose walls open and close by themselves. Seven Revenants with stolen goods run for the exits. **Palla** offers to join only if you beat all seven.

::area[Roster Rescue, preparations]{ends="the battle starts"}

:::step{#65-roster-rescue-prep at="Outrealm Gate on the world map" kind=prep priority=required est=6m learn="hb:16-dangerous-weapons#long-range-magic"}
### Build two teams that can fight alone
You have **14 places in two rooms**: seven in the **northwest**, seven in the **northeast**. The two halves don't meet before the middle of the battle.

**How the map is built:** five columns of rooms from left to right. Your rooms are at the top of the outer two. The exits are at the bottom of the same two: a single tile in the middle of the **south wall**, one in the southwest room, one in the southeast room. A third exit lies at the top of the **middle** column.

1. **East team, the faster one:** Inigo and Cynthia, Severa and Brady, Owain and Kjelle, and **Noire**, with a [Longbow](db:items/item-longbow) if she's a **Sniper**. Other classes can't use it and take a normal bow. This side has the shortest deadline. At least one pair needs **8 Movement**: someone on a horse or a flier in front.
2. **West team:** Robin and Chrom, Lucina and Laurent, Sumia, Olivia, and a healer. **Gaius** or **Anna** instead of Sumia if you want the two chests.
3. One [Rescue](db:items/item-rescue) staff and one Physic or Fortify for **each** team.
4. If you own [Mire](db:items/item-mire), bring **Tharja** or **Henry** to use it, in place of Owain and Kjelle or Brady.
5. Save in **slot 1**.

Done when: both teams have a healer, a fast pair and a bow.
:::

::area[Roster Rescue, the battle]{ends="the last enemy falls"}

:::step{#65-roster-rescue-chests at="From turn 7, when the southwest is quiet" kind=collect priority=optional est=4m missable="Both chests are lost when the last enemy falls. A new try of the map fills them again" ifSkipped="Two random items fewer"}
### Optional: Open the two chests in the southwest
They stand side by side in the **southwest corner room**, near the exit tile. Each holds one random item, never a legendary weapon. **Gaius** or **Anna** opens them with Locktouch.

Done when: both chests are open.
:::

:::::step{#65-roster-rescue-clear at="Turns 1–14" kind=story priority=required est=50m learn="hb:13-outrealm-gate#legendary-characters" missable="Palla joins only if all seven Revenants are beaten on this map. One that leaves costs you Palla, not the battle. A new try gives a new chance" risk="Forty-three other Risen with around 40 Speed and long bows. Ten hunt you from turn 1, most of the rest from turn 7"}
### Beat all seven Revenants and clear the map
**To win:** defeat every enemy. The map is lost if Chrom or Robin falls.
**For Palla:** beat all **seven Revenants**. If even one leaves, load slot 1 and start again.

**Who runs where, and when it can be gone.** The turn is the enemy's turn. It's the earliest possible one if nothing gets in the way.

| Revenant's start | Exit and earliest turn |
|---|---|
| Right column, middle | Southeast, turn **5** |
| Second column from the left, middle | Southeast, turn **6** |
| Fourth column, upper third | Southeast, turn **7** |
| Middle column, upper third | Southwest, turn **6** |
| Middle column, bottom | Southwest, turn **7** |
| Two more from the stairs at the bottom of the middle column, on **turn 7** or later | Top of the middle column, about 4 turns after they appear |

- They have **Pass**: a line of units doesn't stop them.
- Each drops a [Bullion (S)](db:items/item-bullion-s).
- You can walk through a gap in a wall, but not stop in it.

**Your way south.** Gates open at the start of your turn. The first two are open for **one turn only**:

| Turn | Northwest team | Northeast team |
|---|---|---|
| 1 | First gate | First gate |
| 2 | Second gate | Second gate |
| 3 | Closed: fight here | Closed: fight here |
| 4 | Closed | Third gate |
| 5 | Third gate | Fourth gate |
| 6 | Fourth gate | All open |

The last gate before each corner room is always open. From turn 7 nearly every gate is open. Map facts: [Roster Rescue](db:maps/map-roster-rescue).

::::threats
- The first five Revenants are harmless runners. The **two late ones** hit hard, and return every blow from the next tile.
- **Generals** throw spears at two tiles, **Snipers** shoot at three, also over the walls. **Healers** with Fortify mend whole rooms.
- The leader, a **Swordmaster** with a Brave Sword, starts beside the **southeast exit**, with a mage and an axe healer. They strike whoever comes into reach.
- **More enemies**, acting at once: enemy turn 3 a Swordmaster and a Sniper (second column, top) and two Tricksters (middle column, top). Turns 4 and 5 the same again, plus a General and a Sniper (fourth column, middle). Turns 6 and 7 two Generals (fourth column, bottom) and two Tricksters (second column, bottom).
- On **turn 7** everyone who stood still starts to move.

:::variant{when="!mod:rebalanced-awakening"}
- The early Revenants have **80 HP** and 30 Defence. Generals hit for 66 or more, the leader for 60, twice. Speed **42** keeps everyone from striking you twice.
:::
:::variant{when="mod:rebalanced-awakening"}
- All Revenants have only **5 HP**: any hit is enough. The leader hits for more than 50, twice. Speed **32** keeps everyone from striking you twice.
:::
::::

::::plan
1. **Turn 1:** both teams go through the first gate, all of them. This gate doesn't open again, and whoever stays behind is cut off.
2. **Turn 2:** through the second gate. **East:** the first Revenant is just behind the next wall. A Longbow shoots **over the wall** if it's in reach, and so does Mire. Every hit counts.
3. **Turn 3:** stand together, beat what is in the room and heal.
4. **East, turn 4:** through the third gate as far as you can, as close to the fourth as possible.
5. **East, turn 5:** the fast pair goes through the fourth gate and the open one behind it, into the corner room. Use **Rescue** to bring a second pair along. Kill the first Revenant if it's there. It may have gone west through the fourth column. Don't chase it: wait for it in this room.
6. **East, turn 6:** put a sturdy pair **on the exit tile**. A runner can't end its move on you. Then beat the Revenants as they come: the second and third arrive now. Even with the exit blocked, kill them.
7. **West, turns 5 and 6:** through the third and fourth gates. On turn 6 you stand in the room just above the southwest corner. The runner from the upper middle can already be there and leaves in the same enemy turn, so **kill it on turn 6 before anything else**. The second follows a turn later. A pair with 7 or more Movement can stand on the southwest exit on turn 7.
8. **From turn 7:** a strong pair with bow or tome goes to the **middle column**. When the two late Revenants appear at the bottom stairs, attack them from **two tiles** away. If they get past, put a unit on the exit: in the **top row of the uppermost room**, second tile from the left, just **below** the small nook, not in it. Finish them there.
9. Don't think it's over when the map looks empty of Revenants on turn 7. The late two may come a turn or more later. Count to seven.
10. The rest of the enemies last, room by room.
::::

After the win the game asks whether **Palla** may join. Answer **Yes**. Card: [Palla](db:units/unit-palla). She brings Rally Speed and Rally Strength for the last battles.

Done when: seven Revenants are beaten, the last enemy has fallen, your team lives and Palla has joined. Save in **slot 1**.
:::::
