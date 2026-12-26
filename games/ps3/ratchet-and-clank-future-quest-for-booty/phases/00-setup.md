---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Install RPCS3 after the October 2026 freeze fix, load your European disc image with its key, set the per-game config, keep R4 for this guide, lock out save states, plan your two save slots, and start a new game on Hard."
est: 45m
---

RPCS3 reads your encrypted disc image directly when its key file sits beside it, and the first boot compiles the game. Every emulator shortcut that could undo the game's own outcomes is removed before you start. Nobody has reported this game on a Steam Deck yet, so several steps end with a check.

<!-- Device setup has no in-game place, so no ::area bands. Evidence: research/device-compat.md (00-setup plan), research/confirm-code.md #2 and #7 (saves), research/difficulty.md. -->

:::step{#00-setup-install kind=prep priority=required est=5m}
### Install a recent RPCS3
The Ratchet & Clank games on PS3 froze at random in RPCS3 until a fix merged on **2 October 2026**. Any build after that date has it; no game patch is needed.

1. Switch to **Desktop Mode** (**Steam button** → **Power** → **Switch to Desktop**).
2. Install RPCS3 one of two ways:
   - **EmuDeck** (if you use it): run EmuDeck's update so RPCS3 is current. It keeps the AppImage at `~/Applications/rpcs3.AppImage`.
   - **By hand**: download the Linux **AppImage** from rpcs3.net's download page, put it in `~/Applications/`, then right-click it → **Properties** → **Permissions** → tick **Is executable**.
3. Start RPCS3 once. The version shows in the window title; it must be **0.0.44** or newer (0.0.44-20783 from 23 December 2026 was current when this guide was written).
4. If RPCS3 offers an update on start, accept it.

Done when: RPCS3 opens and its title shows version 0.0.44 or newer.
:::

:::step{#00-setup-firmware kind=prep priority=required est=4m}
### Install the PS3 system software
RPCS3 needs Sony's PS3 system software (firmware) to run any game. The disc asks for version 2.41 or later; the current one is fine.

1. In a browser, open Sony's official **PS3 System Software Update** page on playstation.com and download the update file. It's called `PS3UPDAT.PUP`.
2. In RPCS3: **File** → **Install Firmware** → pick `PS3UPDAT.PUP`.
3. Wait for the install and the module compile that follows to finish. Close the message when it does.

Done when: RPCS3 reports the firmware installed and the progress window has closed.
:::

:::step{#00-setup-add-disc kind=prep priority=required est=12m}
### Add your disc image and let the game compile
The guide is written for the **European** disc, serial **BCES00301**, disc version **01.01**. Prices, experience values and counts in it were read from that exact disc. The game has no update to download.

1. Keep your disc image (`.iso`) and its key file (`.dkey`) in **the same folder**, with **the same name** apart from the extension (for example `Quest for Booty.iso` and `Quest for Booty.dkey`). RPCS3 then decrypts the image as it plays; no separate decryption is needed. A split image (several part files) won't load: use the single `.iso`.
2. In RPCS3: **File** → **Add Games** → pick that folder. The game appears in the list.
3. Check the list row: serial **BCES00301**, version **01.01**. If the serial differs, stop: other releases may not match this guide's numbers.
4. Double-click the game. The first boot compiles the game's code (**PPU modules**) with a progress bar; let it finish however long it takes. Shaders also build during play, so the first minutes of each new area may stutter.
5. When the title screen appears, close the game window. Don't start a new game yet.

Done when: the game reaches its title screen once.
:::

:::step{#00-setup-config kind=prep priority=required est=4m verify="No one has reported this game on a Steam Deck. Whether it holds 60 frames per second, which areas drop, and whether the old crashes, black screens between areas and the silent final cutscene are all gone on the current build were not checked; the settings come from RPCS3's own database for this disc, the RPCS3 wiki page for the game and the fixes in RPCS3's issue tracker. To be confirmed while playing"}
### Create the game's custom configuration
RPCS3 has a tested settings set for this disc in its database: audio buffering off and anti-aliasing off. Start from it, then check each line.

1. In the game list, right-click the game → **Create Custom Configuration From Database Settings**. (If that entry is missing, use **Create Custom Configuration From Global Settings** and set the two database values by hand below.) Everything set here applies to this game only.
2. **CPU** tab: **PPU Decoder**: **LLVM**; **SPU Decoder**: **LLVM**.
3. **GPU** tab: **Renderer**: **Vulkan**; **Framelimit**: **60**; **Anti-Aliasing (MSAA)**: **Disabled** (the game looks pixelated with it on); **Resolution Scale**: **100%**.
4. **Audio** tab: **Enable Buffering**: off. With it on, the last cutscene of the game lost its sound.
5. **Save**.
6. **Only if you see these problems later**, change one thing at a time in this config:
   - Odd **crackles, stalls or slowdowns** in busy fights: **CPU** → **SPU Block Size**: **Mega**.
   - The game **freezes** (picture stops, sound loops): **Advanced** → raise **Driver Wake-Up Delay** a few steps.
   - A freeze at the **boss fight in the caves late in the game**: close the game, right-click it and use the cache-removal entries (**Remove Shaders Cache**, **Remove PPU Cache**, **Remove SPU Cache**; never anything that removes the game or its saves), switch **Renderer** to **OpenGL**, play past that fight, then switch back to **Vulkan**. The phase with that fight reminds you.
   - **No sound** after a boot: close the game and start it again.

Done when: the custom configuration is saved with the values above.
:::

:::step{#00-setup-pads kind=prep priority=required est=4m learn="hb:02-basics#controls-on-the-steam-deck" verify="RPCS3's code shows the PS button maps to Guide, or Start and Select together, by default, and that a right-click clears a binding. Whether the cleared PS binding stays cleared after RPCS3 restarts, and whether L4's long press of Ctrl+R reaches the game window, were not checked on a Deck. To be confirmed while playing"}
### Set up the pad, clear the PS button, leave R4 empty
RPCS3's **PS** button opens its own home menu, which has a save-state page that can't be hidden. Clearing the PS button removes that route. Neither RPCS3 nor Steam ever gets **R4**: it brings this guide up.

1. Right-click the game → **Create Custom Gamepad Configuration**.
2. **Player 1** tab: **Handler**: **SDL**; **Device**: the Deck's pad (Steam's virtual controller).
3. Check the default mapping: face buttons, shoulders, triggers, both sticks, D-pad, **Start** = **☰**, **Select** = **⧉**.
4. **Right-click** the **PS** button's field to clear it. It defaults to the Guide button **and** Start + Select together, and both must go. The field should end up empty.
5. Check that nothing is mapped to a back button. **Save**.
6. In Steam, open the RPCS3 entry's **Controller** layout (once it exists, in [the Steam step](step:00-setup-steam)): **R4** → nothing. **L4** → **Long Press**: keyboard **Ctrl+R** (RPCS3's Restart). **L5** and **R5** empty.

Done when: the PS field is empty after a RPCS3 restart, and nothing is bound to R4.
:::

:::step{#00-setup-lockdown kind=prep priority=required est=4m}
### Remove RPCS3's save-state shortcuts
RPCS3 can save and load save states, and its **Restart** loads save state 1 if one exists. Any of these could undo a missed weapon mod or a lost fight, so every route in is closed. There is no single "off" switch, so each one is cleared by hand.

1. RPCS3 → **Configuration** → **Shortcuts**. Clear these with the clear button (✕) at the end of each field: **Savestate** (Ctrl+S in the game window), **Savestate 1**, **Savestate 2**, **Savestate 3**, **Savestate 4**, **Open Home Menu** (Shift+F10) and **Toggle Framelimit** (Ctrl+F10). **Save**.
2. Keep **Restart** (Ctrl+R): it's the normal retry ([reset step](step:00-setup-reset)).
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

:::step{#00-setup-steam kind=prep priority=required est=3m verify="RPCS3's code has the --no-gui and --fullscreen options, and it boots encrypted disc images, but starting the image straight from a command line was not tried on a Deck. To be confirmed while playing"}
### Add the game to Steam for Gaming Mode
1. In Desktop Mode, Steam → **Games** → **Add a Non-Steam Game to My Library** → **Browse** → pick the RPCS3 AppImage (`~/Applications/rpcs3.AppImage`) → **Add Selected Programs**.
2. Right-click the new entry → **Properties**. Rename it **Quest for Booty**.
3. In **Launch Options**, enter `--no-gui --fullscreen` followed by a space and the full path of your `.iso` in quotes, e.g. `--no-gui --fullscreen "/home/deck/Games/PS3/Quest for Booty.iso"`. The `.dkey` stays beside it.
4. Set the controller layout from [the pad step](step:00-setup-pads) on this entry.
5. Switch to Gaming Mode and start the entry. The game should boot full screen with no RPCS3 window around it.
6. If RPCS3's game list opens instead, check the path's spelling and quotes. If it still won't boot, clear the launch options, start the entry, and double-tap the game in the list with the touchscreen; turn on **Configuration** → **Emulator** → **Start games in fullscreen mode** for this.

Done when: from Gaming Mode, the entry starts the game full screen.
:::

:::step{#00-setup-app-switching kind=prep priority=required est=2m verify="R4 switching was checked on the Deck with another game, not with RPCS3: whether sleep and wake work with RPCS3 running, and whether the game resumes cleanly when the guide is brought up just after a save, are unchecked. To be confirmed while playing"}
### Bring this guide up with R4
**R4** (the upper right back button) shows this guide over the game, and **R4** again goes back. The one-time Deck setup (the Game Guides shortcut, the KWin script and the Game Guides Switcher plugin) is in this app's **Help → Using it alongside a game**.

1. Start the **Game Guides** shortcut first, then the **Quest for Booty** entry. If Steam asks to quit an app, choose **Cancel**.
2. Press **R4**: the guide comes up. Press **R4** again to go back. In Gaming Mode the plugin pauses the game while the guide is up, so your presses reach only the guide. Desktop Mode doesn't pause it: there, pause the game with **Start** first.
3. Never use the Steam menu's **Exit Game** to switch: it closes RPCS3, and anything since the last save is lost.
4. Bring the guide up when Ratchet is standing still in a cleared area, not on a grind rail, a gravity ramp or a moving platform, not while the kinetic tether is holding something, and never while the saving icon shows. Before putting the Deck to sleep, pause the game. If it comes back frozen or silent, [hold L4 to Restart](step:00-setup-reset) and load your save.

Done when: you've brought the guide up with R4 in the game and gone back, and the game carried on where it was.
:::

:::step{#00-setup-motion kind=prep priority=required est=1m learn="hb:04-weapons#steering-the-tornado-launcher" verify="Sources disagree on Deck gyro in RPCS3: one setup guide says it can't be used; one player's workaround (two SDL launch options plus Steam Input gyro as mouse) is untested on this game. Whether the Tornado Launcher can be steered with motion off, and which other tilt prompts this game actually uses, are unchecked. To be confirmed while playing"}
### Turn the motion sensor off
The game can use the PS3 pad's tilt. One weapon you get later, the **Tornado Launcher**, is steered by tilting; the game's own text offers the stick instead of tilt where it can.

1. Once the new game is running ([new game step](step:00-setup-new-game)): pause (**Start**) → **OPTIONS** → **CONTROL OPTIONS** → **MOTION SENSOR FUNCTION**: **OFF**.
2. If the game ever asks whether to use a stick instead of the motion sensor, answer **Yes**.
3. Without tilt, the Tornado Launcher still fires and its tornado still hurts what it lands on, which is enough to level it. [How it plays](hb:04-weapons#steering-the-tornado-launcher).
4. **Optional gyro test** (Desktop Mode): Steam entry → **Properties** → **Launch Options**: put `SDL_GAMECONTROLLER_ALLOW_STEAM_VIRTUAL_GAMEPAD="0" SDL_GAMECONTROLLER_IGNORE_DEVICES="" %command%` in front of what's there. In the entry's controller layout, set **Gyro Behavior** to **As Mouse**. Once you have the Tornado Launcher, turn the motion sensor back on and tilt the Deck while a tornado is out. If nothing steers, remove those launch options again and set the motion sensor back to off.

Done when: MOTION SENSOR FUNCTION is OFF (or a later gyro test steers the tornado and you kept it on).
:::

:::step{#00-setup-saves kind=prep priority=required est=1m learn="hb:02-basics#saving-retrying-and-the-backup-save"}
### Learn how the game saves and plan two slots
The game writes ordinary PS3 save data, which RPCS3 keeps in its `dev_hdd0` folder. Only the game's own saves are used in this guide.

1. **Autosave:** the game saves by itself at story beats (including arriving in a new area), turbine repairs, the start of big fights, most purchases from the Smuggler and other points, always into the **current slot** (the one you last saved or loaded). A saving icon shows while it writes. Never quit, reset or bring up the guide while it shows.
2. **Saving by hand:** pause (**Start**) → **SAVE**, then pick your save, or **Create a new saved game** for a new one. Steps ask for this before risky stretches.
3. **Loading:** from the title screen, or pause → **LOAD**.
4. **The two-slot plan:**
   - **Slot 1, your game:** made when you pick the difficulty, used for everything.
   - **Slot 2, the backup:** made by hand at the start of the last phase, just before the final fights. Once the game is finished, its save only replays the ending, so this backup is the only way back into the game. The last phase walks you through it, including saving into slot 1 again straight after so autosaves go back to slot 1.
5. **Safety copies:** every few sessions, in Desktop Mode, copy RPCS3's save folder `dev_hdd0/home/00000001/savedata/` (under `~/.config/rpcs3/`, or EmuDeck's `Emulation/storage/rpcs3/`) to a USB stick. Restore a copy only if a save is damaged, never to undo something that happened in play.

Done when: you know where SAVE and LOAD are in the pause menu and where the save folder lives.
:::

:::step{#00-setup-reset kind=prep priority=required est=1m learn="hb:02-basics#saving-retrying-and-the-backup-save"}
### Learn how to retry, reset and quit cleanly
The game has no reset button combo. Every retry in this guide is the same: **use RPCS3's Restart (or Stop and boot the game again), then load the in-game save** the step names. A death on its own needs none of this: Ratchet just restarts at the last checkpoint.

1. **Restart:** hold **L4** (it sends **Ctrl+R**). RPCS3 reboots the game to its title screen. Load your save. Because the savestates folder is empty, Restart always boots the game fresh.
2. **Stop and boot again:** if Restart does nothing, close the game with the Steam menu's **Exit Game** and start the entry again, then load your save.
3. **Clean exit for the session:** save by hand, wait until the saving icon has gone, then Steam menu → **Exit Game**. RPCS3 writes each save to a temporary file and swaps it in only when complete, so quitting after the save has finished keeps it; quitting while the icon shows risks that save.
4. **If the game freezes or goes silent** (after sleep, or at random): hold L4 to Restart and load your save. If that keeps happening, see the fallbacks in [the config step](step:00-setup-config).

Done when: you've restarted once with L4, loaded your save from the title screen, and quit once with a save followed by Exit Game.
:::

:::step{#00-setup-new-game kind=prep priority=required est=2m learn="hb:02-basics#hard-difficulty"}
### Start a new game on Hard
The game has three difficulty levels, and this guide is written for the hardest. On **Hard**, Ratchet's weapons do half damage, enemies hit him twice as hard and health pickups heal half as much; bolts and experience are the same as on the other settings ([Hard](hb:02-basics#hard-difficulty)).

1. Boot the Steam entry. On the title screen, choose **NEW GAME**.
2. **DIFFICULTY LEVEL**: **HARD**. Set the brightness when asked. The game creates its save straight after the difficulty choice: that save is **slot 1** ([the two-slot plan](step:00-setup-saves)).
3. Watch the opening. Once Ratchet is in control, pause → **OPTIONS**: set **AUDIO MODE** to **STEREO** (the Deck has stereo speakers), and turn the motion sensor off ([motion step](step:00-setup-motion)).
4. The pause menu's **OPTIONS** also let you change the difficulty at any time. **Never lower it**: every target and fight plan in this guide assumes Hard.
5. Do the checks from earlier steps now: the focus test in Desktop Mode ([focus step](step:00-setup-focus)) and one R4 round trip ([R4 step](step:00-setup-app-switching)).

Done when: your new game is running on Hard with Ratchet in control on the pirate ship, and slot 1 exists.
:::
