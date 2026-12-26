---
id: 081-thabes-2
title: "Thabes Labyrinth: B1 to B9"
spoilerTitle: "Thabes Labyrinth: B1 to B9"
summary: "One trip without a save. Continue straight into the next phase."
est: 90m
deathRisk: high
---

This trip goes all the way down, and nothing can be saved until you're out again. Start it only when you have about three hours for this phase and the next.

::area[Furia Harbor]{ends="you enter the labyrinth"}

:::::step{#081-thabes-2-pack-for-the-long-trip at="Furia Harbor" kind=prep priority=required est=10m learn="hb:09-dungeons#fatigue,hb:09-dungeons#food" risk="There is no save inside. A death or a Game Over costs everything since you entered"}
### Pack for the long trip
1. **Fatigue to zero:** a unit's fatigue is gone once it leaves a dungeon. Check the faces beside the HP bars.
2. **Food:** the labyrinth has no statue, so only food takes fatigue away. Pack **20 or more** good pieces in the convoy:

| Removes | Food |
|---|---|
| 40 | [Medicinal Syrup](db:items/item-medicinal-syrup), any stat food |
| 30 | [Garlic](db:items/item-garlic) |
| 20 | Ham, Sausage, Honey, Sweet Cookie, Blue Cheese, Dried Shieldfish |
| 10 | Mana Herbs, bread, Yogurt, Orange and most others |

3. A dish the unit loves removes three times as much, a disliked one half. Meat for Alm, Gray and Saber, sweets for Celica, Silque, Lukas and Delthea, Yogurt for Mathilda and Palla. Medicinal Syrup for Python.
4. **The ten:** the first ten in the unit list go in. Check their gear once more.
5. Put **Python's** second bow, a spare shield and the healing rings in the convoy.
::::variant{when="mod:lunatic"}
6. **Faye** and **Leon** take the places of Palla and Lukas. Both must be ready: Faye with Rescue, Leon as an Oliphantier. The last fight is built around archers and Rescue here.
::::
Then **save in slot 1** and copy it to **slot 2**. This is the point you return to.

Done when: ten fresh units, 20 pieces of food and a new save are ready.
:::::

::area[The labyrinth]{ends="you jump into the hole on B9"}

:::::step{#081-thabes-2-go-down-to-b9 at="B1 to B9" kind=story priority=required est=60m learn="hb:09-dungeons#exploring-safely" missable="The two chests on B9 stay closed for this trip once you jump. A new trip means the whole way again" risk="A unit whose fatigue reaches its maximum HP drops to about half its HP after the battle. From B5 on that is less than one dragon breath"}
### Go down to B9
**Goal:** reach B9 with everybody alive, rested and in good shape. You're here for the bottom, not for the fights: **walk round every group you can**. Each floor ends in a **hole**. The game asks before you jump, and there's no way back up.

1. **B1 to B4:** straight to the holes. The chests and springs are empty from your first trip. **Did that trip end early?** Then also take [what it left](step:071-thabes-1-take-the-bow-and-purse-then-leave): the shield behind the gate on B5, the springs and the Blessed Bow on B6, the Gold Purse on B7.
2. **B5:** the **gate** is guarded again. Beat it [as the first time](step:071-thabes-1-beat-the-gate-on-b5). The way behind it is open.
3. **B6 and B7:** masked fighters. The hall at the end of B7 belongs to big axe demons, the **Deimos**.
4. **B8:** groups stand close to where you land. The middle passage is **empty**: eat there. Every group in the last hall has a **Fire Dragon**.
5. **B9:** from the landing go to the first junction. The room in the **north** holds a chest with a [Rusted Shield](db:items/item-rusted-shield), which a smith cleans into a Dracoshield.
6. Go on to the second junction. The room in the **south** has a chest with [Ambrosia](db:items/item-ambrosia).
7. Break every **pot** on B9. Each has a tiny chance for a rusted Astra, Luna or Sol.
8. **Eat** whenever a face reaches its second stage, about 35 fatigue. Before the hole, everybody should be at zero.

Rooms and enemies: [Thabes Labyrinth](db:dungeons/dungeon-thabes-labyrinth).

::::threats
- **Fire Dragons** breathe two or three tiles far, straight through Defence and Resistance. Next to them they can only claw.
- **Masked fighters** have two or three times normal HP. No hit of yours kills at once, so expect an answer.
- **Entombed** on B5 and B9 are faster than your swordfighters, hit twice and often critically.
- **White Dragons** on B9 fly eight tiles and hit first if you let them.
- If a group touches you from behind, it moves first.
:::variant{when="!mod:lunatic"}
- The masked fighters' weapons on B7 **poison**.
- A breath takes **33 to 36 HP**. A second one kills, and so does a critical hit, which only units with less than 22 Luck can suffer. So nobody ends a turn in reach of two dragons, or below 37 HP in reach of one.
:::
:::variant{when="mod:lunatic"}
- A Fire Dragon's breath takes **59 HP**. It kills anybody from full health, on B5, B8 and B9. Nobody may end a turn two or three tiles from where a Fire Dragon can walk.
- Masked fighters here have up to 163 HP and up to 53 Attack, Entombed 100 HP and 53 Attack. Avoid them.
- **Swords and bows** do half damage to Fire Dragons: use magic. **Lances** do half to Deimos, and most magic fails too: use [Seraphim](db:magic/spell-seraphim), swords or bows.
:::
::::

::::plan
1. **A fight you can't avoid:** hit the walking group with your sword first. Then every enemy starts wounded and you move first.
2. Lure one group at a time. Two that chase you together become one big battle.
3. In battle, stay in the start corner. Let the fast ones come, kill them with everybody, step back, heal.
4. **Fire Dragons:** kill from four tiles or more, or all together in one turn. Magic goes first.
5. Poison never kills by itself, but it brings a unit into breath range. Heal it before the enemy's turn.
6. **From turn 3** you can retreat, also at the gate. Only the last fight on B10 has no retreat.

**When to leave:** choose **Evacuate** from the menu at once if
- somebody came under 10 HP in two fights in a row,
- the food is gone and two faces are at the second stage,
- or the gate on B5 already took more than one lucky escape.

You keep all you found, and you can save outside. Dying loses it all. **A break:** a **Bookmark** pauses the game, nothing more. It's gone once you resume.
::::

Done when: both chests on B9 are open, everybody is alive and nobody is tired.
:::::

:::::step{#081-thabes-2-clear-the-springs-on-b9 at="B9, behind the breakable wall" kind=boss priority=recommended est=20m learn="hb:09-dungeons#springs" risk="Seven dragons in one battle. Plan as if there were no retreat. Two breaths in one enemy turn kill anybody" ifSkipped="Two spring drinks and a small chance for gold are missing. Nothing else depends on them"}
### Win the springs on B9
At the second junction, a wall can be broken. Behind it are two springs and the second-hardest fight of the game. **Goal:** defeat all nine. Eat first, and go in with full HP.

**Reward:** two drinks, **Speed** at the left spring or **Resistance** at the right one. Alm takes Speed if he's below his limit, otherwise Celica takes Resistance. The **grass** there can hold a Gold Mark. Leave the room and come back twice: it gives three coins, then two, then one.

::::variant{when="mod:lunatic"}
**Leave this for a later trip** unless your team killed the gate on B5 without trouble. One mistake costs the whole descent.
::::

Map facts: [B9 springs](db:maps/map-thabes-b9-springs).

::::threats
- **Four Dagons** walk at you from **turn 1**.
- **Two Deimos** set out on **turn 2**.
- **Three Fire Dragons** stand together and set out on turn 3 or 4, or as soon as somebody enters their reach.
- All seven dragons breathe two to three tiles far, through any defence.
:::variant{when="!mod:lunatic"}
- A Dagon's breath takes 31, a Fire Dragon's 36. One you survive, two you don't.
:::
:::variant{when="mod:lunatic"}
- A Dagon's breath takes **51**, a Fire Dragon's **59**. One leaves 1 HP at full health, and a critical hit kills. So nobody ends a turn two or three tiles from a Dagon either.
- Bows do half damage to all seven.
:::
::::

::::plan
1. **Turn 1:** go into the corner that is farthest from the three Fire Dragons. End the turn out of every Dagon's reach.
2. **Turns 2 and 3:** the Dagons arrive one after another. They're slow, so everybody hits them twice. Kill each one in the turn it arrives, with magic first.
3. Can't kill it? Stand **right beside** it with Lukas, Gray or Saber. There it can only claw. Everybody else stays four tiles away or more.
4. Heal everybody to full before the Fire Dragons come. The two Deimos are slow: kill them from range in between.
5. **The three Fire Dragons:** wait outside their reach, let them come close, and kill **all three in one turn**. Celica, Delthea, Alm and Python begin.

**When it goes wrong:** if two Dagons are alive with a Fire Dragon in reach, pull back to the wall so that only one can reach each unit.
::::

Done when: both drinks are used and the grass is cut, or you left the wall alone.
:::::
