---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Install RPCS3 after the October 2026 freeze fix, load your disc image with its key, set the per-game config, keep R4 for this guide, lock out save states, and start a new game."
est: 45m
---

RPCS3 reads your encrypted disc image directly when its key file sits beside it, and the first boot compiles the game, so set aside time for it. Every emulator shortcut that could undo the game's own outcomes is removed before you start; nobody has reported this game on a Steam Deck yet, so several steps end with a check.

<!-- Device setup has no in-game place, so no ::area bands. Evidence: research/device-compat.md, research/phase-notes/00-setup.md. -->

:::step{#00-setup-install kind=prep priority=required est=5m}
### Install a recent RPCS3
The game froze at random in RPCS3 until a fix merged on **2 October 2026**. Any build after that date has it; no game patch is needed.

1. Switch to **Desktop Mode** (**Steam button** → **Power** → **Switch to Desktop**).
2. Install RPCS3 one of two ways:
   - **EmuDeck** (if you use it): run EmuDeck's update so RPCS3 is current. It keeps the AppImage at `~/Applications/rpcs3.AppImage`.
   - **By hand**: download the Linux **AppImage** from rpcs3.net's download page, put it in `~/Applications/`, then right-click it → **Properties** → **Permissions** → tick **Is executable**.
3. Start RPCS3 once. The version shows in the window title; it must be **0.0.44** or newer (the build current when this guide was written, 0.0.44-20783 from 23 December 2026, is fine).
4. If RPCS3 offers an update on start, accept it.

Done when: RPCS3 opens and its title shows version 0.0.44 or newer.
:::

:::step{#00-setup-firmware kind=prep priority=required est=4m}
### Install the PS3 system software
RPCS3 needs Sony's PS3 system software (firmware) to run any game.

1. In a browser, open Sony's official **PS3 System Software Update** page on playstation.com and download the update file. It's called `PS3UPDAT.PUP`.
2. In RPCS3: **File** → **Install Firmware** → pick `PS3UPDAT.PUP`.
3. Wait for the install and the module compile that follows to finish. Close the message when it does.

Done when: RPCS3 reports the firmware installed and the progress window has closed.
:::

:::step{#00-setup-add-disc kind=prep priority=required est=15m}
### Add your disc image and let the game compile
The guide is written for the **USA** disc, serial **BCUS98127**, disc version **02.00**. Prices, prizes and counts in it were read from that exact disc wherever the game's data holds them.

1. Keep your Redump disc image (`.iso`) and its key file (`.dkey`) in **the same folder**, with **the same name** apart from the extension (for example `Tools of Destruction.iso` and `Tools of Destruction.dkey`). RPCS3 then decrypts the image as it plays; no separate decryption is needed. A split image (several part files) won't load: use the single `.iso`.
2. In RPCS3: **File** → **Add Games** → pick that folder. The game appears in the list.
3. Check the list row: serial **BCUS98127**, version **02.00**. If the serial differs, stop: other releases may not match this guide's numbers.
4. Double-click the game. The first boot compiles the game's code (**PPU modules**) with a progress bar; let it finish however long it takes. Shaders and more code also build during play, so the first minutes of each new planet may stutter.
5. When the title screen appears, close the game window (or press **Ctrl+R** later, once the config is set). Don't start a new game yet.

Done when: the game reaches its title screen once.
:::

:::step{#00-setup-language kind=prep priority=required est=1m}
### Set the console language to English (US)
With the console language on **English (UK)**, the game loses cutscene dialogue, the wrench swing and the grind-rail sound. English (US) has none of these problems.

1. RPCS3 → **Configuration** → **System** tab → **Console Language**: **English (US)**.
2. **Save**.

Done when: Console Language shows English (US).
:::

:::step{#00-setup-config kind=prep priority=required est=5m verify="No one has reported this game on a Steam Deck. Whether it holds 60 frames per second, and which planets drop, were not checked; RPCS3's own database settings and the RPCS3 wiki page for the game were used, plus a desktop Linux full playthrough on Vulkan. To be confirmed while playing"}
### Create the game's custom configuration
RPCS3 has a tested settings set for this game in its database. Start from it, then check each line.

1. In the game list, right-click the game → **Create Custom Configuration From Database Settings**. (If that entry is missing, use **Create Custom Configuration From Global Settings**.) Everything set here applies to this game only.
2. **CPU** tab: **PPU Decoder**: **LLVM**; **SPU Decoder**: **LLVM**; **SPU Block Size**: **Mega**.
3. **GPU** tab: **Renderer**: **Vulkan** (the one desktop Linux player who finished the game froze on OpenGL); **Framelimit**: **60**; **Anti-Aliasing (MSAA)**: **Disabled** (it makes this game look pixelated); **ZCULL Accuracy**: **Approximate (Fast)**; **Resolution Scale**: **100%**. Leave **Write Color Buffers** off.
4. **System** tab: check **Console Language** says **English (US)**.
5. **Save**, then boot the game and play the first minute of a new game later in this setup to see how it runs.
6. **Only if you see these problems later**, change one thing at a time in this config:
   - The game **crashes** after a few minutes: **GPU** → **Write Color Buffers**: on.
   - The game **freezes** (picture stops, sound loops): **Advanced** → raise **Driver Wake-Up Delay** a few steps.
   - Heavy **stutter** in play, not just on first visits: **GPU** → **Shader Mode**: **Async Recompiler (multi-threaded)**.
7. Never raise the frame limit above 60: a puzzle gadget later in the game can fail above 60 frames per second.

Done when: the custom configuration is saved with the values above.
:::

:::step{#00-setup-pads kind=prep priority=required est=5m learn="hb:02-basics#controls-on-the-steam-deck" verify="RPCS3's code shows the PS button maps to Guide, or Start and Select together, by default, and that a right-click clears a binding; whether the cleared PS binding stays cleared after RPCS3 restarts, and whether rumble reaches the Deck, were not checked. One player on another pad could not pass a stage that needs vibration. To be confirmed while playing"}
### Set up the pad, clear the PS button, leave R4 empty
RPCS3's **PS** button opens its own home menu, which has a save-state page that can't be hidden. Clearing the PS button removes that route. Neither RPCS3 nor Steam ever gets **R4**: it brings this guide up.

1. Right-click the game → **Create Custom Gamepad Configuration**.
2. **Player 1** tab: **Handler**: **SDL**; **Device**: the Deck's pad (Steam's virtual controller).
3. Check the default mapping: face buttons, shoulders, triggers, both sticks, D-pad, **Start** = **☰**, **Select** = **⧉**.
4. **Right-click** the **PS** button's field to clear it. It defaults to the Guide button **and** Start + Select together, and both must go. The field should end up empty.
5. Check that nothing is mapped to a back button. **Save**.
6. In Steam, open the RPCS3 entry's **Controller** layout (once it exists, in [the Steam step](step:00-setup-steam-shortcut)): **R4** → nothing. **L4** → **Long Press**: keyboard **Ctrl+R** (RPCS3's Restart). **L5** and **R5** empty.
7. In the game, let something hit Ratchet once the new game has started: the Deck should rumble.

Done when: the PS field is empty after a RPCS3 restart, and nothing is bound to R4.
:::

:::step{#00-setup-steam-shortcut kind=prep priority=required est=5m verify="RPCS3's code has the --no-gui and --fullscreen options, and it boots encrypted disc images, but starting the image straight from a command line was not tried on a Deck. To be confirmed while playing"}
### Add the game to Steam for Gaming Mode
1. In Desktop Mode, Steam → **Games** → **Add a Non-Steam Game to My Library** → **Browse** → pick the RPCS3 AppImage (`~/Applications/rpcs3.AppImage`) → **Add Selected Programs**.
2. Right-click the new entry → **Properties**. Rename it **Tools of Destruction**.
3. In **Launch Options**, enter `--no-gui --fullscreen` followed by a space and the full path of your `.iso` in quotes, e.g. `--no-gui --fullscreen "/home/deck/Games/PS3/Tools of Destruction.iso"`. The `.dkey` stays beside it.
4. Set the controller layout from [the pad step](step:00-setup-pads) on this entry.
5. Switch to Gaming Mode and start the entry. The game should boot full screen with no RPCS3 window around it.
6. If RPCS3's game list opens instead, check the path's spelling and quotes. If it still won't boot, clear the launch options, start the entry, and double-tap the game in the list with the touchscreen; turn on **Configuration** → **Emulator** → **Start games in fullscreen mode** for this.

Done when: from Gaming Mode, the entry starts the game full screen.
:::

:::step{#00-setup-lockdown kind=prep priority=required est=5m}
### Remove RPCS3's save-state shortcuts
RPCS3 can save and load save states, and its **Restart** loads save state 1 if one exists. Any of these could undo a failed skill point or a lost fight, so every route in is closed. There is no single "off" switch, so each one is cleared by hand.

1. RPCS3 → **Configuration** → **Shortcuts**. Clear these with the clear button (✕) at the end of each field: **Savestate** (Ctrl+S in the game window), **Savestate 1**, **Savestate 2**, **Savestate 3**, **Savestate 4**, **Open Home Menu** (Shift+F10) and **Toggle Framelimit** (Ctrl+F10). **Save**.
2. Keep **Restart** (Ctrl+R): it's the normal retry ([reset step](step:00-setup-reset-and-exit)).
3. Open RPCS3's **savestates** folder in the file manager: `~/.config/rpcs3/savestates/` (turn on **Show Hidden Files** to see `.config`). It must be **empty** or missing. If it holds anything, delete its contents.
4. With the PS button cleared ([pad step](step:00-setup-pads)), the home menu can't open in the game. Check: press every Deck button once in the game; none should open an RPCS3 overlay.
5. **Rules of play** for what RPCS3 won't let you remove: in the game list's right-click menu, never use **Boot with last SaveState** or **Choose SaveState to boot** (they only appear if a save state exists), and never use **Manage Game Patches** or a cheat tool.

Done when: the seven shortcuts are empty, the savestates folder is empty, and no button opens an RPCS3 overlay.
:::

:::step{#00-setup-focus kind=prep priority=required est=2m verify="RPCS3's code shows Enable Background Input on and Pause emulation on RPCS3 focus loss off by default; whether pausing on focus loss behaves in Gaming Mode, where the guide plugin also pauses the game, was not checked. To be confirmed while playing"}
### Stop the game reacting while the guide is up
By default RPCS3 keeps reading the pad when another window is in front, so presses meant for this guide could reach the game in Desktop Mode.

1. Right-click the game → **Change Custom Configuration** → **I/O** tab → **Enable Background Input**: off. **Save**.
2. RPCS3 → **Configuration** → **I/O** tab → **Enable Background Input**: off as well, so the global setting matches.
3. RPCS3 → **Configuration** → **Emulator** tab → **Pause emulation on RPCS3 focus loss**: on. **Save**.
4. Test in Desktop Mode once the new game runs: click this guide's window, press a few buttons, click back. Ratchet should not have moved, and the game should resume.

Done when: both settings are set, and the game ignores the pad while another window is in front.
:::

:::step{#00-setup-saves kind=prep priority=required est=3m learn="hb:02-basics#saving-retrying-and-restarting,hb:11-challenge-mode#starting-challenge-mode-and-your-save"}
### Learn how the game saves and plan two save files
The game writes ordinary PS3 save data, which RPCS3 keeps in its `dev_hdd0` folder. Only the game's own saves are used in this guide.

1. **Saving by hand:** pause (**Start**) → **SAVE**, then pick your save or **Create a new saved game**. Steps ask for this before risky stretches.
2. **Auto-save:** the game also saves by itself at points of its choosing and says so with a saving icon. Never quit, reset or bring up the guide while it shows.
3. **Loading:** from the title screen, load your save.
4. **The two-file plan:**
   - **File 1, active:** your game from the new game on.
   - **File 2, finished story:** made by hand before the final boss and kept untouched. The game's end offers Challenge Mode, which can make a saved game of its own; the finale phase has you save this copy first so the story save is never at risk ([why](hb:11-challenge-mode#starting-challenge-mode-and-your-save)).
5. **Backups:** every few sessions, in Desktop Mode, copy RPCS3's save folder `dev_hdd0/home/00000001/savedata/` (under `~/.config/rpcs3/`, or EmuDeck's `Emulation/storage/rpcs3/`) to a USB stick. Restore a copy only if a save is damaged, never to undo something that happened in play.

Done when: you know where SAVE is in the pause menu and where the save folder lives.
:::

:::step{#00-setup-reset-and-exit kind=prep priority=required est=3m learn="hb:02-basics#saving-retrying-and-restarting"}
### Learn how to retry, reset and quit cleanly
The game has no reset button combo. Every retry in this guide is the same: **use RPCS3's Restart (or Stop and boot the game again), then load the in-game save** from the step it names.

1. **Restart:** hold **L4** (it sends **Ctrl+R**). RPCS3 reboots the game to its title screen. Load your save. Because the savestates folder is empty, Restart always boots the game fresh.
2. **Stop and boot again:** if Restart does nothing, close the game with the Steam menu's **Exit Game** and start the entry again, then load your save.
3. **Clean exit for the session:** save by hand, wait until the saving icon has gone, then Steam menu → **Exit Game**. RPCS3 writes each save to a temporary file and swaps it in only when complete, so quitting after the save has finished keeps it; quitting while the icon shows risks that save.
4. **If the game freezes or goes silent** (after sleep, or at random): hold L4 to Restart and load your last save. If that keeps happening, see the fallbacks in [the config step](step:00-setup-config).
5. **Saves on Kerwan** (the first planet) reload with the opening cutscene; weapons and bolts are kept. That's normal.

Done when: you've restarted once with L4, loaded your save from the title screen, and quit once with a save followed by Exit Game.
:::

:::step{#00-setup-app-switching kind=prep priority=required est=3m verify="R4 switching was checked on the Deck with another game, not with RPCS3: whether sleep and wake work with RPCS3 running, and whether the game resumes cleanly when the guide is brought up just after a save, are unchecked. To be confirmed while playing"}
### Bring this guide up with R4
**R4** (the upper right back button) shows this guide over the game, and **R4** again goes back. The one-time Deck setup (the Game Guides shortcut, the KWin script and the Game Guides Switcher plugin) is in this app's **Help → Using it alongside a game**.

1. Start the **Game Guides** shortcut first, then the **Tools of Destruction** entry. If Steam asks to quit an app, choose **Cancel**.
2. Press **R4**: the guide comes up. Press **R4** again to go back. In Gaming Mode the plugin pauses the game while the guide is up, so your presses reach only the guide. Desktop Mode doesn't pause it: there, pause the game with **Start** first.
3. Never use the Steam menu's **Exit Game** to switch: it closes RPCS3, and anything since your last save is lost.
4. Bring the guide up when Ratchet is standing still in a cleared area, not while grinding a rail, flying, in a space battle or an arena round, and never while the saving icon shows. Before putting the Deck to sleep, pause the game. If it comes back frozen or silent, [hold L4 to Restart](step:00-setup-reset-and-exit) and load your last save.

Done when: you've brought the guide up with R4 in the game and gone back, and the game carried on where it was.
:::

:::step{#00-setup-motion kind=prep priority=required est=5m learn="hb:02-basics#motion-controls-and-the-stick" verify="Sources disagree on Deck gyro in RPCS3: one setup guide says it can't be used; one player's workaround (two SDL launch options plus Steam Input gyro as mouse) is untested on this game. Whether the Tornado Launcher can be steered without tilt is unchecked. To be confirmed while playing"}
### Set up motion controls
The game uses the PS3 pad's tilt (SIXAXIS) for free-falls, Robo-Wings flight and some gadgets. Its options can move all of these to the left stick, **except the Tornado Launcher**, a weapon on sale soon that is steered only by tilt.

1. Once the new game is running: pause → **OPTIONS** → **CONTROL OPTIONS** → **CONTROLLER MOTION SENSORS**: **off**. Free-falls, Robo-Wings and the gadgets now use the left stick.
2. That loses Tornado Launcher steering. The launcher still fires and its tornado still works where it lands, which is enough to own and level it. You can come back to this later if you want tilt for it.
3. **Optional gyro test** (Desktop Mode, needs a Steam restart to undo): Steam entry → **Properties** → **Launch Options**: put `SDL_GAMECONTROLLER_ALLOW_STEAM_VIRTUAL_GAMEPAD="0" SDL_GAMECONTROLLER_IGNORE_DEVICES="" %command%` in front of what's there. In the entry's controller layout, set **Gyro Behavior** to **As Mouse**. Turn **CONTROLLER MOTION SENSORS** back on and tilt the Deck while the Tornado Launcher's disc flies. If nothing steers, remove those launch options again and set the sensors back to off.

Done when: CONTROLLER MOTION SENSORS is off (or the gyro test steers the Tornado Launcher and you kept it on).
:::

:::step{#00-setup-new-game kind=prep priority=required est=3m learn="hb:11-challenge-mode#no-difficulty-menu"}
### Start a new game
The game has no difficulty setting: the hard run is **Challenge Mode** after the story ([no difficulty menu](hb:11-challenge-mode#no-difficulty-menu)).

1. Boot the Steam entry. On the title screen, choose **NEW GAME** and let the game create its save data when it asks.
2. If sound effects seem muffled or quiet once play starts, pause → **OPTIONS** → **AUDIO MODE**: **STEREO**. The game can set itself to surround.
3. Do the in-game checks from earlier steps now: motion sensors off ([motion step](step:00-setup-motion)), one rumble ([pad step](step:00-setup-pads)), the focus test in Desktop Mode ([focus step](step:00-setup-focus)), and one R4 round trip ([R4 step](step:00-setup-app-switching)).
4. Once Ratchet is in control, pause → **SAVE** into a new saved game: this is file 1 ([the two-file plan](step:00-setup-saves)).

Done when: your new game is running on Kerwan and saved in file 1.
:::
