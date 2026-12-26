---
id: 046-parcels
title: "Parcels and Duma Gate"
spoilerTitle: "Parcels and Duma Gate"
summary: "Swap items between the armies, then Celica's hardest battle."
est: 90m
deathRisk: high
---

Alm waits in Rigelian Village now. Before Celica goes on, both armies exchange what the other needs. After this act's tower that's no longer possible.

::area[Exchange between the armies]{ends="Celica leaves the hamlet for Duma Gate"}

::::step{#046-parcels-send-every-parcel at="Nuibaba's Abode with Alm, then Sage's Hamlet with Celica" kind=prep priority=required est=15m learn="hb:05-two-armies#parcels" missable="The peddlers can only help Celica until she reaches the roof of Duma Tower. A lance for the merchant's quest is lost after that" ifSkipped="Duma Gate gets harder, and a missing fifth lance costs a quest"}
### Send every parcel
Each peddler takes **one item, once**. Three stand in **Nuibaba's Abode**, second cell, for Alm: walk him back south to them, and to **Rigelian Village** again afterwards. Three stand in the square of **Sage's Hamlet** for Celica. Gifts Alm has sent already don't come again.

**First count the Steel Lances.** Open the quest list with Celica. If **The Merchant of Death** is finished, she needs none. If not, add the lances Alessio already has to those in her convoy. She needs **five** in all.

**Alm sends:**

:::variant{when="!mod:lunatic"}
1. The [Hexlock Shield](db:items/item-hexlock-shield). Celica sends it back after two battles.
2. [Duma's Lance](db:items/item-dumas-lance), for Palla.
:::
:::variant{when="mod:lunatic"}
1. A healing ring nobody wears, if Alm has one.
2. A [Silver Lance](db:items/item-silver-lance) from the Rigel Plains, for Palla.
:::
3. **If Celica has fewer than five lances:** a [Steel Lance](db:items/item-steel-lance). With only three, she also needs one more from the Astral Temple. **If she has all five:** a [Medicinal Syrup](db:items/item-medicinal-syrup). Alm has one from the abode's hall.

**Celica sends,** after you switch to her:

:::variant{when="!mod:lunatic"}
1. The [Silver Bow](db:items/item-silver-bow) from the forest, for Python or Tobin, if Leon didn't need it.
2. The [Silver Lance](db:items/item-silver-lance) from the forest, for Clive.
3. **Keep the third peddler free** for the Hexlock Shield.
:::
:::variant{when="mod:lunatic"}
1. Her second [Mage Ring](db:items/item-mage-ring), for Luthier.
2. The [Ridersbane](db:items/item-ridersbane) from Dragon Shrine, for Alm's smith. It can become a third [Rhomphaia](db:items/item-rhomphaia) once there is gold.
3. The [Saunion](db:items/item-saunion), for one of Alm's riders.
:::

**Don't send Dragon Scales.** Keep them in the convoy for Act 6. Alm's gifts are already in Celica's convoy.

Done when: Alm's three peddlers are used up and Celica has his gifts. Save in slot 1.
::::

::area[Duma Gate]{ends="Jamil and the whole garrison are beaten"}

:::::step{#046-parcels-win-at-duma-gate at="The whole map" kind=boss priority=required est=55m learn="hb:04-zero-loss#witches-and-summoners" risk="Nine Witches teleport next to whom they like and gang up on people with low Resistance"}
### Win at Duma Gate
**Goal:** defeat all twenty enemies. You lose if Celica falls. You may bring Celica and fifteen more.

- You start in the open, **southeast of a square fort**. The fort has two gates, one in the middle of its **east** side, one in the **west**. The southern edge of the map is at your back.
- **Bring Resistance:** all Dread Fighters, Genny, Mae, Boey, Celica, the three sisters, the sage, and Leon for Jamil.
:::variant{when="!mod:lunatic"}
- **Hexlock Shield** on **Valbar** or your rider. It adds 7 Resistance and halves magic. Without it, Valbar stays at home.
- **Jamil**, the boss, drops a **Gold Mark**.
:::
:::variant{when="mod:lunatic"}
- Bring Celica and **ten** others, not sixteen: those with the most HP, Resistance and Speed. Witches strike nobody with 16 Speed or more twice. Valbar stays at home.
- **Drops:** Jamil's [Mage Ring](db:items/item-mage-ring), a Gold Mark from the Cantor and a [Lightning Sword](db:items/item-lightning-sword) from the Dread Fighter between those two.
:::
- **Before the start:** change everybody's class who has the level. The nearest statue is in the forest behind the hamlet.
- **A squad on the road?** Groups walk out of Duma Tower now. One that stands beside Duma Gate joins this battle. **Wait** in the hamlet until it comes to you, and beat it alone first.
- Everybody at full HP, save in slot 1.

Map facts: [Duma Gate](db:maps/map-duma-gate).

::::threats
- **Nine Witches** in the open to the north. Each turn some of them teleport to any place on the map, the others walk. They cast from three tiles away.
- The garrison inside waits: five Dread Fighters, two Fiends, two Arcanists and a Cantor with Gargoyles.
- **Jamil** stands on a healing tile in the middle and never leaves it.
- **Upheaval:** now and then Jamil glows **purple**. At the start of his next turn, everybody on the map takes damage.
:::variant{when="!mod:lunatic"}
- Jamil's spell reaches three tiles.
- A Witch does 17 before Resistance, twice against very slow people. Upheaval does up to 18. It doesn't kill, but the next Witch does.
- One Dread Fighter has a Lightning Sword, which reaches two tiles and ignores Defence.
:::
:::variant{when="mod:lunatic"}
- A Witch does **26 before Resistance and strikes most people twice**. Two of them cast from **five** tiles.
- The Dread Fighters hit for 48 with a 40 in 100 chance of a critical. The Fiends throw spears three tiles far.
- Jamil's spell reaches **five** tiles, because he wears a Mage Ring. It does 52 before Resistance. Expect Upheaval to hurt more than 18.
:::
::::

::::plan
1. **Turn 1: don't go to the gate.** A small **corner** lies at the southern edge, just southwest of Celica's start, with cliff on two sides. **Celica** goes into it. Ten others fill **every** tile up to three steps from her, the weak ones nearest to her, the sturdiest outside. Then most Witches can't get close enough to cast at her.
2. **Count the Witches.** Kill each one the turn it lands, with **swords, lances and bows**. They have low Defence and high Resistance.
3. Stay in the block until **all nine** are dead. After every enemy turn, heal first, then attack.
:::variant{when="!mod:lunatic"}
   Genny's [Invoke](db:magic/spell-invoke) puts helpers north of the block. The Witches often take them for targets.
:::
4. **Then the east gate.** One front unit stands so that only one enemy reaches it. Kill what strikes, step back, heal, repeat. The southern hall comes first. A door at its western end leads to the middle hall.
5. **Fiends:** Seraphim. **Dread Fighters:** weapons, one at a time.
6. **When Jamil glows,** heal everyone well above 20 HP before you end the turn.
7. **The Cantor before Jamil.** Fliers can cross the wall to him.
:::variant{when="!mod:lunatic"}
8. **Jamil:** 52 HP, 17 Defence, 8 Resistance. He heals every turn, so finish him in one: Mae with the Mage Ring, Leon's Killer Bow, Celica, Saber.
:::
:::variant{when="mod:lunatic"}
8. **Jamil:** 52 HP, 29 Defence, 27 Resistance. He heals every turn. Send three or four strong attackers in the same turn, those with high critical chances first.
:::

**When it goes wrong:** walk back to the southern edge and heal for two turns. Any Witches still alive will follow you, Jamil won't. From turn 3 you can **Retreat**.
::::

:::variant{when="!mod:lunatic"}
Add this battle's turns to your count. Safe target: 11.
:::

Done when: the fort is empty. Save in slot 1.
:::::

::area[Back south]{ends="Celica turns north to the swamps"}

:::step{#046-parcels-deliver-the-syrup-and-the-last-lance at="Temple of Mila, hall, and Grieth's Citadel, war room" kind=collect priority=recommended est=20m missable="Only the fifth lance is urgent. The Merchant of Death is lost when Celica reaches the tower roof. The syrup can wait for Act 6" ifSkipped="Without the fifth lance, 300 renown and a quest are lost. Mythic Medicine simply stays open until Act 6" risk="New enemy groups can stand in the Mire Boneyard or walk out of Duma Tower"}
### Deliver the last lance or the syrup
**Neither came with the parcels?** Skip this. **Only the syrup?** Leave it for Act 6. The squads on this road are as strong as Duma Gate's garrison, and the quest stays open.

1. The win opened a **short road** from Duma Gate to the **Mire Boneyard**. From there go through Dead Man's Mire to the **Temple of Mila**.
2. **Syrup:** give it to the **Distraught Lady** in the temple's hall. **Mythic Medicine** pays 50 silver and 100 renown.
3. **Fifth lance:** walk on south through Valley Approach and past the Desert Stronghold to **Grieth's Citadel**. Give it to **Alessio** in the war room.
4. A squad on the road? **Wait** until it stands next to you, then attack it, or walk round it. Every fight adds to the turn total.
5. Come back the same way.

Done when: what Alm sent for the quests is handed in, or only the syrup is left for Act 6. Save in slot 1.
:::
