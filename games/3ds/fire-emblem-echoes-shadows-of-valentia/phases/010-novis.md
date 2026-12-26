---
id: 010-novis
title: "Novis Priory and Cemetery"
spoilerTitle: "Novis Priory and Cemetery"
summary: "Celica sets out with three weak mages."
est: 60m
deathRisk: medium
---

Act 2 follows Celica, with her own army, bag and silver. Her first three friends fall in two or three hits, so the first battles are about standing still in the right place.

::area[Novis Priory]{ends="you walk out to the cemetery"}

:::step{#010-novis-take-mae-boey-and-genny at="On arrival" kind=recruit priority=required est=5m learn="hb:12-celica-team#the-core-ten,hb:02-basics#magic-costs-hp"}
### Take Mae, Boey and Genny
1. Watch the opening scenes. At the priory **entrance**, [Mae](db:units/unit-mae) and [Boey](db:units/unit-boey) join [Celica](db:units/unit-celica) by themselves.
2. Still at the entrance, talk to [Genny](db:units/unit-genny) and say **yes**. She is your only healer in this act.

Their attack spells cost HP: Fire 1, Thunder 2. Genny's **Recover** gives it back.

Done when: Celica, Mae, Boey and Genny are in the army.
:::

:::step{#010-novis-accept-peace-for-the-departed at="Before you leave the priory" kind=prep priority=required est=2m}
### Accept Peace for the Departed
Talk to the **Languid Hermit** at the entrance. The quest asks for 20 Revenants from the cemetery next door, and **only those beaten after this talk count**.

Done when: Peace for the Departed is in your quest list.
:::

::::step{#010-novis-collect-the-priory-and-use-its-springs at="Before you leave the priory" kind=collect priority=required est=8m learn="hb:09-dungeons#springs,hb:10-supports#base-conversations"}
### Search the priory and drink from its springs
1. Search the **entrance**: Flour, Wine, Butter and one more item.
   - Keep one **Flour** and the **Butter** for a quest.
2. The springs offer **Attack** or **Speed** and hold three drinks in total. Choose Attack every time: **Celica twice, Mae once**.
3. Talk to **Mae** and **Genny**. Each has a first conversation here.
4. Remember the **Mila statue** beside the springs. It changes classes later.

:::variant{when="!mod:lunatic"}
The fourth item at the entrance is a [Cog](db:items/item-cog). Show Mila's Turnwheel to the **Anxious Cleric** there to start A Few Gears Short. It needs all nine Cogs and never closes, so keep every Cog.
:::
:::variant{when="mod:lunatic"}
The fourth item at the entrance is a [Gold Mark](db:items/item-gold-mark). Leave the **Anxious Cleric's** quest alone: the nine parts it asks for can't all be found.
:::

Done when: the entrance is empty, all three drinks are used and both talks are read. Save in slot 1.
::::

::area[Novis Cemetery]{ends="the Languid Hermit has thanked you"}

:::::step{#010-novis-clear-novis-cemetery at="First battle" kind=story priority=required est=17m learn="hb:02-basics#terrain,hb:04-zero-loss#before-you-end-a-turn" risk="Nine Revenants all walk towards you from turn 1. Mae and Genny can't take more than two or three hits"}
### Clear Novis Cemetery
All four fight. **Goal:** defeat all nine Revenants, slow walking dead. You lose if Celica falls. You start near the **eastern** edge.

- Before you walk in, give everyone a food item to eat in an emergency. Peace for the Departed must be accepted.
- Your spells hit from two tiles away. Revenants only hit side by side.
- If an enemy group is moving on the map, wait beside its path and attack it yourself. Whoever walks into the other acts first.

Map facts: [Novis Cemetery](db:maps/map-novis-cemetery).

::::threats
- All nine come for the nearest unit, 4 tiles a turn. Look at where they stand before your first move.
:::variant{when="!mod:lunatic"}
- **Two are level 5** (41 HP). They take 5 to 6 HP off Mae or Genny. The other seven are level 1 and hit for 1 to 4.
- They are so slow that Celica, Mae and Genny strike twice.
:::
:::variant{when="mod:lunatic"}
- **Two are level 8** (44 HP). They take 9 HP off Mae and 10 off Genny. The other seven are level 4 and hit for 4 to 7.
- The level 8 ones strike **anyone with a spell ready** twice: 18 off Mae or 20 off Genny in one attack, which kills. All nine strike Boey twice. Check the forecast.
:::
::::

::::plan
1. **Turn 1:** don't advance. Put **Boey** on the **grave** one tile west and three north of Celica's starting tile (+60 avoid). Put **Celica** in the **forest** one tile west and one north of her start (+40).
2. Mae and Genny stay just east of them, where no Revenant can reach.
3. Let them come. Each turn, put two casters on the same Revenant and finish it. Leave the last blow to **Celica** first, Mae second.
4. Genny heals every turn. Anyone below 8 HP steps back or eats.
:::variant{when="mod:lunatic"}
5. Use everyone's spells on the two level 8 ones as soon as they come close. Keep Genny at least six tiles from them.
:::

**Too many at once?** Step back towards the south-east corner. From turn 3 you can also pick **Retreat** at the start of your turn. Beaten enemies stay beaten and you return at full health.
::::

:::variant{when="!mod:lunatic"}
Add this battle's turns to your count. Safe target: 6.
:::

Done when: all nine are beaten and all four of yours stand. Save in slot 1.
:::::

::::step{#010-novis-finish-peace-for-the-departed at="After the first battle" kind=grind priority=required est=28m grants="Holey Cheese, 100 renown and one or two levels each" learn="hb:04-zero-loss#retreating"}
### Finish Peace for the Departed
Nine count from the first battle. The cemetery always fills again, so two more battles bring you past 20.

1. Step off the cemetery to the priory and back until enemies stand there again. HP refills by itself between battles.
2. Fight with the same plan: grave, forest, wait, finish them one by one. Feed **Celica**, then Mae.
3. Do it once more. That makes 27.
4. Return to the priory entrance and talk to the **Languid Hermit**: Holey Cheese and 100 renown. Keep the cheese.

If it's too tight with four, [hire Saber](step:011-seaways-1-hire-saber) one stop further on, then come back. The quest never closes.

:::variant{when="!mod:lunatic"}
Add both battles to your count. Safe target: 5 turns each.
:::

Rate: 9 Revenants a battle.

Done when: the hermit has given you the Holey Cheese.
::::
