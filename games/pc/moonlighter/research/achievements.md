# Achievement rules settled from the code

Evidence: the install (S001), unless a line says otherwise. Written claims come from the web survey (S020).

## Counters that carry across saves

- **Per save:** crafted weapons, finishing the game, gold, and kills in the **Golem Dungeon**.
- **Shared by all saves:** total kills, Forest, Desert and Tech kills, broom boss kills, third-floor visits, Le Retailer purchases, banker payouts, secret rooms, witch slime hits, money trees, potion breakables, bugs, and the shop sale counters.
- This confirms the wiki and explains the forum reports that disagree: Golem kills restart in a new save, the rest don't.

## Perfect boss kills

- Any hit that reaches Will spoils it, even one that costs no health. The bed's shield and bonus health don't protect the achievement.
- An attack stopped by the sword's own shield never reaches Will, so a block is safe. Not every attack can be blocked; the boss research must list which can.
- The flag resets only when the boss room is first entered in a dungeon run.

## Notebook (Scribe)

- The check covers four pages only: **Golem, Forest, Desert and Tech**. Every item on them must be found.
- The Merchant page (weapons, armour, potions, amulets), the Wanderer page and the ICT page don't count. No DLC item is needed.
- Evidence: the check starts at page 1, and the game's metadata numbers Merchant as page 0. An earlier draft of this file said the Merchant page counted. That was wrong.
- **116 items:** Golem 32, Forest 31, Desert 27, Tech 26. That is the dungeon goods, the history notes and 2 rings per dungeon.
- Companion eggs and decorations sit on those pages but don't count. The check skips eggs by name and decorations by type.
- Opening a chest registers everything in it, even what is left behind.
- The cause of the player reports that Scribe stopped working after the DLC is unknown. The code shows no DLC dependency.
- In New Game+ the check uses the + versions, so progress starts again. Finish it in the first run.

## Decorative Mind

- The game compares the number of decorations owned with the number of base decorations, and needs an **exact match**, tested only when one is bought.
- DLC decorations add to the number owned. **Buy all base decorations before any DLC one**, or the count can overshoot for the rest of that save.

## New Game+ gold

Gold becomes: gold held + money invested with the banker + **half** the value of each non-equipment stack, counted as a single item. Sell everything first. It isn't doubled, contrary to one written source.

## Save slots

The game's own menu can copy a save to another slot. Whether the guide may use that as a retry method is the owner's decision.

## Shop and town achievements

Exact rules are in shop.md, section 3, 4, 5, 6 and 10. The ones written guides get wrong or leave vague:

- **Rynoka's Major!** needs the base game's biggest shop. The DLC worker's shop upgrade makes the check fail, so finish the town board before buying it.
- **Scammer** counts customers looking at a price between 1.15x and 2.0x. Above 2.0x counts nothing, and no sale is needed.
- **Distracted Merchant** counts only customers who time out in the queue.
- **Wasteful Merchant** needs 10 units, and one purchase of 10 is enough.
- **Shop sales** count once per stack, so sell single items for the sale-count achievements.
