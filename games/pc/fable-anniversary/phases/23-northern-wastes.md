---
id: 23-northern-wastes
title: "The Oracle of Snowspire"
spoilerTitle: "The Northern Wastes"
summary: "Cross the Wastes, wake the Oracle, and find two more keys."
est: 75m
---

A frozen land with its own town, the best shops in the game and four permanent potions. Your spade and rod earn their place here.

::area[The Lost Bay]{ends="you reach the Northern Foothills"}

::::step{#23-northern-wastes-bay kind=collect priority=required est=10m at="The Lost Bay" collects="key-the-lost-bay"}
### Search the Lost Bay
1. Dig the **grave** beside the ruined building for a **silver key**.
2. Fish the ripple for an **Elixir of Life**. Drink it.
3. Open the chest upstairs in the building.
4. Use the **Cullis Gate** here, so you can return for the 30-key chest.

:::variant{when="!mod:redux"}
The chest holds a **Resurrection Phial**.
:::

:::variant{when="mod:redux"}
The chest holds Will potions, gems and a crystal mace. Don't save in the Lost Bay, because its loading screen can freeze.
:::

Done when: you have the key and the elixir.
::::

::area[Foothills and Snowspire]{ends="the Necropolis opens"}

:::step{#23-northern-wastes-troll kind=story priority=required est=5m at="Northern Foothills" verify="The fishing spot is in the game's files, but no guide shows it. To be confirmed while playing"}
### Get past the Ice Troll
1. Shoot the **Ice Troll** from a distance with Skorm's Bow. Roll aside from its ice.
2. Take the two chests nearby: an **Ages of Will** potion and an augmentation.
3. Take the book by the skeleton.
4. Look for a fishing **ripple** here. It should give another **Elixir of Life**.

Done when: the troll is dead and you have looked for the ripple.
:::

:::step{#23-northern-wastes-shrine kind=collect priority=required est=10m at="Archon's Shrine" collects="weapon-orkons-club"}
### Loot Archon's Shrine
1. Go through the cave from the Foothills to **Archon's Shrine**.
2. Open the ordinary chest for **Orkon's Club**, a legendary weapon.
3. Fish both ripples for an **Elixir of Life** and a **Will Master's Elixir**. Drink both.

Done when: you have the club and both elixirs.
:::

:::step{#23-northern-wastes-village kind=story priority=required est=10m at="Snowspire Village"}
### Meet Scythe and shop in Snowspire
1. Talk to **Scythe** by the Oracle. The Necropolis opens.
2. Search the houses. One holds an **Ages of Will** potion. The barns hold a golden carrot, a diamond and an amethyst.
3. If you missed it in the Arena, buy the **Bright Plate** set here.
4. Buy the **Redhead Wig** for about 100 gold. You need it in phase 27.

Done when: you have the wig and the Necropolis is open.
:::

:::step{#23-northern-wastes-golf kind=collect priority=recommended est=5m at="Snowspire tavern" affects="23-northern-wastes-doll" ifSkipped="You may miss a Hero Doll" learn="hb:13-side-games#tavern-games"}
### Win Coin Golf in Snowspire
1. Finish in **9** shots or fewer. This course is easier than Oakvale's.

Done when: you have the prize.
:::

:::step{#23-northern-wastes-doll kind=collect priority=required est=1m at="Snowspire tavern" collects="doll-scythe" when="!mod:redux"}
### Keep the Scythe doll
1. The prize is a **Hero Doll**. If you skipped the game, win it before phase 25.

Done when: the doll is in your items.
:::

:::step{#23-northern-wastes-doll-redux kind=collect priority=recommended est=2m at="Snowspire Village" collects="doll-scythe" when="mod:redux" verify="The place comes from the mod's level files, and its author says it is awkward to pick up. To be confirmed while playing" affects="25-all-keys-dolls" ifSkipped="You miss a Hero Doll and, with it, Fable Heroes"}
### Look for the Scythe doll
1. Search the edges of Snowspire for a **Hero Doll**. Try it from several sides if no prompt appears.

Done when: you have the Scythe doll.
:::

::area[The Necropolis]{ends="you have four glyphs"}

:::step{#23-northern-wastes-river kind=collect priority=required est=5m at="Necropolis" collects="key-necropolis-river"}
### Fish the Necropolis river
1. Fish the ripple in the river for a **silver key**.
2. Pick up the **Ages of Will** potion beside a dead adventurer, and the **Ages of Skill** and **Ages of Might** potions from the chests. Another chest holds an augmentation.
3. Leave the **Demon Door** alone. It takes all your keys.

Done when: you have the key and three Ages potions.
:::

::::step{#23-northern-wastes-glyphs kind=story priority=required est=20m at="Necropolis" collects="trophy-summoners-gauntlet"}
### Find the four glyphs
**Prep:** refill health and Will before the last grave.

:::threats
- Some graves hold stones that call enemies.
- An **Ice Troll** guards the way to the last glyph.
- At the last grave you are shut in with two Summoners and two Minions.
:::

:::plan
1. Dig the graves marked with **green** dots on the small map. They are shuffled in every game. Graves with a **hopeful** text hold the glyphs.
2. After three glyphs the barrier in the **west** drops. Shoot the Ice Troll from far away.
3. Raise Physical Shield **before** you dig the last grave.
4. Cast Slow Time. Kill the Minions first, then the Summoners one by one.
:::

Done when: you have four glyphs.
::::

::area[Back in Snowspire]{ends="the Oracle has spoken"}

:::step{#23-northern-wastes-oracle kind=story priority=required est=5m at="Snowspire Village" achievement="ach-are-you-listening-to-me"}
### Answer the Oracle
1. Return to **Scythe** at the Oracle.
2. Listen to the Oracle. It tells you to feed three souls to Archon's Shrine.
3. The achievement may already have come with the fourth glyph. If not, stand on the platform and try each of the four glyph **expressions**.

Done when: **Are You Listening To Me?** unlocks and you are sent to find three souls.
:::
