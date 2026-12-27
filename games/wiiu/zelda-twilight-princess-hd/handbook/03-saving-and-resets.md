---
id: "03-saving-and-resets"
title: "Saving, resets and zero-loss"
summary: "In-game saves only: when to save, how to reset and quit cleanly, and how a retry works."
---

## Saving

Progress lives only in the game's own save file. Cemu adds no other way to keep or undo progress, and this guide never uses one.

**How to save:** press **D-pad Down** to open the Collection screen, choose **Save Game** in the bottom-left corner, confirm, and wait until the saving message has gone before doing anything else. You can save almost anywhere outside a cutscene. The game also offers to save by itself after some story events; say **Yes** when it does unless a step says otherwise.

**When to save:**

- Before every boss door and before any fight or task that can go badly.
- Straight after anything you'd hate to repeat: a Piece of Heart, a long puzzle, a Poe, a minigame prize.
- Before a big purchase, so a wrong buy can be undone by reloading.
- Before you quit or put the Deck to sleep.

A step that wants a save says so, and says where a reload will put you.

**One file, one slot.** The guide assumes a single Hero Mode file. Saving overwrites it, so never save right after something went wrong; reload instead (see [Resetting and quitting](hb:03-saving-and-resets#resetting-and-quitting)).

**When the game starts**, it may ask which controller to use: choose the **Wii U GamePad**. Then pick your file. There is no difficulty to check at load: Hero Mode is fixed to the file.

## Where a load puts you

A save doesn't record Link's exact position. It records a **return point** for the place you saved in, so a load usually starts you at an entrance: the door of the dungeon, building or area. The HD map marks your last save point, so open it after a load if you're unsure where you are.

What does stay exactly as it was: chests opened, keys found, switches pressed, items, Rupees, bottles and hearts. Only Link's position moves. Steps that end with a save tell you where you'll land when it matters, for example "a reload puts you at the dungeon entrance".

How the game picks the spot: markers placed in each area keep rewriting the return point while you're there. So:

- **In a dungeon**, a load starts you at its entrance. A few dungeons move that point deeper once you've made enough progress.
- **In the Bulblin Camp**, a load starts you at the camp's entrance from the desert, until you've walked onto the path beyond the camp.
- **Areas with no marker** keep the last return point you had, so a load starts you wherever that was.

Plan around it in dungeons: save after the long parts, not only at the door, so a reload costs you a walk and not a puzzle.

## Resetting and quitting

The game has **no soft-reset button combination**. There are two ways back to your last save, and both are the game's own:

**From a Game Over:** choose **Return to Title**, then load your file.

**At any other time:** quit Cemu and start again.

1. **Hold L5** (a long press; Setup binds it to Cemu's quit). Cemu closes without saving anything.
2. Start the game again from Steam.
3. Choose the GamePad if asked, pick your file and load. You're back at your last save.

When to reset:

- **Link falls** (Game Over) or a fight goes badly: go back to the save the step told you to make. This is the route's rule for every death.
- **Something went wrong you'd rather undo**: a wasted purchase, a failed minigame that cost Rupees, a bottle drunk by mistake.
- **Never while the saving message is on screen.** Wait until it has gone.

**Quitting for the day:** save, wait for the message to clear, then hold **L5**. Don't use Steam's Exit Game.

## Retrying a fight

In Hero Mode a fight can turn in two hits, so every retry starts from a known state: **the route never keeps progress from a failed attempt.**

When Link's last heart empties:

- **A fairy in a bottle** revives him on the spot with some hearts back. That's not a failure; carry on.
- **Without one, it's Game Over.** The game offers **Retry** or **Return to Title**. Retry puts Link back nearby with everything the failed attempt cost him: drunk bottles stay empty, spent Rupees and arrows stay spent. Choose **Return to Title** and load your save instead, so the next attempt has full bottles again. If any screen offers to save after a Game Over, say **No**.

A retry after a reload means walking back from the return point. That's the price of zero-loss, and the reason boss steps have you save as close to the door as the game allows.

If a fight keeps going wrong, it isn't a sign to grind: it's a sign to change the plan. Each boss step's plan box says what to do differently, and [When you are not ready](hb:04-hero-mode#when-you-are-not-ready) lists what can make Link stronger at that point.

## Backing up the save folder

A backup is only for a save lost or broken by the emulator or a bad shutdown. Never copy an old backup back to undo something that happened in play.

With Cemu closed, in Desktop Mode:

1. Open `Emulation/roms/wiiu/mlc01/usr/save/00050000/`.
2. Copy the whole **`1019e500`** folder somewhere outside `Emulation`, with the date in the folder name.

Do it after Setup's test save, then every few sessions and before any Cemu or EmuDeck update. Restore only if the game says the save is missing or damaged: copy the folder back with Cemu closed, then load.
