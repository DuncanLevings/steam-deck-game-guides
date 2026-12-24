---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Prepare the game, copy it to the Deck, test it, and set the options."
est: 45m
---

Get the game running and tested before you start a hero, because the difficulty can't be changed later.

:::step{#00-setup-mod-list kind=prep priority=required est=2m}
### Set your mod list in this app
1. Open this game's mod settings in the app.
2. Turn on exactly the mods you will install. The guide changes its numbers, places and steps to match.
3. Leave everything off if you play the game as Steam installs it.

Done when: the list matches what you will play with.
:::

:::step{#00-setup-first-start kind=prep priority=required est=10m}
### Install the game and start it once
1. Install **Fable Anniversary** on the Deck and start it once, online, until the title screen.
2. If it won't start, open **Properties** → **Compatibility** and pick **Proton 10.0-3**, or the nearest 10.0 version. Recent Deck players finished the game on it and on 9.0-4.
3. Quit from the game's own menu.

Done when: the title screen appears on the Deck.
:::

:::step{#00-setup-build-folder kind=prep priority=required est=5m when="mod:redux" verify="The merged files were checked against the originals, but nobody has started the game with them. To be confirmed while playing"}
### Copy the merged mod files into the PC game
The merged folder already holds every mod in your list that works by replacing files.

1. On the PC, open Steam → **Fable Anniversary** → **Manage** → **Browse local files**. Close the game.
2. Copy that whole game folder somewhere else as a backup.
3. In this guide's project, open `games/pc/fable-anniversary/research/source-notes/build`. Copy the **Fable Anniversary** folder inside it over the game folder and choose **Replace**.
4. Never use Steam's **Verify integrity of game files** after this. It would undo the change.

Skip the two **.umap** files that come with the overhaul. They need a mode that can freeze the Lost Bay.

Done when: Windows has copied about 830 files without an error.
:::

:::step{#00-setup-deeds kind=prep priority=recommended est=5m when="mod:albion-deeds" verify="The installer lists this version of the game as supported, but it wasn't run. To be confirmed while playing"}
### Install Albion Deeds
1. Install **Node.js** for Windows from its own site if you don't have it.
2. Unzip Albion Deeds into its own folder and run **Install_Albion_Deeds.cmd**.
3. Give it the game folder when it asks. It checks the program's version and makes its own backup.
4. If it refuses, skip it. Nothing in the route depends on it.

Done when: the installer reports success.
:::

:::step{#00-setup-pc-test kind=prep priority=required est=10m when="mod:redux" verify="The Heroic file slot was never tested by the overhaul's author. To be confirmed while playing"}
### Test the modded game on the PC
1. Start the game normally from Steam. If it offers **Modded Game**, don't choose it.
2. Start a new game on **Heroic** and walk around Oakvale for a minute.
3. If it crashes on loading, restore your backup, turn the mods off in this app and play unmodded.

The real proof comes later: in this setup the tavern games give augmentations, not dolls. [Phase 3](step:03-wasp-menace-card-pairs) checks it.

Done when: you can walk around as a boy without a crash.
:::

:::step{#00-setup-copy-to-deck kind=prep priority=required est=15m when="mod:redux" verify="No Deck reports exist for this set of mods. To be confirmed while playing"}
### Copy the modded game to the Deck
1. On the Deck, switch to Desktop Mode. In Steam, right-click the game → **Manage** → **Browse local files**.
2. Copy the **WellingtonGame** and **Binaries** folders from the PC over the ones on the Deck, by USB drive or network.
3. Start the game on the Deck and load into Oakvale again.

Done when: the modded game runs on the Deck.
:::

:::step{#00-setup-launch-option kind=prep priority=required est=2m when="mod:fa-configurator" verify="The author gives this option for the Deck, but no player report confirms it. To be confirmed while playing"}
### Set the launch option for FA Configurator
1. On the Deck, open **Properties** → **General** → **Launch Options**.
2. Enter `WINEDLLOVERRIDES="d3d9=n,b" %command% -nostartupmovies`
3. In the game, hold **LB + RB**. A quick-select wheel should open.
4. If the game no longer starts, use only `-nostartupmovies` and delete **d3d9.dll** from **Binaries** → **Win32**.

Done when: the wheel opens, or you removed the file and the game starts.
:::

:::step{#00-setup-app-switching kind=prep priority=required est=5m verify="Switching away from this game wasn't tested. To be confirmed while playing"}
### Bring this guide up with R4
**R4** (the upper right back button) shows this guide over the game, and **R4** again goes back. This needs the Deck setup from this app's **Help → Using it alongside a game**.

1. Start the **Game Guides** shortcut first, then the game. If Steam asks to quit an app, choose **Cancel**.
2. In the game, press **Menu** to pause.
3. Press **R4** to bring the guide up, and **R4** again to return.
4. Never use the Steam menu's **Exit Game** to switch. It closes the game.

Done when: you've gone to the guide and back, and the game carried on.
:::

:::step{#00-setup-options kind=prep priority=recommended est=5m learn="hb:01-basics#controls-ui"}
### Set controls and graphics
1. Keep the default controls. This guide names the buttons of that layout. The other layout copies the 2004 game.
2. Limit the frame rate to **60**, or **45** if areas load with stutters.
3. If shadows flicker, turn **ambient occlusion** off.
4. Turn subtitles on. Some dialogue is quiet.

Done when: turning the camera feels right and the picture is steady.
:::

:::step{#00-setup-new-game kind=prep priority=required est=2m missable="Heroic can only be chosen when you start a new game"}
### Start a new game on Heroic
1. Choose a new game and pick **Heroic**.
2. Check it before you confirm. One achievement needs a finished game on Heroic.

Done when: the opening scene plays on Heroic.
:::

:::step{#00-setup-saving kind=info priority=required est=2m learn="hb:01-basics#saving-and-checkpoints"}
### Know the two kinds of save
1. **World save:** possible only when no quest is running. It keeps everything. Make one before each quest.
2. **Hero save:** what you get during a quest. It keeps your hero, not the world or quest items. Loading one can restart the quest.
3. The game also saves by itself when you change area in a big quest.
4. If something goes wrong, open the menu and load your last world save.

Done when: you know which kind of save you are making.
:::
