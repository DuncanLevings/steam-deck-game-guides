---
id: 024-desaix-fortress
title: "Desaix's Fortress"
spoilerTitle: "Desaix's Fortress"
summary: "A prisoner must survive. The fortress holds a sword made for Alm."
est: 85m
deathRisk: high
---

Mathilda is locked up in Desaix's Fortress. The only way in on foot is one tile wide, and that helps you more than it helps them.

::area[The battle]{ends="the last enemy falls"}

:::::step{#024-desaix-fortress-win-with-mathilda-alive at="Desaix's Fortress, outside the wall" kind=boss priority=required est=60m learn="hb:04-zero-loss#witches-and-summoners,hb:07-arts-and-magic#healing-spells" missable="Mathilda is lost for good if she falls in this battle" risk="Whoever walks into the hall first is shot from both sides, and the boss throws spears from two tiles away"}
### Win with Mathilda alive
**Goal:** defeat every enemy. You lose if Alm falls. **Mathilda must live too:** she is a green ally in a closed cell in the far north, and she looks after herself.

- **The map:** you start in the woods south of the fortress. A **corridor one tile wide** with stairs leads north into a wide hall. The hall's middle row has three tiles that heal.
- **Places:** Alm and eleven more. The most important are your best wall, all mages, both archers, Silque, and **Faye with [Physic](db:magic/spell-physic)** (Cleric level 6). Physic heals from far away and can reach the cell.
- **Gear:** the best shield on Lukas, the [Lightning Sword](db:items/item-lightning-sword) on Gray.
:::variant{when="!mod:lunatic"}
- With the [Dracoshield](db:items/item-dracoshield) Lukas takes almost nothing here. Nothing drops.
:::
:::variant{when="mod:lunatic"}
- The boss drops a **Javelin**.
:::

Map facts: [Desaix's Fortress](db:maps/map-desaixs-fortress). Save in slot 1.

::::threats
- **A Witch** warps in beside one of you on the first turns.
- **Two Archers** wait at the left and right end of the hall, **a third, weaker one** beside **Desaix**. They walk up to four tiles and then shoot, so they cover the hall **and the corridor**. Only the ground south of the corridor is safe from them.
- **Two Knights** near the entrance wake together. **Desaix** wakes together with the other two Knights.
- **All of them can see the top of the corridor.** Whoever stands there takes one Knight, Desaix's Javelin, thrown over the Knight, and up to three Archers in the same turn.
- **A Cantor** in the northeast corner calls **Revenants** into the hall again and again, sometimes into the cell. They only stop when he is dead.
:::variant{when="!mod:lunatic"}
- The two Archers do 14, the weak one 9, the Knights 17 to 21, minus Defence. Desaix's Javelin does 27 minus Defence from one or two tiles away.
:::
:::variant{when="mod:lunatic"}
- The two Archers do 19, the weak one 16, the Knights 32, minus Defence. Desaix's Javelin does 37 minus Defence from one or two tiles away. He has 37 Defence, so blades do nothing to him.
:::
::::

::::plan
1. **Turns 1 and 2:** stay south of the corridor in a tight block, healers in the middle. Kill the Witch as soon as she lands.
2. **Turns 2 to 4:** Lukas climbs the corridor and stops on its **last tile, still between the walls**. Only one enemy can stand next to him. The Archers reach him too, and **anybody on the tiles behind him**. So for now everybody else stays south of the corridor. Faye heals him from there.
3. The four Knights and Desaix wake and come to him. Only one Knight at a time fits in front of Lukas, but **Desaix throws over him**. Heal Lukas to full every turn. The Archers come forward to shoot: hit those first, with your own bows. Then mages shoot past Lukas from the tiles behind him. As long as an Archer lives, only somebody with full HP ends a turn there. Knights have almost no Resistance.
4. Kill the Revenants with magic too. They have almost no Resistance.
5. When the entrance is empty, take out any Archer who is left, one after the other.
6. Then the **Cantor**: go up the east side of the hall with archers and Clair. Clair must not fly in before all three Archers are dead.
7. **Desaix:** when he steps up to throw, or once the Knights are dead, use every mage and the Lightning Sword on him in one turn. He is slow, so nearly everybody strikes twice.
8. Look at **Mathilda's HP** every turn. Heal her with Physic when she has lost a third.
:::variant{when="mod:lunatic"}
9. **Before Lukas climbs, add it up:** 32 from a Knight, 37 from Desaix, 19, 19 and 16 from the Archers, each minus his Defence. Desaix strikes slow units twice. If that is more than his HP, don't climb. Choose **Retreat** from turn 3 on and train on [Band of Bandages](db:maps/map-band-of-bandages) first.
10. Nobody but Lukas ends a turn within six tiles of Desaix or in an Archer's marked reach.
:::
::::

**Once they are awake,** Lukas may step back to the corridor's south end. It takes longer, but only one enemy comes out at a time.

:::variant{when="!mod:lunatic"}
A safe battle takes about 11 turns. Add this battle's turns to your count.
:::

Done when: the fortress is yours and Mathilda is alive. Save in slot 1.
:::::

::area[Inside the fortress]{ends="you leave the fortress"}

:::step{#024-desaix-fortress-ask-mathilda-to-join at="Inside, the prison" kind=recruit priority=required est=5m}
### Ask Mathilda to join
1. Enter the fortress and go to the **prison**. Pick up a **Wine**.
2. Talk to [Mathilda](db:units/unit-mathilda) and say **yes**.
3. Give her the **Ridersbane**. From now on she is your best rider. Clive gets the [Steel Lance](db:items/item-steel-lance) from the hall, or any other you own.
4. Read her base conversation.

Done when: Mathilda is in Alm's army and holds the Ridersbane.
:::

::::step{#024-desaix-fortress-collect-the-royal-sword-and-the-treasury at="Inside, the hall and the war room" kind=collect priority=required est=12m learn="hb:07-arts-and-magic#how-arts-are-learned" missable="The Royal Sword is gone for good once Alm has won at Rigel Castle in Act 4"}
### Take the Royal Sword and empty the war room
1. **Hall:** [Steel Lance](db:items/item-steel-lance), Honey. Clive may use the lance, but **don't forge or sell it**. Celica may still need it in Act 4.
2. **War room, the chest:** [Royal Sword](db:items/item-royal-sword).
3. **War room, the rest:** Ram Wine, [Pegasus Cheese](db:items/item-pegasus-cheese), [Exotic Spice](db:items/item-exotic-spice), Silver Purse++ (100 silver marks).
:::variant{when="!mod:lunatic"}
4. Also in the war room: a **Cog**.
:::
:::variant{when="mod:lunatic"}
4. Also in the war room: a **Gold Mark**.
:::
5. Equip the Royal Sword on **Alm** and leave it there in every fight. It heals him a little each turn, and he learns [Subdue](db:arts/art-subdue) after 5 fights, [Double Lion](db:arts/art-double-lion) later, and his strongest art after 50.
6. **Don't sell the Exotic Spice.** It is worth gold, and gold is counted much later.

Done when: Alm wears the Royal Sword and both rooms are empty.
::::

:::step{#024-desaix-fortress-buy-the-ring-from-alessio at="Inside, the war room" kind=collect priority=required est=8m missable="He only has an offer if Celica finished Corraling Coral. Buy before Act 4 starts" ifSkipped="You lose the Coral Ring, 200 renown and the five-lance quest that follows on Celica's side"}
### Buy the ring from Alessio
1. In the **war room**, talk to **Alessio**, the merchant (quest **A Bargain Bauble**).
2. Pay **30 silver marks**. You get a [Coral Ring](db:items/item-coral-ring) and 200 renown.
3. Give the ring to the unit with the lowest Resistance who has no weapon to hold, or keep it for mage battles: 4 Resistance and a little healing each turn.

**He isn't there?** Then Corraling Coral is still open. Switch to Celica, hand in five Coral Fragments at the pier in Zofia Harbor, and come back.

Done when: the Coral Ring is yours.
:::
