---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Install a current RPCS3, add your disc image and update 01.20, set the per-game config, keep R4 for this guide, lock out save states, and start a new game on Hard."
est: 50m
---

RPCS3 reads the encrypted disc image when its key file sits beside it, and the first boot compiles the game. Every emulator shortcut that could undo an outcome is removed before you start.

<!-- Device setup has no in-game place, so no ::area bands. Evidence: research/device-compat.md (00-setup plan, Pastes folded in), research/confirm-code.md §1-2, research/difficulty.md. -->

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
RPCS3 needs Sony's PS3 system software (firmware) to run any game. The game update needs version 2.70 or later; the current one is fine.

1. In a browser, open Sony's official **PS3 System Software Update** page on playstation.com and download the update file. It's called `PS3UPDAT.PUP`.
2. In RPCS3: **File** → **Install Firmware** → pick `PS3UPDAT.PUP`.
3. Wait for the install and the module compile that follows to finish. Close the message when it does.

The disc also carries a `PS3UPDAT.PUP` in its `PS3_UPDATE` folder. That is old system software, not a game update: ignore it.

Done when: RPCS3 reports the firmware installed and the progress window has closed.
:::

:::step{#00-setup-add-disc kind=prep priority=required est=15m}
### Add your disc image, install update 01.20, let the game compile
The guide is written for the **USA** disc, serial **BCUS98124**, with the official **update 01.20** installed. The update only replaces the game's program; every price, experience value and count in this guide was read from the disc's data, which the update leaves alone.

1. Keep your disc image (`.iso`) and its key file (`.dkey`) in **the same folder**, with **the same name** apart from the extension (for example `A Crack in Time.iso` and `A Crack in Time.dkey`). RPCS3 then decrypts the image as it plays. A split image (several part files) won't load: use the single `.iso`.
2. In RPCS3: **File** → **Add Games** → pick that folder. The game appears in the list with serial **BCUS98124**. If the serial differs, stop: other releases may not match this guide.
3. Copy the update package to the Deck. It is the official file `UP9000-BCUS98124_00-RATCHET550000001-A0120-V0101-PE.pkg`, **14,615,824 bytes**.
4. In RPCS3: **File** → **Install Packages** (the entry may read **Install Packages/Raps/Edats**) → pick that `.pkg`. Wait for the install to finish.
5. Check the game's row in the list: version **01.20**. If it still shows 01.00, install the package again.
6. Don't add any game patches (**Manage** → **Game Patches** stays untouched). The patch list has an infinite-ammo cheat, and this guide uses none of them.
7. Double-click the game. The first boot compiles the game's code (**PPU modules**) with a progress bar; let it finish however long it takes. Shaders also build during play, so the first minutes of each new area may stutter.
8. When the title screen appears, close the game window. Don't start a new game yet.

Done when: the list shows BCUS98124 at version 01.20, and the game has reached its title screen once.
:::

:::step{#00-setup-config kind=prep priority=required est=5m verify="Only one Steam Deck report exists for this game: playable to 100% on default settings, with big fights in the low 20s or teens, the RYNO V near 12 frames per second, and occasional crashes. Whether Read Color Buffers is affordable on the Deck, the frame rate per area, and whether the freezes reported on the current build (Great Clock, Korthos Sector, the Lumos loading screen) happen on the Deck were not checked. The settings come from RPCS3's own database for this disc, the RPCS3 wiki page for the game and RPCS3's issue tracker. To be confirmed while playing."}
### Create the game's custom configuration
RPCS3 has a tested settings set for this disc in its database: **Read Color Buffers** on and **Asynchronous Texture Streaming** off. Start from it, then check each line.

1. In the game list, right-click the game → **Create Custom Configuration From Database Settings**. (If that entry is missing, use **Create Custom Configuration From Global Settings** and set the two database values by hand below.) Everything set here applies to this game only.
2. **CPU** tab: **PPU Decoder**: **LLVM**; **SPU Decoder**: **LLVM**.
3. **GPU** tab:
   - **Renderer**: **Vulkan**.
   - **Framelimit**: **60**. Never **PS3 Native**: that limiter drops some graphics in Insomniac games.
   - **Anti-Aliasing**: **Auto**. Don't turn it off: the game draws some see-through effects at half resolution, and with anti-aliasing off the whole picture turns pixelated.
   - **Resolution Scale**: **100%**. Anything above 106% crashes the game every time at a cutscene late in the story.
   - **Asynchronous Texture Streaming** (in the Vulkan settings): off.
4. **Read Color Buffers**: on (it sits in the **Advanced** tab in current builds). Without it, particle effects show as black boxes. It costs speed, but it's needed.
5. **Multithreaded RSX**: off (the default). An old report ties it to Ratchet falling through grind rails.
6. **Save**.
7. **Only if you see these problems later**, change one thing at a time in this config:
   - The game **freezes** and the RPCS3 log shows "Invalid RSX method": **Advanced** → turn on **Accurate SPU DMA** and **Accurate Cache Line Stores**. One player stopped a freeze in the Great Clock this way.
   - **Bars or black rectangles** across see-through textures or near flames: **Anti-Aliasing**: **Disabled** for that stretch, then back to **Auto** (the picture will look rough while it's off).
   - A **crash on new effects**: **GPU** → **Shader Mode**: **Async Shader Recompiler (multi-threaded)**. Effects may then pop in late.
   - Other **freezes** (picture stops, sound loops): **Advanced** → raise **Driver Wake-Up Delay** a few steps; or **CPU** → **SPU Block Size**: **Mega**.
   - **Audio crackle**: **Audio** tab → turn on **Enable Time Stretching**.

Done when: the custom configuration is saved with the values above.
:::

:::step{#00-setup-pads kind=prep priority=required est=4m learn="hb:02-basics#controls-on-the-steam-deck" verify="RPCS3's code shows the PS button maps to Guide, or Start and Select together, by default, and that a right-click clears a binding. Whether the cleared PS binding stays cleared after RPCS3 restarts, and whether L4's long press of Ctrl+R reaches the game window, were not checked on a Deck. To be confirmed while playing."}
### Set up the pad, clear the PS button, leave R4 empty
RPCS3's **PS** button opens its own home menu, which has a save-state page that can't be hidden. Clearing the PS button removes that route. Neither RPCS3 nor Steam ever gets **R4**: it brings this guide up.

1. Right-click the game → **Create Custom Gamepad Configuration**.
2. **Player 1** tab: **Handler**: **SDL**; **Device**: the Deck's pad (Steam's virtual controller).
3. Check the default mapping: face buttons, shoulders, triggers, both sticks, D-pad, **Start** = **☰**, **Select** = **⧉**.
4. **Right-click** the **PS** button's field to clear it. It defaults to the Guide button **and** Start + Select together, and both must go. The field should end up empty.
5. Check that nothing is mapped to a back button. **Save**.
6. In Steam, open the game entry's **Controller** layout (once it exists, in [the focus and Steam step](step:00-setup-focus)): **R4** → nothing. **L4** → **Long Press**: keyboard **Ctrl+R** (RPCS3's Restart). **L5** and **R5** empty.

Done when: the PS field is empty after a RPCS3 restart, and nothing is bound to R4.
:::

:::step{#00-setup-lockdown kind=prep priority=required est=4m}
### Remove RPCS3's save-state shortcuts
RPCS3 can save and load save states, and its **Restart** loads save state 1 if one exists. Any of these could undo a lost fight or a failed challenge, so every route in is closed. There is no single "off" switch, so each one is cleared by hand.

1. RPCS3 → **Configuration** → **Shortcuts**. Clear these with the clear button (✕) at the end of each field: **Savestate** (Ctrl+S in the game window), **Savestate 1**, **Savestate 2**, **Savestate 3**, **Savestate 4**, **Open Home Menu** (Shift+F10) and **Toggle Framelimit** (Ctrl+F10). **Save**.
2. Keep **Restart** (Ctrl+R): it's the normal retry ([reset step](step:00-setup-reset)).
3. Open RPCS3's **savestates** folder in the file manager: `~/.config/rpcs3/savestates/` (turn on **Show Hidden Files** to see `.config`; with EmuDeck it may sit under `Emulation/storage/rpcs3/`). It must be **empty** or missing. If it holds anything, delete its contents.
4. With the PS button cleared ([pad step](step:00-setup-pads)), the home menu can't open in the game. Check: press every Deck button once in the game; none should open an RPCS3 overlay.
5. **Rules of play** for what RPCS3 won't let you remove: in the game list's right-click menu, never use **Boot with last SaveState** or **Choose SaveState to boot** (they only appear if a save state exists), and never use **Manage Game Patches** or a cheat tool.

Done when: the seven shortcuts are empty, the savestates folder is empty, and no button opens an RPCS3 overlay.
:::

:::step{#00-setup-focus kind=prep priority=required est=5m verify="RPCS3's code shows Enable Background Input on and Pause emulation on RPCS3 focus loss off by default, and it has the --no-gui and --fullscreen options; starting the image straight from a Steam launch option, and how pausing on focus loss behaves in Gaming Mode, were not tried on a Deck with this game. To be confirmed while playing."}
### Stop the game reacting while the guide is up, and add it to Steam
By default RPCS3 keeps reading the pad when another window is in front, so presses meant for this guide could reach the game in Desktop Mode.

1. Right-click the game → **Change Custom Configuration** → **I/O** tab → **Enable Background Input**: off. **Save**.
2. RPCS3 → **Configuration** → **I/O** tab → **Enable Background Input**: off as well, so the global setting matches.
3. RPCS3 → **Configuration** → **Emulator** tab → **Pause emulation on RPCS3 focus loss**: on. **Save**.
4. **Add the game to Steam** for Gaming Mode: in Desktop Mode, Steam → **Games** → **Add a Non-Steam Game to My Library** → **Browse** → pick the RPCS3 AppImage (`~/Applications/rpcs3.AppImage`) → **Add Selected Programs**.
5. Right-click the new entry → **Properties**. Rename it **A Crack in Time**. In **Launch Options**, enter `--no-gui --fullscreen` followed by a space and the full path of your `.iso` in quotes, for example `--no-gui --fullscreen "/home/deck/Games/PS3/A Crack in Time.iso"`. The `.dkey` stays beside it.
6. Set the controller layout from [the pad step](step:00-setup-pads) on this entry.
7. Switch to Gaming Mode and start the entry. The game should boot full screen with no RPCS3 window around it. If RPCS3's game list opens instead, check the path's spelling and quotes; if it still won't boot, clear the launch options, start the entry, and double-tap the game in the list with the touchscreen.
8. Once the new game runs, test in Desktop Mode: click this guide's window, press a few buttons, click back. Ratchet should not have moved, and the game should resume.

Done when: both input settings are set, the Steam entry starts the game full screen from Gaming Mode, and the game ignores the pad while another window is in front.
:::

:::step{#00-setup-app-switching kind=prep priority=required est=2m verify="R4 switching was checked on the Deck with another game, not with RPCS3: whether RPCS3 survives being paused while the guide is up, whether sleep and wake work with RPCS3 running (it froze on a Deck in 2022), and whether the game resumes cleanly when the guide is brought up just after a save, are unchecked. To be confirmed while playing."}
### Bring this guide up with R4
**R4** (the upper right back button) shows this guide over the game, and **R4** again goes back. The one-time Deck setup (the Game Guides shortcut, the KWin script and the Game Guides Switcher plugin) is in this app's **Help → Using it alongside a game**.

1. Start the **Game Guides** shortcut first, then the **A Crack in Time** entry. If Steam asks to quit an app, choose **Cancel**.
2. Press **R4**: the guide comes up. Press **R4** again to go back. In Gaming Mode the plugin pauses the game while the guide is up, so your presses reach only the guide. Desktop Mode doesn't pause it: there, pause the game with **Start** first.
3. Never use the Steam menu's **Exit Game** to switch: it closes RPCS3, and anything since the last save is lost.
4. Bring the guide up when Ratchet is standing still in a cleared area: not on a grind rail, on Hoverboots or a moving platform, not in a space dogfight, and never while the saving icon shows. Pausing with **Start** first is the safest habit.
5. **Test once just after a save:** wait for the saving icon to go, press R4, wait a few seconds, press R4 again. The game should carry on.
6. Before putting the Deck to sleep, pause the game. If it comes back frozen or silent, [hold L4 to Restart](step:00-setup-reset) and load your save.

Done when: you've brought the guide up with R4 in the game and gone back, once just after a save, and the game carried on where it was.
:::

:::step{#00-setup-saves kind=prep priority=required est=2m learn="hb:02-basics#saving-and-retrying"}
### Learn how the game saves
The game writes ordinary PS3 save data, which RPCS3 keeps in its `dev_hdd0` folder. Only the game's own saves are used in this guide.

1. **Save points and autosave:** the game saves by itself at save points along the way and at story beats. A warning shows while it writes: never quit, restart or bring up the guide then.
2. **Autosave writes over your hand saves.** The game says so itself. So a second save file is **not** a safe older copy: plan on one story save file, and treat it as always up to date. The only other file is the one Challenge Mode creates for itself after the credits; it's a separate playthrough, not a backup.
3. **Saving by hand:** pause (**Start**) → **SAVE**, then pick your save. Steps ask for this before risky stretches, so a retry starts from there.
4. **Loading:** from the title screen, or pause → **LOAD**.
5. **Deaths:** Ratchet or Clank restarts at the last checkpoint. That needs no reset.
6. **Nothing in this game is permanently missable.** Planets stay open, and after the credits the game offers to send you back to before the final fight, so you never need an older save to fix a gap.
7. **Crashes happen** on RPCS3 now and then (one Deck owner who finished the game reports them). Save by hand often, especially before big arena fights and boss fights.
8. **Safety copies:** every few sessions, in Desktop Mode, copy RPCS3's save folder `dev_hdd0/home/00000001/savedata/` (under `~/.config/rpcs3/`, or EmuDeck's `Emulation/storage/rpcs3/`) to a USB stick. Restore a copy only if a save is damaged, never to undo something that happened in play.

Done when: you know where SAVE and LOAD are in the pause menu and where the save folder lives.
:::

:::step{#00-setup-reset kind=prep priority=required est=2m learn="hb:02-basics#saving-and-retrying"}
### Learn how to retry, reset and quit cleanly
The game has no reset button combo. Every retry in this guide is the same: **use RPCS3's Restart (or Stop and boot the game again), then load the in-game save** the step names.

1. **Restart:** hold **L4** (it sends **Ctrl+R**). RPCS3 reboots the game to its title screen. Load your save. Because the savestates folder is empty, Restart always boots the game fresh.
2. **Stop and boot again:** if Restart does nothing, close the game with the Steam menu's **Exit Game** and start the entry again, then load your save.
3. **Clean exit for the session:** save by hand and wait until the saving warning has gone. Then pause → quit to the main menu and confirm. Quitting writes no save of its own: the game keeps only what your last save or autosave holds, so anything picked up since then is lost. Then Steam menu → **Exit Game**.
4. **If the game freezes or goes silent** (after sleep, or at random): hold L4 to Restart and load your save. If one place keeps freezing, see the fallbacks in [the config step](step:00-setup-config).

Done when: you've restarted once with L4, loaded your save from the title screen, and quit once with a save, the main menu and then Exit Game.
:::

:::step{#00-setup-new-game kind=prep priority=required est=3m learn="hb:13-difficulty-and-challenge-mode#difficulty" verify="The game uses the pad's tilt in one place: the Dynamo of Doom is steered by tilting the pad, and its help text gives no stick alternative. The shipped options menus have no motion setting, and the game turns tilt on whenever the pad reports a motion sensor. Whether the Deck's gyro reaches the game through RPCS3, and whether the Dynamo can be steered at all without it, were not checked. To be confirmed while playing."}
### Start a new game on Hard
A new game offers **Casual, Medium and Hard**. This guide is written for **Hard**, the hardest setting open on a first run. On Hard, Ratchet deals 80% damage, takes 125% damage, and each health crate heals a quarter of his health ([Difficulty](hb:13-difficulty-and-challenge-mode#difficulty)).

1. Boot the Steam entry. On the title screen, choose **NEW GAME**.
2. **Difficulty**: **Hard**. The game creates your save file from here on.
3. Watch the opening. Once you're in control, pause → **OPTIONS**:
   - **AUDIO MODE**: **STEREO** (the Deck has stereo speakers).
   - **CONTROL OPTIONS** → controls **DEFAULT** (it strafes automatically while you fire and keeps auto-aim; Shooter removes auto-aim). There is no motion setting to change: the game uses tilt only to steer the Dynamo of Doom, and turns it on by itself when the pad reports a motion sensor.
4. **Never lower the difficulty.** The game remembers the lowest setting you ever used on this save, and the three difficulty trophies follow that, not the current setting. One drop to Medium, even for a minute, costs the Hard trophy for good; raising it back doesn't restore it.
5. Do the checks from earlier steps now: the focus test in Desktop Mode ([focus step](step:00-setup-focus)), one R4 round trip ([R4 step](step:00-setup-app-switching)), and one Restart and load ([reset step](step:00-setup-reset)).

Done when: your new game is running on Hard with Clank in control, and the three checks done.
:::
