---
id: 121-conquest-chapter-27
title: "Conquest Chapter 27: The Empty King"
spoilerTitle: "Conquest Chapter 27"
summary: "Finish everything else in the campaign before this map."
est: 85m
deathRisk: high
repeat: [conquest]
---

A short battle with a nasty trick at the start. The final battle follows at once, so prepare for both now.

::area[Before the last two battles]{ends="the meal is cooked"}

::::step{#121-conquest-chapter-27-last-save at="My Castle, before you open Chapter 27" kind=prep priority=required est=16m learn="hb:04-three-campaigns#points-without-a-save,hb:13-money#tonics" missable="Side maps, marriages, castle recruits, prisoners and the third invasion end when Chapter 27 starts"}
### Finish everything and buy tonics
:::variant{when="!mod:abyssal-bloodline"}
**There is no save and no castle between Chapter 27 and the last battle. If you lose the last one, you play both again.** Plan about two and a half hours in one sitting. A **Bookmark** can still pause the game.
:::
:::variant{when="mod:abyssal-bloodline"}
Between Chapter 27 and the last battle you can save and visit the castle once more. Everything named below still has to be done now.
:::

1. **Finish first:** every paralogue, every support talk, every prisoner, the castle recruits and the [third invasion](step:120-conquest-invasion-3-clear@conquest).
2. **Check storage:** two [Rescue](db:items/item-rescue) staves with two uses each, one [Silence](db:items/item-silence) with four, one full [Entrap](db:items/item-entrap).
3. Anything missing from the [shopping list](step:116-supplies-4-shopping@conquest)? Buy it now, staves first.
:::variant{when="!mod:abyssal-bloodline"}
4. **Tonics, two sets**, one for each battle (150 each, about 6,000 in all). A set: Strength, Speed, Defence and HP for **Corrin**; Defence and Resistance for **Xander, Benny, Beruka** and **Kaze**; Strength for Camilla; Magic for Leo. The second set stays in storage.
5. **Corrin in the castle:** 31 Strength and 32 Speed is the aim, sword rank **S**. With 29 Strength it still works. Below that, use the last boosters now.
:::
:::variant{when="mod:abyssal-bloodline"}
4. **Tonics, one set** (up to 250 each): Strength, Speed, Defence and HP for **Corrin**; Defence and Resistance for **Xander, Benny, Beruka** and **Kaze**; Strength for Camilla; Magic for Leo. Keep the money for a second set.
5. **Corrin in the castle:** 31 Strength and 34 Speed is the aim, sword rank **S**. Below that, use the last boosters now.
:::
6. **Save in slot 1 and copy it to slot 2.**

Done when: both Rescue staves, the Silence staff and the tonics are there, and slot 2 holds the copy.
::::

::area[Chapter 27, preparations]{ends="the battle starts"}

::::step{#121-conquest-chapter-27-prepare at="Meal and preparations" kind=prep priority=recommended est=9m learn="hb:07-stances#guard-stance" risk="On the first enemy turn four of your units are pulled into closed rooms. A healer or singer who stands alone can die there"}
### Put everybody in the south hall into pairs
1. Cook a meal with Strength or Speed. It lasts for this map only.
2. **South hall, twelve places:** Corrin + Gunter, Xander + Peri, Leo + Charlotte, Selena + Azura, Kaze + Forrest, Jakob + Elise, front unit first. **Nobody stands alone.**
:::variant{when="!mod:abyssal-bloodline"}
3. **Northwest side room, two places:** Beruka and Benny. **Northeast side room:** Camilla and Keaton.
:::
:::variant{when="mod:abyssal-bloodline"}
3. **Northwest side room, two places:** Camilla and Keaton. **Northeast side room:** Beruka and Benny.
:::
4. Every fighter carries something to heal with and, where possible, a weapon for one **and** two tiles.
5. Corrin now has the [Shadow Yato](db:items/item-shadow-yato). Equip it.
6. The staves for the last battle **stay in storage**: Rescue, Silence, Entrap, Enfeeble, Fortify. Take one Physic and ordinary healing staves.
7. Drink one set of tonics.

Done when: every unit in the south hall has a partner beside it, ready to pair up on turn 1.
::::

::area[Chapter 27, the battle]{ends="Garon falls"}

:::::step{#121-conquest-chapter-27-clear at="The whole map" kind=boss priority=required est=60m learn="hb:09-skills#boss-killers,hb:05-lunatic#when-a-map-goes-wrong" risk="Garon strikes up to three tiles away, and Corrin takes 10 extra damage while Life and Death is set"}
### Defeat Garon
**Goal:** defeat **Garon** on the throne in the north. You lose if Corrin falls. There are no chests and no items.

**The map:** a long hall runs from your start north to the throne. Side rooms lie along it on both sides. Each has **stairs** behind a locked door. The door opens when the fighters in the room are dead, and the stairs lead straight to the hall **in front of the throne**.

- You don't need to beat everybody. Go for the throne.
- Don't use the staves you've kept for the last battle.

Map facts: [Chapter 27](db:maps/map-conquest-chapter-27).

::::threats
- **First enemy turn:** four Shrine Maidens each pull one unit or pair out of the south hall into their side room. The same team on the same tiles is chosen again after a restart.
- **In each of these rooms** one fighter wakes on turn 2: a Berserker (38 Strength), a Master Ninja (35 Speed), a Sniper (30 Strength) or a Sorcerer (34 Magic).
- **Northwest room:** three Swordmasters (29 Strength, 35 Speed). **Northeast:** three Spear Masters (34 Strength), who take little magic damage when **they** attack.
- **Down the hall come** four Lancers and a Merchant. Their gold bars add 10 damage when they attack. The Lancers send damage back, both from the next tile and from magic.
:::variant{when="!mod:abyssal-bloodline"}
- **Garon:** 70 HP, 35 Strength, 30 Defence, 28 Speed. He **halves all damage**, but only takes off a quarter against the Shadow Yato. He never moves, reaches three tiles and heals every turn. After his attack everyone near his target loses health too.
:::
:::variant{when="mod:abyssal-bloodline"}
- **Garon:** 70 HP, 35 Strength, 30 Defence, 28 Speed. He **halves all damage**, but only takes off a quarter against the Shadow Yato. He never moves, reaches three tiles and heals every turn. No stat loss works on him.
- **Seven guards** wait near him until you come close: two Generals (39 Defence), two mages (33 Magic), two Bow Knights, and a Maid with Enfeeble over ten tiles.
- **From turn 8, every fourth turn:** four Lancers and a Merchant appear in the **south hall**. They give no experience.
:::
::::

::::plan
1. **Turn 1, north rooms:** strike at once. The healer dies first if you reach her, then the fighters one by one. The front unit blocks the narrow row.
2. **Turn 1, south:** pair everyone up and stay at the **south end**, so that the Lancers need two turns.
3. **See who was pulled.** Is a weak pair with the Berserker, or Corrin badly hurt? Soft reset, load slot 1 and swap two starting places.
4. **Turn 2, pulled pairs:** you have the first blow. Kill the fighter, or the healer if you can't. Then take the stairs.
5. **The Lancers:** hit them with arrows or daggers from two tiles, or kill them in one blow. Better, leave them. They run south while you take the stairs behind them.
6. **Gather in front of the throne**, more than **three tiles** from Garon. Heal.
:::variant{when="mod:abyssal-bloodline"}
   Everyone is out of the south hall by **turn 7**. Lure the guards south first, two at a time, then heal again.
:::
7. **Garon in one turn**, with four or five attackers: a dagger from Kaze first, then Corrin + Gunter at full health, then Xander, Camilla and Leo. If he still stands, Azura sings for Corrin.
8. Too few attackers in reach this turn? Wait outside his reach.
::::

:::variant{when="!mod:abyssal-bloodline"}
**The next preparation screen follows at once and doesn't let you save.**
:::
:::variant{when="mod:abyssal-bloodline"}
Save in slot 1 on the next preparation screen.
:::

Done when: Garon is beaten, everyone lives and the kept staves are unused.
:::::
