---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Install OpenRAC from your own disc, add it to Steam with R4 free, lock out the developer shortcuts and learn how the game saves."
est: 1h
---

Build the game from your own disc, give it a Deck controller layout that leaves R4 for this guide, and remove every shortcut that could undo or skip the game's own outcomes. Nothing here has been tried on a Deck yet, so each step ends with a check.

<!-- Device setup has no in-game place, so no ::area bands. Evidence: research/device-compat.md, research/phase-notes/00-setup.md. -->

:::step{#00-setup-install-launcher kind=prep priority=required est=10m verify="OpenRAC lists SteamOS as supported and its launcher has had Steam Deck fixes, but no one has reported running the game on a Steam Deck, and its speed at 1280×800 is unknown. To be confirmed while playing"}
### Install the OpenRAC launcher in a permanent folder
OpenRAC is a native Linux version of the game rebuilt from your own disc. It ships no game data, and the Deck runs it directly, without Proton or an emulator.

1. Switch to **Desktop Mode** (**Steam button** → **Power** → **Switch to Desktop**).
2. In a browser, open `openrac.dev/install` and choose **Download for Linux**: `OpenRAC.Launcher_1.2.0_amd64.AppImage` (or a newer stable build, not one marked DEV).
3. In **Dolphin**, make a folder `~/Applications/OpenRAC` and move the AppImage into it. Keep it there for good: the Steam entry you add later runs this exact file.
4. Right-click the AppImage → **Properties** → **Permissions** → tick **Is executable**.
5. Double-click it to open the launcher.

Done when: double-clicking the AppImage in `~/Applications/OpenRAC` opens the OpenRAC launcher.
:::

:::step{#00-setup-build-game kind=prep priority=required est=15m}
### Set the game up from your disc image
The guide is written for the **NTSC-U v1.00** disc (serial SCUS-97199), the one your image was checked against.

1. Copy your disc image (the `.chd` file, or an `.iso`) to the Deck into a folder of its own, e.g. `~/Games/PS2/RatchetClank/`. A USB stick and Dolphin do it.
2. In the OpenRAC launcher, pick **Ratchet & Clank** and choose that folder as the disc folder. The launcher looks two folders deep and accepts `.chd` files.
3. Press the big button. It names the next step each time: **Set up from your disc**, then (only if shown) **Build the game**, then **Play**. Wait for each to finish.
4. Press **Play** once. When the title screen shows, close the game window: you'll start your file later, from Steam.
5. Don't press **Remove the set-up**. It keeps your saves and disc image, but you'd have to set up and redo the Deck steps below.

Done when: Play reaches the game's title screen.
:::

::::step{#00-setup-mods kind=prep priority=required est=8m when="mod:lock-strafe | mod:steam-deck-pack"}
### Add your enhancements in the launcher
Add these before the Deck setup, which copies the launcher's mod list when it builds its folder.

1. In the launcher, open the **Mods** tab. If **keyboard-mouse** or **xbox-icons** are listed, switch both off.
2. Leave off, or remove, anything that isn't listed below: debug menus, travel-anywhere, save managers, difficulty, practice or speedrun tools, and above all any mod that adds save states. Never install one later either.
3. Switch on the **Mods** switch under **Play**. It's off by default, and Play ignores every mod while it's off.

:::variant{when="mod:lock-strafe"}
4. Choose **Add from a link** and enter `openrac.dev/mods/lock-strafe` (version 1.2.1 or newer). Switch it on and keep its default **Lock** mode in its settings.
:::

:::variant{when="mod:steam-deck-pack"}
5. Choose **Add from a link** and enter `openrac.dev/mods/steam-deck-pack` (version 0.3.1 or newer). Switch it on.
:::

6. Press **Play** and check the title screen comes up, then close the window.

Done when: the Mods tab shows only the enhancements above switched on, and Play still reaches the title screen.
::::

:::step{#00-setup-deck-pack kind=prep priority=required est=15m when="mod:steam-deck-pack"}
### Run the Steam Deck Pack setup and add it to Steam
The pack's setup tool writes a folder with a `start.sh` that starts the game straight away, with your mods, its own settings and the 1280×800 preset. It leaves the launcher's settings and your saves alone. It copies the launcher's settings file into its own folder once, when it makes it.

1. Still in Desktop Mode, open **Konsole** in `~/Applications/OpenRAC` (right-click the empty space → **Open Terminal Here**) and unpack the AppImage: `./OpenRAC.Launcher_*.AppImage --appimage-extract`. It makes a folder named `squashfs-root`; rename it `app`. The setup refuses the copy of the game inside a running AppImage, so it needs this unpacked one.
2. Find the game program in it: `find app -name openrac-rac1-ntsc`. Note the full path it prints.
3. Go to the pack's tool folder: `cd /home/deck/OpenRAC/active/rac1/data/plugins/steam-deck-pack/extras/tools`.
4. Run the setup once as a check, all on one line: `python3 setup_deck.py --version ntsc --game <the path from step 2> --data /home/deck/OpenRAC/active/rac1/data --package /home/deck/OpenRAC/active/rac1/data/plugins/steam-deck-pack --output /home/deck/Games/OpenRAC-Deck --dry-run`
5. Fix anything it complains about. If it says keyboard-mouse is on, add `--disable-keyboard-mouse`.
6. Run the same line again without `--dry-run`. It won't overwrite an existing output folder: if you change mods or reinstall later, delete `~/Games/OpenRAC-Deck` and run it again.
7. In Steam (Desktop Mode): **Games** → **Add a Non-Steam Game to My Library** → **Browse**, set the file filter to **All Files**, pick `start.sh` in `~/Games/OpenRAC-Deck`, and add it. Rename the shortcut **Ratchet & Clank 1**.
8. In the shortcut's **Properties** → **Compatibility**, make sure **Force the use of a specific Steam Play compatibility tool** is **off**. Proton breaks a native Linux game.
9. In **Properties** → **General** → **Launch Options**, enter `%command% --window`. Without it the game runs with no window. If the battery drains too fast later, use `OPENRAC_DECK_PRESET=battery %command% --window` instead (75% render scale, 40 FPS cap, instead of 100% and 60 FPS).
10. Back in Gaming Mode: shortcut → **gear** → **Properties** → **General** → **Game Resolution**: **1280×800**.

Done when: Ratchet & Clank 1 starts from your Gaming Mode library and reaches the title screen.
:::

:::step{#00-setup-steam-shortcut kind=prep priority=required est=8m when="!mod:steam-deck-pack" verify="The launcher's own Add to Steam entry was read in its code, not tried on a Deck. To be confirmed while playing"}
### Add the game to Steam from the launcher
The launcher can add the game to Steam itself. The entry it writes starts the game straight away, without the launcher's window, so there's no Play button to press in Gaming Mode.

1. In Desktop Mode, quit Steam first (its tray icon → **Exit**), so it doesn't overwrite the new entry.
2. Open the launcher from the AppImage in `~/Applications/OpenRAC`, pick **Ratchet & Clank** and use its **Steam** entry (add to Steam).
3. Start Steam again. The game is in your library as a non-Steam game. In its **Properties** → **Compatibility**, make sure **Force the use of a specific Steam Play compatibility tool** is **off**.
4. Switch to Gaming Mode. Shortcut → **gear** → **Properties** → **General** → **Game Resolution**: **1280×800**.
5. If the entry doesn't start the game, add it by hand instead: **Games** → **Add a Non-Steam Game to My Library** → **Browse** (file filter **All Files**) → the AppImage, then put `--play rac1-ntsc` in its **Launch Options**.

Done when: from Gaming Mode, the shortcut reaches the game's title screen.
:::

::::step{#00-setup-controls kind=prep priority=required est=10m}
### Make a Deck layout that leaves R4 empty
The game reads the Deck's buttons as a PlayStation pad: **A** is Cross, **B** is Circle, **X** is Square, **Y** is Triangle, the bumpers are L1 and R1, the triggers L2 and R2, **☰** is Start and **⧉** is Select. This guide always names the PlayStation buttons. **R4** stays empty: it brings this guide up.

1. In Gaming Mode, open the shortcut's page → **controller** icon → **Controller layout**. Start from the **Gamepad with Mouse Trackpad** template.
2. Open the back buttons and set **R4** to nothing.

:::variant{when="!mod:steam-deck-pack"}
3. Leave every other back button empty too, so nothing in the game sits on a paddle.
:::

:::variant{when="mod:steam-deck-pack"}
3. Build the pack's layout by hand (it isn't imported): **gyro** → mouse, on only while you touch the right stick; **right trackpad** → mouse, its click → **A**; **left trackpad** → directional pad; **L4** → **A** (jump), **L5** → **Y** (quick select), **R5** → **right bumper** (crouch). The pack's own layout puts the wrench on R4: leave R4 empty instead. The wrench stays on **X**.
4. In the game, **Start** → **Options** → **Steam Deck** sets gyro or trackpad aiming, sensitivity (25–200%) and vertical invert.
:::

5. Save the layout under a name of your own.
6. Start the game and press R4: nothing should happen in the game.

Done when: your saved layout has R4 unbound, and the game ignores R4.
::::

::::step{#00-setup-lockdown kind=prep priority=required est=10m}
### Remove the developer shortcuts and save tools
OpenRAC has keyboard shortcuts made for its developers: **F1** opens a level select, **F5** pauses the simulation, **F6** steps one frame, **F7** and **F8** slow down or speed up the game. Any of them could skip a level or help through a timed challenge, so empty them. On the Deck they'd only come through the on-screen keyboard or a remapped button, but leave nothing to chance.

1. Quit the game. In Desktop Mode open `~/.local/share/openrac/controls/global.ini` in **Kate** (Ctrl+H in Dolphin shows the hidden `.local` folder). It's the only controls file the game reads, however you start it.
2. Make these lines end in `=` with nothing after them (deleting a line doesn't work: a missing line falls back to its default):
   - `shortcut_level_select =`
   - `shortcut_pause =`
   - `shortcut_step_tick =`
   - `shortcut_slower =`
   - `shortcut_faster =`
3. Save. The same shortcuts also show in the launcher's **Settings** → **Controls**; check they're blank there.
4. OpenRAC's own overlay menu opens with **Start + Select** pressed together (the setting `menu_button = start+back`). Keep it there. Never change it to `paddle1`: that's the Deck's R4.
5. In that menu, leave the developer tools off. The **Developer** rows (level select among them) only show while they're on.
6. Never use the launcher's **Saves** → **Edit** (the save editor) or **Undo**, and never restore a backup to take back something that happened in the game. Backups are only for a damaged save (see the save step).
7. Never install a save-state, debug, practice or travel mod.

:::variant{when="mod:steam-deck-pack"}
8. The Deck setup's folder keeps its own two settings files, `profiles/balanced.ini` and `profiles/battery.ini` in `~/Games/OpenRAC-Deck`. Open both in Kate: if a `developer` line is there, it must read `developer = 0`.
:::

Done when: the five lines are empty, developer tools are off, and Start + Select still opens OpenRAC's menu.
::::

::::step{#00-setup-app-switching kind=prep priority=required est=4m verify="R4 switching was checked on the Deck with a Proton game, not with a native Linux game like OpenRAC. OpenRAC's code keeps it running and reading the controller when it isn't in front; whether Gaming Mode still passes it button presses behind the guide, sleep and wake with it running, and sound after a pause haven't been checked. To be confirmed while playing"}
### Bring this guide up with R4
**R4** (the upper right back button) shows this guide over the game, and **R4** again goes back to the game. This needs the Deck setup in this app's **Help → Using it alongside a game**: the Game Guides shortcut running and the Game Guides Switcher plugin installed.

1. Start the **Game Guides** shortcut first, then the game. If Steam asks to quit an app, choose **Cancel**.
2. Press **R4**. The guide comes up, and in Gaming Mode the game is paused, so your buttons only reach the guide.
3. Press **R4** again. The game carries on from the same moment.
4. Never use the Steam menu's **Exit Game** to switch: it closes the game.
5. This game is real-time and keeps running timers in races and escapes. Bring the guide up while standing somewhere safe, never during a race, a timed run or while the save icon is showing.
6. **Press Start first, every time.** OpenRAC keeps running, and keeps reading the controller, while another window is in front. With its pause menu open, nothing you press in the guide can move Ratchet.

:::variant{when="!mod:steam-deck-pack"}
7. If the game's sound bothers you while the guide is up, set `mute_unfocused = 1` in `~/.local/share/openrac/settings/rac1-ntsc.ini`: it silences the game while another window has focus.
:::

:::variant{when="mod:steam-deck-pack"}
7. If the game's sound bothers you while the guide is up, set `mute_unfocused = 1` in both settings files of the Deck setup's folder (`profiles/balanced.ini` and `profiles/battery.ini`): it silences the game while another window has focus.
:::

8. Before putting the Deck to sleep, pause the game with **Start**. If it comes back frozen or silent, quit it (see the quit step) and start it again: you continue from your last save.

Done when: you've pressed R4 to bring the guide up in the game and again to go back, and the game carried on where it was.
::::

:::step{#00-setup-saves kind=prep priority=required est=8m learn="hb:02-basics#dying-checkpoints-and-autosave"}
### Start your file and learn how it saves
The game saves by itself: it writes to the memory card when you land on a planet, reach a checkpoint, finish a mission or pick up a gold bolt. A save icon shows while it writes. You can also save by hand from the pause menu. Only the game's own saves are used in this guide.

1. Start the game from Steam and choose **New Game**. Pick an empty slot (there are 5): the game writes your new file there straight away.
2. Play until the save icon first appears (the game shows a help screen about it the first time), then wait until it's gone.
3. Press **Start** → **Options**: the page has **Save** and **Load**. Every autosave goes to the slot you last started, saved to or loaded from, so keep the route on this one slot ([saving](hb:02-basics#dying-checkpoints-and-autosave)).
4. Your memory card lives in `~/.local/share/openrac/memcard/<serial>/` (the serial is your disc's, SCUS-97199). The launcher's **Saves** panel shows each slot with its planet, bolts and save time.
5. The launcher keeps backups of the card as `.backup_<time>` files beside it. Every few sessions, also copy the whole `memcard` folder to a USB stick. Restore a backup only if the save is damaged, never to undo something that happened in play.

Done when: the launcher's Saves panel shows your slot with the planet you saved on.
:::

:::step{#00-setup-reset-and-exit kind=prep priority=required est=4m}
### Learn how to quit and restart cleanly
Never quit while the save icon is showing: an interrupted write can damage the card. Anything since your last save, automatic or by hand, is lost when you quit.

1. **Back to the title screen:** **Start** → **Options** → **Quit Game**, then **Circle** for yes (**Triangle** is no).
2. **Close the game:** from the title screen, its **Exit** row, then **Yes**. Or press **Start + Select** together for OpenRAC's menu → **Program** tab → **Quit game**, and confirm. Either way there's no need to close it from the Steam menu.
3. **Restart:** this game has no soft-reset button combo. To go back to your last save, go back to the title screen as in 1 and load your slot.
4. **Deaths don't need a restart.** Dying puts you back at the last checkpoint with your bolts; nothing is saved by a death ([how dying works](hb:02-basics#dying-checkpoints-and-autosave)).

Done when: you've gone back to the title screen once, loaded your slot, and your file continues where it last saved.
:::

:::step{#00-setup-pcsx2-fallback kind=info priority=optional est=5m verify="One forum report of a black screen when starting a new file on a Deck couldn't be read (the forum refuses automated access), and PCSX2's own issue list has nothing matching. To be confirmed while playing"}
### Use the PCSX2 fallback only if OpenRAC won't run
Use this only if OpenRAC can't start the game on your Deck. The route and all its numbers stay the same: PCSX2 runs the same NTSC-U disc and applies this game's known fix by itself. Before the first boot, lock out everything that could undo an outcome.

1. Install **PCSX2** from the Discover store in Desktop Mode and add the same disc image.
2. **Settings** → **Controllers** → **Hotkeys**: clear every entry in the **Save States** group (by default F1, F2, Shift+F2 and F3) and in the **System** group. Check that no controller button or back button is bound to any hotkey, and that R4 stays free.
3. **Settings** → **Advanced**: make sure **Save State On Shutdown** is off.
4. **Quitting:** close PCSX2 only after the game's own save icon is gone. In the close dialog, untick **Save State For Resume**. In the full-screen menu, always choose **Exit Without Saving**. If PCSX2 ever offers to load a resume state, decline.
5. PCSX2's pause menu (Escape) still lists state entries that can't be removed: never use them. Saves stay on the game's memory card, exactly as above.

Done when: you've decided to stay on OpenRAC, or PCSX2 is locked down as above before your first session on it.
:::
