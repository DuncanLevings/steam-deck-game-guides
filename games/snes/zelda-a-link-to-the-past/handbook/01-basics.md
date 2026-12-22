---
id: 01-basics
title: "Basics"
summary: "Controls, the screen, saving and continuing, what happens when you fall, and how this guide plays the game."
---

## Controls and the screen

You play Link from above, in real time: you walk around one screen-sized area at a time, and the view scrolls when you reach an edge. On the Steam Deck the SNES buttons sit where they look like they should: **B** is the bottom face button, **A** the right one, **Y** the left one and **X** the top one.

- **B**: swing the sword. Hold it to charge a spin attack, then let go (see [Combat](hb:03-combat#spin-attack-and-sword-beam)).
- **Y**: use the item in the box at the top of the screen (bombs, the bow, the lamp and so on).
- **A**: the action button. Talk, read signs, open chests, lift pots and rocks, pull levers, grab ledges. Once you own the Pegasus Boots, hold **A** to dash.
- **X**: the map. Outdoors it shows the whole land; in a dungeon it shows the floors, once you've found that dungeon's map. **L** and **R** zoom the overworld map.
- **Start**: the item menu. Choose the item for **Y** here. The game stops while it's open.
- **Select**: the save menu (next section).

:::variant{when="mod:redux"}
With this patch, **L** and **R** also switch the item on **Y** during play: **R** picks the next item you own, **L** the previous one. The item menu has a separate slot for every item, including each bottle, and the shovel is its own permanent item.
:::

Along the top of the screen:

- **The green bar** on the far left is your magic. Some items use it (see [Magic](hb:05-magic)).
- **The box** next to it is the item on **Y**.
- **The counters** are rupees (money), bombs and arrows. Inside a dungeon a key counter shows the small keys you're carrying for that dungeon.
- **The hearts** on the right are your life. Enemies take anything from a fraction of a heart to several hearts per hit (see [Health and healing](hb:04-health-and-healing)).

## Saving and continuing

The game saves only when you tell it to, to one of three file slots. There are two ways:

- **During play**, press **Select**. Choose **Save and Quit** to write the file and go back to the file select, or **Continue** to carry on without saving. There's no "save and keep playing" here: to save, you quit, then pick your file again.
- **On the Game Over screen** (below), choose **Save and Continue** to write the file and play on, or **Save and Quit**.

When you load a file, you don't start where you saved. The game puts you at a fixed restart point:

- **In a dungeon**: that dungeon's entrance. Doors you opened and keys you used stay that way.
- **Outdoors**, before you've rescued the princess: in the castle cellar. After that, you pick **Link's House** or the **Sanctuary**, and later a third point on the mountain once you've reached it. Later in the game the restart point outdoors changes again; the guide says so when it happens.

Items, hearts, money and opened chests are all kept. Only your position changes.

## Falling in battle and resetting

When your hearts run out, Link spins and falls and the Game Over screen offers three choices:

- **Save and Continue**: writes everything you've done since your last save, then puts you at a restart point.
- **Save and Quit**: the same save, then back to the file select.
- **Continue**: puts you at a restart point **without** saving. Your progress is still in the game's memory, but it isn't on the file. If you reset or turn the game off before your next save, everything since your last save is gone.

After a fall you come back with only part of your hearts: 3 at least, rising to 10 once you have all 20 hearts.

A fairy in a bottle saves you from falling: when your last heart goes, it flies out and heals you, and the fall doesn't count. See [Health and healing](hb:04-health-and-healing#fairies).

**Resetting.** The game has no button combination of its own to reset. This guide resets with **R3** (RetroArch's **Reset Content**, set up in [Setup](step:00-setup-reset-button)). It goes straight back to the title screen; then load your file, and you're back at your last save. Use it whenever a boss challenge goes wrong: the boss steps tell you to save before the fight, so a reset costs you only the walk back to the boss. Never use emulator save states or rewind; the setup locks them out.

## What max difficulty means here

There's no difficulty setting, no hard mode and no option menu in this game. Its difficulty is the game itself: enemies in the second half have more health and hit harder, bosses have set patterns, and you heal only with what you find. So "max difficulty" is simply the game as it ships.

This guide adds its own challenge on top: it routes every boss's challenge achievement (beating it with only one item, or without taking a hit), and a run through the final tower without a sword. That's where the real difficulty of this 100% run comes from. Every challenge is retried with a save before the boss and a reset, never by changing the rules.

## How this route works

- **One file does everything** except one optional achievement, which gets a short second file at the end.
- **The order isn't the story's order.** Some achievements only count if you do things in a certain order, so in the second half the route takes each dungeon's treasure first, leaves its boss alive, and comes back for the bosses later. [The 100% checklist](hb:12-checklist-and-missables) explains why.
- **Steps are in play order.** Read a step, play until it's done, tick it, read the next. Anything that can be missed has a **Missable** box at the top of its step, and it always comes before its deadline.
- **Boss help is hidden until you ask for it.** A boss step shows what to bring; open **Threats** to see what the boss does, and **Plan** for the solution.

## Common mistakes

- **Choosing Continue after falling, then resetting.** Continue doesn't save. If you plan to reset, it doesn't matter; if you meant to keep playing, choose **Save and Continue**.
- **Quitting RetroArch with Steam's Exit Game.** It can lose your last save. Always use **Close Content**, then **Quit RetroArch**.
- **Expecting to restart where you saved.** You restart at a fixed point (a dungeon entrance, Link's House, the Sanctuary), so save before a long walk only if you'd mind doing the walk again.
- **Fighting a boss without saving first.** A boss can be fought only once per file. If you beat it the wrong way, its challenge achievement is gone unless you reset before saving.
