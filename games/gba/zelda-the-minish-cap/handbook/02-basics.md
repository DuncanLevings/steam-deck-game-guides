---
id: "02-basics"
title: "Basics"
summary: "Buttons on the Deck, the screen and pause menus, saving and where a reload puts you, the soft reset and the clean exit, Game Over, and why there is no difficulty option."
---

## Controls on the Deck

You play Link in real time, seen from above, across one connected overworld with Hyrule Town in the middle and six dungeons around it. There are no levels or experience points: Link gets stronger only through hearts, items, sword upgrades and sword techniques.

This guide names buttons the way the game does, with the **Game Boy Advance names**. Setup (phase 00) puts them on the Deck; the game's own prompts use the same letters.

| GBA button | What it does |
|---|---|
| D-pad | Move. Link walks at one speed; the Pegasus Boots add a dash later. |
| **A** | Talk, read signs, open chests. Also uses whatever item is set to A. |
| **B** | Uses whatever item is set to B. |
| **R** | The action shown at the top right of the screen: roll while moving, pick up and throw, push and pull, grab, stand on a Minish portal to shrink. |
| **L** | Fuse Kinstones with the person in front of you (once you have the Kinstone Bag). |
| **Select** | Ask Ezlo, the talking cap, for a hint about where to go. |
| **Start** | Pause menu. |

**The sword and shield are items.** They don't have buttons of their own: you set them to A or B like any other item (see [Setting items to A and B](hb:08-items-and-equipment#setting-items-to-a-and-b)). Press the sword's button to slash; hold it and let go for a Spin Attack once you have learned it. Hold the shield's button to raise the shield.

**Rolling** (R while moving) is quick and gets you out of the way of most attacks, but Link can't block or attack mid-roll.

**Bringing up this guide.** Press **R4** (set up in Setup) while Link stands somewhere safe, on the pause screen or with a text box open, never in a fight and never while the game is saving. In Gaming Mode the guide freezes the game while it is up. In Desktop Mode, press **Start** to pause first.

