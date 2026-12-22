---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Install OpenRAC from your own disc, add it to Steam with R4 free, lock out the developer shortcuts and learn how the game saves."
est: 1h
---

Set the game up from your own disc, give it a Deck controller layout that leaves R4 for this guide, and remove every shortcut that could undo or skip the game's own outcomes. Nobody has reported this game on a Deck yet, so several steps end with a check.

<!-- Device setup has no in-game place, so no ::area bands. Evidence: research/device-compat.md, research/phase-notes/00-setup.md. -->

:::step{#00-setup-install-launcher kind=prep priority=required est=10m verify="OpenRAC lists SteamOS as supported, but no one has reported running Going Commando on a Steam Deck, and its speed at 1280×800 is unknown. To be confirmed while playing"}
### Install the OpenRAC launcher in a permanent folder
OpenRAC is a native Linux version of the game rebuilt from your own disc. It ships no game data, and the Deck runs it directly, without Proton or an emulator. If you already installed it for the first game, skip to the next step.

1. Switch to **Desktop Mode** (**Steam button** → **Power** → **Switch to Desktop**).
2. In a browser, open `openrac.dev/install` and choose **Download for Linux**: `OpenRAC.Launcher_1.2.0_amd64.AppImage` or a newer stable build (not one marked DEV).
3. In **Dolphin**, make a folder `~/Applications/OpenRAC` and move the AppImage into it. Keep it there: the Steam entry you add later runs this exact file.
4. Right-click the AppImage → **Properties** → **Permissions** → tick **Is executable**.
5. Double-click it to open the launcher.

Done when: double-clicking the AppImage in `~/Applications/OpenRAC` opens the OpenRAC launcher.
:::

:::step{#00-setup-build-game kind=prep priority=required est=15m verify="The launcher's notes call all three Going Commando discs playable, but one line says the NTSC-U disc's Enhanced graphics need developer tools. If Play is missing, see step 5. To be confirmed while playing"}
### Set the game up from your disc image
The guide is written for the **NTSC-U v2.00 Greatest Hits** disc (serial SCUS-97268), the one your image was checked against.

1. Copy your disc image (the `.chd` file, or an `.iso`) to the Deck into a folder of its own, e.g. `~/Games/PS2/GoingCommando/`.
2. In the launcher, pick **Ratchet & Clank: Going Commando** and choose that folder as the disc folder.
3. Press the big button. It names the next step each time (set up from your disc, get the levels ready, then **Play**). Wait for each to finish.
4. Press **Play** once. When the title screen shows, close the game window.
5. If there is no **Play** after setup, open **Settings** → **Launcher**, turn on **developer tools**, press Play once to check, and turn developer tools off again.
6. Don't press **Remove the set-up**: you'd have to redo this and the Deck steps below.

Done when: Play reaches the game's title screen.
:::

::::step{#00-setup-mods kind=prep priority=required est=8m}
### Choose the game's mods in the launcher
Add enhancements now, before the Steam entry, and leave the economy and difficulty as the game made them.

1. In the launcher, on Going Commando's page, open **Mods**. If **keyboard-mouse** or **xbox-icons** are listed, switch both off.
2. Leave off, or remove, anything else: debug menus, save managers, travel or fast-travel, randomizers, bolt multiplier or bolt streak changes, minigame skips, difficulty tools, and above all any mod that adds save states. Never install one later.

:::variant{when="mod:steam-deck-pack"}
3. Choose **Add from a link**, enter `openrac.dev/mods/steam-deck-pack` (0.3.1 or newer) and switch it on. Don't run its setup tool: it only works for the first game.
:::

:::variant{when="mod:boldan-nanotech"}
4. Add `openrac.dev/mods/boldan-nanotech` (1.0.0) the same way and switch it on. It has no settings.
:::

:::variant{when="mod:ammo-max"}
5. Add `openrac.dev/mods/ammo-max` (1.2.0) and switch it on. In its settings keep **Show vendor ammo HUD** on. If an older buy-all-ammo mod is listed, switch it off.
:::

:::variant{when="mod:ng-plus-plus"}
6. Don't add NG++ yet. It changes combat and prices from the very first playthrough; the route turns it on after the 100% is done.
:::

7. Switch on the **Mods** switch under **Play**. It's off by default, and Play ignores every mod while it's off.
8. Press **Play**, check the title screen comes up, then close the window.

Done when: the Mods page shows only the mods above switched on, the Mods switch is on, and Play still reaches the title screen.
::::

:::step{#00-setup-steam-shortcut kind=prep priority=required est=8m verify="The launcher's Add to Steam entry was read in its code, not tried on a Deck, and whether it starts with your mods is unchecked. To be confirmed while playing"}
### Add the game to Steam from the launcher
The launcher writes a Steam entry that starts the game straight away, without the launcher's window.

1. In Desktop Mode, quit Steam first (its tray icon → **Exit**), so it doesn't overwrite the new entry.
2. Open the launcher, pick Going Commando and use its **Add to Steam** entry.
3. Start Steam again. In the new entry's **Properties** → **Compatibility**, make sure **Force the use of a specific Steam Play compatibility tool** is **off**: Proton breaks a native Linux game.
4. Switch to Gaming Mode. Entry → **gear** → **Properties** → **General** → **Game Resolution**: **1280×800**.
5. If the entry doesn't start the game, add it by hand: **Games** → **Add a Non-Steam Game to My Library** → **Browse** (file filter **All Files**) → the AppImage, with `--play rac2-ntsc2` in its **Launch Options**.

Done when: from Gaming Mode, the entry reaches the game's title screen.
:::

::::step{#00-setup-controls kind=prep priority=required est=10m}
### Make a Deck layout that leaves R4 empty
The game reads the Deck's buttons as a PlayStation pad: **A** is Cross, **B** is Circle, **X** is Square, **Y** is Triangle, the bumpers are L1 and R1, the triggers L2 and R2, **☰** is Start and **⧉** is Select. This guide always names the PlayStation buttons. **R4** stays empty: it brings this guide up.

1. In Gaming Mode, open the entry's page → **controller** icon → **Controller layout**. Start from the **Gamepad with Mouse Trackpad** template.
2. Open the back buttons and set **R4** to nothing.

:::variant{when="!mod:steam-deck-pack"}
3. Leave every other back button empty too.
:::

:::variant{when="mod:steam-deck-pack"}
3. Optional back buttons: **L4** → **A** (jump), **L5** → **Y** (quick select), **R5** → **right bumper**. The pack's own reference layout puts Square on R4: don't copy that. Square stays on **X**.
4. In the game, **Start** → **Options** → **Steam Deck**: turn **Gyro / trackpad mouse camera** off and set **Button icons** to **Always gamepad**. The port turns the camera from the trackpad by itself, and the pack's camera on top of it may move the camera twice.
:::

5. Save the layout under a name of your own.
6. Start the game and press R4: nothing should happen in the game.

Done when: your saved layout has R4 unbound, and the game ignores R4.
::::

:::step{#00-setup-picture kind=prep priority=recommended est=4m}
### Set the picture for the Deck's screen
1. In the game, **Start** → **Options** → **Video** (or the OpenRAC menu, **Start + Select** together).
2. Set the picture shape to **16:10**, render scale **100%** and frame rate **60**. Keep the original graphics.
3. Skipping a cutscene is **Start**; leave the port's skip setting as it is.

Done when: the picture fills the screen without stretching and the game runs smoothly on Oozla's first open area.
:::

::::step{#00-setup-lockdown kind=prep priority=required est=10m}
### Remove the developer shortcuts and save tools
OpenRAC has keyboard shortcuts made for its developers: **F1** opens a level select, **F5** pauses the simulation, **F6** steps one frame, **F7** and **F8** slow down or speed up the game. Any of them could skip a level or help through a timed challenge, so empty them. If you did this for the first game, it already covers this one: check and move on.

1. Quit the game. In Desktop Mode open `~/.local/share/openrac/controls/global.ini` in **Kate** (Ctrl+H in Dolphin shows the hidden `.local` folder). It's the controls file for every OpenRAC game.
2. Make these lines end in `=` with nothing after them (deleting a line doesn't work: a missing line falls back to its default):
   - `shortcut_level_select =`
   - `shortcut_pause =`
   - `shortcut_step_tick =`
   - `shortcut_slower =`
   - `shortcut_faster =`
3. Save, and check that they are blank in the launcher's **Settings** → **Controls** too.
4. OpenRAC's own menu opens with **Start + Select** together. Keep it there. Never set it to `paddle1`: that's the Deck's R4.
5. Leave developer tools off.
6. Never use the launcher's save editor (**Saves** → **Edit**) or **Undo**, and never restore a backup to take back something that happened in the game. Backups are only for a damaged save.

Done when: the five lines are empty, developer tools are off, and Start + Select still opens OpenRAC's menu.
::::

:::step{#00-setup-app-switching kind=prep priority=required est=4m verify="R4 switching was checked on the Deck with a Proton game, not with OpenRAC. Whether Gaming Mode still passes button presses to the game behind the guide, and sleep and wake with it running, are unchecked. To be confirmed while playing"}
### Bring this guide up with R4
**R4** (the upper right back button) shows this guide over the game, and **R4** again goes back. This needs the Deck setup in this app's **Help → Using it alongside a game**.

1. Start the **Game Guides** shortcut first, then the game. If Steam asks to quit an app, choose **Cancel**.
2. **Press Start first, every time.** OpenRAC keeps running behind the guide, and its pause menu stops anything you press from moving Ratchet.
3. Press **R4**. The guide comes up. Press **R4** again to go back.
4. Never use the Steam menu's **Exit Game** to switch: it closes the game.
5. Never bring the guide up during a race, an arena round or a timed run.
6. Before putting the Deck to sleep, pause the game. If it comes back frozen or silent, quit it and start again: you continue from your last save.

Done when: you've brought the guide up with R4 in the game and gone back, and the game carried on where it was.
:::

:::step{#00-setup-saves kind=prep priority=required est=8m learn="hb:02-basics#saving-and-retries" verify="The pause menu's Save Game is in the game's text, but its exact place in the menu wasn't read. To be confirmed while playing"}
### Start your file and learn how it saves
The game saves by itself: it writes to the memory card when you fly to a planet, finish missions and reach some checkpoints. A save icon shows while it writes. You can also save by hand with **Save Game** in the pause menu, and some achievements need that (see [saving](hb:02-basics#saving-and-retries)). Only the game's own saves are used in this guide.

1. Start the game from Steam and choose **New Game**. Pick an empty slot (there are 4).
2. In the pause menu (**Start**), find **Save Game** and **Load Game**. Every autosave goes to the slot you are playing, so keep the route on this one slot.
3. Your card lives in `~/.local/share/openrac/memcard/SCUS_972.68/`. The launcher's **Saves** panel shows each slot.
4. Every few sessions, copy the whole `memcard` folder to a USB stick. Restore a copy only if the save is damaged, never to undo something that happened in play.

Done when: the launcher's Saves panel shows your slot after your first save.
:::

:::step{#00-setup-first-game-save kind=prep priority=optional est=3m grants="The five first-game weapons on Barlow for 0 bolts instead of about 37,000" ifSkipped="Pay full price for them on Barlow; the route budgets for that"}
### Check for your first game's save
Going Commando reads the first game's saves on the same card, read-only. For each of the Bomb Glove, Walloper, Decoy Glove, Visibomb Gun and Tesla Claw that a first-game save owns, the Barlow shop sells it for **0** bolts.

1. In Dolphin, look for `~/.local/share/openrac/memcard/SCUS_971.99/BASCUS-97199RATCHET/`. If you played the first game in OpenRAC, its saves are there.
2. Nothing else to do: the game finds them by itself. You'll see the prices on Barlow.

Done when: you know whether that folder exists.
:::

:::step{#00-setup-reset-and-exit kind=prep priority=required est=4m}
### Learn how to quit and restart cleanly
Never quit while the save icon is showing: an interrupted write can damage the card. Anything since your last save is lost when you quit.

1. **Back to the title screen:** **Start** → **Quit Game**, then confirm.
2. **Close the game:** the title screen's **Exit** row, or **Start + Select** for OpenRAC's menu → **Quit game**.
3. **Restart:** there is no soft-reset button combo. Go back to the title screen and load your slot.
4. **Deaths don't need a restart.** Dying puts you back at the last checkpoint; nothing is saved by a death.
5. **Count your deaths.** One achievement needs fewer than 50 deaths by the end of the story, and the game shows no count. Keep a tally from your first death in the note of [its step](step:16-grelbin-yeedil-cautious) (long-press it).

Done when: you've gone back to the title screen once, loaded your slot, and your file continues where it last saved.
:::

:::step{#00-setup-pcsx2-fallback kind=info priority=optional est=5m}
### Use the PCSX2 fallback only if OpenRAC won't run
Use this only if OpenRAC can't start the game on your Deck. The route and its numbers stay the same, but the enhancements chosen in the mods step don't exist there.

1. Install **PCSX2** from the Discover store in Desktop Mode and add the same disc image. It applies this game's known fixes by itself.
2. **Settings** → **Controllers** → **Hotkeys**: clear every entry in the **Save States** group and the **System** group. Check that no controller button or back button is bound to a hotkey, and that R4 stays free.
3. **Settings** → **Advanced**: make sure **Save State On Shutdown** is off.
4. Close PCSX2 only after the game's save icon is gone. In the close dialog untick **Save State For Resume**, and decline any offer to load a resume state.
5. Never use the state entries in PCSX2's pause menu. Saves stay on the game's memory card.

Done when: you've decided to stay on OpenRAC, or PCSX2 is locked down as above before your first session on it.
:::
