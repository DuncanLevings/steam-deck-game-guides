---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Set up standalone PPSSPP as for Size Matters with your own disc, put the camera on the right stick, keep R4 for this guide, lock out save states and rewind, and start a new game."
est: 40m
---

Use the same standalone PPSSPP as Size Matters, add your USA disc, put the camera on the right stick and remove every emulator shortcut that could undo the game's own outcomes. Nobody has reported this game on a Steam Deck yet, so a few steps end with a check.

<!-- Device setup has no in-game place, so no ::area bands. Evidence: research/device-compat.md, research/phase-notes/00-setup.md. -->

:::step{#00-setup-update-ppsspp kind=prep priority=required est=2m}
### Update standalone PPSSPP
Use the standalone PPSSPP app you set up for Size Matters, not the PPSSPP core inside RetroArch. PPSSPP needs no BIOS or firmware file. This game needs a recent build: a fix for its particle effects (chopped-up sparks and smoke where they cross a character) arrived in January 2026, and PPSSPP applies it by itself.

1. Switch to **Desktop Mode** (**Steam button** → **Power** → **Switch to Desktop**).
2. Open **Discover** → **Updates** and update **PPSSPP** if it's listed. If PPSSPP isn't installed yet, search for it in Discover and install it.
3. Start PPSSPP once from the application menu to check it opens, then close it.

Done when: PPSSPP is version 2.0.2 or newer and opens to its game browser.
:::

:::step{#00-setup-add-disc kind=prep priority=required est=3m}
### Add your disc image and check it's the right disc
The guide is written for the **USA** disc, serial **UCUS-98697**, disc version **1.01**. Prices, prizes and counts in it were read from that exact disc wherever the game's data holds them.

1. Copy your own disc image (`.iso`) to the Deck into a folder of its own, e.g. `~/Games/PSP/SecretAgentClank/`.
2. In PPSSPP's game browser, go to that folder. **Secret Agent Clank** appears with its icon.
3. Check the file: open **Konsole**, go to the folder and run `sha256sum` on the image. The result must start `2996d702544e` and end `a4909e688c`. The file is 1,516,077,056 bytes.
4. If it differs, stop: your image is a different release or dump, and some numbers in this guide may not match. The 2009 PS2 version isn't covered at all.

Done when: the game shows in PPSSPP's browser and the image's SHA-256 matches.
:::

:::step{#00-setup-picture kind=prep priority=required est=4m verify="No one has reported this game on a Steam Deck or on Linux. Whether it holds full speed at 1x with Vulkan, including the Rionosis gondola ride (an old desktop report had 85 to 95% speed there), and how the bloom glow looks at 1x on the Deck (PPSSPP issue 19370, still open; a fix is planned for version 2.1), were not checked. To be confirmed while playing"}
### Set the picture to native resolution
PPSSPP already applies this game's known fix by itself. The one thing to set by hand is the render resolution: above native, the game's bloom glow turns blocky and far too bright, a known PPSSPP problem that is still open.

1. In the game browser, long-press or right-click the game → **Create game config**, then **Game settings**. Everything set here applies to this game only.
2. **Graphics** → **Backend**: **Vulkan**.
3. **Graphics** → **Rendering resolution**: **1x PSP**.
4. **Graphics** → **Skip buffer effects**: **off**.
5. Leave **Frame skipping** off and the other graphics settings at their defaults.
6. Start the game and watch the first lit areas of the museum. If the glow looks blocky even at 1x, set **Backend** to **OpenGL** and compare.
7. If PPSSPP 2.1 or newer is out when you play, a higher resolution may look right; try **2x PSP** and go back to 1x if the glow breaks up.

Done when: the game runs at 1x, the opening ravine looks clean, and nothing stutters.
:::

:::step{#00-setup-stick kind=prep priority=required est=2m}
### Calibrate the stick and turn on circular input
These are PPSSPP-wide settings: if you set them for Size Matters, they're already done and you only need to check them.

1. PPSSPP → **Settings** → **Controls** → **Calibrate analog stick**. Follow the screen: leave the left stick centred, then roll it slowly round its full edge a few times.
2. On the same screens, check that **Circular stick input** is on.
3. In the game, walk Clank in a wide circle. He should keep full speed all the way round, diagonals included.

Done when: Clank moves at full speed in every direction.
:::

::::step{#00-setup-controls kind=prep priority=required est=5m learn="hb:02-basics#controls-on-the-steam-deck" verify="Which way the camera turns from the right stick, what the in-game Camera Left/Right setting changes with this mapping, and what the game's Strafe Controls option does to the L and R buttons were not checked on the device. To be confirmed while playing"}
### Map the buttons, put the camera on the right stick, leave R4 empty
The game turns the camera left and right with the PSP's **L** and **R** buttons. Mapping the Deck's right stick left and right onto them gives you a camera stick (fixed speed, left and right only); L and R stay on the bumpers too. This guide always names the PSP buttons. **R4** stays empty: it brings this guide up. **L4** opens PPSSPP's pause screen, for resetting and quitting.

1. PPSSPP → **Settings** → **Controls** → **Control Mapping**. If you did this for Size Matters it's already set; check it: **Cross** = **A**, **Circle** = **B**, **Square** = **X**, **Triangle** = **Y**, **L** = left bumper, **R** = right bumper, **Start** = **☰**, **Select** = **⧉**, **D-pad** = D-pad, **analog stick** = left stick.
2. **L** also has the **right stick left**, and **R** the **right stick right**. Add them if they're missing.
3. Clear any mapping on the **RightAn.** entries and make sure nothing is bound to R4.
4. In Steam, check PPSSPP's controller layout: **R4** → nothing, **L4** → keyboard key **Escape** (PPSSPP's pause key), **L5** and **R5** empty.
5. In the game, push the right stick left and right. If the camera turns the opposite way, pause the game (**Start**) → **OPTIONS** → **CAMERA & CONTROLS** → **Camera Left/Right** → **Inverted**, and check again. If that setting changes something else, set it back and swap the two right-stick mappings from item 2 instead.
6. Leave **Strafe Controls** on the same screen at its default. The **D-pad** moves Clank sideways without turning him, which is the strafe this guide uses.
7. Press R4 in the game: nothing should happen in the game.

Done when: the right stick turns the camera the way you push it, L4 opens PPSSPP's pause screen, and the game ignores R4.
::::

:::step{#00-setup-steam-shortcut kind=prep priority=required est=4m verify="The Flatpak's permissions and PPSSPP's command-line flags were read from their sources, but the exact launch-option string was not tried on a Deck. To be confirmed while playing"}
### Add the game to Steam for Gaming Mode
1. In Desktop Mode, Steam → **Games** → **Add a Non-Steam Game to My Library** → tick **PPSSPP** → **Add Selected Programs**. If you already have a Size Matters entry, add PPSSPP again so each game has its own entry.
2. Right-click the new entry → **Properties**. Rename it **Secret Agent Clank**.
3. At the end of **Launch Options**, after what's already there (it ends with `org.ppsspp.PPSSPP`), add a space, `--fullscreen`, another space, and the full path of your image in quotes, e.g. `--fullscreen "/home/deck/Games/PSP/SecretAgentClank/<your image file>"`. An image on the SD card (a path under `/run/media/`) works too: the Flatpak can already read it.
4. Make sure the controller layout from [the controls step](step:00-setup-controls) is the one on this entry.
5. Switch to Gaming Mode and start the entry. If PPSSPP opens at its game browser instead, check the path's spelling and quotes. If the image is on the SD card and PPSSPP can't see it, open **Flatseal** (from Discover), pick **PPSSPP**, and add `/run/media` under **Other files**.

Done when: from Gaming Mode, the entry starts the game full screen.
:::

:::step{#00-setup-saves kind=prep priority=required est=3m learn="hb:02-basics#saving-retrying-and-restarting,hb:15-challenge-mode#starting-challenge-mode-overwrites-the-save" verify="The game's text shows it saves automatically at certain points, but neither the guides nor the game's code (the routine that asks for an auto-save was not found) say when: at the end of a mission, at checkpoints or after cutscenes. To be confirmed while playing"}
### Learn how the game saves and plan two files
The game saves on the PSP's memory stick, which PPSSPP keeps as a folder. Only the game's own saves are used in this guide.

1. **Saving by hand:** pause (**Start**) → **OPTIONS** → **SAVE**, and pick a file. The guide asks for this before every one-chance section and after pickups that need a save.
2. **Auto-save:** the game also saves by itself at certain points. Don't count on it, and remember it may already have saved after a mistake: that's why steps ask for a hand save first.
3. **If the game says auto-save has been disabled** (after a save error), save by hand once to turn it back on.
4. **Loading:** **LOAD GAME** on the title screen, or pause → **OPTIONS** → **LOAD**.
5. **The two-file plan:**
   - **File 1, active:** your game from the new game on. Challenge Mode later continues in this file.
   - **File 2, finished-story backup:** made by hand just before the final boss. Starting Challenge Mode **writes over the active file at once**, with no choice of slot, so the finale phase has you save this copy first.
6. **Backups:** every few sessions, in Desktop Mode, copy PPSSPP's `PSP/SAVEDATA` folder to a USB stick (**Settings** → **System** → **Show Memory Stick Folder** opens it). Restore a copy only if a save is damaged, never to undo something that happened in play.
7. Open the pause menu once now and find **OPTIONS** → **SAVE**, **LOAD** and **QUIT**. The save screen offers **five files**; the guide uses two.

Done when: you've found SAVE, LOAD and QUIT.
:::

::::step{#00-setup-lockdown kind=prep priority=required est=5m}
### Remove PPSSPP's save-state, rewind and speed shortcuts
PPSSPP can save and load states, undo them, rewind, and run the game faster. Any of them could undo a failed skill point or bend a timed challenge, so they stay locked out. These settings are PPSSPP-wide: if you did this for Size Matters, check each item is still set.

1. **Settings** → **Controls** → **Control Mapping**, group **Emulator controls**: clear every binding on **Save state**, **Load state**, **Previous Slot**, **Next slot**, **Rewind**, **Fast-forward**, **Speed toggle**, **Alt speed 1**, **Alt speed 2**, **Analog speed**, **Frame advance** and **Reset**. PPSSPP's controller defaults put **Analog speed** on the right trigger, so check that one even if you never set it.
2. Same group, **Pause**: keep only the keyboard **Escape** key (L4 sends it). Remove **Pause** from the left trigger and from the **Select** button, where PPSSPP's defaults put it: this game uses Select for the Therm-Optic Shades, and a Pause there would open PPSSPP's menu instead. Clear **Pause (no menu)** too.
3. **Settings** → **General**: **Rewind Snapshot Interval**: **Off** (0).
4. **Settings** → **System**, **Save states** section:
   - **Auto load savestate**: **Off**.
   - **Savestate slot backups**: off (it adds Undo Save and Undo Load).
5. Press every Deck button once in the game and check that none opens a PPSSPP screen except L4.
6. **Rules of play** for what PPSSPP won't let you remove:
   - PPSSPP's pause screen shows save-state slots with **Save State** and **Load State** buttons. Never press them.
   - Never use the **Cheats** entry on PPSSPP's pause screen. (The game's own **CHEATS** menu on its title screen is different; the guide uses it later.)
   - Never change the PSP clock or language in PPSSPP's System settings.

Done when: every entry in step 1 has no binding, Pause is only on Escape, rewind and auto load are off, and only L4 opens PPSSPP's pause screen.
::::

:::step{#00-setup-reset-and-exit kind=prep priority=required est=3m learn="hb:02-basics#saving-retrying-and-restarting"}
### Learn how to retry, reset and quit cleanly
The PSP has no reset button combo. Every retry in this guide is the same: **PPSSPP Reset, then load your in-game save** from the title screen. Never reset or quit while the game shows its saving icon: an interrupted write can damage the save.

1. **PPSSPP's pause screen:** press **L4**. **Continue** goes back to the game.
2. **Reset (the normal retry):** L4 → **Reset** restarts the PSP and boots to the title screen. Choose **LOAD GAME** and pick your file.
3. **From inside the game:** pause → **OPTIONS** → **QUIT** → **Yes** also goes back to the title. Use either.
4. **Challenges** (arena, Gadgebot, snowboard) also have **RESTART CHALLENGE** and **QUIT CHALLENGE** on the pause menu. Those are the game's own options and fine to use.
5. **Failed a skill point mid-level?** Finish the level normally, then replay it later from **Case Files**; each step says when ([Case Files](hb:02-basics#case-files-and-replays)).
6. **Quit for the session:** save by hand, then L4 → **Exit to menu**, then close PPSSPP. Never close it with Steam's **Exit Game** or by putting the Deck to sleep mid-save: anything since your last save can be lost.

Done when: you've reset once through L4, loaded your file from the title screen, and closed PPSSPP through L4.
:::

:::step{#00-setup-app-switching kind=prep priority=required est=3m verify="R4 switching was checked on the Deck with another game, not with PPSSPP: whether sleep and wake work with PPSSPP running and the guide up is unchecked. To be confirmed while playing"}
### Bring this guide up with R4
**R4** (the upper right back button) shows this guide over the game, and **R4** again goes back. The one-time Deck setup (the Game Guides shortcut, the KWin script and the Game Guides Switcher plugin) is in this app's **Help → Using it alongside a game**.

1. Start the **Game Guides** shortcut first, then the **Secret Agent Clank** entry. If Steam asks to quit an app, choose **Cancel**.
2. Press **R4**: the guide comes up. Press **R4** again to go back. In Gaming Mode the plugin pauses the game while the guide is up, so your presses reach only the guide. Desktop Mode doesn't pause it: there, press **Start** first.
3. Never use the Steam menu's **Exit Game** to switch: it closes PPSSPP, and anything since your last save is lost.
4. Bring the guide up when Clank is standing still, out of sight and not in a rhythm section, a timed Gadgebot run or a snowboard race. Never while the saving icon shows.
5. Before putting the Deck to sleep, pause the game. If it comes back frozen or silent, use [L4 → Reset](step:00-setup-reset-and-exit) and load your last save.

Done when: you've brought the guide up with R4 in the game and gone back, and the game carried on where it was.
:::

:::step{#00-setup-latency kind=prep priority=required est=3m learn="hb:05-rhythm#input-lag-on-the-deck,hb:05-rhythm#timing-on-the-cursor" verify="No report of input lag in this game on PPSSPP was found. The setting names match PPSSPP 2.0.2's source (Buffer graphics commands: No buffer / Up to 1 / Up to 2, default Up to 2, needs a restart; Low latency display, shown only where the driver offers it). Whether takedown prompts and Gem Wing presses land on time at the defaults is unchecked. To be confirmed while playing"}
### Know the two latency settings for the rhythm sections
Three rhythm sections (the museum's Gem Wing, the Glaciara tango, the casino poker game) and every stealth takedown ask for buttons on time, and four skill points need no missed press. If presses seem to land late, PPSSPP has two settings that cut input lag. Leave them alone unless you need them.

1. Find them now: **Game settings** (the per-game config from [the picture step](step:00-setup-picture)) → **Graphics**:
   - **Buffer graphics commands** (**Latency** section): **No buffer** or **Up to 1** means less lag than the default **Up to 2**, at some cost in speed. PPSSPP has to restart after a change.
   - **Low latency display** (Vulkan): less lag without tearing; turn it off again if motion turns jerky.
2. Test at the first stealth takedown in the museum and in the Gem Wing: time each press off the moving cursor on the right of the screen, not the music.
3. If presses you're sure were on time still count as late, lower **Buffer graphics commands** one step and switch **Low latency display** on, then try again.

Done when: you know where both settings are, and you've decided after the Gem Wing whether you need them.
:::

:::step{#00-setup-new-game kind=prep priority=required est=3m learn="hb:15-challenge-mode#no-difficulty-menu,hb:15-challenge-mode#hardcore-mode-stays-off"}
### Start a new game
The game has no difficulty setting: the hard run is **Challenge Mode** after the story ([no difficulty menu](hb:15-challenge-mode#no-difficulty-menu)).

1. On the title screen, choose **NEW GAME**. When the game asks, let it create a save file on the memory stick. Never choose to play without a save file.
2. Leave **CHEATS** alone for now. **Hardcore Mode** appears there much later: never switch it on. It's a separate one-life game that saves nothing, and this guide never plays it ([why](hb:15-challenge-mode#hardcore-mode-stays-off)).
3. Leave the **Special** menu's Size Matters save check alone too: the skins it gives are left out of this guide.
4. Once Clank is in control, pause → **OPTIONS** → **SAVE** into file 1 straight away ([the two-file plan](step:00-setup-saves)).

Done when: your new game is running in the Boltaire ravine and saved in file 1.
:::
