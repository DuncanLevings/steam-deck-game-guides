---
id: 033-temple-of-mila
title: "Temple of Mila"
spoilerTitle: "Temple of Mila"
summary: "The end of Celica's Act 3."
est: 85m
deathRisk: high
---

The temple on the hill is held by enemy soldiers. They stand in groups and wait, and each group can be fought on your own ground.

::area[Temple of Mila]{ends="Mikhail and his men are beaten"}

:::::step{#033-temple-of-mila-win-the-battle at="The whole map" kind=boss priority=required est=50m learn="hb:04-zero-loss#enemy-orders" risk="Four mages wake together and strike from three tiles away. Snipers shoot fliers down in one or two hits"}
### Win at the Temple of Mila
**Goal:** defeat every enemy. You lose if Celica falls. You may bring Celica and thirteen more.

- You start in the **southern field**. The only way up leads over the **stairs in the middle**, between cliffs.
- Upstairs, a wide terrace lies in the **west**. The temple itself is **walled**, with one door on its south side.
- **Celica should hold [Beloved Zofia](db:items/item-beloved-zofia) by now.** If you still have the Golden Dagger, the smithy in Mountain Village makes it for 1 gold.
- Bring the people with the highest **Resistance**, all healers, Leon and all three sisters.
:::variant{when="mod:lunatic"}
- **Drops:** **Mikhail's** [Mage Ring](db:items/item-mage-ring), a Gold Mark from the mage beside him, and a [Killer Bow](db:items/item-killer-bow) from the northwestern Sniper on the terrace. The bow is for Leon.
:::
- Save in slot 1.

Map facts: [Temple of Mila](db:maps/map-temple-of-mila).

::::threats
- **Mikhail**, a Cantor in the temple, never leaves his place. He summons **Gargoyles** that fly at you. He never attacks first, but answers blows from up to three tiles away with Mire.
- **An Arcanist** beside him heals, **a Sniper** near him guards the walls.
- **The terrace:** four Arcanists who wake **together**, and two Snipers.
- **One more Arcanist** stands alone in the northwest.
:::variant{when="!mod:lunatic"}
- The lone Arcanist never leaves his place.
- Mire does 23 before Resistance, Mikhail's up to 29. The Snipers hit for 17, triple against fliers.
:::
:::variant{when="mod:lunatic"}
- The lone Arcanist waits, but he walks up to four tiles to strike.
- Mire does 33 before Resistance, the lone Arcanist's 39. Mikhail answers for 41, from up to five tiles away. The Snipers hit for 28 to 30: **no flier may enter any bow's reach until all three Snipers are dead.**
:::
::::

::::plan
1. **Turns 1 to 3:** walk up the middle stairs as one group. Leon and Seraphim shoot the Gargoyles down.
2. **Stop at the edge** of the terrace. Press **A** on the Arcanists to see their reach.
3. **Wake them on purpose:** one unit with full HP and high Resistance steps just inside, everybody else stays outside.
4. They come down to you. Kill them in the field with swords and bows, as many as you can in one turn. Heal at once.
5. **The terrace Snipers:** Leon alone, from five tiles, or a shielded Valbar as a target while the others close in.
6. **The lone Arcanist:** three people reach him in one turn, from the side.
7. **The Sniper in the temple:** Leon through the wall or from the door. Only then does **one flier** cross the wall and open the way from inside.
8. **Mikhail:** heal first and put everybody in place, then all in one turn: Saber with his best sword, Mae with Aura, the three sisters. If somebody has to wait near him, let them stand on a healing tile.
:::variant{when="mod:lunatic"}
**Your bait** for the Arcanists is a Dread Fighter at full HP. For the Snipers it is Valbar with the Silver Shield: their Killer Bows are often critical, for triple damage. Never wake the terrace and the temple in the same turn.
:::

**When it goes wrong:** from turn 3 on, **Retreat** at the start of your turn. The beaten stay beaten.
::::

:::variant{when="!mod:lunatic"}
Add this battle's turns to your count. Safe target: 10.
:::

Done when: the battle is won and the accolade **Temple Liberator** appears.
:::::

::area[Inside the temple]{ends="the sluice gate is open"}

::::step{#033-temple-of-mila-collect-the-temple-and-open-the-sluice at="Every room of the temple" kind=collect priority=required est=20m learn="hb:06-classes#when-to-change,hb:09-dungeons#springs" ifSkipped="Act 3 doesn't end, and Alm can't go on"}
### Collect the temple and open the sluice
Copy your save to slot 2 first.

1. **Entrance:** take the Honey.
:::variant{when="!mod:lunatic"}
   Take the **Cog**.
:::
:::variant{when="mod:lunatic"}
   Take the **Gold Mark**.
:::
2. **Mila's statue:** take the second Honey. Change everybody whose class change is due.
3. **Basement:** the spring gives **experience**, two drinks. Use it on somebody just short of a class change, then go back to the statue.
4. **Mila's Chamber:** take the [Dragon Scale](db:items/item-dragon-scale). A long scene follows, and :spoiler[Celica becomes a **Princess**].
5. **Now Celica eats** the Nethergranate and both Pegasus Cheeses. Before this scene they were worth less, because the class change lifts low stats anyway.
6. **Control room:** pick up what lies there, then talk to the **old man**. He opens the sluice gate.
7. Talk to everybody in the temple, and read the new base conversations.

**Keep one Honey** for the last step.

Done when: all rooms are empty, Celica has her new class, and the old man has opened the gate.
::::

::area[Two last quests]{ends="you switch to Alm"}

:::step{#033-temple-of-mila-finish-mythic-medicine at="The temple hall" kind=collect priority=required est=5m ifSkipped="50 silver and 100 renown less"}
### Accept or finish Mythic Medicine
1. **Hall:** talk to the **Distraught Lady** and accept **Mythic Medicine**. She needs a [Medicinal Syrup](db:items/item-medicinal-syrup).
2. **If Celica has a syrup**, hand it over: 50 silver and 100 renown.
3. **If she hasn't**, that's normal. The tavern in Novis Greatport brews one from **three Mana Herbs**. You have two, from the statues in Seabound Shrine and Dragon Shrine. **Don't use them.** The third lies at a statue Celica reaches in Act 4.
4. The quest doesn't close. You can hand it in during Act 4 or in Act 6.

Done when: the quest is finished, or it's on your list and both Mana Herbs are in the convoy.
:::

:::step{#033-temple-of-mila-finish-sweet-treats at="Zofia Harbor, tavern" kind=collect priority=required est=10m ifSkipped="One quest stays open until your next visit to the harbor"}
### Finish Sweet Treats
1. Walk back to **Zofia Harbor** with one Flour, one Butter and one **Honey**.
2. **Tavern:** give them to the tavernkeep's wife. She bakes a Sweet Cookie.
3. **No Butter?** Break crates in Dragon Shrine, or leave this quest for your next visit. It doesn't close.
4. Save in slot 1. Celica's part of Act 3 ends here.

Done when: the quest is finished, or you've noted which ingredient is missing.
:::
