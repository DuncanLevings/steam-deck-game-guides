---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Get Grim Dawn starting reliably on the Steam Deck, set controls and options, and learn the guide switch before making a character."
est: 35m
---

Get the game starting reliably and the controls settled before you make a character, so nothing needs changing mid-run.

<!-- Device setup has no in-game place, so no ::area bands. Evidence: research/device-compat.md. -->

:::step{#00-setup-proton kind=prep priority=required est=5m verify="Proton 11 is reported to work by other players since the 1.3.0.1 launch problem, but it hasn't been checked on this Deck with 1.3.1.2. To be confirmed while playing"}
### Set Grim Dawn to run with Proton 11
Since patch 1.3.0.1 some Linux players get a "requires Steam" error at launch on older Proton versions; Proton 11 is the version reported to work.

1. In Gaming Mode, open **Grim Dawn** in your Library and press the **gear** icon → **Properties** → **Compatibility**.
2. Turn on **Force the use of a specific Steam Play compatibility tool** and pick the newest **Proton 11.x** in the list.
3. Start the game once and let it reach the main menu.
4. If it still shows the "requires Steam" error, pick **GE-Proton 11** or newer instead (install it with ProtonUp-Qt in Desktop Mode), and try again.

Done when: the game reaches its main menu.
:::

:::step{#00-setup-grimarillion kind=prep priority=required est=10m when="mod:grimarillion" verify="Grimarillion has no Steam Deck report from any source, and the folder path assumes the game is on internal storage. To be confirmed while playing"}
### Install Grimarillion v98 on the Deck
Grimarillion is data only (no programs), so it runs under Proton like the base game. It plays as a **Custom Game**, and its characters are kept apart from base-game characters.

1. Switch to **Desktop Mode**.
2. Download **Grimarillion v98** from its release thread on the Crate forum and extract the archive.
3. Open the folder `~/.local/share/Steam/steamapps/common/Grim Dawn/` in Dolphin (on an SD card, the same path under the card's `steamapps/common/`).
4. Create a folder named `mods` there if it doesn't exist.
5. Copy the folder named exactly `grimarillion` (no version number in the name) into `mods`.
6. Start Grim Dawn, then choose **Custom Game** on the main menu and pick **grimarillion**.

Done when: the main menu shows Grimarillion's custom game loaded.
:::

:::step{#00-setup-controls kind=prep priority=recommended est=5m verify="The layout is the best-rated Deck layout on SteamInputDB, but how well it handles the stash, devotion and crafting screens hasn't been checked on this Deck. To be confirmed while playing"}
### Choose a Deck controller layout
The game has full controller support, but its inventory and menus are fiddly with sticks alone; a layout with a trackpad mouse helps there.

1. In Gaming Mode, press the **controller** icon on Grim Dawn's Library page → **Controller layout** → **Community layouts**.
2. Pick **Sensible Deck Layout** (made for the Deck). If you prefer the right trackpad as a mouse, **Steam Deck Fixed** is the other well-rated option.
3. Open the layout's back-button settings and make sure **R4** is unbound: R4 is kept for bringing this guide up.
4. In the game, open the **inventory**, the **devotion** screen and a **stash**, and check you can move items and pick constellations.

Done when: you can move an item in the inventory and R4 does nothing in the game.
:::

::::step{#00-setup-app-switching kind=prep priority=required est=4m verify="R4 switching was checked on the Deck with another Proton game, not yet with Grim Dawn. Some players report a crash or black screen when the game loses focus, and sleep and wake with it running hasn't been checked. To be confirmed while playing"}
### Bring this guide up with R4
**R4** (the upper right back button) shows this guide over the game, and **R4** again goes back to the game. This needs the Deck setup from this app's **Help → Using it alongside a game**: the Game Guides shortcut running and the Game Guides Switcher plugin installed.

1. Start the **Game Guides** shortcut first, then Grim Dawn. If Steam asks to quit an app, choose **Cancel**.
2. Press **R4**. The guide comes up, and in Gaming Mode the game is paused, so your button presses only reach the guide.
3. Press **R4** again. The game carries on from the same moment.
4. Never use the Steam menu's **Exit Game** to switch: it closes the game.
5. Grim Dawn is real-time: bring the guide up only when no enemies are near, or in town. In Desktop Mode the game doesn't pause, so open the game's own menu (**Start**) before switching.
6. If the game crashes or goes black when you come back, note it for the to-confirm list; until it's settled, switch only in town.

Done when: you've pressed R4 to bring the guide up in the game and again to go back, and the game carried on where it was.
::::

:::step{#00-setup-options kind=prep priority=recommended est=5m verify="No source gives a graphics preset or UI scale for the Deck; only player anecdotes (Medium at a 15 W limit). To be confirmed while playing"}
### Set the game's video options
1. On the main menu open **Options** → **Video**.
2. Set the resolution to **1280 × 800**, full screen. A resolution that drifts from this has caused offset menus on the Deck.
3. Set the detail options (**Shaders**, **Lighting**, **Particles** and the rest) to **Medium**. Raise them only if busy fights stay smooth.
4. Still under **Video**, raise **UI Scale** until item tooltips are readable at arm's length.

Done when: the game runs at 1280 × 800 and tooltip text is readable.
:::

:::step{#00-setup-saves kind=info priority=recommended est=3m learn="hb:10-death-and-saves"}
### Learn how the game saves
Grim Dawn saves your character on its own; there's no save button and no save slots.

1. To stop playing, open the menu and choose **Exit to Main Menu** (the game confirms your game is saved), then **Quit to Desktop**. Don't close the game from the Steam menu mid-fight.
2. Your characters live in the game's Proton folder: `steamapps/compatdata/219990/pfx/drive_c/users/steamuser/Documents/My Games/Grim Dawn/save`. Base-game characters are under `main`, custom-game characters under `user`.
3. Before a mod update or a Proton change, copy that `save` folder somewhere safe. This is a backup in case files get damaged, never a way to undo a death or a choice.

Done when: you know where the `save` folder is.
:::
