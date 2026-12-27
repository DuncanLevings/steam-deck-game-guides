---
id: "00-setup"
title: "Setup"
spoilerTitle: "Setup"
summary: "Install Cemu, add the game, set the Deck layout with a screen-swap button and gyro aiming, lock out every shortcut that undoes play, learn the clean exit that doubles as the reset, and start a Hero Mode file."
est: "60m"
---

Set Cemu up once so the only way back from a mistake is one of the game's own saves. Open [Links](hb:01-links) for game and emulator references; menu names are from Cemu 2.6, and the on-device checks confirm each part on your Deck.

:::step{#00-setup-requirements kind=info priority=required est=3m}
### Check what you need before starting
1. **Your game file:** `The Legend of Zelda - Twilight Princess HD (USA) (v81).wua` in `D:\Steam Deck Game Files\WiiU\` on your PC. The guide was checked against the copy that is **4,559,783,561 bytes** with SHA-256 `3ce4ee2d48d0ec01a27acb073a9e80ba3d654bc88af52255e2478d7b659e882e`. It already holds the game at version **81** with its update, and needs no keys.
2. **Nothing to install on top.** Never add an update or DLC in Cemu: the file is already the version the guide is written for.
3. **EmuDeck** already installed on the Deck, and about **6 GB free** where your `Emulation` folder lives.
4. A USB stick, or your PC on the same network, to copy the file across.

Done when: you have the `.wua` on hand and EmuDeck on the Deck.
:::

:::step{#00-setup-install kind=prep priority=required est=8m learn="hb:01-links#game-and-setup"}
### Install Cemu 2.6 with EmuDeck and add the game
If Cemu is already set up for The Wind Waker HD, do only steps 4 and 5.

1. Switch to **Desktop Mode** (**Steam button** → **Power** → **Switch to Desktop**).
2. Open **EmuDeck** → **Manage Emulators** → **Cemu** → **Install Cemu AppImage**, then **Reset Cemu AppImage** so EmuDeck writes its settings.
3. If you ever downloaded the Cemu 2.6 AppImage by hand between 6 and 12 May 2026, delete that copy and reinstall from EmuDeck: files from that week were tampered with.
4. Copy the `.wua` to `Emulation/roms/wiiu/roms` (note the second `roms`). Leave it as it is: never use Cemu's **Install game title** on it.
5. Start Cemu from the desktop menu. The game appears in its list; check its version column says **81**. Double-click it once: it should reach the title screen. Close Cemu with **File** → **Exit**.
6. Never set a Proton compatibility tool on Cemu or on the game's Steam shortcut: this Cemu is a native Linux program.

Done when: the game shows in Cemu's list as version 81 and has reached its title screen once.
:::

:::step{#00-setup-cemu-settings kind=prep priority=required est=6m learn="hb:01-links#optional-enhancements"}
### Set Cemu's options and download the graphic packs
Still in Desktop Mode, with Cemu open and no game running:

1. **Options** → **General settings** → **General** tab: untick **Automatically check for updates**, so Cemu stays on the version the guide was checked with.
2. **Graphics** tab: **Graphics API** **Vulkan**, and tick **Async shader compile**. Expect short stutters the first time you see a new place while shaders build. Don't use OpenGL: texture glitches are reported with it.
3. **Options** → **Graphic packs** → **Download latest community graphic packs**. Open **The Legend of Zelda: Twilight Princess HD** and leave **every pack unticked**. Three must never be ticked: **Cheats** → **Mega Cheats**, **Mods** → **Remove HUD** (it breaks menus) and **Mods** → **Disable Mirroring (Hero Mode)**.
4. **Resolution** stays off: the game's own 1080p picture scales down well. If frames drop later, the on-device check at the end of this phase gives the fallback.
5. Never load an amiibo (Cemu's **NFC** menu): the route uses none.

Done when: updates are off, Vulkan and async compile are on, and the packs are downloaded but all unticked.
:::

:::step{#00-setup-controller kind=prep priority=required est=4m learn="hb:02-basics#controls-on-the-deck"}
### Make Controller 1 a Wii U GamePad
1. **Options** → **Input settings**: **Controller 1** must say **Wii U GamePad**. If the profile box isn't **Deck-Gamepad-Gyro**, pick it and press **Load**.
2. The profile maps the Deck's face buttons by position, so the letters the game shows match where they sit: the game's **A** is the Deck's right face button, **B** the bottom one, **X** the top one and **Y** the left one. **L** and **R** are **L1** and **R1**, **ZL** and **ZR** are **L2** and **R2**, **+** is the **Menu** button.
3. Gyro aiming doesn't come through Cemu here: the Steam layout step sends the Deck's tilt to the right stick, which aims the slingshot, boomerang and bow. Nothing to install for it.
4. This guide always names buttons the way the game shows them (A, B, X, Y, L, R, ZL, ZR, D-pad).

Done when: Controller 1 is a Wii U GamePad with the Deck-Gamepad-Gyro profile.
:::

::::step{#00-setup-mod-install kind=prep priority=required est=4m when="mod:screen-mirroring" learn="hb:05-mirrored-directions#turning-the-mirroring-off" verify="The pack's patch matches this exact game build, but it hasn't been tried on a Deck, and its patch skips the code that sets up a brand-new Hero file, so a new file may stay mirrored until it is saved and loaded. To be confirmed while playing" verifyWhen="mod:screen-mirroring"}
### Tick Screen Mirroring with its Normal preset
Hero Mode mirrors the world. This pack puts it back the way Normal Mode shows it; damage, drops and saves are unchanged.

1. With no game running: **Options** → **Graphic packs** → **The Legend of Zelda: Twilight Princess HD** → **Graphics** → tick **Screen Mirroring**.
2. Set its preset to **Off/Normal (GameCube)**. The other preset, On/Mirrored (Wii), does nothing on a Hero file.
3. Leave **Mods** → **Disable Mirroring (Hero Mode)** unticked: both patch the same spot.
4. Pack changes take effect the next time the game starts. Nothing is stored in your save, so you can untick it any time and turn the enhancement off in this app.
5. After creating your Hero file at the end of this phase: if the world is still mirrored, save, hold **L5**, relaunch and load. Then check that Link holds his sword in his **left** hand and that pushing the stick left moves him left on screen.

Done when: the pack is ticked with the Off/Normal (GameCube) preset.
::::

:::step{#00-setup-steam-shortcut kind=prep priority=required est=5m verify="No Steam Deck report for Cemu 2.6 with this game was found. Whether it launches in Gaming Mode on your Deck, and how steadily it holds 30 frames per second, is unchecked. To be confirmed while playing"}
### Add the game to Steam and launch it in Gaming Mode
1. In Desktop Mode, open **Steam ROM Manager** from EmuDeck and enable the parser **Nintendo WiiU - Cemu (.wud, .wux, .wua) - Native**. Preview, then save to Steam. Close Steam ROM Manager.
2. Return to **Gaming Mode** (the **Return to Gaming Mode** icon on the desktop).
3. Start **Twilight Princess HD** from your Library. Cemu opens full screen and boots the game. If it opens in a window, use **Options** → **Fullscreen** once in Desktop Mode.
4. At the title screen, press the Steam button → **Exit Game** this one time only, since no save is open yet.

Done when: the game reaches its title screen from its own shortcut in Gaming Mode.
:::

:::step{#00-setup-steam-layout kind=prep priority=required est=10m verify="The back-button keys and the gyro-to-stick settings haven't been tried with this game on a Deck, and Steam's menu labels for the gyro can differ between Steam versions. To be confirmed while playing"}
### Set the back buttons and gyro aiming
Steam layouts are saved per game, so do this even if The Wind Waker HD already has one.

1. Start the game's shortcut. **Steam button** → **Controller Settings**. If it shows an EmuDeck template (it puts hotkeys on **Select + A/B/X/Y** chords and a quit on **Select + Start**), browse templates and apply the plain **Gamepad** template instead, so no chord is left.
2. **Edit Layout** → **Back Grips**:
   - **L4**: keyboard **Left Control**, then **Add extra command** → keyboard **Tab**. Together they send Ctrl+Tab, which swaps between the TV picture and the GamePad picture.
   - **L5**: keyboard **Left Control** plus extra command keyboard **Q** (Ctrl+Q quits Cemu straight away). Open its settings (gear icon) → **Activators** and change **Regular Press** to **Long Press**, so a brush of the button does nothing.
   - **R4**: nothing. It brings up this guide.
   - **R5**: nothing.
3. **Gyro**: set the gyro behaviour to drive the **right joystick** as a camera, with its enable button set to **Right Joystick Touch**. Resting your thumb on the right stick then aims with the Deck's tilt; the stick still works as normal.
4. Check that no other button or chord sends a keyboard key, and nothing is set to turbo.

Done when: L4 swaps the pictures in game, a short press of L5 does nothing, and resting a thumb on the right stick while aiming moves the aim with the Deck.
:::

::::step{#00-setup-screen-layout kind=prep priority=required est=4m learn="hb:02-basics#the-gamepad-picture-and-touch" verify="Taps on the Deck screen reaching the game as GamePad touches is from Cemu's code, not tried on a Deck with this game. To be confirmed while playing"}
### Learn the two pictures: TV and GamePad
The Wii U showed two pictures. Cemu shows one at a time, full screen, and **L4** swaps them.

1. **TV picture** (the normal view): the game itself, with the mini-map, hearts, Rupees and ammo. You play here almost all the time. Saving is here too: **D-pad Down** opens the **Collection** screen, which has **Save Game**.
2. **GamePad picture** (press **L4**): the **Items** screen, where you drag items onto the **X**, **Y** and **R** icons; the map; and, much later, a touch button that changes Link between human and wolf. The game keeps running while it shows, so swap only when Link is safe.
3. On the GamePad picture, **tap the Deck's screen** to touch the GamePad.
4. Press **L4** again to go back to the TV picture.
5. The game's own **−** button (Off-TV Play) isn't needed: L4 does the job.

:::variant{when="mod:screen-mirroring"}
With Screen Mirroring on, the map on the GamePad picture flips with the world, so it matches what you see.
:::

Done when: in game, L4 shows the GamePad picture, a tap on it works, and L4 brings the TV picture back.
::::

:::step{#00-setup-lockdown kind=prep priority=required est=4m learn="hb:03-saving-and-resets#saving"}
### Lock out every way round the game's saves
Progress lives only in the game's own saves. Cemu 2.6 has **no other way to keep or undo progress**, so there is nothing to unbind in Cemu itself. What's left:

1. Leave the Steam layout from the last step as it is: no chord, and **Select + Start** must do nothing.
2. Never use **Tools** → **Title Manager**'s save export and import to go back to an older save. Your backups (a later step) are for a lost or broken save only.
3. Keep **Mega Cheats** unticked and never load an amiibo.
4. With the game running, press **Select + Start**, **Select + A** and **Select + B**. Nothing should happen apart from the game's own reaction to those buttons.

Done when: those presses do nothing outside the game, and no cheat pack is ticked.
:::

:::step{#00-setup-reset-and-exit kind=prep priority=required est=10m learn="hb:03-saving-and-resets#saving,hb:03-saving-and-resets#where-a-load-puts-you,hb:03-saving-and-resets#resetting-and-quitting,hb:03-saving-and-resets#retrying-a-fight"}
### Learn to save, reset and quit cleanly
Practise on a throwaway file in the **third** slot; your real file starts at the end of this phase. One Deck user reported a save that wouldn't create, so this also proves saving works.

1. At the file screen pick the third slot → new file, any names, **Normal** mode (it's only a test). Play until you can move Link outside his house.
2. **Save:** press **D-pad Down** for the **Collection** screen → **Save Game** → confirm. You keep playing after a save. Loading can put Link at a set start point of the area rather than the exact spot.
3. **Reset:** hold **L5** until Cemu closes. Start the game's shortcut again and load the file. Anything since the save is gone. This is the guide's only reset: the game has no button combination for it.
4. **Game Over:** the game offers **Retry** or **Return to Title**. Retry keeps whatever happened since your save, so the route never uses it: choose **Return to Title** and load your last save, so every retry starts from a known spot.
5. **Clean exit:** save, wait until the saving message is gone, then hold **L5**. Never close the game with the Steam menu's **Exit Game** while a file is open.
6. Relaunch, load and check you're where the save put you. Then delete the practice file from the file screen.

Done when: you've saved, reset with L5, found the save intact after relaunching, and deleted the practice file.
:::

:::step{#00-setup-backup kind=prep priority=recommended est=4m learn="hb:03-saving-and-resets#backing-up-the-save-folder"}
### Back up your save folder
Backups are only for a save lost or broken by the emulator or a bad shutdown, never to undo something that happened in play.

1. With Cemu closed, in Desktop Mode open `Emulation/roms/wiiu/mlc01/usr/save/00050000/` (also reachable through `Emulation/saves/Cemu/saves`).
2. Copy the whole **`1019e500`** folder to somewhere outside `Emulation`, for example a `TPHD backups` folder with the date in its name.
3. Make a fresh copy every few sessions.

Done when: a dated copy of `1019e500` sits outside the `Emulation` folder.
:::

:::step{#00-setup-app-switching kind=prep priority=required est=5m verify="R4 switching and pausing were checked on the Deck with Disgaea 5 Complete on 2026-12-17, not yet with Cemu. Whether Cemu freezes and resumes cleanly many times in a row, whether sound and the right stick come back after the Deck sleeps and wakes, whether button presses reach the game in Desktop Mode while the guide has focus, and whether the Collection screen pauses the game are unchecked. To be confirmed while playing"}
### Bring this guide up with R4
**R4** (the upper right back button) shows this guide over the game, and **R4** again goes back to it. This needs the Deck setup in this app's **Help → Using it alongside a game**: the Game Guides shortcut running and the Game Guides Switcher plugin installed.

1. Start the **Game Guides** shortcut first, then the game's shortcut. If Steam asks to quit an app, choose **Cancel**.
2. In the game, press **R4**. The guide comes up; in Gaming Mode the game is frozen, so buttons reach only the guide. Press **R4** again: the game carries on from the same moment.
3. Never use the Steam menu's **Exit Game** to switch: it closes the game.
4. Bring the guide up while Link stands somewhere safe: not in a fight, not mid-air or mid-swing, not on a galloping horse, not while the game is saving. In Hero Mode a stray hit costs double.
5. In **Desktop Mode** the game isn't frozen and Cemu may still read the buttons, so open the **Collection** screen (**D-pad Down**) before pressing R4.
6. Before putting the Deck to sleep, save. If the game comes back frozen or silent, or the right stick stops working, hold **L5**, relaunch and load your save.
7. On-device check: switch to the guide and back **20 times**, then once across a sleep and wake.

Done when: you've pressed R4 to bring the guide up in the game and again to go back, and the game carried on where it was.
:::

:::step{#00-setup-hero-mode-file kind=prep priority=required est=5m missable="Hero Mode can only be chosen when the file is created; it can't be switched on later." learn="hb:04-hero-mode#what-changes"}
### Start a Hero Mode file
1. Start the **Game Guides** shortcut, then the game.
2. If asked which controller you're using, choose **Wii U GamePad**.
3. At the file screen pick the **first** empty slot → new file. Enter the hero's name and the horse's name: neither can be changed later.
4. When asked for the difficulty, choose **Hero Mode**. Read the description: damage taken is doubled and hearts never drop. Confirm.
5. Leave the game's **Motion Controls** option off whenever you see it: the Deck's tilt already reaches the game as right-stick movement.
6. Save once (**D-pad Down** → **Save Game**).

Done when: your file in slot 1 shows Hero Mode and you've saved it once.
:::

:::step{#00-setup-on-device-checks kind=info priority=recommended est=10m verify="No measured Steam Deck report exists for this game on Cemu 2.6. Steady speed, the bow's aiming reticle and the counters drawing correctly, and the fallback order are untested. To be confirmed while playing"}
### On-device checks over the first hours
Tick this off once you've reached the first dungeon. The game runs at 30 frames per second, and older Cemu builds hid some of the picture on a Deck.

1. **Speed:** steady in Ordon Village, in Hyrule Field, in a Twilight area and in the first dungeon. Stutter the first time you see a place is shaders building and goes away.
2. **Picture:** the mini-map, the Rupee and ammo counters and the slingshot's aiming reticle all draw.
3. **Buttons:** **ZL** targets; L4 swaps; taps set items; L5 long press quits; Select + Start does nothing.
4. **Aim:** the right stick and the Deck's tilt both aim the slingshot.
5. **If it stays slow:** tick **Graphics** → **Performance Resolution** and pick its **1280x720** preset.
6. **If the reticle never shows:** aim by where the slingshot points and fire short test shots at a near target first.

Done when: all six points are checked, or the fallback is in place.
:::
