---
id: 055-paralogue-19
title: "Paralogue 19: Percy"
spoilerTitle: "Paralogue 19"
summary: "A child joins the army."
est: 60m
deathRisk: high
repeat: [conquest, revelation]
---

Forty-six enemies come in three waves, but the ground itself is your weapon. Dragon Veins chase whole groups away, and each one that flees pays 500 gold.

::area[Paralogue 19, preparations]{ends="the battle starts"}

::::step{#055-paralogue-19-marry at="My Castle, before you open the map" kind=prep priority=required est=8m learn="hb:11-children#what-a-child-inherits" missable="What Percy inherits is fixed when the map starts"}
### Check the marriage and what Percy inherits
The map is on the world map once **Arthur** is at **S**.

1. Watch every waiting support talk. Arthur's list must show **S**.
:::variant{when="pass:conquest"}
2. **Effie** is the mother. Put **Defense +2** in her **slot 5**.
:::
:::variant{when="pass:revelation"}
2. **Elise** is the mother. Put **Demoiselle** in her **slot 5** if she has it, else **Resistance +2**.
:::
3. **Arthur:** **HP +5** in slot 5.
4. Save in slot 1, then open the map.

**Twelve units.** Corrin and Arthur must come. Front unit first:

:::variant{when="pass:conquest"}
- Effie + Arthur, Corrin + Jakob, Kaze + Nyx, Selena + Laslow, Camilla, Beruka, Azura, Elise.
- Closest to their deadline: **Kaze + Nyx**. Six fights together.
- **Azura and Odin not at S yet?** Odin takes Jakob's place and Azura rides behind him. Six fights together, then go back and play Paralogue 3. Both maps come before Chapter 13.
:::
:::variant{when="pass:revelation"}
- Beruka + Silas, Corrin + Jakob, Hinoka + Azama, Peri + Laslow, Elise + Arthur, Setsuna + Niles.
- Closest to their deadline: **Hinoka + Azama** and **Setsuna + Niles**. Six fights together for each pair.
:::

**Defence** tonics for Corrin and the other front unit:
:::variant{when="pass:conquest"}
**Camilla**.
:::
:::variant{when="pass:revelation"}
**Beruka**.
:::

Done when: Arthur shows S, both skills are in slot 5 and the game is saved.
::::

::area[Paralogue 19, the battle]{ends="the last enemy falls"}

::::step{#055-paralogue-19-percy at="From turn 10, with the last wave" kind=recruit priority=required est=4m}
### Recruit Percy by beating him
[Percy](db:units/unit-percy) leads the enemies on a wyvern, at the **north edge**. There is no talk, and beating him does him no harm.

1. Defeat him like any other enemy. He has 15 Defence or more but hardly any Resistance: use **magic**.
2. A Dragon Vein doesn't drive him off. He has to be beaten.
3. He joins when the battle is won.

:::variant{when="mod:abyssal-bloodline"}
He carries a **Hammer** as well. Keep Knights and other armour out of his reach. He keeps the Hammer when he joins.
:::

Done when: the battle is won and Percy is in the army.
::::

:::::step{#055-paralogue-19-clear at="The whole map" kind=boss priority=required est=48m learn="hb:02-basics#dragon-veins,hb:05-lunatic#enemy-orders" risk="Twelve enemies set out on turn 2, fifteen on turn 5 and nineteen on turn 10. A unit that comes too close wakes its group earlier"}
### Clear Paralogue 19
**Goal:** defeat every enemy or drive it off. You lose if Corrin falls. You start in the **middle of the south edge**. No one comes in later. Map facts: [Paralogue 19](db:maps/map-paralogue-19).

- **Seven Dragon Veins**, one use each. A royal stands on the glowing tile and picks **Dragon Vein**. Every enemy up to **three steps** away, not counted diagonally, leaves for good.
- That pays **500 gold a head**, but no experience. Your own units stay.
- **Where:** two on the southern plain, about six tiles left and six tiles right of your start, three rows up. One in the **centre**, straight up from your start. Then one left of the centre, one in the east, one in the far west, one in the northwest.
:::variant{when="pass:conquest"}
- **Royals:** Corrin, Camilla, Elise, Azura.
:::
:::variant{when="pass:revelation"}
- **Royals:** Corrin, Elise, Hinoka.
:::

::::threats
- **Turn 2:** six Lancers and six Cavaliers, half from the west, half from the east. The nearest Lancers attack earlier if you come within six tiles.
- **Turn 5:** nine Wyvern Riders, three Mercenaries, three Cavaliers, from the north and west.
- **Turn 10:** Percy, four Wyvern Riders, three Mercenaries, three Lancers, eight Cavaliers.
- **Lunge:** about half of them trade places with you after they attack. That drags your front unit out of its line.
- **Seal Defense:** some Lancers take 6 Defence off whoever fights them.
- **From the second wave on:**
  - A **Wyrmslayer** in each wave: deadly to Corrin and to every wyvern.
  - **Beast Killers:** deadly to horses and pegasi.
  - **Hammers:** deadly to Knights.
  - Two Mercenaries of the last wave have **Luna**, which ignores half your Defence. One of them also has an Armorslayer.
:::variant{when="pass:conquest"}
- Mercenaries hit twice anyone under **10 Speed**, Lancers anyone under 8.
:::
:::variant{when="pass:revelation"}
- They are level 20 by now, with 18 Strength. Mercenaries hit twice anyone under **14 Speed**, Lancers anyone under 12.
:::
::::

::::plan
**The trick:** your sturdiest unit ends the turn **on the vein's tile**. The attackers crowd around it, all inside three steps. Next turn a royal uses the vein.
- Is the front unit a royal? It uses the vein itself.
- Otherwise it steps off, and a royal steps on. Keep the tile behind it for your own people.
- Has Lunge pulled your unit off, and an enemy stands on the tile? Kill that one first.

1. **Turn 1:** stay on the plain, close to your start.
2. **Turn 2:** the front units go onto the two southern veins.
:::variant{when="pass:conquest"}
   - **Corrin** as a dragon on the left one, **Camilla** on the right one. Her axe beats their lances.
:::
:::variant{when="pass:revelation"}
   - **Corrin** as a dragon on the left one. **Beruka** on the right one, with Elise and Arthur close behind her.
:::
3. **Turns 3 and 4:** kill the first to arrive, for the experience. Use a vein when **four or more** are near it. The other vein can wait for the next wave.
4. **Turn 5:** if a southern vein is left, receive the second wave there. If not, the front unit goes onto the **centre vein** at the end of this turn, not earlier. Everyone else stands behind it, to the south.
5. **Before every enemy turn** press **A** on what is near. The Mercenary with the Wyrmslayer dies first. Until then Corrin and the wyverns stay out of his reach.
6. **Turns 6 to 9:** finish the rest, heal, go back to the south.
7. **Turn 10:** let the last wave come to the southern plain and meet it in a tight group. If all went well, wait for it on the vein **left of the centre** instead, and arrive there on turn 10, not before.
8. Lancers and Cavaliers fall to axes, Wyvern Riders to magic, Mercenaries to lances.

**If the line breaks,** retreat to the start and form a ring, weak units in the middle. There's no turn limit.
::::

Done when: no enemy is left, Percy is in the army and nobody fell. Save in slot 1.
:::::
