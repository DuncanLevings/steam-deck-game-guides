---
id: 047-swamps-of-duma
title: "Swamps of Duma"
spoilerTitle: "Swamps of Duma"
summary: "Hold out for six turns, then go back to the hamlet once."
est: 45m
deathRisk: high
---

The high priest himself waits in the last swamp before the tower. You don't have to beat him.

::area[Swamps of Duma]{ends="no enemy is left in the swamp"}

::::step{#047-swamps-of-duma-beat-jedah-by-turn-5 at="Turns 3 to 5, during the battle below" kind=boss priority=optional est=7m when="vanilla" missable="He leaves for good during the enemy's turn 6" ifSkipped="One Dracoshield and 500 renown less. Nothing in the 100% needs them" risk="His spell does 37 before Resistance to anyone who attacks within three tiles"}
### Optional: beat Jedah by turn 5
**Decide on turn 3.** Try it only if all of this is true. Otherwise go on with the [step below](step:047-swamps-of-duma-survive-against-jedah).

- Celica knows [Ragnarok](db:magic/spell-ragnarok), has at least 18 Attack and 15 Speed, and holds the **Mage Ring**.
- Two or more Fiends are already dead.
- Three more people can touch him without dying: from four tiles away with a Longbow, or with halved magic (Dread Fighters, Hexlock Shield).

He drops a [Dracoshield](db:items/item-dracoshield).

:::threats
- He has 52 HP, 29 Defence and 25 Resistance, and heals 10 a turn.
- Only **every fourth fight** against him does damage. The three before it do nothing.
:::

:::plan
1. Three people attack him one after the other. The damage is zero, and that's right.
2. **Celica** attacks **fourth**, with Ragnarok, from **four tiles** away. He can't answer from there. She pays 10 HP a cast.
3. She does about 26 a turn. Repeat it on turns 4 and 5.
4. Heal the three and Celica after every turn.

**When it goes wrong:** move everybody four tiles away from him. He never attacks on his own turn.
:::

Done when: he's beaten, or turn 5 is over and you let him go.
::::

:::::step{#047-swamps-of-duma-survive-against-jedah at="The whole map" kind=boss priority=required est=28m learn="hb:04-zero-loss#before-you-end-a-turn" risk="The army starts in two halves with swamp between them. Five Fiends hit hard enough to kill a mage in one blow"}
### Hold out against Jedah
**Goal:** no enemy left on the map. You lose if Celica falls. **Jedah** withdraws by himself during the enemy's turn 6 and takes the floating eyes with him. The Fiends stay until you've beaten them.

- Your army starts **split**: one half with Celica on the **eastern** bank, one on the **western** bank. You may bring sixteen.
- **Swap places on the preparation screen.** Each bank needs a front unit, a healer and at least two people with spells against monsters.
- East: Celica, Saber, Mae, Boey and your rider. West: a second Dread Fighter, Genny, Leon and the sisters.
:::variant{when="!mod:lunatic"}
- **Valbar** goes west, with the best shield.
- The **Hexlock Shield** goes to a front unit in the **east**, near Jedah.
:::
:::variant{when="mod:lunatic"}
- **Don't try to beat Jedah.** Nobody here can hurt him.
- The Fiend that starts furthest **northwest** drops a [Gradivus](db:items/item-gradivus). Kill it before you end the battle.
- Start everybody on the southernmost tiles. **Boey and the sage go west** here: only spells hurt the Fiends.
:::
- Save in slot 1.

Map facts: [The Swamps of Duma](db:maps/map-swamps-of-duma).

::::threats
- **Five Fiends** come at you from turn 1, 4 tiles a turn. The swamp doesn't hurt them.
- **Mogalls**, floating eyes: one at the start, more from Jedah. A wounded one may split in two.
:::variant{when="!mod:lunatic"}
- Three Fiends hit for 34 before Defence, two throw spears for 29 from two tiles. 47 HP, 23 Defence, 12 Resistance.
- Jedah never attacks on his own turn. He only answers with 37 magic damage within three tiles.
:::
:::variant{when="mod:lunatic"}
- **All five Fiends hit for 62 before Defence, from up to two tiles.** 79 HP, 52 Defence, but only 15 Resistance. Swords do half.
- **Jedah attacks:** 58 before Resistance within three tiles, and he walks towards you.
:::
::::

::::plan
:::variant{when="!mod:lunatic"}
1. **Turn 1:** nobody goes into the swamp. In both halves the front unit stands on a **forest** tile, the mages two rows behind.
:::
:::variant{when="mod:lunatic"}
1. **Turn 1:** nobody goes into the swamp. Both halves walk **south**, until everybody is at least seven tiles from every Fiend.
:::
2. **The Fiends arrive one at a time.** Seraphim from Celica, Mae and Genny does triple damage, and a Falcon Knight's lance is good too. Expel doesn't work on them.
:::variant{when="!mod:lunatic"}
3. Two or three spells kill one. Then heal the front unit.
4. **Mogalls:** kill each in one turn or leave it. Any spell does, they have 4 Resistance.
5. **Stay four tiles away from Jedah** until turn 6 is over.
:::
:::variant{when="mod:lunatic"}
3. **Nobody ends a turn within six tiles of a Fiend,** apart from Valbar with the best shield, if he survives a hit. Let one step up to seven tiles or less, then kill it in one turn with two or three people who cast Seraphim. Move back again.
4. Count Jedah's reach every turn, seven tiles, and stay out of it until turn 6 is over. Move the whole eastern half away if he comes closer.
5. Swords, bows and lances hardly scratch a Fiend. Those people only block or stay back.
:::
6. Finish the last Fiends calmly after he's gone.

**When it goes wrong:** both halves walk south along their bank. The Fiends can't catch you. From turn 3 you can **Retreat**: the enemies you've beaten stay beaten.
::::

:::variant{when="!mod:lunatic"}
Add this battle's turns to your count. Safe target: 8.
:::

Done when: the battle is over and everyone lives. Save in slot 1.
:::::

::area[One last visit to the hamlet]{ends="Celica's army is ready for the tower"}

::::step{#047-swamps-of-duma-prepare-in-the-hamlet at="Sage's Hamlet" kind=prep priority=required est=10m learn="hb:12-celica-team#equip-and-keep-act-by-act,hb:08-forging#what-to-forge" missable="This is the last smithy, the last peddler and the last quiet place for Celica's army before the tower takes it off the map" ifSkipped="The army goes into the last battle of the story with unfinished weapons"}
### Prepare Celica's army for good
After the tower, her army is gone from the map until the last battle of the story, and it fights there with what it holds. The tower lets only **ten** people in, so equip everyone here.

1. Walk back through Duma Gate to **Sage's Hamlet**.
:::variant{when="!mod:lunatic"}
2. **Third peddler:** send the [Hexlock Shield](db:items/item-hexlock-shield) back to Alm. He needs it.
:::
:::variant{when="mod:lunatic"}
2. The new Mage Ring from Duma Gate goes to **Boey**. If a peddler is still free, use him now.
:::
3. **Smithy:** spend all of Celica's **silver**: Leon's bow, Saber's sword, then the rider's lance. **Keep the gold** for Act 6.
4. Read the new base conversations: the old sage and the rider have their last ones.
5. **Give everybody their final item** from the convoy, also those who won't climb the tower:

| Who | Item |
|---|---|
| Celica | Beloved Zofia |
| Mae | Mage Ring |
| Saber | His best sword |
| Leon | Killer Bow |
| Palla | The best lance left |
| The rider | Blessed Lance |
| Valbar | The best shield left |
| Genny | Blessed Ring |

Done when: the peddlers are used, the silver is spent and nobody's hands are empty. Save in slot 1, and copy to slot 2.
::::
