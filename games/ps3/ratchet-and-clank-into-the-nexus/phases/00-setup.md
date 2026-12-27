---
id: 00-setup
title: "Setup"
summary: "Set up RPCS3 on the PC with update 01.01 and the Unlock FPS patch, stream it to the Deck with Sunshine and Moonlight, lock out save states, learn the pause-then-R4 habit, and start a new game on Legend."
est: 50m
---

The game runs in RPCS3 on your PC and streams to the Deck, because the Deck alone manages only 15 to 30 frames per second in this game. Every emulator shortcut that could undo an outcome is removed before the new game starts.

<!-- Device setup has no in-game place, so no ::area bands. Evidence: research/phase-notes/00-setup.md. -->

:::step{#00-setup-check-rpcs3-firmware-game kind=prep priority=required est=5m}
### Check RPCS3, the firmware, the game and update 01.01
Everything in this phase happens on the **PC** unless a step says **Deck**. The guide is written for the **USA** disc, serial **BCUS99245**, with the official **update 01.01**. The update matters: on the disc version one of Yerek's gold bolts can stay hidden.

1. Start RPCS3 on the PC. The version in the window title must be **0.0.44** or newer (0.0.44-20783 from 23 December 2026 was current when this was written). Older builds froze at random in the Ratchet & Clank games until a fix merged on 2 October 2026. Accept any update RPCS3 offers.
2. If RPCS3 has never had the PS3 system software: download `PS3UPDAT.PUP` from Sony's PS3 System Software Update page, then **File** → **Install Firmware**. Ignore the old `PS3UPDAT.PUP` inside the disc's `PS3_UPDATE` folder.
3. The disc image (`.iso`) and its key file (`.dkey`) sit in the same folder with the same name apart from the extension. The game shows in RPCS3's list with serial **BCUS99245**. If it doesn't, **File** → **Add Games** → pick that folder.
4. Check the game's row: version **01.01**. If it shows 01.00, **File** → **Install Packages/Raps/Edats** → pick the update file (`…BCUS99245…A0101…pkg`, **18,103,568 bytes**).
5. Note the full path of the `.iso`; the Sunshine step needs it.

Done when: the game list shows BCUS99245 at version 01.01 on RPCS3 0.0.44 or newer.
:::

:::step{#00-setup-set-per-game-config kind=prep priority=required est=5m verify="Settings come from RPCS3's database for this disc, its wiki page and its issue tracker; nobody has reported this game streamed from a PC with the frame-rate patch. Whether 150% stays free of the memory leak seen at 250%, and whether any fallback below is needed, are to be confirmed while playing."}
### Create the game's custom configuration
RPCS3's database has one tested setting for this game: **Read Color Buffers** on. Without it some particle effects show as black boxes.

1. Right-click the game → **Create Custom Configuration From Database Settings** (if that entry is missing, **From Global Settings**). Everything here applies to this game only.
2. **CPU** tab: **PPU Decoder** and **SPU Decoder**: **LLVM**. Leave **SPU XFloat Accuracy** at its default (accurate): the approximate setting once twisted this game's effects.
3. **GPU** tab:
   - **Renderer**: **Vulkan**.
   - **Resolution Scale**: **100%** (720p, plenty for the Deck's 1280×800 screen) or **150%** for a sharper picture. Never 250%: it fills video memory and crashes after a few minutes.
   - **Framelimit**: leave it for [the patch step](step:00-setup-turn-unlock-fps-patch). Never pick **PS3 Native**; it breaks Insomniac games.
4. **Read Color Buffers**: on (in the **Advanced** tab in current builds).
5. Leave **ZCULL**, **SPU Block Size**, **Multithreaded RSX** and **Asynchronous Texture Streaming** at their defaults.
6. **Emulator** tab → **Performance Overlay**: **Enable**. It prints the frame rate in a corner of the picture; [the first-boot check](step:00-setup-check-patch-hash-rpcs3) uses it. Turn it off later if it bothers you.
7. **Save**.
8. **Only if a problem shows up later**, change one thing at a time here:
   - The health or ammo bars flicker or vanish: **GPU** → **Strict Rendering Mode** on.
   - The game freezes and RPCS3's log says "Invalid RSX method": **Advanced** → **Accurate SPU DMA** and **Accurate Cache Line Stores** on.
   - Blocky coloured garbage after an RPCS3 update: go back one build and report it.

Done when: the custom configuration is saved with the values above.
:::

:::step{#00-setup-turn-unlock-fps-patch kind=prep priority=required est=5m verify="The patch notes cap it at half the Vblank rate, which is why Vblank goes to 120; no player report confirms 60 fps in this game on a PC like yours. Whether the game's timers and physics stay at real speed is checked in a later step. To be confirmed while playing."}
### Turn on the Unlock FPS patch, Vblank 120, frame limit off
The PS3 game is capped at 30 frames per second and often ran below it. RPCS3's official **Unlock FPS** patch for update 01.01 lifts the cap. It only reaches half the **Vblank** rate, so Vblank goes to 120 for 60 frames per second.

1. **Manage** → **Game Patches**. Click **Download Latest Patches** and accept.
2. Find **Ratchet & Clank: Into the Nexus** → **BCUS99245** → **Unlock FPS** (version 1.0, for 01.01). Tick it. **Save**.
3. Tick nothing else, ever. No other patch or cheat is used in this guide.
4. Right-click the game → **Change Custom Configuration**:
   - **Advanced** tab → **Vblank Frequency**: **120**.
   - **GPU** tab → **Framelimit**: **Off**.
5. **Save**.

Done when: Unlock FPS is the only ticked patch for the game, and the custom configuration shows Vblank 120 and Framelimit Off.
:::

:::step{#00-setup-install-sunshine-pc-pick kind=prep priority=required est=10m verify="Sunshine's menu names differ between releases; the labels below follow its current documentation. Starting RPCS3 straight into the game from a Sunshine command was not tried with this game. To be confirmed while playing."}
### Install Sunshine on the PC and add the game as an app
**Sunshine** sends the PC's picture to the Deck and gives the PC a virtual controller that the Deck's buttons drive.

1. Download the Windows installer from the LizardByte **Sunshine** releases page on GitHub (v2026.914 was current) and install it. If the installer offers the virtual gamepad driver, accept it.
2. Open Sunshine's web page at `https://localhost:47990` (accept the browser's certificate warning). Create your own login when asked.
3. **Configuration** → **Input**: **Emulated Gamepad Type**: **Xbox 360** (if Sunshine asks for a gamepad driver on first run instead, pick the Xbox 360 option). RPCS3 reads that pad directly. **Save** and **Apply**.
4. **Applications** → **Add New**:
   - **Application Name**: `Into the Nexus`.
   - **Command**: the full path to `rpcs3.exe` in quotes, then `--no-gui --fullscreen`, then the `.iso` path in quotes. For example `"C:\RPCS3\rpcs3.exe" --no-gui --fullscreen "D:\Games\PS3\Into the Nexus.iso"`.
   - **Save**.
5. Keep the PC on wired Ethernet, and keep the RPCS3 game window in front on the PC while you play: clicking another window on the PC can take the pad's input away from the game.
6. **If the command doesn't boot the game** later: stream Sunshine's built-in **Desktop** app instead, start RPCS3 on the PC desktop, and double-click the game in the list (on the Deck, hold **Start** about a second to turn the pad into a mouse, tap **Start** again to turn it back).

Done when: Sunshine runs, the gamepad type is Xbox 360, and **Into the Nexus** is in its Applications list.
:::

:::step{#00-setup-install-moonlight-deck-pair kind=prep priority=required est=10m verify="Moonlight's two button combos come from its source code. Whether a long press on L4 reaches RPCS3 on the PC as Ctrl+R through the stream was not tested. To be confirmed while playing."}
### Install Moonlight on the Deck, pair it and add it to Steam
**Deck** step. **Moonlight** shows the stream on the Deck and sends your buttons back.

1. **Steam button** → **Power** → **Switch to Desktop**. Open **Discover**, search **Moonlight** (Moonlight Game Streaming, v6.2.0 was current) and install it.
2. Start Moonlight. Your PC appears in it (both on the same network; the Deck on 5 GHz Wi-Fi near the router). Click it: Moonlight shows a PIN. On the PC, Sunshine's page → **PIN** → type the PIN → **Send**.
3. Moonlight **Settings** (gear icon):
   - **Resolution**: **Native** (1280×800) or 720p.
   - **Frame rate**: **60 FPS**. Leave the bitrate Moonlight suggests.
   - **V-Sync** and **Frame pacing**: on.
   - If there's an option to quit the app on the PC when the stream ends, leave it **off**, so leaving the stream never closes the game mid-save.
4. Add it to Steam: open the application launcher, right-click **Moonlight** → **Add to Steam**.
5. Switch to Gaming Mode. Moonlight's entry → **Controller settings**: **R4** stays unbound (it brings this guide up). Bind **L4** → **Long Press** → keyboard **Ctrl+R** (RPCS3's Restart on the PC). **L5** and **R5** stay empty.
6. Two Moonlight combos to know; neither is a game reset:
   - **Start + Select + L1 + R1** together leaves the stream. The game keeps running on the PC.
   - **Holding Start** about a second switches the pad to mouse mode and back. Always **tap** Start to pause the game.

Done when: Moonlight is paired with the PC, set to 60 FPS, and starts from Gaming Mode with R4 free.
:::

:::step{#00-setup-map-sunshine-pad-as kind=prep priority=required est=5m learn="hb:02-basics#controls-on-the-deck-through-moonlight"}
### Map the Sunshine pad as player 1 and clear the PS button
RPCS3's **PS** button opens its own home menu, which has a save-state page. Clearing the PS button removes that route.

1. On the Deck, start Moonlight → your PC → **Into the Nexus** once, so Sunshine's virtual pad exists. Leave the stream (**Start + Select + L1 + R1**) when the title screen appears.
2. On the PC, right-click the game → **Create Custom Gamepad Configuration**.
3. **Player 1**: **Handler**: **XInput**; **Device**: the first XInput pad (Sunshine's). If you chose DualShock 4 in Sunshine instead, use the **DualShock 4** handler.
4. Check the defaults: **A** = ✕, **B** = ○, **X** = □, **Y** = △, bumpers **L1**/**R1**, triggers **L2**/**R2**, **Start** = ☰, **Select** = ⧉.
5. **Right-click** the **PS** button's field to clear it. It must end up empty.
6. Players 2 to 4: **Handler** **Null**. **Save**.

Done when: player 1 is the Sunshine pad and the PS field is empty after RPCS3 restarts.
:::

:::step{#00-setup-remove-save-state-routes kind=prep priority=required est=4m}
### Remove RPCS3's save-state shortcuts
RPCS3 can save and load save states, and its **Restart** loads save state 1 if one exists. Any of these could undo a lost fight or a failed challenge, so every route in is closed by hand.

1. On the PC, RPCS3 → **Configuration** → **Shortcuts**. Clear each of these: **Savestate** (Ctrl+S in the game window), **Savestate 1** to **Savestate 4**, **Open Home Menu** (Shift+F10) and **Toggle Framelimit** (Ctrl+F10). **Save**.
2. Keep **Restart** (Ctrl+R): it is the normal retry ([saving and retries](step:00-setup-understand-single-autosave-retry)).
3. Open the RPCS3 folder in File Explorer. The **savestates** folder must be empty or missing; delete anything in it.
4. With the PS button cleared ([pad step](step:00-setup-map-sunshine-pad-as)), the home menu can't open in the game. Check once in play: press every Deck button except R4 and the Steam button; none should open an RPCS3 overlay.
5. **Rules of play** for what can't be removed: in the game list's right-click menu, never use **Boot with last SaveState** or **Choose SaveState to boot**, and never tick another entry in **Game Patches**.

Done when: the seven shortcuts are empty, the savestates folder is empty, and no button opens an RPCS3 overlay.
:::

:::step{#00-setup-app-switching kind=prep priority=required est=3m learn="hb:02-basics#pausing-before-you-bring-up-the-guide" verify="R4 switching was checked on the Deck with Disgaea 5 Complete, not with Moonlight. Whether the stream survives the plugin pausing Moonlight for a long look at the guide, and whether Moonlight reconnects cleanly after the Deck sleeps, are unchecked. To be confirmed while playing."}
### Bring this guide up with R4, after pausing the game
**R4** shows this guide over the game, and **R4** again goes back. The one-time Deck setup (the Game Guides shortcut, the window script and the Game Guides Switcher plugin) is in this app's **Help → Using it alongside a game**.

1. Start the **Game Guides** shortcut first, then **Moonlight** → your PC → **Into the Nexus**. If Steam asks to quit an app, choose **Cancel**.
2. **The game runs on the PC, so R4 can't pause it.** The plugin pauses Moonlight on the Deck, but the game keeps playing on the PC. So the habit is: **tap Start** (the pause menu opens), **then R4**. Coming back: **R4**, then **Start** to resume.
3. Never use the Steam menu's **Exit Game** to switch: it closes Moonlight. The game keeps running on the PC, but you'd have to reconnect.
4. Don't pause in the middle of a saving icon, a grav-leap or a grind; wait a second. In the arena and the Netherverse, pausing stops the clock too, so a quick look is safe once paused.
5. If you come back to a frozen or black picture: leave the stream (**Start + Select + L1 + R1**) and choose **Into the Nexus** again in Moonlight. Sunshine resumes the running game; it stays paused.
6. Before putting the Deck to sleep, pause the game. After waking, reconnect as in point 5.

Done when: you've paused, brought the guide up with R4, gone back with R4 and resumed, and the game was where you left it.
:::

:::step{#00-setup-understand-single-autosave-retry kind=info priority=required est=3m learn="hb:02-basics#the-single-autosave,hb:02-basics#retrying-on-rpcs3"}
### Learn the single autosave, the retry and the clean exit
The game keeps **one save** and saves it by itself; there is no save menu and no second slot. Starting a new game later wipes it. A mistake that has been autosaved can't be undone by loading an older file, so the route never relies on one.

1. **The saving icon:** while it shows, never pause, leave the stream or restart.
2. **Deaths:** Ratchet goes back to the last checkpoint by himself. Nothing else to do.
3. **Retry (used by steps that say "retry"):** hold **L4** for RPCS3's **Restart** (Ctrl+R on the PC). The game boots to its title screen: choose **Continue Game**. Because the savestates folder is empty, Restart always boots clean. If L4 does nothing, press Ctrl+R on the PC's keyboard, or quit the app from Moonlight and start it again.
4. **Clean exit for the session:** wait until the saving icon is gone after a checkpoint, pause → the menu's quit option back to the title screen → confirm. Then leave the stream and quit the app in Moonlight. Anything picked up since the last save is lost, so stop just after one.
5. **Safety copy:** every few sessions, on the PC, copy `dev_hdd0\home\00000001\savedata\` from the RPCS3 folder to another drive. Restore it only if the save is damaged, never to undo something that happened in play.
6. **After your first save,** restart once (point 3) and check that the title screen still offers **Continue Game**. Some older RPCS3 builds stuck on a black screen when a save existed.

Done when: you know the saving icon rule, the L4 restart and the clean exit.
:::

:::step{#00-setup-start-new-game-legend kind=prep priority=required est=5m learn="hb:12-difficulty-and-challenge-mode#never-lower-the-difficulty"}
### Start a new game on Legend and never lower it
The game offers **Cadet**, **Hero** and **Legend**. This guide plays the story on **Legend**: enemies have 10% more health, deal 50% more damage, fire faster shots and aim ahead of you, and some arena timers are shorter. One Legend clear also gives the Cadet and Hero trophies.

1. Start Moonlight → **Into the Nexus**. On the title screen choose **New Game**.
2. **Difficulty**: **Legend**.
3. **Never change the difficulty** until the credits. The pause menu → **Game Options** lets you lower it at any time, and the game then remembers the lowest setting you ever used: the three difficulty trophies follow that, not the current setting. One drop to Hero, even for a minute, loses **The Legend** for this save; raising it again doesn't bring it back.
4. Leave the controls at their defaults; the guide names the default buttons.

Done when: the new game is running on Legend and Ratchet is in control on the Nebulox Seven.
:::

:::step{#00-setup-check-patch-hash-rpcs3 kind=info priority=required est=5m}
### Check the patch loaded and the game runs at 60
1. Play until Ratchet is in control, then pause, leave the stream, and look on the PC: RPCS3's log (the **Log** panel in the main window, or `RPCS3.log` in the RPCS3 folder) should mention the patch hash **PPU-fadb0af6fb7bd0113e88fb9af3eb78fe3be05d08** as applied. If the log names a different PPU hash, the game isn't on update 01.01: go back to [the first step](step:00-setup-check-rpcs3-firmware-game).
2. Back on the Deck, the performance overlay should read close to **60** frames per second in the corridors of the ship.
3. If it holds near **30**: check Vblank 120 and Framelimit Off ([patch step](step:00-setup-turn-unlock-fps-patch)), then restart.
4. If the stream itself stutters while the overlay shows 60, the network is the cause: move the Deck closer to the router, or lower Moonlight's bitrate a step.

Done when: the log shows the patch applied and the overlay reads about 60 on the Nebulox Seven.
:::

:::step{#00-setup-check-game-timers-run kind=info priority=recommended est=3m verify="The patch changes the game's frame timing. Insomniac's engine works in real time, but nothing proves it for this game, and no one has reported on it. To be confirmed while playing."}
### Check the game's timers run in real seconds
The patch rewrites the game's frame timing, so check once that time in the game is real time. The first timed challenge is **Pest Control** in the Kragg arena ([Bronze Cup](step:04-kragg-bronze-cup-win-pest-control-only)), with a 30-second countdown on Legend.

1. When the Pest Control countdown starts, start a stopwatch (a phone is fine). The game's 30 seconds should take about 30 real seconds.
2. Watch jumps, glides and grav streams on the way there: they should feel normal, not floaty or sped up.
3. **If the countdown runs fast** (it ends in about 15 seconds) or movement looks wrong: untick **Unlock FPS** in **Manage** → **Game Patches**, set **Vblank Frequency** back to **60** and **Framelimit** to **Auto**, and restart the game. You lose nothing but frame rate.

Done when: the Pest Control countdown matched a stopwatch and movement looked normal, or the patch is off.
:::
