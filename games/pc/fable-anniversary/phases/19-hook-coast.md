---
id: 19-hook-coast
title: "Gateway to Hook Coast"
spoilerTitle: "Hook Coast"
summary: "Reach Hook Coast, finish the assassins, and dig up the frying pan."
est: 85m
---

A new town with master weapons, and the end of three long side quests. Finish them before the story closes other quests for a while.

::area[Hook Coast]{ends="you return to the Guild"}

:::step{#19-hook-coast-gate kind=story priority=required est=10m at="Ancient Cullis Gate"}
### Wake the Ancient Cullis Gate
1. Teleport to Barrow Fields and walk to the **Ancient Cullis Gate** in Darkwood.
2. Kill the undead that rise until the gate opens. Use Enflame.
3. Step through to **Hook Coast** and visit the ruined abbey. A red barrier blocks it.

Done when: you have seen the barrier.
:::

:::step{#19-hook-coast-lighthouse kind=collect priority=required est=5m at="Lighthouse" collects="key-hook-coast-lighthouse,chest-hook-coast-lighthouse,weapon-the-murren-greataxe"}
### Search the lighthouse
1. Break the lighthouse door if it is shut.
2. On the ground floor, search the **cabinet** for a **silver key**.
3. At the top, open the **15-key** chest for **The Murren Greataxe**.

Done when: you have the key and the greataxe.
:::

:::step{#19-hook-coast-assassin kind=collect priority=recommended est=5m at="The bell, north of town" collects="quest-assassin-attacks" affects="19-hook-coast-pan" ifSkipped="You miss Treasure Clue 3. The frying pan achievement needs all six"}
### Beat the last assassin at the bell
1. Walk up to the **bell** in the north of town. The last assassin appears.
2. Missing one of the others? They wait in Knothole Glade, Witchwood Cullis Gate, Windmill Hill and Prison Path.

Done when: you have **Treasure Clue 3** and 1,000 gold.
:::

:::step{#19-hook-coast-hapenny kind=collect priority=recommended est=10m at="Tavern" affects="19-hook-coast-doll" ifSkipped="You may miss a Hero Doll" learn="hb:13-side-games#tavern-games"}
### Win Shove Ha'penny
1. Aim for **32** points. Gentle shots that stop on the **10** strip are safest.
2. Upstairs, search the shelves for **The Dragons** and anything else there.

Done when: you have the prize.
:::

:::step{#19-hook-coast-doll kind=collect priority=required est=1m at="Tavern" collects="doll-maze" when="!mod:redux"}
### Keep the Maze doll
1. The Shove Ha'penny prize is a **Hero Doll**. If you skipped the game, win it before phase 25.

Done when: the doll is in your items.
:::

:::step{#19-hook-coast-doll-redux kind=collect priority=recommended est=2m at="Hook Coast" collects="doll-briar-rose" when="mod:redux" verify="The place comes from the mod's level files. To be confirmed while playing" affects="25-all-keys-dolls" ifSkipped="You miss a Hero Doll and, with it, Fable Heroes"}
### Look for the Briar Rose doll
1. Search the edges of Hook Coast for a **Hero Doll**.

Done when: you have the Briar Rose doll.
:::

:::step{#19-hook-coast-shop kind=prep priority=recommended est=5m at="Blacksmith and general store" learn="hb:06-weapons#materials-and-families"}
### Shop for a master weapon
1. Buy one **master** weapon you like. It has three free slots.
2. Buy any of the 25 school books you miss.
3. An **Experience** augmentation costs 50,000 gold or more. Skip it for now, because Avo's Tear comes with one.

Done when: you have a master weapon, or are saving on purpose.
:::

::area[Loose ends]{ends="every side quest here is done"}

:::step{#19-hook-coast-guild kind=story priority=required est=5m at="Maze's Tower"}
### Take the book from Maze's Tower
1. Return to the Guild and climb **Maze's Tower**. Scarlet Robe is taken during the scene.
2. Take **Arban's Thaumaturgica** from the table.
3. **Don't accept** Return to Hook Coast yet. It shuts other quests until you beat Jack of Blades.

Done when: you have the book.
:::

::::step{#19-hook-coast-spy kind=story priority=recommended est=15m at="The Bandit Spy Extraction quest" collects="quest-bandit-spy-extraction,trophy-traders-head"}
### Bring the bandit spy home unseen
**Prep:** take **Bandit Spy Extraction** with **Pacifist** and **Solo Mission**. Bring five Will potions.

:::threats
- Guards kill the spy quickly once you have spoken to him.
- The quest fails if the traders reach Prison Path.
:::

:::plan
1. Talk to **Tanya** in Bowerstone North.
2. Run past the guards at Bowerstone Jail without fighting.
3. At Windmill Hill or Gibbet Woods, find **Otto**, the one trader with a **moustache**.
4. Talk to him, cast **Slow Time**, and run back. Cast it again whenever it ends.
:::

Card not on the map? Raise your renown with trophies first.

Done when: you have the Trader's Head trophy.
::::

:::step{#19-hook-coast-pan kind=achievement priority=required est=5m at="Orchard Farm" achievement="ach-out-of-the-frying-pan" collects="quest-hidden-booty-hunt"}
### Dig up the frying pan with all six clues
1. Check that you hold **all six** treasure clues. Digging early gives a useless pan.
2. At **Orchard Farm**, stand in the narrow gap between the **barn** and the **hay bale**.
3. Choose the **spade** from your items, since no prompt appears.
4. Equip the **frying pan** and hit an enemy with it.

Done when: **Out Of The Frying Pan…** unlocks.
:::

::::step{#19-hook-coast-fists kind=collect priority=recommended est=20m at="At night, in four towns" collects="quest-the-four-fist-fight-rings,trophy-fist-fighters-trophy" learn="hb:13-side-games#chicken-kicking-and-fist-fights"}
### Win all four fist fights
1. Win in order: **Bowerstone Quay**, **Oakvale**, **Twinblade's Elite Camp**, **Knothole Glade**. All at night.

:::plan
1. Lock on and hold block.
2. When he punches, step to the side and round behind him.
3. Hit his back until he turns.
4. The Knothole Glade **chief** ends the fight with a few punches. Never face him without blocking.
:::

Done when: you have the Fist Fighter's Trophy.
::::
