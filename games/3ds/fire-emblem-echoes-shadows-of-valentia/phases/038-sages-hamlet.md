---
id: 038-sages-hamlet
title: "Lost Treescape and Sage's Hamlet"
spoilerTitle: "Lost Treescape and Sage's Hamlet"
summary: "A confusing forest, then a hamlet both armies need."
est: 65m
deathRisk: medium
---

The keep's basement opens into a forest where most paths lead in circles. Behind it lies a hamlet. One talk there also changes what Alm's army can do.

::area[Lost Treescape]{ends="you step out of the forest into the hamlet"}

:::::step{#038-sages-hamlet-cross-lost-treescape at="The whole forest" kind=collect priority=required est=30m learn="hb:09-dungeons#exploring-safely,hb:09-dungeons#springs" risk="Fiends hit for more than 24 and hardly feel swords. One rare glowing group is far too strong" ifSkipped="Three weapons and three drinks of Defence less"}
### Cross the forest and open three chests
**Goal:** three chests, the statue, then the exit with the spring. No fight in here is forced.

- **Stone markers** show the way. The ones shaped like **towers** point to treasure, the ones shaped like **people** to the hamlet.
- A wrong exit isn't dangerous: it puts you in the clearing with **Mila's statue**.
- **Chests:** in the top left, in the centre and in the lower right.
:::variant{when="!mod:lunatic"}
- They hold a [Silver Bow](db:items/item-silver-bow), a [Silver Lance](db:items/item-silver-lance) and a [Silver Sword](db:items/item-silver-sword).
:::
:::variant{when="mod:lunatic"}
- They hold a [Radiant Bow](db:items/item-radiant-bow), a [Saunion](db:items/item-saunion) and a [Zweihänder](db:items/item-zweihander).
:::
- Swing your sword at a group first if you want to fight it. **Run from any glowing group.**

Map facts: [Lost Treescape](db:dungeons/dungeon-lost-treescape).

::::threats
:::variant{when="!mod:lunatic"}
- **Fiends:** 44 HP, 24 Attack, 21 Defence, only 11 Resistance and very slow.
- **Arcanists** hit for 15 to 20 with magic.
- **Entombed:** 18 HP, 3 Defence and 18 Attack. Easy experience, but keep mages behind the front.
:::
:::variant{when="mod:lunatic"}
- **Fiends:** 76 HP, 47 Attack and 51 Defence. Swords do half. Only 15 Resistance.
- **Entombed** strike **twice for 53**. Walk around every group that has them.
- **Arcanists** hit for 30 and more with magic.
:::
::::

::::plan
1. You come in at the **bottom left**. Follow the tower stones to the chests first.
2. Take any exit to the **statue**: pick up the [Mana Herbs](db:items/item-mana-herbs) and change everybody who has the level.
3. Now follow the **people-shaped stones** to the top right.
4. **Spring just before the exit:** +1 Defence, three drinks. All three for **Celica**.
:::variant{when="!mod:lunatic"}
5. **Good training:** a group that contains Entombed. Valbar in front, and the people who lack levels take the kills.
6. **Against Fiends** use spells from two tiles, two casts each.
:::
:::variant{when="mod:lunatic"}
5. **Against Fiends** use spells only, from behind a Dread Fighter at full HP, and one Fiend at a time.
:::

**When it goes wrong:** retreat from turn 3, offer food at the statue and take another way. The groups don't guard the chests.
::::

:::variant{when="!mod:lunatic"}
Add the turns of every fight to your count. Safe target: 3 each, and no more than two fights.
:::

Done when: the three chests are open, the spring is empty and you're at the exit in the top right.
:::::

::area[Sage's Hamlet]{ends="Celica's army rests and you switch to Alm"}

:::step{#038-sages-hamlet-meet-halcyon at="The sage's house" kind=unlock priority=required est=4m ifSkipped="Alm can't change class, and Celica can't leave the hamlet by road"}
### Talk to Halcyon first
1. Go into the **sage's house** and talk to **Halcyon**. A long scene plays.
2. From now on **Alm** can change class at a Mila statue, and the hamlet's road to the world map is open.

Done when: the message about Alm has appeared.
:::

::::step{#038-sages-hamlet-collect-the-hamlet at="House, meeting hall, smithy and square" kind=collect priority=required est=20m learn="hb:08-forging#what-to-forge,hb:10-supports#base-conversations" ifSkipped="Two strong foods, a ring and a memory prism are left behind"}
### Collect the hamlet and forge
1. **Sage's house:** take the [Soma](db:items/item-soma), the [Ambrosia](db:items/item-ambrosia) and **Memory Prism 5**.
2. **Celica** eats both.
3. **Meeting hall:** take the [Grimoire Ring](db:items/item-grimoire-ring), Wine and a **Sweet Cookie**. The ring adds 5 to magic. Whichever mage has no Mage Ring gets it.
4. Somebody eats the **Sweet Cookie** once, for the food accolade. **Keep** the wine.
5. **Smithy:** take the Drinking Water, then forge:
:::variant{when="!mod:lunatic"}
   - Leon's Silver Bow one star for 15 silver, then into a [Killer Bow](db:items/item-killer-bow) for 100. Have none? Use the one from the forest.
   - With the silver left, stars on Saber's sword.
:::
:::variant{when="mod:lunatic"}
   - A star on Leon's Killer Bow for 100 silver.
   - With the silver left, a star on the sword of your best Dread Fighter.
:::
6. Read the new base conversations, the new rider's second talk among them.
7. **Leave the three peddlers in the square alone.** Their turn comes [later](step:046-parcels-send-every-parcel).

**Keep** every Gold Mark you don't need here, and all three Mana Herbs.

Done when: the prism is taken, Celica has eaten and the bow is forged.
::::

:::step{#038-sages-hamlet-start-do-you-ear-what-i-ear at="The meeting hall" kind=prep priority=required est=6m ifSkipped="The quest can still be started in Act 6"}
### Accept Do You Ear What I Ear?
1. **Meeting hall:** talk to the **old man**. Remember what he says about hurting the high priest.
2. Leave the hall, visit another place and come back. A **Medical Scholar** stands there now. Accept **Do You Ear What I Ear?**
3. He wants three [Gargoyle Ears](db:items/item-gargoyle-ear). Only some Gargoyles drop them, 1 in 20. **Don't hunt for them now.** Keep each one you find: Act 6 has plenty of Gargoyles.
4. Save in slot 1.

Done when: the quest is in your list.
:::

:::step{#038-sages-hamlet-switch-to-alm at="The world map" kind=prep priority=required est=2m learn="hb:05-two-armies#who-moves-when"}
### Leave Celica here and switch to Alm
Celica's next battle is her hardest. Things from Alm make it easier, and he has to win them first.

1. Step out onto the world map, so that Celica's army stands on the hamlet.
2. Save in slot 1 and switch to **Alm** with **L**.

Done when: Alm's army is the active one.
:::
