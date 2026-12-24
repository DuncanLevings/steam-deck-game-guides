---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Set up standalone PPSSPP with your own disc, fix the stick and camera controls, keep R4 for this guide, lock out save states and rewind, and start a new game."
est: 45m
---

Set standalone PPSSPP up for your own USA disc with controls that fix diagonal walking and put the camera on the right stick, then remove every emulator shortcut that could undo the game's own outcomes. Nobody has reported this game on a Steam Deck yet, so a few steps end with a check.

<!-- Device setup has no in-game place, so no ::area bands. Evidence: research/device-compat.md, research/intake-findings.md §2, research/phase-notes/00-setup.md. -->

:::step{#00-setup-install-ppsspp kind=prep priority=required est=4m}
### Install standalone PPSSPP
PPSSPP is a PSP emulator. It needs **no BIOS or firmware file**: it imitates the PSP's system software itself. Use the standalone app, not the PPSSPP core inside RetroArch: only the standalone app has the fix for this game's diagonal-walk problem ([the stick step](step:00-setup-stick)).

1. Switch to **Desktop Mode** (**Steam button** → **Power** → **Switch to Desktop**).
2. Open **Discover**, search for **PPSSPP** and install it.
3. Start PPSSPP once from the application menu, then close it. If you already use PPSSPP for another game, just check it's up to date in Discover.

Done when: PPSSPP opens to its game browser.
:::

:::step{#00-setup-add-disc kind=prep priority=required est=4m}
### Add your disc image and check it's the right disc
The guide is written for the **USA** disc, serial **UCUS-98633**, disc version **1.01**. Prices, prizes and counts in it were read from that exact disc wherever the game's data holds them.

1. Copy your own disc image (`.iso`) to the Deck into a folder of its own, e.g. `~/Games/PSP/SizeMatters/`.
2. In PPSSPP's game browser, go to that folder. **Ratchet & Clank: Size Matters** appears with its icon.
3. Check the file: open **Konsole**, go to the folder and run `sha256sum` on the image. The result must start `2ccf1168c532` and end `3b42b3cfec7ab`.
4. If it differs, stop: your image is a different release or dump (the European disc is UCES-00420), and some numbers in this guide may not match.

Done when: the game shows in PPSSPP's browser and the image's SHA-256 matches.
:::

:::step{#00-setup-picture kind=prep priority=required est=5m verify="No one has reported this game on a Steam Deck or on Linux, so whether it holds full speed with Vulkan at native resolution is unknown, and the bloom issue (PPSSPP issue 19370) was not checked at 1x on the Deck's hardware renderer. The per-game settings path (Create game config, then Game settings) follows current PPSSPP builds and was not checked on the Deck. To be confirmed while playing"}
### Set the picture to native resolution
PPSSPP already applies this game's two known fixes by itself. The one thing to set by hand is the render resolution: above native, the game's bloom glow turns blocky and far too bright, a known PPSSPP problem that is still open.

1. In the game browser, long-press or right-click the game → **Create game config**, then **Game settings**. Everything set here applies to this game only.
2. **Graphics** → **Backend**: **Vulkan**.
3. **Graphics** → **Rendering resolution**: **1x PSP**.
4. **Graphics** → **Skip buffer effects**: **off** (it breaks this game).
5. Leave **Frame skipping** off and the other graphics settings at their defaults.
6. Start the game and watch the first lit areas on Pokitaru. If the glow looks blocky even at 1x, set **Backend** to **OpenGL** and compare.

Done when: the game runs at 1x, the title screen and the opening beach look clean, and nothing stutters.
:::

:::step{#00-setup-stick kind=prep priority=required est=4m verify="The fix is from PPSSPP issue 15491 (Settings → Controls); the exact place of the Circular stick input switch in the Deck's PPSSPP version, and whether the Deck's stick shows the problem at all, were not checked. To be confirmed while playing"}
### Calibrate the stick and turn on circular input
In this game a half-tilted stick can drop Ratchet to walking speed on diagonals. Calibrating the stick and switching on circular input fixes it in standalone PPSSPP.

1. PPSSPP → **Settings** → **Controls** → **Calibrate analog stick**. Follow the screen: leave the left stick centred, then roll it slowly round its full edge a few times.
2. On the same screens, switch **Circular stick input** on.
3. Start the game and run Ratchet in a wide circle on the beach. He should keep running speed all the way round, diagonals included.

Done when: Ratchet runs at full speed in every direction.
:::

::::step{#00-setup-controls kind=prep priority=required est=7m verify="Which buttons PPSSPP maps by default on the Deck's gamepad, and which way the camera turns from L and R, were not checked on the device. To be confirmed while playing"}
### Map the buttons, put the camera on the right stick, leave R4 empty
The game turns the camera with the PSP's **L** and **R** buttons. Mapping the Deck's right stick left and right onto them gives you a camera stick (fixed speed, left and right only); L and R stay on the bumpers too, because pressing both together is the high jump. This guide always names the PSP buttons ([controls](hb:02-basics#controls-on-the-steam-deck)). **R4** stays empty: it brings this guide up. **L4** opens PPSSPP's pause screen, for resetting and quitting.

1. PPSSPP → **Settings** → **Controls** → **Control Mapping**. Check, and fix where needed: **Cross** = **A**, **Circle** = **B**, **Square** = **X**, **Triangle** = **Y**, **L** = left bumper, **R** = right bumper, **Start** = **☰**, **Select** = **⧉**, **D-pad** = D-pad, **analog stick** = left stick.
2. On **L**, add a second mapping: push the **right stick left**. On **R**, add: push the **right stick right**.
3. Clear any mapping on the **RightAn.** entries (they do nothing in this game) and make sure nothing is bound to R4.
4. In Steam, open PPSSPP's controller layout. Start from the **Gamepad with Mouse Trackpad** template. Back buttons: **R4** → nothing. **L4** → keyboard key **Escape** (PPSSPP's pause key). Leave **L5** and **R5** empty. Save the layout under a name of your own.
5. In the game, push the right stick left and right. If the camera turns the opposite way to the stick, swap the two right-stick mappings from item 2.
6. Press R4 in the game: nothing should happen in the game.

Done when: the right stick turns the camera the way you push it, L4 opens PPSSPP's pause screen, and the game ignores R4.
::::

::::step{#00-setup-lockdown kind=prep priority=required est=5m verify="PPSSPP's online documentation names the System settings used here, but not the hotkey entry names in Control Mapping; check the list on the Deck and clear any save-state, rewind or speed entry with a slightly different name. To be confirmed while playing"}
### Remove PPSSPP's save-state, rewind and speed shortcuts
PPSSPP can save and load states, undo them, rewind, and run the game faster. Any of them could undo a lost fight or bend a timed skill point, so take them away now. This guide uses the game's own saves only.

1. **Settings** → **Controls** → **Control Mapping**: clear every key and button on **Save State**, **Load State**, **Next Slot** and **Previous Slot**, **Rewind**, **Fast-forward**, and any alternative-speed or speed-toggle entry. Keep only **Pause** (Escape).
2. **Settings** → **System**:
   - **Rewind Snapshot Interval**: off (0).
   - **Auto load savestate**: **Off**.
   - **Savestate slot backups**: off (it adds Undo Save and Undo Load).
3. Check that no controller button is bound to any PPSSPP hotkey.
4. **Rules of play** for what PPSSPP won't let you remove:
   - PPSSPP's pause screen shows save-state slots with **Save State** and **Load State** buttons. Never press them.
   - Never use the **Cheats** entry on PPSSPP's pause screen: no PPSSPP cheat is part of this guide. (The game's own **CHEATS** menu on its title screen is different; the guide uses it later.)
   - Never change the PSP clock or language in PPSSPP's System settings.

:::variant{when="mod:balance"}
**One exception to the PPSSPP Cheats rule:** the Size Matters balance (PSP port) is a cheat file, so its codes are the only PPSSPP cheats you ever switch on ([installing it](step:00-setup-balance-cheats)). Nothing else changes: no save states, no rewind, no other codes.
:::

Done when: the save-state, rewind and speed entries have no bindings, rewind and auto load are off, and L4 still opens the pause screen.
::::

:::step{#00-setup-balance-cheats kind=prep priority=required est=8m when="mod:balance" learn="hb:11-balance-changes#how-it-works" verify="The cheat file was written from the disc's data without running the game. Whether its codes take effect depends on where PPSSPP loads each planet's code: five likely places are coded, each with safety checks, and none is proven yet. The first test is the Concussion Gun check on Ryllus (item 7). If nothing changes there, the codes found no match and wrote nothing, which can't harm the game or a save: note the address where PPSSPP loaded the planet's module (LEVEL_02.PRX on Ryllus) from its log or developer tools, so the file can be rebuilt for that address. To be confirmed while playing"}
### Install the Size Matters balance cheat file
The Size Matters balance (PSP port) is a PPSSPP cheat file that changes weapon damage on nine planets ([what it changes](hb:11-balance-changes)). PPSSPP's cheats are used for this file only. Save states, rewind and speed controls stay locked out as in [the previous step](step:00-setup-lockdown); the codes change values in memory and nothing is ever saved.

1. On the PC, find the file in your guides folder (inside Documents): `Steam Deck Game Guides\games\psp\ratchet-and-clank-size-matters\research\source-notes\mods\UCUS98633-balance.ini`.
2. On the Deck, open PPSSPP → **Settings** → **System** → **Show Memory Stick Folder** (for the Flatpak build it's usually inside `~/.var/app/org.ppsspp.PPSSPP/config/ppsspp/`). Inside it, open `PSP/Cheats/`, creating the `Cheats` folder if it's missing.
3. Copy the file there (USB stick or network share) and rename it to exactly `UCUS98633.ini`.
4. PPSSPP → **Settings** → **System** → switch **Enable cheats** on.
5. Start the game, press **L4** for PPSSPP's pause screen and choose **Cheats**. Switch on all nine codes whose names end in **weapon damage**, one per planet (:spoiler[Pokitaru, Ryllus, Kalidon, Dreamtime, Medical Outpost Omega, Challax, Dayni Moon, Inside Clank, Quodrona]). Each one checks which planet is loaded and does nothing anywhere else, so they can stay on all game.
6. Leave the last code, :spoiler[Quodrona: Otto boss fight damage], off. It is for the final boss only; the boss step says when to swap it in. The two INFO entries do nothing.
7. The first real test comes on Ryllus, once you own the Concussion Gun: [the Ryllus arrival step](step:02-ryllus-arrival) says what to check. Until then, the only change on Pokitaru you could notice is a harder-hitting Acid Bomb Glove.

Done when: the file is in `PSP/Cheats/` as `UCUS98633.ini`, cheats are enabled, the nine planet codes are on and the final boss code is off.
:::

:::step{#00-setup-steam-shortcut kind=prep priority=required est=5m verify="The launch options were not tried on a Deck. If the game doesn't start straight away, the Flatpak version's access to the image folder or the quoted path may need adjusting. To be confirmed while playing"}
### Add the game to Steam for Gaming Mode
1. In Desktop Mode, Steam → **Games** → **Add a Non-Steam Game to My Library** → tick **PPSSPP** → **Add Selected Programs**.
2. Right-click the new entry → **Properties**. Rename it **Ratchet & Clank: Size Matters**.
3. At the end of **Launch Options**, after what's already there, add a space and then the full path of your image in quotes, e.g. `"/home/deck/Games/PSP/SizeMatters/<your image file>"`.
4. Make sure the controller layout from [the controls step](step:00-setup-controls) is the one on this entry.
5. Switch to Gaming Mode and start the entry. If PPSSPP opens in a window or at its game browser instead, set **Settings** → **Graphics** → **Fullscreen** on and start the game from the browser this once.

Done when: from Gaming Mode, the entry starts the game full screen.
:::

:::step{#00-setup-app-switching kind=prep priority=required est=3m verify="R4 switching hasn't been tried with PPSSPP in Gaming Mode: whether buttons pass to the game behind the guide, and whether sleep and wake work with PPSSPP running, are unchecked. To be confirmed while playing"}
### Bring this guide up with R4
**R4** (the upper right back button) shows this guide over the game, and **R4** again goes back. This needs the Deck setup in this app's **Help → Using it alongside a game**.

1. Start the **Game Guides** shortcut first, then the game. If Steam asks to quit an app, choose **Cancel**.
2. **Press Start first, every time.** The game keeps running behind the guide; its pause menu stops anything you press from moving Ratchet.
3. Press **R4**. The guide comes up. Press **R4** again to go back.
4. Never use the Steam menu's **Exit Game** to switch: it closes PPSSPP, and anything since your last save is lost.
5. Never bring the guide up during a race, a timed skill point or a Clank challenge without pausing.
6. Before putting the Deck to sleep, pause the game. If it comes back frozen or silent, quit through PPSSPP's pause screen ([quitting](step:00-setup-reset-and-exit)) and start again from your last save.

Done when: you've brought the guide up with R4 in the game and gone back, and the game carried on where it was.
:::

:::step{#00-setup-saves kind=prep priority=required est=3m learn="hb:02-basics#saving-retrying-and-restarting" verify="The game's text shows it auto-saves and that a save error turns auto-save off until you save by hand, but no source says when it auto-saves, to which file, how many save files the save screen offers, or whether starting Challenge Mode writes over the current file. To be confirmed while playing"}
### Learn how the game saves and plan three files
The game saves on the PSP's memory stick, which PPSSPP keeps as a folder. Only the game's own saves are used in this guide ([saving and retrying](hb:02-basics#saving-retrying-and-restarting)).

1. **Saving by hand:** pause (Start) → **SAVE**, and pick a file. The guide asks for this before each new planet and before every one-chance section.
2. **Auto-save:** the game also saves by itself. Don't count on it, and remember it may already have saved after a mistake: that's why steps ask for a hand save first.
3. **If the game says auto-save has been disabled** (after a save error), save by hand once to turn it back on.
4. **Loading:** pause → **LOAD**, or **LOAD GAME** on the title screen.
5. **The three-file plan:**
   - **File 1, Story:** from the new game until the credits. It's kept untouched afterwards.
   - **File 2, Challenge Mode 1:** started in a new file after the story's credits; the finale phase walks you through it.
   - **File 3, Challenge Mode 2:** started in a new file after Challenge Mode 1's credits.
6. **Backups:** every few sessions, in Desktop Mode, copy PPSSPP's `PSP/SAVEDATA` folder to a USB stick (**Settings** → **System** → **Show Memory Stick Folder** opens it). Restore a copy only if a save is damaged, never to undo something that happened in play.
7. Open the pause menu once now and find **SAVE**, **LOAD** and **QUIT**. Note how many files the save screen offers: you need at least three.

Done when: you've found SAVE, LOAD and QUIT in the pause menu and the save screen has room for three files.
:::

:::step{#00-setup-reset-and-exit kind=prep priority=required est=2m}
### Learn how to retry, reset and quit cleanly
The PSP has no reset button combo. Every retry in this guide is the same: back to the title, then load your last hand save. Never quit or reset while the game shows its saving icon: an interrupted write can damage the save.

1. **Retry (the normal way):** pause → **QUIT** → yes. The game goes back to the title screen; choose **LOAD GAME** and pick your file.
2. **PPSSPP's pause screen:** press **L4**. **Continue** goes back to the game.
3. **Reset:** L4 → **Reset** restarts the PSP and boots to the title screen. Use it if the game freezes or the pause menu won't open; then load your save.
4. **Quit for the session:** save, then L4 → **Exit to menu**, then close PPSSPP. Your progress is whatever the game last saved.
5. **Never die on purpose** to restart something: a death puts you back at the last checkpoint with the attempt still spoiled. Quit and load instead.

Done when: you've quit once through the pause menu, loaded from the title screen, and closed PPSSPP through L4.
:::

:::step{#00-setup-new-game kind=prep priority=required est=3m learn="hb:03-challenge-mode#no-difficulty-menu"}
### Start a new game
The game has no difficulty setting: the hard runs are the two **Challenge Mode** playthroughs after the story ([no difficulty menu](hb:03-challenge-mode#no-difficulty-menu)).

1. On the title screen, choose **NEW GAME**. When the game asks, let it create a save file on the memory stick. Never choose to play without a save file.
2. Leave **CHEATS** alone for now. **Hardcore Mode** appears there much later: never switch it on, because it saves nothing ([why](hb:03-challenge-mode#hardcore-mode-stays-off)).
3. Once Ratchet is in control, pause → **CAMERA & CONTROLS** and look through the camera options. Leave **Camera Left/Right** at **Normal**: the right-stick mapping from [the controls step](step:00-setup-controls) already turns the right way.
4. Pause → **SAVE** into file 1 straight away, so the file exists before the first planet ([the three-file plan](step:00-setup-saves)).

Done when: your new game is running on Pokitaru and saved in file 1.
:::
