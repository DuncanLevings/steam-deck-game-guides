---
id: 21-saves
title: "Saves"
summary: "The game saves by itself. How to keep that safe."
---

## When it saves

There is **no manual save**. The game saves by itself when you:

- enter a new area
- rest at a checkpoint
- die
- leave to the main menu

So **nothing can be undone**. A death costs you the walk from the last checkpoint. A choice stays made until you [roll the world again](hb:16-world-rolls#one-outcome-per-roll), and nothing is lost for good.

**To stop playing:** rest at a checkpoint, then leave to the main menu before you close the game. When you come back you start in Ward 13 and can return to that checkpoint. Ordinary enemies are back, dead bosses stay dead.

::callout[Never close the game or let the battery run out while it is saving. Many reports of lost characters follow a crash or a power cut.]{type=danger}

## Copying the save folder

**The mod and the normal game share this folder.** A character made with the mod owns items the normal game doesn't know. So never load it without the mod. If you want to play the normal game again, swap the **whole folder** for the one that belongs to it, and keep both copies with clear names.

Swapping folders between the two versions is fine. Putting back an older copy to undo a death or a choice isn't.

Some players have lost a character to a damaged file. A copy of the folder protects you from that. It's **only for lost data**, never for taking back a death or a choice.

**Where it is**
- **Steam Deck:** `steamapps/compatdata/617290/pfx/drive_c/users/steamuser/AppData/Local/Remnant/Saved/SaveGames`, inside your Steam library folder.
- **Windows:** `%LOCALAPPDATA%\Remnant\Saved\SaveGames`

**What's in it**
- `profile.sav`: all your characters and everything they own.
- `save_0.sav`, `save_1.sav` and so on: the worlds of each character.
- Files ending in `.bak`: the game's own last good copies.

**How to copy it**
1. **Close the game completely.**
2. Switch to Desktop Mode and open the folder.
3. Copy the **whole folder** somewhere else and put the date in its name.

Do it before you create the new character, after each campaign, and before you add or remove a mod.

**Steam Cloud** also keeps a copy. If Steam ever asks which version to keep, copy the folder first, then choose the newer one.

## If a character won't load

This comes from other players. It works for some, not for all.

1. **Close the game** and **copy the whole folder** as above, broken files included.
2. In the folder, move `profile.sav` out. Rename `profile.bak` to `profile.sav`.
3. Do the same with the world file of your character: `save_0.bak` becomes `save_0.sav`.
4. Start the game. If Steam reports a conflict, keep the files on this device.
5. Still broken? Put your last dated copy of the folder in place.

If only the **world** is broken but the character loads, roll a new world. Your gear, traits and materials are in the profile and stay.
