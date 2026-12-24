---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Get the game, its settings and the controls right before the first save."
est: 57m
---

The game runs on the Deck itself. Do this once, online, before you start a new game.

:::step{#00-setup-activation kind=info priority=required est=3m}
### Start the game only on the Deck
The game can be activated on **five machines in total**. Players report that EA support can no longer reset the count.

1. Don't start the game on a PC just to try it. Each new machine uses up one activation.
2. After it has run on the Deck once, don't delete its **Proton files** (the "compatibility data" in Steam's storage page). A fresh set may count as a new machine.
3. Before you sell or reset a machine it ran on, open the game folder there and run **activation.exe** to give that activation back.

Done when: the game is installed on the Deck and nowhere else needs it.
:::

:::step{#00-setup-mod-list kind=prep priority=required est=2m}
### Tell this guide which mods you use
1. In this guide, open **More → Game settings** for this game.
2. Switch on each listed mod you will install. Steps that need it then appear.

Done when: the active mods there match what you plan to install.
:::

:::step{#00-setup-patch kind=prep priority=required est=15m when="mod:markerpatch"}
### Install MarkerPatch before the first save
It keeps physics and firing speed right above 30 FPS, and it tracks the Zealot and Hard Core rewards. The tracking needs a **new save**, with the patch left in for the whole run.

1. In Desktop Mode, download **MarkerPatch.zip** from its [releases page](https://github.com/Wemino/MarkerPatch/releases/latest).
2. In Steam, right-click **Dead Space 2** → **Manage** → **Browse local files**.
3. Extract everything in the zip into the folder that holds **deadspace2.exe**.
4. In the game's Steam **Properties** → **Launch Options**, type `WINEDLLOVERRIDES="dinput8=n,b" %command%`. Without it, the Deck ignores the patch.
5. Start the game. Open **Extras** in the main menu and look for a **markerpatch** entry. If it's missing, check that the zip's files lie next to **deadspace2.exe**.

Done when: the **markerpatch** entry shows in Extras.
:::

:::step{#00-setup-patch-options kind=prep priority=required est=5m when="mod:markerpatch"}
### Choose the MarkerPatch options for run 1
Bonus items that are already in a save can't be taken out again, so set this before the new game.

1. In **Extras** → **markerpatch**, open the DLC settings.
2. Turn **Ignition Rooms** on. It opens four sealed rooms.
3. Turn the **Hacker DLC** on. Its suit and gun only reach the shop after you find their schematics.
4. Leave every other DLC pack **off**. They would all be free at the first shop. You turn them on in run 2.
5. Leave **Always Succeed QTE** and **Skip Hacking Minigame** off.
6. Optional: turn on **Disable Controller Aim Acceleration** if aiming with the stick feels hard to control.
7. If you change a setting in the file **MarkerPatch.ini** instead, close the game first.

Done when: only Ignition Rooms and Hacker DLC are on in the DLC settings.
:::

::::step{#00-setup-display kind=prep priority=required est=5m}
### Set the display
1. In the game's video settings choose **1280×800**.
2. Set the quality options to **Very High**. A Deck review ran the game at 60 FPS this way.
3. Turn **V-Sync off**. In the original game it locks you to 30 FPS.

:::variant{when="mod:markerpatch"}
The V-Sync lock is fixed by MarkerPatch, so turn V-Sync on if you see the picture tear.
:::

4. Follow the brightness screen, so dark rooms stay dark but readable.

Done when: the menus fill the screen and move smoothly.
::::

:::step{#00-setup-ea-sign-in kind=prep priority=recommended est=5m}
### Skip the EA sign-in and test offline
1. If the game asks you to sign in to **EA**, back out of that screen. You don't need an account to play.
2. Reach the main menu once while online.
3. Close the game, switch the Deck to offline mode, and start it again.

If it won't start offline, go online and play that way. Nothing else changes.

Done when: you've reached the main menu offline.
:::

:::step{#00-setup-controls kind=prep priority=required est=5m learn="hb:01-basics#controls-ui"}
### Learn the action names this guide uses
The game shows its own button prompts. This guide names the **action**, not the button.

1. Open the controls page in the game's options and find these: **aim**, **shoot**, **second fire**, **melee**, **stomp**, **run**, **reload**, **Stasis**, **Kinesis**, **Quick Heal**, **locator** and **quick turn**.
2. Find **boost** and **land** for zero gravity too.
3. Turn **subtitles** on in the options.

Done when: you can find each action without looking.
:::

:::step{#00-setup-guide-switch kind=prep priority=recommended est=10m verify="No reports cover sleep or window switching for this game. To be confirmed while playing"}
### Test the guide switch and sleep
1. Start this guide first, then the game.
2. In the game, press **R4** to bring the guide up and **R4** again to go back. Do it five times.
3. Put the Deck to sleep for a minute, wake it, and check that sound and controls still work.
4. If the game misbehaves after switching, open its pause menu before you switch.

Sleep matters most in run 3, where hours can pass between saves.

Done when: the game still reacts after five switches and one sleep.
:::

:::step{#00-setup-saving kind=info priority=recommended est=2m learn="hb:01-basics#saving"}
### Learn how saving works
1. You save only at **Save Stations** on the walls. The locator can lead you to the nearest one.
2. The game also keeps checkpoints. After a death you go back to the last one, but closing the game drops you to your last real save.
3. Use a **new slot** at the start of each chapter. There is no chapter select.
4. Loading an older save from the menu is fine. Copying save files outside the game is not part of this guide.

Done when: you know to save before you stop playing.
:::

:::step{#00-setup-new-game kind=story priority=required est=5m learn="hb:01-basics#difficulty"}
### Start a new game on Zealot
1. Choose **New Game** and pick **Zealot**.
2. If Zealot is locked, pick **Survivalist**. Run 2 is then your Zealot run, and nothing else in the route changes.
3. **Never lower the difficulty** during the run. It would cost you the Zealot achievement.

Done when: the opening scene plays on Zealot.
:::
