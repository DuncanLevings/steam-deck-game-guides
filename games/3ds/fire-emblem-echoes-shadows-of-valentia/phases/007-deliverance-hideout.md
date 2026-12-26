---
id: 007-deliverance-hideout
title: "Deliverance Hideout"
spoilerTitle: "Deliverance Hideout"
summary: "New recruits, a statue and springs before the hardest battle of the act."
est: 55m
deathRisk: low
---

An underground graveyard with the resistance at its far end. No fight here is needed for the story, but a few make the next battle much easier.

::area[The hideout]{ends="you leave for Zofia Gate"}

::::step{#007-deliverance-hideout-meet-the-deliverance at="Straight to the command post, then back to the entrance" kind=recruit priority=required est=15m learn="hb:11-alm-team#the-core-ten,hb:10-supports#base-conversations"}
### Meet the Deliverance
1. At the **entrance**, talk to the archer. He won't join yet.
2. Go into the dungeon and save. The big door straight ahead opens only from the other side. Take the wide hallway on the **right** and follow it round.
3. The dead walk here. They're slow: go past them, or strike first if one blocks the way.
4. At the end lies the **command post**. After the scene, :spoiler[[Clive](db:units/unit-clive)] joins by himself.
5. Talk to :spoiler[[Forsyth](db:units/unit-forsyth)] and say **yes**.
6. On the way back, open the **big door** from this side. It's a short cut now.
7. At the entrance, talk to :spoiler[[Python](db:units/unit-python)] again and say **yes**.
8. All three have a first base conversation in these rooms. Read them. If someone is missing, leave the place and enter again.

:spoiler[Forsyth and Python] must both stay alive: a later scene needs the two of them.

Done when: eleven people are in the party and the three new talks are read.
::::

::::step{#007-deliverance-hideout-collect-items-and-use-the-springs at="The side rooms, then behind the command post" kind=collect priority=required est=28m learn="hb:09-dungeons#springs,hb:09-dungeons#fatigue" risk="Now and then a fight holds an Entombed, a quick mummy that can fell almost anyone in one round. A glowing group is worse: leave the dungeon"}
### Collect items and use the springs
Ten people can go in at once. Leave one of the new ones out. Save before each fight.

1. **Right side:** a small room behind a breakable entrance. The chest holds an [Iron Bow](db:items/item-iron-bow) for :spoiler[Python].
2. **Left side**, seen from the entrance: break the blocked wall into the large room. The chest holds a [Silver Purse](db:items/item-silver-purse).
3. Break pots, barrels and crates in every room for silver.
4. **Fight two to four groups**, one at a time. The dead have a lot of health and hardly any armour or Resistance. Gray's Lightning Sword and Kliff's Fire fell them, Lukas holds the doorway.
:::variant{when="!mod:lunatic"}
   - Skeletons have armour and hit harder: 12 Attack. Use magic on them.
   - An **Entombed** has 18 HP, 3 Defence and 8 Resistance: use swords, lances and bows on it, not magic or the Lightning Sword. Alm and a second fighter kill it in one turn. It must never reach a healer.
   - These battles count towards your turns. Add them.
:::
:::variant{when="mod:lunatic"}
   - Skeletons do 9 to 11 a hit to Alm. Use magic on them.
   - An **Entombed** has 29 to 34 Attack and kills anybody. Keep everyone out of its reach, 7 tiles, and kill it in one turn from a distance: 26 to 31 HP, almost no armour. If you can't, Retreat from turn 3.
:::
5. In the **command post**, take the [Mana Herbs](db:items/item-mana-herbs).
6. Behind it lie three tufts of grass and the springs: the **left** one gives Defence, the **right** one **Attack**. Three drinks for both together. Use all on the right:
   - **Alm:** two.
   - **Silque:** one. Warp reaches half her Attack in tiles.

Done when: both chests are open and the springs are dry.
::::

::::step{#007-deliverance-hideout-change-classes-for-the-gate at="The statue in the command post" kind=prep priority=required est=12m learn="hb:06-classes#when-to-change,hb:06-classes#best-class-for-each-unit"}
### Change classes for the gate
Most units change again at **level 7**. Do it as soon as someone gets there. If Lukas or :spoiler[Clive] is one level short, fight one more group for it.

- **Lukas** → [Knight](db:classes/class-knight). The most important one: 34 HP and 12 Defence. Your wall for the next battle.
- :spoiler[Clive] → [Paladin](db:classes/class-paladin). He joins at level 6.
- **Gray** → [Myrmidon](db:classes/class-myrmidon).
- **Tobin** and :spoiler[Python] → [Sniper](db:classes/class-sniper): one tile more reach. Probably not yet.
- :spoiler[Forsyth] → [Knight](db:classes/class-knight), later.
- **Silque** stays a Cleric. At level 7 she has **Warp**, **Faye** has [Physic](db:magic/spell-physic) at level 6.

Then look at Gray's arts. The next battle is much shorter if he already knows [Foudroyant](db:arts/art-foudroyant): twenty fights with the Lightning Sword.

:::variant{when="!mod:lunatic"}
If he has it, let **Alm** carry the sword for the remaining fights here. Two people with the art are better than one.
:::

Done when: Lukas is a Knight, everyone else at level 7 has changed too, and the file is saved.
::::
