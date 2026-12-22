---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Get the game, the controls and a safe backup ready on the Deck, then create the character and the Hard world."
est: 65m
---

Everything here is final once the world exists: difficulty and world content can't be changed later. Do it all before you start playing.

:::step{#00-setup-proton kind=prep priority=required est=5m}
### Choose Proton and check the version
Steam would normally install the Linux build on the Deck. This guide uses the Windows build through Proton, because it handles mods more reliably.

1. In your Steam library, open **Core Keeper** → the gear icon → **Properties** → **Compatibility**.
2. Turn on **Force the use of a specific Steam Play compatibility tool** and pick the newest **Proton 10**. If the game won't start, use **Proton Experimental**.
3. Let Steam download the Windows files, then start the game once.
4. Read the version number on the main menu. This guide was written for **1.3.1.3**.

Do this before you make any character: the two builds keep their saves in different folders.

Done when: the game reaches its main menu through Proton.
:::

:::step{#00-setup-mods kind=prep priority=required est=20m when="mod:corelib" learn="hb:23-helper-mods" verify="The full set of mods hasn't been run together on a Deck. Whether every one loads, and what frame rate they leave, was researched but not tested. To be confirmed while playing"}
### Install the mods before making a world
Some mods add places and chest loot when a world is created, so all of them must be running first.

1. In **Desktop Mode**, subscribe to each Workshop mod on its Steam page. This guide's settings list every mod it covers; switch off any you don't use there, and the steps adapt.
2. For the ones from **mod.io**, start the game and open its **Mods** menu, sign in, search for the name and subscribe.
3. Quit the game completely and start it again.
4. Open the **Mods** menu and check that every mod is listed and switched on. Fix any error now.
5. Never remove a mod that adds items or places once the world exists. The game deletes that mod's items from the world for good.

Never type a mod's chat commands. A session with a console command earns no achievements.

Done when: the game's mod list shows every mod switched on with no error.
:::

:::step{#00-setup-app-switching kind=prep priority=required est=5m verify="R4 switching was checked on the Deck with another Proton game, not with Core Keeper. To be confirmed while playing"}
### Bring this guide up with R4
**R4** (the upper right back button) shows this guide over the game, and **R4** again goes back. This needs the Deck setup from this app's **Help → Using it alongside a game**.

1. Start the **Game Guides** shortcut first, then Core Keeper. If Steam asks to quit an app, choose **Cancel**.
2. Press **R4** to bring the guide up, and **R4** again to return. In Gaming Mode the plugin pauses the game; in Desktop Mode nothing does.
3. Never use the Steam menu's **Exit Game** to switch: it closes the game.
4. Core Keeper keeps running in the background. In Desktop Mode, or if the pause fails, stand in a closed room before you switch.

Done when: you've pressed R4 to bring the guide up in the game and again to go back, and the game carried on.
:::

::::step{#00-setup-controls kind=prep priority=required est=5m verify="No source gives the Deck's default use of R4 in this game or a tested preset for this version. To be confirmed while playing"}
### Set up controls and graphics
1. Press the **Steam** button → **Controller settings** for Core Keeper, and check that **R4** does nothing in the game's layout.
2. In the game's options, set the resolution to **1280 × 800** and the details to **Low**. Raise them later if it stays smooth.
3. In the Deck's quick menu (**…** → performance), start with a **40 Hz** limit. It gives steady motion and longer battery life.
4. Leave **Legacy fishing minigame** off. Fishing is then a single button press when the float sinks.

:::variant{when="mod:pet-tree"}
5. In the game's control options, find the pet's special move (default key **P**). Assign P to a free back button in the Steam controller settings, for example **L4**.
:::

Done when: the game runs at 1280 × 800 and R4 isn't used by the game.
::::

::::step{#00-setup-test-world kind=prep priority=required est=15m verify="Pausing in a solo world and waking from sleep have no reliable report for this version. To be confirmed while playing"}
### Test pausing and sleep on a throwaway world
1. Create a spare character and a spare world with any settings. You'll delete both.
2. Drop an item, open the menu and wait 10 seconds near a moving creature. If it keeps moving, the menu doesn't pause.
3. Do the same with the inventory open, then with this guide brought up by **R4**.
4. Press the Deck's power button to sleep, wait a minute, and wake it. Check that the game responds and the sound works.
5. Remember what paused and what didn't: that tells you where it's safe to stop.

:::variant{when="mod:corelib"}
6. Check that the mods show in play, for example health bars above enemies, and that the frame rate holds in a fight.
:::

Done when: you know whether the menu, R4 and sleep are safe in the open.
::::

:::step{#00-setup-backup kind=prep priority=required est=5m verify="The Proton folder path is worked out from the Windows path and Steam's standard layout. To be confirmed while playing"}
### Find the save folder and back it up
This protects you from a broken update or a lost card. It's never for undoing a death or a bad result.

1. Quit the game and go to **Desktop Mode**. Open **Dolphin** and turn on **Show Hidden Files**.
2. Go to `~/.local/share/Steam/steamapps/compatdata/1621690/pfx/drive_c/users/steamuser/AppData/LocalLow/Pugstorm/Core Keeper`. If the game is on the SD card, look for `compatdata` in the card's Steam folder.
3. Copy the whole **Core Keeper** folder somewhere outside it, such as Documents.
4. Repeat every few sessions, always with the game closed.

Done when: a copy of the folder sits outside the Steam folders.
:::

:::step{#00-setup-character kind=achievement priority=required est=5m achievement="key-art-character" learn="hb:06-skills-and-talents" verify="The option numbers come from the order in the game's data, which should match the menu order. To be confirmed while playing"}
### Create the character with a cover-art look
Copying a character from the game's artwork unlocks **Impersonator Syndrome** the moment you confirm. Clothes and armour don't count, only the look.

1. Delete the test character, then choose a new character and pick the type **Standard**. Never pick Hardcore.
2. Pick the starting **background** your build asks for. Without a build, **Fighter** starts with a weapon and is the easiest.
3. Set the look: **male** body, hair style **3**, any hair colour, eyes **13** (brown) or **2** (amber), skin **2**, shirt **1** (dark green), pants **3** (purple).
4. Confirm. If nothing unlocks, change the look later at a **Dresser** and try the other eye colour.

Done when: Impersonator Syndrome is unlocked.
:::

::::step{#00-setup-world kind=prep priority=required est=5m learn="hb:01-basics#what-hard-changes" missable="The world's difficulty and content can't be changed after you press Create"}
### Create the Hard world
1. Choose **New world** and name it.
2. Under **Select world mode**, pick **Hard**.
3. On the **World** tab, leave every world generation setting on its default. Extreme settings might leave out a place you need.
4. On the **Content** tab, make sure all the content bundles are included.
5. Check the mode once more, then press **Create**.

:::variant{when="mod:corelib"}
Before pressing Create, open the mod list one last time and check nothing is switched off.
:::

Done when: you're standing beside the Core in a Hard world.
::::