:::variant{when="mod:reborn"}
**With the enhancement on, L does more.** Holding **L** switches A and B to two extra item slots (L+A and L+B), **L+R** uses the Pegasus Boots and **L+Select** plays the Ocarina. Assign the extra slots by holding **Select** on the item screen. Kinstone fusing still works by pressing L at a fuser. Full list: [Buttons and the extra item slots](hb:03-reborn-changes#buttons-and-the-extra-item-slots).
:::

:::variant{when="mod:definitive-edition"}
**With the enhancement on, L and R open item wheels.** Hold **L** or **R** and press a direction to equip an item without pausing; **L+R** in the wheel picks whether it goes to A or B. **Select opens the map**, **Start the item screen**, and Ezlo's hint moves to **L+Select** or **R+Select**. Full list: [Quick-swap wheels](hb:04-definitive-edition-changes#quick-swap-wheels).
:::

## The screen and the pause menus

**The screen.** Hearts sit at the top left. The icons at the top right show what A, B and R do right now. Rupees (money) are at the bottom left. In a dungeon, the number of Small Keys you hold shows on screen too.

**The pause menu** (Start) has several pages; press **L** or **R** to turn between them:

- **Items**: every item you own, the four bottle slots and the **Save** button in the bottom-right corner. Move the cursor to an item and press A or B to set it to that button.
- **Quest status**: your sword and Elements, Tiger Scrolls (sword techniques), Pieces of Heart toward the next container, and collection counts such as Mysterious Shells.
- **Map**: the overworld map, or the dungeon map inside a dungeon (see [The map screen](hb:13-getting-around#the-map-screen)).

The game is paused on every page, so the pause menu is the safest place to stop and read the guide.

## Saving and where you restart

**Save from the pause menu.** Press Start, go to the **Items** page, move the cursor to **Save** in the bottom-right corner, press A and confirm. Wait for the saving message to finish. You can save almost anywhere, at any time, and one file holds one save.

**A reload doesn't put Link where he stood.** The game remembers only the point where Link last walked into a **new named area** (the places whose name appears in a banner when you enter: Minish Woods, Hyrule Town, a dungeon and so on):

- **In a dungeon**, a reload starts you at the **dungeon's entrance**.
- **Outdoors**, a reload starts you at the **edge where you entered the current area**, not at the spot you saved.
- After the ending, the restart point stops updating: a cleared file always reloads at the same place.

Chests, keys, switches and collected items stay done; only Link's position goes back. A step that cares about it tells you where you'll land.

**When to save:** before every boss door, before anything that can go badly, after every collectible you'd hate to redo, and before you quit or put the Deck to sleep. Wait about 10 seconds after the saving message before you quit or sleep, so the emulator finishes writing.

## Resetting and quitting safely

The guide never accepts a death or a bad result. When a fight goes wrong or you'd like to undo a mistake, **reset and load your last save**:

1. **Soft reset**: hold **A + B + Select + Start** together. The game goes back to the title screen at once. Or press **R3** (Setup binds it to RetroArch's Reset Content), which does the same.
2. Pick your file and load. You're back at the last save, at the restart point described above.

When to reset:

- **Link's hearts run out**, or a fight is going badly: reset rather than continuing.
- **You wasted something**: Rupees on the wrong purchase, a minigame round, a bottle you didn't mean to drink.
- **Never while the saving message is on screen.** Wait until it has gone.

**Quitting for the day:** save, wait about 10 seconds, press **L3** for RetroArch's menu, choose **Close Content**, then **Quit RetroArch**. Never close the game with Steam's **Exit Game**; it can lose the save.

Progress lives only in the game's own save. Setup removes every emulator shortcut that keeps or undoes progress any other way.

:::variant{when="mod:definitive-edition"}
**The pause screen gains a RESET button. It saves first, then goes to the title.** That makes it a quick way to quit, but useless for undoing a mistake: the mistake is saved before the reset. To undo, always use A + B + Select + Start or R3.
:::

## Game Over

Link's health is the row of hearts at the top left. Each heart is split into quarters, and most early enemies take away a quarter heart per hit (see [Damage](hb:05-hearts-and-healing#damage)). You start with **3 hearts** and can reach **20**.

When the last heart empties, a fairy in a bottle revives Link automatically (see [Bottles](hb:05-hearts-and-healing#bottles-and-what-goes-in-them)). Without one, it's **Game Over**: the game offers to continue, and continuing puts you back at the restart point with **3 hearts**.

**This guide's rule: don't continue.** At Game Over, soft reset and load the save the step told you to make. A bottled fairy saving you is fine; it's part of the game's own rules.

:::variant{when="mod:definitive-edition"}
**On Hero, continuing after a Game Over refills every heart** instead of giving 3. The guide's rule doesn't change: soft reset and load.
:::

## Difficulty

The game as released has **no difficulty option**, no hard mode and no second quest. This guide is written for the game exactly as it ships.

What makes it hard is a thin health bar early on (3 hearts at the start, about 6 by the second dungeon) and bosses that punish standing still. What makes it easier, and the guide uses all of it: Pieces of Heart and Heart Containers as early as the route reaches them, **fairies in bottles** before every dungeon from the third one, **potions**, the oracles' **charms** for boss fights, and the **sword techniques** (see [Hearts, bottles and healing](hb:05-hearts-and-healing) and [Sword techniques](hb:07-sword-techniques)).

:::variant{when="mod:reborn"}
**With the enhancement on, each file has a difficulty level**: highlight the file on the file screen, press **R** for its options, then press **L** until the fourth icon (Wind) blinks. This guide plays it on **Wind**: enemies hit **four times as hard**, Link's attacks do **a quarter** of normal damage, and **no hearts or fairies drop**. Details and the other three levels: [Difficulty levels](hb:03-reborn-changes#difficulty-levels).
:::

:::variant{when="mod:definitive-edition"}
**With the enhancement on, Options on the file screen has Normal, Hard and Hero.** This guide plays on **Hero**: enemies hit **three times as hard**, the sword does less damage (items don't), and **normal heart drops stop**. Details: [Difficulty and the Hero setting](hb:04-definitive-edition-changes#difficulty-and-the-hero-setting).
:::
