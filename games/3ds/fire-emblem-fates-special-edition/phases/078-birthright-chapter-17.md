---
id: 078-birthright-chapter-17
title: "Birthright Chapter 17: Lost in the Ice"
spoilerTitle: "Birthright Chapter 17"
summary: "A quiet snow field that fills with enemies. Check the side maps first."
est: 75m
deathRisk: high
repeat: [birthright]
---

The field looks empty, but four of the five villages are ambushes, and the ambushers carry the treasure. Fight each one with your back to a wall, never two at once.

::area[Chapter 17, preparations]{ends="the battle starts"}

::::step{#078-birthright-chapter-17-prepare at="My Castle and preparations" kind=prep priority=recommended est=10m learn="hb:11-children#when-to-go,hb:13-money#what-to-buy" risk="Winning Chapter 18 makes the enemies of every open paralogue far stronger" ifSkipped="Any paralogue you forget gets much harder after Chapter 18"}
### Finish the paralogues and pick thirteen
1. **Are Paralogues 1 to 14 all won?** Look at the world map. Play every one that is still open **now**, before this chapter. The very last moment is before **Chapter 18**.
2. Watch every waiting support talk. Persuade once in the Prison.
3. **Pairs, front unit first:** Ryoma + Kagero, Corrin + Kaze, Takumi + Oboro, Hinoka + Azama, Hana + Rinkah. With them **Azura**, **Sakura** and **Saizo**.
4. **Shopping** with the gold of Chapter 16, in this order:
   - [Axe Splitter](db:items/item-axe-splitter) for **Hana** (3,400). Many enemies here carry axes.
   - Two [Rescue](db:items/item-rescue) rods for **Sakura** (3,800 each), if you don't own two yet. Keep them for later chapters.
   - [Barb Shuriken](db:items/item-barb-shuriken) for **Kagero** (3,000), [Swordcatcher](db:items/item-swordcatcher) for **Oboro** (3,400).
5. Speed and Defence tonics for **Ryoma** and **Hana**, a Resistance tonic for **Hinoka**.
6. Save in slot 1.

Done when: no paralogue is left open and thirteen are chosen.
::::

::area[Chapter 17, the battle]{ends="the last enemy falls"}

:::::step{#078-birthright-chapter-17-items at="Alongside the battle, one village at a time" kind=collect priority=recommended est=10m learn="hb:16-birthright-team#core-team" missable="An unopened village keeps its ambushers, and what they carry, for good. The map ends with the last enemy" ifSkipped="Seals and weapons less, and the gold or stone of the northern village"}
### Open all five villages
Stand on a village and pick **Visit**. Press **A** on an enemy to see what it drops.

:::variant{when="!mod:abyssal-bloodline"}
- **Southeast**, beside your start: [Master Seal](db:items/item-master-seal) (Sorcerer), [Surefire Yumi](db:items/item-surefire-yumi) (Outlaw).
- **Northeast:** [Spirit Katana](db:items/item-spirit-katana) (Mercenary).
- **Far north, in the middle:** no ambush. **10,000 gold**.
- **Southwest:** [Sun Festal](db:items/item-sun-festal) (Maid).
- **Northwest**, near the west edge: [Sheep Spirit](db:items/item-sheep-spirit) (Dark Mage).
- **The big wave:** [Elixir](db:items/item-elixir) (Sorcerer from the south edge). Beside the leader: [Silver Shuriken](db:items/item-silver-shuriken) (Maid) and **5,000 gold** (Sorcerer).

**For whom:** Surefire Yumi for **Takumi**, Silver Shuriken for **Kagero**, Spirit Katana for **Hana**, against monsters.
:::
:::variant{when="mod:abyssal-bloodline"}
- **Southeast**, beside your start: [Master Seal](db:items/item-master-seal) (Sorcerer), [Surefire Yumi](db:items/item-surefire-yumi) (Outlaw), **2,000 gold** (Fighter).
- **Northeast:** Master Seal and [Killing Edge](db:items/item-killing-edge) (two Mercenaries).
- **Far north, in the middle:** no ambush. [Beastshard](db:items/item-beastshard).
- **Southwest:** [Sun Festal](db:items/item-sun-festal) (Maid), Master Seal (Fighter).
- **Northwest**, near the west edge: [Lightning](db:items/item-lightning) (Dark Mage), **2,000 gold** (Fighter).
- **The big wave:** [Elixir](db:items/item-elixir) (Sorcerer from the south edge), **2,000 gold** (Maid from the north edge).

**For whom:** Surefire Yumi for **Takumi**, Lightning for **Corrin**, Beastshard for **Kaden**.
:::

Done when: all five villages are visited and every item above is yours.
:::::

:::::step{#078-birthright-chapter-17-clear at="The whole map" kind=boss priority=required est=55m learn="hb:05-lunatic#reinforcements-and-blocking,hb:07-stances#guard-stance" risk="Ambushers appear the moment a village is opened and attack in the same turn. A big wave crosses the ice around turn 5 or 6"}
### Clear Chapter 17
You start in the **southeast corner**, inside a pocket of walls and houses. You lose if Corrin falls. Map facts: [Chapter 17](db:maps/map-birthright-chapter-17).

:::variant{when="!mod:abyssal-bloodline"}
**Goal:** defeat every enemy. There's **no turn limit**.
:::
:::variant{when="mod:abyssal-bloodline"}
**Goal:** defeat every enemy **within 20 turns**, or the map is lost.
:::

- **Your pocket has two entrances:** one tile on the **bottom edge**, in the west below a wall, and two tiles in the **north**, beside the houses.
- The **glowing tile** west of the pocket freezes the lake early. Don't use it.
- Nobody goes as far west as the northern village before the big wave is beaten: it comes at once.

::::threats
- **Southeast village, nine enemies:** a Sorcerer and two Dark Mages west of the bottom entrance. A Mercenary, an Outlaw and a Fighter north of the pocket, and a **Berserker** (44 HP, 22 to 25 Strength) with two Fighters a little further west.
- **Northeast village, seven:** four from the north edge, three from the east edge.
- **Northwest seven, southwest eight.** All of them hunt.
- **Sorcerers** have 24 Magic. Maids have 20 Speed or more and lower your stats.
:::variant{when="!mod:abyssal-bloodline"}
- **The big wave, 21 enemies,** comes at the start of **turn 6**. Sixteen run at you over the frozen lake, three Outlaws among them. Five stay beside the leader.
- **Flora**, the leader, stands on a gate in the **far northwest** that heals her: 41 HP, 18 Speed, 14 Defence, 23 Resistance. She never moves. Attacks from two tiles away cost you half the damage you deal.
:::
:::variant{when="mod:abyssal-bloodline"}
- **The big wave, 16 enemies,** arrives at the end of **turn 4** over the frozen lake.
- Many enemies **pin** you: whoever is hit can't move for a turn.
- **Flora**, the leader, stands on a gate in the **far northwest** that heals her: 48 HP, 26 Speed, 20 Defence, 26 Resistance. She never moves, but her staff holds one unit in place. **Every hit comes back at you:** all of it from beside her, half of it from two tiles away. Five guards wait next to her.
:::
::::

::::plan
1. **Turn 1:** everybody stays in the pocket. **Hinoka + Azama** hold the bottom entrance, because the mages stand there. **Ryoma + Kagero** and **Hana + Rinkah** stand side by side in the northern one. Then a unit that has nothing else to do visits the southeast village.
2. **Turns 2 and 3:** kill the nine. Takumi and Corrin shoot over the front line, Azura sings for Ryoma.
3. Heal, and take the same places again **before the big wave**. Now archers come too: put **Ryoma** in the bottom entrance and Hinoka inside.
4. Beat the wave at the two entrances. Nobody chases.
:::variant{when="!mod:abyssal-bloodline"}
5. **Northeast village:** all of you stand in a half circle against the big houses above it. Ryoma visits as the last one. Beat the seven.
6. Hinoka fetches the gold in the north.
7. **Southwest village**, the same way, with the house at your back.
8. Lure Flora's five guards south, one at a time. Then open the **northwest village**.
9. **Flora last**, with sword and spear from beside her: Ryoma, Oboro, Hana, in one turn if you can.
:::
:::variant{when="mod:abyssal-bloodline"}
5. **Turn 8 or 9:** northeast village. Stand in a half circle against the big houses above it, Ryoma visits as the last one. If the nine are dead by turn 3, open it on turn 4 instead.
6. **About turn 11:** Hinoka visits the northern village while the others cross the ice.
7. **By turn 14** both western villages are open, southwest first, the northwest one a turn or two later.
8. **From turn 16** the guards, then Flora: from **two tiles away**, with units at full health. Only half the damage comes back that way. Takumi, Kagero, Corrin.
9. **Behind the clock?** Skip the healing round, never a fight. The map must be empty when turn 20 ends.
:::
::::

**After the map:** [Sakura](db:units/unit-sakura) at level 14 or higher takes a Master Seal and becomes a **Priestess**.
:::variant{when="mod:abyssal-bloodline"}
The other two seals go to **Azama** and **Hayato**.
:::

Done when: the battle is won and everyone is alive. Save in slot 1.
:::::
