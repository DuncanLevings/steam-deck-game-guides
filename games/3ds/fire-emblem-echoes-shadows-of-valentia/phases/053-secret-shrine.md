---
id: 053-secret-shrine
title: "Secret Shrine"
spoilerTitle: "Secret Shrine"
summary: "An unmarked cave with Alm's last statue and springs before the castle."
est: 75m
deathRisk: medium
---

East of Rigel Falls lies a cave that isn't marked on the map. No fight in it is forced. It has the last statue before Rigel Castle.

::area[Secret Shrine]{ends="Alm's army is ready for the castle road"}

::::step{#053-secret-shrine-explore-the-shrine at="The poison cave, the statue room and the back room" kind=collect priority=required est=40m learn="hb:09-dungeons#exploring-safely" risk="Poison ground costs 5 HP a turn in a fight, and strong groups walk about"}
### Explore the shrine
**Take ten:** everybody who is due a class change, Alm, two healers, Lukas or Forsyth.

1. From **Rigel Falls** walk **east** and look for the opening. Save in slot 1 first.
2. **Statue room:** [Mana Herbs](db:items/item-mana-herbs) and [Duma Moss](db:items/item-duma-moss). **Keep the moss** for a quest in Rigelian Village.
3. **Back room, two chests:**
:::variant{when="!mod:lunatic"}
   - [Nectar](db:items/item-nectar) and a **Gold Mark**
:::
:::variant{when="mod:lunatic"}
   - [Nectar](db:items/item-nectar) and a **Gold Purse**, 5 gold for the forge
:::
4. **Alm eats the Nectar.**
:::variant{when="!mod:lunatic"}
5. **The roaming groups are good training.** [Entombed](db:classes/class-entombed) here are slow, have about 20 HP and give huge experience. Let weak units take them.
6. **Revenants** have no Resistance: burn them from two tiles. **Brigands** hit for 25: only a Baron stands in front.
7. The spring in the back room that brings people back stays unused.
:::
:::variant{when="mod:lunatic"}
5. **Walk round every group.** Revenants have over 90 HP, Brigands 100, and the Entombed strike twice for about 50. Strike none of them.
6. **Caught anyway?** Pull into a corner. From turn 3 you can **Retreat**. The chests don't depend on any fight.
:::

:::variant{when="!mod:lunatic"}
Add the turns of every fight here to your count. Two or three short ones are fine.
:::

Done when: both chests are empty and the Duma Moss is in the convoy.
::::

::::step{#053-secret-shrine-use-the-springs-and-change-classes at="The springs and the Mila statue, then Rigelian Village" kind=prep priority=required est=35m learn="hb:06-classes#best-class-for-each-unit,hb:09-dungeons#springs,hb:08-forging#what-to-forge" risk="A class change can't be undone"}
### Use the springs, change classes, forge
1. **Defence spring, three drinks: all three for Alm.**
:::variant{when="mod:lunatic"}
2. **Luck spring in the back room, four drinks: all four for Alm.** Luck lowers the enemies' chance of a critical hit against him.
:::
3. Save in slot 1. **Leave slot 2 alone:** it still holds the moment before the tower roof.
4. **Every change that's due:** Baron, Gold Knight, Dread Fighter and Bow Knight at 10, Saint, Sage and Falcon Knight at 12, Priestess at 14.
:::variant{when="mod:lunatic"}
   Delthea waits until 16 as a Mage: she learns Ragnarok there. Luthier waits until 15 for Sagittae.
:::
5. **Offer food** at the statue until nobody is tired.
6. Walk back to **Rigelian Village** once. Read the new base conversations of Clive, Tatiana and Zeke. Then forge:
:::variant{when="!mod:lunatic"}
   - the Ridersbane to **+3**, if it isn't yet
   - Python's **Killer Bow**
   - the Royal Sword +1, if a gold is left
:::
:::variant{when="mod:lunatic"}
   - **both Rhomphaias to +3**: each 50 silver, then 50 silver and 1 gold, then 100 silver and 2 gold
   - Python's **Killer Bow** with silver only
:::

**Good enough for the next battle:** Lukas and Forsyth are Barons, Gray is a Dread Fighter, Mathilda and Clive are Gold Knights, Python and Tobin are Bow Knights.
:::variant{when="!mod:lunatic"}
**Somebody is short of it?** Fight the Entombed until he has his level.
:::
:::variant{when="mod:lunatic"}
**Somebody is short of it?** Play a run of [Lords of the Grave](step:043-levels-3-level-alms-army) and come back to the statue.
:::

Done when: the springs are empty, no class change is open and the best lance is forged. Save in slot 1.
::::
