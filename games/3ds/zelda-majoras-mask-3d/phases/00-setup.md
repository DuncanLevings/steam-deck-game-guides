---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Install Azahar 2127.1.1, load your cartridge image, pick the screen layout, lock out save states and learn the statue save, the reset and the clean exit."
est: 80m
---

Set the emulator up once so the only way back from a mistake is a statue save. Menu names are from Azahar 2127.1.1; the on-device checks confirm each part on your Deck.

:::step{#00-setup-requirements kind=info priority=required est=3m}
### Check what you need before starting
1. **Your game file:** the zip `Legend of Zelda, The - Majora's Mask 3D (USA) (En,Fr,Es).zip` in `D:\Steam Deck Game Files\3DS` on your PC. It holds one decrypted cartridge image (`.3ds`, 1 GB), which Azahar runs as it is, with no keys.
2. **No update.** Never install the game's 1.1 update in Azahar. The guide is written for the launch version you own.
3. **The emulator:** **Azahar 2127.1.1**, the AppImage build. Not the Flatpak from Discover (it updates itself), not EmuDeck's copy, not the 2128 alpha.
4. About **2 GB free** on the Deck, and a USB stick or your PC on the same network to copy files across.

Done when: you have the zip on hand and at least 2 GB free on the Deck.
:::

:::step{#00-setup-install kind=prep priority=required est=8m learn="hb:01-links#game-and-setup"}
### Install Azahar 2127.1.1 as a Steam shortcut
If you already set Azahar up for Ocarina of Time 3D, skip to the next step: the same AppImage and shortcut work.

1. Switch to **Desktop Mode** (**Steam button** → **Power** → **Switch to Desktop**).
2. From the Azahar site (in [Links](hb:01-links#game-and-setup)), open its **GitHub releases** page, find **2127.1.1** and download `azahar.AppImage` (135,600,632 bytes). Ignore the Wayland variant. Move it to `/home/deck/Applications/`.
3. Check it: in **Konsole** run `sha256sum ~/Applications/azahar.AppImage`. The result must be `0338235f2391744ec4ce11b624e5d4b1ff59b344175f91d5e7d7c2c65fd59641`. If it differs, delete it and download again.
4. In the **Dolphin** file manager, right-click the AppImage → **Properties** → **Permissions** → tick **Is executable**.
5. In **Steam** on the desktop: **Games** → **Add a Non-Steam Game to My Library** → **Browse**, set the file type to all files, pick the AppImage and add it. Rename the entry if you like.
6. This AppImage never updates itself. Don't swap in a newer build mid-guide.

Done when: the checksum matches and the shortcut is in your Steam Library.
:::

:::step{#00-setup-game-file kind=prep priority=required est=8m}
### Extract the cartridge image and add it to Azahar
1. On your PC, open the zip and extract the single `.3ds` file inside. Keep the zip as your backup.
2. Check it: in **PowerShell**, in that folder, run `Get-FileHash -Algorithm SHA256 "<file name>.3ds"`. The result must be `089DC79B6EE4528798A6AB184C9F5F7E8CDCB3EF345817FBFDE19061E695600B`. This is the copy the guide was checked against.
3. Copy the `.3ds` to the Deck, for example to `/home/deck/ROMs/3ds/`.
4. Start Azahar from its shortcut. If the folder isn't listed yet, double-click the empty game list and add it. The game appears in the list.
5. Double-click it once: it should reach the title screen. Close it with **File** → **Exit**.

Done when: the game shows in Azahar's list and has reached its title screen once.
:::

:::step{#00-setup-gaming-mode-check kind=info priority=required est=3m verify="Two Deck users report Azahar closing as soon as a game starts, one only in Gaming Mode; the maintainers couldn't reproduce it. Whether 2127.1.1 launches this game in Gaming Mode on your Deck is unchecked. To be confirmed while playing"}
### On-device check: launch the game in Gaming Mode
1. Return to **Gaming Mode** (the **Return to Gaming Mode** icon on the desktop).
2. Start the Azahar shortcut from your Library and double-click the game.
3. If Azahar closes as soon as the game starts, try once more. If it keeps happening, play from Desktop Mode: everything in this guide works there, and the saves are shared.

Done when: the game reaches its title screen in Gaming Mode, or you've decided to play in Desktop Mode.
:::

:::step{#00-setup-controls kind=prep priority=required est=8m learn="hb:02-basics#controls-and-the-touch-screen"}
### Map the Deck's buttons in Azahar
If you mapped the controller for Ocarina of Time 3D, it's already done: check the list below and move on.

1. **Emulation** → **Configure** → **Controls**. Click each 3DS button and press the Deck control:
   - **A** → the Deck's right face button (**B**), **B** → bottom (**A**), **X** → top (**Y**), **Y** → left (**X**). This keeps the 3DS layout, so the game's prompts match the button positions.
   - **L** → **L2**, **R** → **R2** (targeting and shield, held often). **ZL** → **L1**, **ZR** → **R1**.
   - **Start** → **Menu** (☰), **Select** → **View** (⧉). **D-pad** → D-pad. **Circle Pad** → left stick. **C-Stick** → right stick.
   - Leave **Home**, **Power** and the debug entries unmapped.
2. When you map **ZL** and **ZR**, hold the Deck button down until Azahar registers it, then let go. A button tapped too fast here can end up stuck on.
3. Check **New 3DS mode** is on (the default). It's what makes ZL, ZR and the C-Stick work.
4. Never map anything to **R4**, **L4**, **L5** or **R5** here: the back buttons get other jobs in a later step.
5. Touch: the Deck's touchscreen taps the 3DS lower screen directly. You'll tap it for the ocarina, masks and items.

Done when: in the game, A, B, X, Y, L, R and both sticks do what the 3DS buttons would.
:::

:::step{#00-setup-mod-install kind=prep priority=required est=10m when="mod:project-restoration" learn="hb:03-restoration-changes#controls-and-buttons" verify="Users report Project Restoration crashing or locking up on Azahar, with no cause or fix found, and no report of 1.5.9 working on stock Azahar 2127.x was found. Whether it runs on your Deck is checked in the last setup step. To be confirmed while playing" verifyWhen="mod:project-restoration"}
### Install Project Restoration 1.5.9
Use the **base** patch, not the "HD HUD" build.

1. From the Project Restoration site (in [Links](hb:01-links#optional-enhancements)), go to its release page and download **1.5.9** → `mm3d_project_restoration_v1.5.9-0-ge099fcc.7z` (678,240 bytes; no checksum is published). Open it with **Ark** (right-click → **Extract**).
2. Close the game. In Azahar, right-click the game → **Open** → **Mods Location**. A folder named `0004000000125500` opens.
3. From the archive's `v100/citra` folder, copy **`code.bps` and `exheader.bin` only**. Never copy `code.ips` as well: Azahar loads that one first, and it has locked games up.
4. Start the game. You should hear an extra sound effect just before the title screen's mask appears: that's the patch loading. If Azahar refuses to start the game, the wrong folder's files were copied; recheck step 3.
5. On the title screen: **Options** → set **Circle Pad Pro** to **Use**. Without it ZL and ZR do nothing.
6. Leave the optional faster-aim file alone; the guide assumes normal aiming.
7. To play without the patch later, move the `0004000000125500` folder out of the mods folder, and turn the enhancement off in this app. Saves stay compatible.

Done when: the boot sound plays and Circle Pad Pro is set to Use.
:::

::::step{#00-setup-screen-layout kind=prep priority=required est=6m learn="hb:02-basics#screen-layout-and-swapping" verify="The layout sizes come from Azahar's code, not from measurements on a Deck; whether the hearts and icons on the small lower screen are readable at 366 x 274, and whether taps land while swapped, is unchecked. To be confirmed while playing"}
### Pick the Large Screen layout with swap
Your hearts, magic, rupees, items and the ocarina live on the lower screen, so it stays visible beside a big top screen.

1. **View** → **Screen Layout** → **Large Screen**.
2. **Emulation** → **Configure** → **Layout**: set the **large screen proportion** to **2** and the **small screen position** to **bottom right**. The top screen is then 914 × 549 pixels and the lower screen 366 × 274.
3. The swap button (L4, next step) flips the two screens, so the lower screen becomes the big one. Use it for the map, the Masks and Items screens, the Bombers' Notebook and anything you tap often.
4. If Azahar lets you save the layout for this game (right-click the game → **Properties**), save it there; otherwise the global setting is fine.
5. **View** → **Fullscreen** (**F11**). Fullscreen also hides Azahar's menu bar, which keeps its state entries out of reach.
6. If the small screen turns out too small to read, use **Side by Side** instead (both screens about half the width).

:::variant{when="mod:project-restoration"}
With the base patch the hearts and menus still draw on the lower screen, so keep this layout. Most menus open with buttons instead of taps, so you'll swap less.
:::

Done when: the game shows in this layout, fills the screen, and a tap on the lower screen lands where you aimed, swapped and unswapped.
::::

:::step{#00-setup-steam-layout kind=prep priority=required est=8m verify="Back-button bindings that send keyboard keys to Azahar (F9, F6, Ctrl+Q) haven't been tried on a Deck. To be confirmed while playing"}
### Set the back buttons: swap, restart and quit
1. Start the Azahar shortcut. **Steam button** → **Controller Settings**. If it uses an EmuDeck template, switch to the plain **Gamepad** template first: EmuDeck's puts load and save state on **Select + L1** and **Select + R1**, which are easy to hit in this game.
2. **Edit Layout** → **Back Grips**:
   - **L4**: keyboard **F9** (swap screens).
   - **L5**: keyboard **F6** (restart the game). Open its settings (gear icon) → **Activators** and change **Regular Press** to **Long Press**, so a brush of the button does nothing.
   - **R5**: keyboard **Left Control**, then **Add extra command** → keyboard **Q**. Together they send Ctrl+Q, which closes Azahar after asking you to confirm.
   - **R4**: nothing. It brings up this guide.
3. Check that no other button or chord sends a keyboard key, and that nothing is set to turbo, speed or a layout cycle.

Done when: L4 swaps the screens and holding L5 restarts the game at the boot screen. R5 is tested in [the reset step](step:00-setup-reset-and-exit).
:::

:::step{#00-setup-lockdown kind=prep priority=required est=8m}
### Lock out save states, speed-up and frame advance
Progress lives only in the game's own statue saves. This removes every shortcut around them.

1. **Emulation** → **Configure** → **Hotkeys**. For each entry below, clear **both** the keyboard key and the controller column:
   - **Save to Oldest Non-Quicksave Slot**, **Load from Newest Non-Quicksave Slot**
   - **Quick Save**, **Quick Load**
   - **Advance Frame**
   - **Toggle Per-Application Speed**, **Increase Speed Limit**, **Decrease Speed Limit**, **Toggle Turbo Mode**, **Turbo Mode (Hold)**, **Enable Turbo**
   - **Toggle Screen Layout**, so the layout stays put
2. Leave **Swap Screens** (F9), **Restart Emulation** (F6) and the exit hotkey (Ctrl+Q) as they are.
3. Leave cheats off. Never open the **Emulation** menu's save-state and load-state entries.
4. With the game running, press **Ctrl+C** and **Ctrl+V** on a keyboard if you have one handy, then **Select + L1** and **Select + R1** on the Deck. Nothing should happen.

Done when: no save-state, load-state, speed or frame-advance hotkey has a key or button, and those four presses do nothing.
:::

:::step{#00-setup-reset-and-exit kind=prep priority=required est=15m learn="hb:02-basics#saving-at-owl-and-quill-statues,hb:02-basics#resetting-safely,hb:02-basics#game-over-and-fairies"}
### Learn the statue save, the reset and the clean exit
Practise on a throwaway file in the **third** slot; the real file starts in phase 1.

1. **Never hold any buttons while the game boots.** A four-button hold after the 3DS logo erases every save file (most likely **A + B + X + Y**). Keep your thumbs off the face buttons while the game starts or restarts.
2. Start a new file in slot 3 and play the opening until you walk out of the big door into **South Clock Town** (about 10 minutes; phase 1 covers it).
3. **Save:** walk round behind the Clock Tower: a stone **owl statue** stands there, near the bank's window. Walk up and press **A**, then choose to save. Owl and quill statues are the **only** saves: the Song of Time and the falling moon never save. A statue save is permanent; you keep playing after it.
4. **Reset:** hold **L5** until the game restarts at the boot screen, then load the file. You're back at the statue; anything since is gone. This is the only reset the guide uses: the game has no button combination of its own.
5. **After a Game Over** the game puts you back at the area's or temple's entrance with the cycle intact. Either carry on, or hold L5 and load your last statue save.
6. **Clean exit:** save at a statue, wait until the save message is gone, then press **R5** and confirm. If R5 does nothing, press **F11** in Desktop Mode to leave fullscreen → **File** → **Exit**. Never close Azahar with the Steam menu's **Exit Game** while the game runs.
7. Relaunch, load the file and check you're at the statue. Then erase the throwaway file from the file screen (choose the file → **Erase**).

Done when: you've saved at the owl, reset with L5, quit with R5, found the save intact after relaunching, and erased the practice file.
:::

:::step{#00-setup-app-switching kind=prep priority=recommended est=5m verify="R4 switching and pausing were checked on the Deck with Disgaea 5 Complete on 2026-12-17, not yet with Azahar. Whether Azahar freezes and resumes cleanly many times in a row, whether sound and controls come back after the Deck sleeps and wakes, and the exact effect of the pause-in-background setting in Desktop Mode are unchecked. To be confirmed while playing"}
### Bring this guide up with R4
**R4** (the upper right back button) shows this guide over the game, and **R4** again goes back to it. This needs the Deck setup in this app's **Help → Using it alongside a game**: the Game Guides shortcut running and the Game Guides Switcher plugin installed.

1. Start the **Game Guides** shortcut first, then the Azahar shortcut. If Steam asks to quit an app, choose **Cancel**.
2. In Azahar: **Emulation** → **Configure** → **General**, tick **Pause emulation when in background**. In Desktop Mode this stops the game, and the moon's clock, while the guide has focus, so buttons pressed in the guide don't also move Link.
3. In the game, press **R4**. The guide comes up; in Gaming Mode the game is frozen, so buttons reach only the guide. Press **R4** again: the game carries on from the same moment.
4. Never use the Steam menu's **Exit Game** to switch: it closes the game.
5. The clock keeps running in play. Bring the guide up while Link stands somewhere safe, never in a fight, mid-air or while the statue is saving. Opening the **Bombers' Notebook** or a menu screen first stops the clock too.
6. Before putting the Deck to sleep, save at a statue. If the game comes back frozen or silent, hold **L5** and load your save.
7. On-device check: switch to the guide and back **20 times**, then once across a sleep and wake. In Desktop Mode, check the game pauses while the guide is up.

Done when: you've pressed R4 to bring the guide up in the game and again to go back, and the game carried on where it was.
:::

:::step{#00-setup-mod-check kind=info priority=required est=10m when="mod:project-restoration" learn="hb:03-restoration-changes#controls-and-buttons" verify="This is the crash test for Project Restoration on Azahar; nobody has reported the result on a Deck. To be confirmed while playing" verifyWhen="mod:project-restoration"}
### On-device check: Project Restoration runs on your Deck
Do this with phase 1's opening, on your real file, and tick it off once you reach South Clock Town.

1. The boot sound plays before the title screen's mask.
2. Play through the opening to playable Deku Link without a crash or lock-up.
3. Once you have the Deku Mask (end of phase 1): **D-pad Down** turns you into a Deku Scrub and back, **D-pad Right** takes out the ocarina, **Select** opens the Items screen and **Start** opens the Bombers' Notebook.
4. Save at the South Clock Town owl, quit with R5, relaunch and load: you're at the owl.
5. **If it crashes or locks up:** note what you were doing, open Azahar's log folder from its **Help** menu and keep the log file. Move the `0004000000125500` folder out of the mods folder, turn the enhancement off in this app and play on: every step works without it.

Done when: the opening, the D-pad controls and a statue save and reload all work, or you've switched the enhancement off and kept the log.
:::

:::step{#00-setup-speed-check kind=info priority=recommended est=5m verify="No measured Steam Deck report for this game on Azahar was found; the 3x starting point and the blur effects with right-eye rendering are untested. To be confirmed while playing"}
### On-device check: full speed in town, the field and a transformation
Tick this off in phase 1 or 2, once you've walked through Clock Town and out into Termina Field.

1. Starting settings: **Vulkan** renderer (the default), **internal resolution 3x**, and leave **Disable Right Eye Rendering** off.
2. In Clock Town, Termina Field and while putting on a transformation mask (the screen blurs), watch for slow-down, crackling sound or a frozen picture.
3. If it stutters, drop the internal resolution to **2x**. If it's still short of speed, turn **Disable Right Eye Rendering** on, then check the blur during a transformation and the opening's blur effects don't freeze. If Vulkan shows graphical glitches, try **OpenGL**.

Done when: the game runs at full speed in Clock Town and Termina Field, and transformations don't freeze.
:::
