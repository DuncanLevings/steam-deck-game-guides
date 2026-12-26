---
id: 003-thieves-shrine
title: "Thieves' Shrine"
spoilerTitle: "Thieves' Shrine"
summary: "The first dungeon. Everyone gets a real class here."
est: 80m
deathRisk: medium
---

In a dungeon you walk around yourself, and enemies roam the rooms. Behind the boss wait a healer and a statue that turns the villagers into real fighters.

::area[The first cave]{ends="you walk into the boss room"}

::::step{#003-thieves-shrine-explore-the-shrine at="Everything before the boss room" kind=collect priority=required est=25m learn="hb:09-dungeons#exploring-safely,hb:09-dungeons#fatigue,hb:08-forging#silver-and-gold" risk="A glowing enemy is a rare group far above your level. Turn round and leave the shrine"}
### Explore the shrine
**A** swings Alm's sword, **B** runs, **X** opens the menu. You can save there whenever nothing is chasing you.

1. Talk to the guard and go in. Cut **all the grass**: each tuft hides a **Silver Mark**. Break every pot, barrel and crate. Alm's first smith comes in Act 3, so keep all the silver.
2. Search the walls for a glint: one spot holds another Silver Mark.
3. A side passage off this first room is **hidden behind stacked crates**. Break the stacks along both side walls until it opens. The chest holds an [Iron Sword](db:items/item-iron-sword). Give it to **Alm** and leave it with him: fighting with it teaches him an art.
4. Three groups of three Brigands walk around. **Hit them with your sword first**: the battle then starts with all of them hurt. Never let them touch your back.
5. Fight the groups **one at a time**, in the entrance of a passage: Alm and Lukas in front, villagers finish. Go for **level 3** with Kliff, Faye and Tobin. All these Brigands count for The Wages of Sin.
6. Health comes back after every battle. **Fatigue** doesn't: when the face beside a unit's health looks tired, feed them or leave.

:::variant{when="!mod:lunatic"}
Dungeon battles count towards your turns as well. Add them.
:::

Done when: the Iron Sword is yours, the grass is cut, and Tobin, Kliff and Faye are level 3. Save.
::::

::area[The boss room]{ends="the boss falls"}

:::::step{#003-thieves-shrine-beat-the-boss at="The whole room" kind=boss priority=required est=25m learn="hb:04-zero-loss#when-a-map-goes-wrong" missable="The boss's Ram Wine drops only when you beat him here. He always has it"}
### Beat the boss
**Goal:** the battle ends as soon as the **Brigand Boss** falls. Alm and five others fight: take all six. You start in the **south**, they stand in the **north**, seven in all. There is no healing spot.

- Save first. Give everyone but Alm some food to hold.
- Beat the others before the boss: they give experience and count for The Wages of Sin.
- Rocks block a few tiles in the middle. Use them to cover your sides.
- Nobody can change class before this fight. The statue is behind it.

Map facts: [Thieves' Shrine](db:maps/map-thieves-shrine).

::::threats
:::variant{when="!mod:lunatic"}
- **Four Brigands** come at once. The **boss**, his **Archer** and one Brigand wait at the north wall until someone is in reach.
- Boss and Archer together do 21 to Kliff or Faye in one turn. That kills them.
:::
:::variant{when="mod:lunatic"}
- **All seven come from turn 1**, the boss too.
- The **boss** has 42 HP and 13 Attack. He strikes twice at everyone with 6 Speed or less: about 15 to Lukas, and death to any villager.
- The **Archer** does 7 to 9 to a villager from three tiles away.
:::
::::

::::plan
:::variant{when="!mod:lunatic"}
1. **Turns 1 to 3:** stay at the south edge. Alm and Lukas stand in front, Gray beside them. Four Brigands arrive one after the other. Villagers finish them.
2. Heal everybody with food before you go on.
3. **Turn 4:** go north. **Lukas** alone steps into reach of the three who wait. The boss does about 5 to him.
4. Kill the Archer and the last Brigand first.
5. **The boss last:** Alm does about 9 a hit, Gray and Tobin 4 or 5, against 34 HP. Let a villager have the final hit if it is safe.
6. **If it goes wrong:** walk back south out of reach and heal.
:::
:::variant{when="mod:lunatic"}
1. **Turn 1:** go to the **southwest corner**. Alm, Lukas and Gray make a slanting line of three across it, with Lukas in the middle. The villagers fit into the three tiles behind, where no axe reaches them.
2. The four nearest Brigands arrive first. Kill one or two a turn. A villager takes a last hit only when no other enemy can reach that tile afterwards.
3. The **boss** and the Archer reach the line around **turn 4**. Before you end that turn, add up what can hit each of the three: the boss about 15 to Lukas or 18 to Gray, a strong Brigand up to 12, the Archer 6 to 8. **Alm** takes the boss best. If the total beats anyone's health, **Retreat** at the start of the turn.
4. If the Archer has come close, kill him first with everything you have.
5. **The boss last:** everyone strikes once a turn. He needs about eight good hits.
6. **If it goes wrong:** from turn 3 you can **Retreat**, fight another small group for levels, and try again.
:::
::::

:::variant{when="!mod:lunatic"}
Add this battle's turns to your count. Safe target: 6 turns.
:::

Done when: the boss is beaten and you hold the [Ram Wine](db:items/item-ram-wine). Don't use it, it's for the old man in the village.
:::::

::area[The statue room]{ends="you leave the shrine"}

:::step{#003-thieves-shrine-talk-to-silque at="Beside the statue" kind=recruit priority=required est=3m missable="She can never join if Act 1 ends before Alm has talked to her here"}
### Talk to the woman by the statue
1. The room behind the boss has a **statue of Mila**. Talk to the woman beside it, [Silque](db:units/unit-silque).
2. She gives you **Mila's Turnwheel**, which can turn back a battle. This guide doesn't use it to repair mistakes.
3. Say **yes** when she offers to join. She heals and will learn [Warp](db:magic/spell-warp) at level 7.
4. Take the [Mana Herbs](db:items/item-mana-herbs) on the left.
5. Look round the room again: **Silque's** first base conversation is now open. If she isn't there, leave the room and come back.

Done when: Silque is in the party and you've read her talk.
:::

:::step{#003-thieves-shrine-change-the-villagers-classes at="The statue" kind=prep priority=required est=7m learn="hb:06-classes#when-to-change,hb:06-classes#best-class-for-each-unit,hb:02-basics#magic-costs-hp"}
### Change the villagers' classes
A new class lifts every weak stat to its own starting value and never lowers one. The unit begins again at level 1, which is good: low levels rise fast.

1. Save. Examine the **statue** and pick the class change.
2. **Gray** → [Mercenary](db:classes/class-mercenary). His Speed jumps from about 4 to 10.
3. **Tobin** → [Archer](db:classes/class-archer). He hits from up to three tiles away.
4. **Kliff** → [Mage](db:classes/class-mage). Magic ignores armour, but each spell costs him a little health.
5. **Faye** → [Cleric](db:classes/class-cleric). A second healer before the hardest battle of this act.
6. Alm and Lukas stay as they are.

A villager below level 3? Fight another group in the first cave and come back. Don't leave with a [Villager](db:classes/class-villager).

Done when: Gray, Tobin, Kliff and Faye all have their new class.
:::

:::step{#003-thieves-shrine-use-the-springs at="Behind the breakable wall" kind=prep priority=required est=3m learn="hb:09-dungeons#springs"}
### Use the springs
1. Go into the cave behind the statue room and cut the three tufts of grass.
2. One wall there is cracked. **Hit it** and go through. Two springs give water: the **left** one raises **Speed** by 1, the **right** one **HP**.
3. There are only **three drinks for both together**, ever. Use them all on the left:
   - **Alm:** two.
   - **Silque:** one.

Done when: the springs are dry and Alm has 2 Speed more.
:::

::area[Ram Village and back]{ends="you set out for Ram Valley"}

:::step{#003-thieves-shrine-finish-the-sommelier at="Ram Village square, then the first cave" kind=collect priority=required est=17m}
### Finish The Sommelier
1. Save in slot 1. Walk back to **Ram Village** and give the **Ram Wine** to the Greedy Old Man in the square: [Blue Cheese](db:items/item-blue-cheese) and renown. Keep the cheese, someone asks for it later.
2. **Talk to him a second time.** Without this talk the next item doesn't appear.
3. Talk to the **Indignant Woman**. With 20 Brigands beaten you get the [Fruit of Life](db:items/item-fruit-of-life) now. Keep it for Alm and don't eat it yet. If the count is short, you come back later.
4. Return to **Thieves' Shrine**. In the hidden passage, break the jars near the chest: [Mila Carving](db:items/item-mila-carving).
5. Brigands roam the first cave again. Fight a group if The Wages of Sin still needs some, otherwise run past them.
6. Leave through the entrance or with **Evacuate** in the menu.

Done when: The Sommelier is finished and you hold the Mila Carving.
:::
