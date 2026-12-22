---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Install OpenRAC from your own disc, add it to Steam with R4 free, lock out the developer shortcuts and learn how the game saves."
est: 1h
---

Build the game from your own disc, give it a Deck controller layout that leaves R4 for this guide, and remove every shortcut that could undo or skip the game's own outcomes. Nothing here has been tried on a Deck yet, so each step ends with a check.

<!-- Device setup has no in-game place, so no ::area bands. Evidence: research/device-compat.md, research/phase-notes/00-setup.md. -->

:::step{#00-setup-install-launcher kind=prep priority=required est=10m verify="OpenRAC lists SteamOS as supported, but no one has reported running it on a Steam Deck. To be confirmed while playing"}
### Install the OpenRAC launcher in a permanent folder
OpenRAC is a native Linux version of the game rebuilt from your own disc. It ships no game data, and the Deck runs it directly, without Proton or an emulator.

1. Switch to **Desktop Mode** (**Steam button** → **Power** → **Switch to Desktop**).
2. In a browser, open `openrac.dev/install` and choose **Download for Linux** (the x86-64 AppImage, about 350 MB). Use the stable build, not the one marked DEV.
3. In **Dolphin**, make a folder `~/Applications/OpenRAC` and move the AppImage into it.
4. Right-click the AppImage → **Properties** → **Permissions** → tick **Is executable**.
5. Open a terminal (**Konsole**) in that folder (right-click the empty space → **Open Terminal Here**) and run the AppImage with `--appimage-extract` after its name, e.g. `./OpenRAC-*.AppImage --appimage-extract`. It makes a folder named `squashfs-root`.
6. Rename `squashfs-root` to `app`. From now on start the launcher by double-clicking `~/Applications/OpenRAC/app/AppRun`, never the AppImage itself: the Deck setup later refuses a game that lives in the AppImage's temporary `/tmp/.mount_…` folder.

Done when: double-clicking `app/AppRun` opens the OpenRAC launcher.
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

:::step{#00-setup-deck-pack kind=prep priority=required est=15m when="mod:steam-deck-pack" verify="The Steam Deck Pack is experimental and untested on a real Deck by its author. Its page shows the setup tool's options but not the exact game and data paths for a launcher install, or the value of --version for an NTSC-U disc. To be confirmed while playing"}
### Run the Steam Deck Pack setup and add it to Steam
The pack's setup tool writes a folder with a `start.sh` that starts the game straight away, with your mods, its own settings and the 1280×800 preset. It leaves the launcher's settings and your saves alone.

1. Still in Desktop Mode, find `extras/tools/setup_deck.py` inside the built `steam_deck_pack` folder (search for `setup_deck.py` in Dolphin, with hidden files shown: **Ctrl+H**).
2. In Konsole in that folder, run `python3 setup_deck.py --help` and note what it wants for `--game` (the game program), `--data` (the game's data folder), `--package` (the pack folder), `--output` (where to write the new folder, e.g. `~/Games/RatchetDeck`) and `--version` (your disc: NTSC-U).
3. Run it with those values and `--dry-run` added. Fix any path it complains about.
4. Run it again without `--dry-run`. It won't overwrite an existing folder: if you change mods or reinstall later, delete the old output folder and run it again.
5. In Steam (Desktop Mode): **Games** → **Add a Non-Steam Game to My Library** → **Browse**, set the file filter to **All Files**, pick `start.sh` in the output folder, and add it. Rename the shortcut **Ratchet & Clank 1**.
6. In the shortcut's **Properties** → **Compatibility**, make sure **Force the use of a specific Steam Play compatibility tool** is **off**. Proton breaks a native Linux game.
7. Back in Gaming Mode: shortcut → **gear** → **Properties** → **General** → **Game Resolution**: **1280×800**.
8. Leave the launch options empty. If the battery drains too fast later, put `OPENRAC_DECK_PRESET=battery %command%` there (75% render scale, 40 FPS cap) instead of the default 100% scale and 60 FPS.

Done when: Ratchet & Clank 1 starts from your Gaming Mode library and reaches the title screen.
:::

:::step{#00-setup-steam-shortcut kind=prep priority=required est=8m when="!mod:steam-deck-pack" verify="Starting OpenRAC through its launcher from Gaming Mode hasn't been tried on a Deck. To be confirmed while playing"}
### Add OpenRAC to Steam
1. In Desktop Mode, open Steam: **Games** → **Add a Non-Steam Game to My Library** → **Browse**, set the file filter to **All Files**, pick `~/Applications/OpenRAC/app/AppRun` and add it. Rename it **Ratchet & Clank (OpenRAC)**.
2. In its **Properties** → **Compatibility**, make sure **Force the use of a specific Steam Play compatibility tool** is **off**.
3. Switch to Gaming Mode. Shortcut → **gear** → **Properties** → **General** → **Game Resolution**: **1280×800**.
4. Start it. The launcher opens; press **Play** with the touchscreen or the trackpad.

Done when: from Gaming Mode, the shortcut opens the launcher and Play reaches the title screen.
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

:::step{#00-setup-lockdown kind=prep priority=required est=10m verify="Where the Deck-setup folder keeps its own settings and controls files isn't documented. To be confirmed while playing"}
### Remove the developer shortcuts and save tools
OpenRAC has keyboard shortcuts made for its developers: **F1** opens a level select, **F5** pauses the simulation, **F6** steps one frame, **F7** and **F8** slow down or speed up the game. Any of them could skip a level or help through a timed challenge, so empty them. On the Deck they'd only come through the on-screen keyboard or a remapped button, but leave nothing to chance.

1. Quit the game. In Desktop Mode open `~/.local/share/openrac/controls/global.ini` in **Kate** (Ctrl+H in Dolphin shows the hidden `.local` folder). If the Deck setup wrote its own folder, look for a `controls` folder there too and edit that copy as well.
2. Make these lines end in `=` with nothing after them (deleting a line doesn't work: a missing line falls back to its default):
   - `shortcut_level_select =`
   - `shortcut_pause =`
   - `shortcut_step_tick =`
   - `shortcut_slower =`
   - `shortcut_faster =`
3. Save. The same shortcuts also show in the launcher's **Settings** → **Controls**; check they're blank there.
4. OpenRAC's own overlay menu opens with **Start + Select** pressed together (the setting `menu_button = start+back`). Keep it there. Never change it to `paddle1`: that's the Deck's R4.
5. Never use the launcher's **Saves** → **Edit** (the save editor) or **Undo**, and never restore a backup to take back something that happened in the game. Backups are only for a damaged save (see the next step).
6. Never install a save-state, debug, practice or travel mod.

Done when: the five lines are empty, and Start + Select still opens OpenRAC's menu.
:::

::::step{#00-setup-app-switching kind=prep priority=required est=4m verify="R4 switching was checked on the Deck with a Proton game, not with a native Linux game like OpenRAC. Sleep and wake with OpenRAC running, and whether its sound comes back after a pause, haven't been checked. To be confirmed while playing"}
### Bring this guide up with R4
**R4** (the upper right back button) shows this guide over the game, and **R4** again goes back to the game. This needs the Deck setup in this app's **Help → Using it alongside a game**: the Game Guides shortcut running and the Game Guides Switcher plugin installed.

1. Start the **Game Guides** shortcut first, then the game. If Steam asks to quit an app, choose **Cancel**.
2. Press **R4**. The guide comes up, and in Gaming Mode the game is paused, so your buttons only reach the guide.
3. Press **R4** again. The game carries on from the same moment.
4. Never use the Steam menu's **Exit Game** to switch: it closes the game.
5. This game is real-time and keeps running timers in races and escapes. Bring the guide up while standing somewhere safe, never during a race, a timed run or while the save icon is showing.

:::variant{when="!mod:steam-deck-pack"}
6. In Desktop Mode the game isn't paused when you switch away, so press **Start** first to open the game's pause menu.
:::

:::variant{when="mod:steam-deck-pack"}
6. In Desktop Mode the game isn't paused when you switch away, so press **Start** first to open the game's pause menu. The Deck setup's settings file is separate from the launcher's; if the game's sound bothers you there, `mute_unfocused = 1` in it silences the game while another window has focus.
:::

7. Before putting the Deck to sleep, pause the game with **Start**. If it comes back frozen or silent, close it (next step) and start it again: you continue from the last autosave.

Done when: you've pressed R4 to bring the guide up in the game and again to go back, and the game carried on where it was.
::::

:::step{#00-setup-saves kind=prep priority=required est=8m learn="hb:02-basics#dying-checkpoints-and-autosave" verify="The game is shown to autosave at checkpoints, mission ends and gold bolt pickups, but whether the pause menu also has a manual save, and how the first save slot is chosen, wasn't found in any source. To be confirmed while playing"}
### Start your file and find the save
This game saves by itself: it writes to the memory card when you enter a planet, reach a checkpoint, finish a mission or pick up a gold bolt. A save icon shows while it writes. There are no emulator saves of any kind in this guide.

1. Start the game from Steam, choose **New Game** and, if asked, pick an empty memory card slot.
2. Play until the save icon first appears (the game shows a help screen about it the first time), then wait until it's gone.
3. Note whether **Start** opens a pause menu with a **Save** entry. Either way the autosave is your save.
4. Your memory card lives in `~/.local/share/openrac/memcard/<serial>/` (the serial is your disc's, SCUS-97199). The launcher's **Saves** panel shows each slot with its planet, bolts and save time.
5. The launcher keeps backups of the card as `.backup_<time>` files beside it. Every few sessions, also copy the whole `memcard` folder to a USB stick. Restore a backup only if the save is damaged, never to undo something that happened in play.

Done when: the launcher's Saves panel shows your slot with the planet you saved on.
:::

:::step{#00-setup-reset-and-exit kind=prep priority=required est=4m verify="OpenRAC documents no quit option and the game has no reset combo. Whether its Start + Select menu has a quit entry, and whether closing from Steam is safe once the save icon is gone, are both unchecked. To be confirmed while playing"}
### Learn how to quit and restart cleanly
1. **Quit:** wait until no save icon is showing, then press **Start + Select** together and look for a quit entry in OpenRAC's menu. Use it if there is one. If there isn't, close the game from the Steam menu only once the save icon is gone and you're standing still.
2. **Restart:** this game has no soft-reset button combo. To go back to your last save, quit as above and start the game again; you continue from the last autosave.
3. **Deaths don't need a restart.** Dying puts you back at the last checkpoint with your bolts; nothing is saved by a death ([how dying works](hb:02-basics#dying-checkpoints-and-autosave)).
4. Never quit while the save icon is showing: an interrupted write can damage the card.

Done when: you've quit once and started again, and your file continues where it last saved.
:::

:::step{#00-setup-pcsx2-fallback kind=info priority=optional est=5m verify="The PCSX2 route hasn't been set up for this guide: one forum thread reports a black screen when starting a new file on a Deck, and PCSX2's save-state lockdown hasn't been researched. To be confirmed while playing"}
### Use the PCSX2 fallback only if OpenRAC won't run
Use this only if OpenRAC can't start the game on your Deck. The route and all its numbers stay the same: PCSX2 runs the same NTSC-U disc.

1. Install **PCSX2** from the Discover store in Desktop Mode and load the same disc image. PCSX2 applies this game's known fixes by itself (it lists the game as fully playable).
2. Before playing, ask for this setup step to be extended: PCSX2 has save-state hotkeys and menu entries that must all be unbound and hidden first, and that lockdown isn't written yet.
3. Never use a PCSX2 save state, even once. Saves stay on the game's memory card, as above.

Done when: you've decided to stay on OpenRAC, or have asked for the PCSX2 lockdown before your first session on it.
:::
