---
id: 045-revelation-chapter-15
title: "Revelation Chapter 15: Rainbow Sage"
spoilerTitle: "Revelation Chapter 15"
summary: "A tower of closed rooms, and Corrin has people to talk to."
est: 75m
deathRisk: high
repeat: [revelation]
---

A tower of rooms joined by stairs. No enemy moves until you step into its reach, so the pace is yours. Corrin's talks come before everything else.

::area[Chapter 15, preparations]{ends="the battle starts"}

::::step{#045-revelation-chapter-15-prepare at="Castle and preparations" kind=prep priority=recommended est=9m learn="hb:08-classes#seals"}
### Promote Corrin and choose nine
1. Watch every waiting support talk. Renew slot 2 before you use a seal.
2. **Corrin at level 16 or higher:** use the Master Seal from the harbour, class **Nohr Noble**. She can use tomes then. Below 16, wait until after this battle.
3. Give Corrin the [Levin Sword](db:items/item-levin-sword).
4. **Nine places:**
   - Corrin with Jakob
   - **Elise + Arthur** (their couple needs this map)
   - **Camilla** with the Hammer: she carries Corrin to the second talk
   - **Kaze** for the chests
   - **Takumi**, **Oboro**, **Azura**
5. A [Defense Tonic](db:items/item-defense-tonic) and a [Speed Tonic](db:items/item-speed-tonic) for Corrin and Camilla. Fill up on Vulneraries.

:::variant{when="!mod:abyssal-bloodline"}
6. Free castle points: **Hot Spring** and **ballista** to level 2.
:::

Map facts: [Chapter 15](db:maps/map-revelation-chapter-15).

Done when: nine are chosen, with Camilla and Kaze among them.
::::

::area[Chapter 15, the battle]{ends="Corrin seizes the gate"}

:::::step{#045-revelation-chapter-15-talks at="Turns 1 to 3 in the entrance hall, then the northeast room" kind=recruit priority=required est=22m learn="hb:07-stances#guard-stance" missable="Nyx and Shura are lost for good if they fall or if the gate is taken before Corrin has talked to them. Only Corrin can do it" risk="Shura strikes nearly everyone twice, with a bow, from up to 9 tiles away"}
### Corrin talks to Nyx and to Shura
:::variant{when="mod:abyssal-bloodline"}
**Turn 1:** if Chapter 10 was won by turn 25, **Izana** stands in the entrance hall. Corrin talks to him at once. He's lost if the battle ends without the talk.
:::

1. **Turns 1 and 2:** stay in the **entrance hall** in the south. Nobody can hurt you there.
2. **Turn 3:** [Nyx](db:units/unit-nyx) appears at the **right end** of the hall, next to the right-hand stairs. Corrin stands beside her and picks **Talk**. Send Nyx to a corner of the hall. She's weak and needn't fight.
3. Clear the **southeast room** first, up the right-hand stairs. Its second staircase, at the **upper left**, leads to the **northeast room**.
4. [Shura](db:units/unit-shura) waits in that northeast room, about five tiles **north** of where you arrive, near the right wall. He looks like an enemy and stands still until someone ends a turn in his reach. Everyone who arrives there is in his reach.
5. So do it **in one turn**:
   - Jakob steps out. Camilla in front, Corrin behind her, one tile from the stairs. All others heal up in the southeast room.
   - Takumi and Oboro go up first and kill the **Spear Fighter** nearby. They move **off** the stairs.
   - Camilla flies up the stairs and on to Shura, **Switch**, Corrin picks **Talk**.
   - Kaze and Arthur follow and stand between Corrin and the other enemies.

**Nobody may ever strike Shura.** He has 34 HP or less.

::::plan
- Corrin talks at full health, with her **Dragonstone** in hand for the extra Defence. An Oni Savage and a Diviner can reach her afterwards.
- **Shura moved first?** He comes to you. Corrin can still talk to him. Keep Takumi and Kaze out of his reach, because their counter-attacks could kill him. Corrin or Oboro without a ranged weapon can take his arrows.
- A unit that ends its turn **on a staircase blocks it** for everybody until your next turn.
::::

Done when: Nyx and Shura are both yours.
:::::

::::step{#045-revelation-chapter-15-items at="After the northeast room, before the gate" kind=collect priority=recommended est=8m missable="Everything is lost when Corrin takes the gate" ifSkipped="Corrin loses a sword that heals her, and another good weapon"}
### Open both chests
Kaze and Shura need no key. Two enemies carry a [Chest Key](db:items/item-chest-key) as well.

1. **Northeast room**, upper right corner: [Spirit Katana](db:items/item-spirit-katana), for **Corrin**. The Diviner in the upper left of this room has a key.
2. **Northwest room**, upper left corner. From the big **centre room** take the stairs at its lower left.

:::variant{when="!mod:abyssal-bloodline"}
   It holds a [Spear](db:items/item-spear). Keep it for a strong rider later. The Samurai in front of it has a key.
3. The **leader** on the gate drops a [Tiger Spirit](db:items/item-tiger-spirit). Orochi can use it.
:::
:::variant{when="mod:abyssal-bloodline"}
   It holds a [Bolt Axe](db:items/item-bolt-axe). It uses Magic, so it suits **Camilla**. A Mercenary in front of it has a key. Go there only if you're in the centre room **by turn 13**. The leader drops nothing.
:::

Done when: both chests are open, or you left the second one for lack of time.
::::

:::::step{#045-revelation-chapter-15-clear at="From turn 3 to the gate" kind=story priority=required est=36m learn="hb:05-lunatic#luring" risk="Units arrive through the stairs one by one, in front of a full room. Generals hit very hard"}
### Climb the tower and seize the gate
**Goal:** defeat the leader, who stands on the **gate** in the northernmost room. Then move **Corrin** onto the gate and pick **Seize**. You lose if Corrin falls.

:::variant{when="!mod:abyssal-bloodline"}
There is no turn limit. Rest between rooms.
:::
:::variant{when="mod:abyssal-bloodline"}
**You have 20 turns.** Be out of the southeast room by turn 7, out of the northeast room by turn 11 and at the leader by turn 17.
:::

- **The way:** entrance hall → southeast room → northeast room → stairs at its **upper left** → **centre room** → stairs at the **top** → the leader's room.
- Put the cursor on a staircase and press **A** to see where it leads.
- A unit keeps its remaining steps after the stairs. Start next to them and you get further into the room.

::::threats
:::variant{when="!mod:abyssal-bloodline"}
- **Generals** (45 HP, 27 Strength, 27 Defence, 12 Resistance): one in the southeast room, one in the centre, two beside the leader. Slow, but blades bounce off.
- **Diviners** (18 Magic) and Outlaws shoot from two tiles away in every room.
- The **centre room** holds seven, two of them Archers. They all reach the middle.
- **The leader** (37 HP, 23 Magic, 18 Defence and Resistance) answers at one and two tiles. Three Cavaliers and two Generals stand near him.
:::
:::variant{when="mod:abyssal-bloodline"}
- **Diviners return melee damage.** Hit them from two tiles away.
- **Oni Chieftains** (39 HP, 23 Defence) **return magic damage.** Hit them with weapons. One in the southeast room, one in the northeast, one behind the General in the centre.
- **Generals** (43 HP, 25 Defence): nobody strikes twice against them.
- **Wyrmslayers:** a Samurai in the centre, one in the leader's room, a Mercenary in the northwest. No Dragonstone there.
- **The leader** (45 HP, 23 Magic, 20 Speed) heals every turn and hits harder when he strikes back.
:::
::::

::::plan
1. **Each room:** send the sturdiest pair first, Camilla or Oboro with a partner behind. Two or three others follow in the same turn and kill whatever stands near the stairs. The healers come last.
2. If the room is too full, go back down on the next turn. Only what stands in reach will hit you.
3. **Generals:** Camilla's Hammer, and magic from Corrin. **Archers and Outlaws:** Oboro and Kaze.
4. **Centre room:** arrive at the lower right. Kill the two enemies next to the stairs, stay in that corner for a turn and let the others come.
5. Fetch the northwest chest, heal everyone.
6. **The leader's room:** a sturdy pair one or two tiles in, then wait. The Cavaliers and Generals follow you to the stairs, where only a few can reach you.
7. **The leader** in one turn, with weapons: Camilla, Oboro, Kaze.
8. Check that Nyx and Shura are yours and both chests are open. Then Corrin takes the gate.
::::

After the battle Corrin's sword grows stronger, and [Felicia](db:units/unit-felicia) joins at the castle.

Done when: the gate is taken, both recruits are in the army and nobody fell. Save in slot 1.
:::::
