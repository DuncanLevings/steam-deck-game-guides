---
id: "00-setup"
title: "Setup"
spoilerTitle: "Setup"
summary: "Install Cemu, add the game and its graphic packs, set the Deck layout with a screen-swap button, lock out every shortcut that undoes play, learn the reset and the clean exit, and bring the guide up with R4."
est: "70m"
---

Set Cemu up once so the only way back from a mistake is one of the game's own saves. Menu names are from Cemu 2.6; the on-device checks confirm each part on your Deck.

:::step{#00-setup-requirements kind=info priority=required est=3m}
### Check what you need before starting
1. **Your game file:** the `.wua` archive of The Wind Waker HD (USA) in `D:\Steam Deck Game Files\WiiU\` on your PC. The guide was checked against the copy that is **1,489,764,491 bytes** with SHA-256 `0796c3e7c0f8de1444a84f7a34c24b984f48bca1ddf08655a890035247aac72c`. It holds the base game only, version 0, and needs no keys.
2. **No update.** Never install the game's update in Cemu. The guide is written for version 0.
3. **EmuDeck** already installed on the Deck, and about **2 GB free** where your `Emulation` folder lives.
4. A USB stick, or your PC on the same network, to copy the file across.

Done when: you have the `.wua` on hand and EmuDeck on the Deck.
:::

:::step{#00-setup-install kind=prep priority=required est=8m learn="hb:01-links#game-and-setup"}
### Install Cemu 2.6 with EmuDeck and add the game
1. Switch to **Desktop Mode** (**Steam button** → **Power** → **Switch to Desktop**).
2. Open **EmuDeck** → **Manage Emulators** → **Cemu** → **Install Cemu AppImage**, then **Reset Cemu AppImage** so EmuDeck writes its settings. Cemu lands in `~/Applications/Cemu.AppImage`.
3. If you ever downloaded the Cemu 2.6 AppImage by hand between 6 and 12 May 2026, delete that copy and reinstall from EmuDeck: files from that week were tampered with.
4. Copy the `.wua` to `Emulation/roms/wiiu/roms` (note the second `roms`). Leave it there as it is: never use Cemu's **Install game title** on it.
5. Start Cemu from the desktop menu. The game appears in its list. Double-click it once: it should reach the title screen. Close Cemu with **Ctrl+Q** on a keyboard (or **File** → **Exit**).
6. Never set a Proton compatibility tool on Cemu or on the game's Steam shortcut: this Cemu is a native Linux program.

Done when: the game shows in Cemu's list and has reached its title screen once.
:::

:::step{#00-setup-cemu-settings kind=prep priority=required est=6m}
### Set Cemu's options and download the graphic packs
Still in Desktop Mode, with Cemu open and no game running:

1. **Options** → **General settings** → **General** tab: untick **Automatically check for updates**, so Cemu stays on the version the guide was checked with. Leave **Fullscreen menu bar** unticked.
2. **Graphics** tab: **Graphics API** **Vulkan**, and tick **Async shader compile**. Expect short stutters the first time you see a new place while shaders build.
3. **Options** → **Graphic packs** → **Download latest community graphic packs**. Open **The Legend of Zelda: The Wind Waker HD** in the list and leave every pack **unticked** for now. Never tick **Workarounds** → **Picto-Box Fix**: it makes Lenzo accept any picture, which skips one of the game's own tasks.
4. **Options** → **Input settings**: **Controller 1** must say **Wii U GamePad**. If the profile box isn't **Deck-Gamepad-Gyro**, pick it and press **Load**. It maps the Deck's face buttons by position, so the letters the game shows match where they sit: the game's **A** is the Deck's right face button, **B** the bottom one, **X** the top one and **Y** the left one. **L** and **R** are the Deck's **L1** and **R1**, **ZL** and **ZR** are **L2** and **R2**, **+** is the **Menu** button.
5. This guide always names buttons the way the game shows them (A, B, X, Y, R, ZL, ZR, +, D-pad).

Done when: updates are off, Vulkan and async compile are on, the packs are downloaded but unticked, and Controller 1 is a Wii U GamePad.
:::

:::step{#00-setup-mod-install kind=prep priority=required est=8m when="mod:minimap-hd" learn="hb:01-links#optional-enhancements,hb:04-minimap-hd#what-it-adds"}
### Install Minimap HD 1.4
1. From the Minimap HD release page (in [Links](hb:01-links#optional-enhancements)), download **1.4**: `WindWakerHD_MinimapHD-1.4.zip` (233,711 bytes). Use 1.4, nothing older: earlier versions could crash after the last line of the ending.
2. Close Cemu. Open the zip with **Ark** and copy the folder **`WindWakerHD_MinimapHD`** into `~/.local/share/Cemu/graphicPacks/` (in **Dolphin**, turn on **Show Hidden Files** to see `.local`). The file `graphicPacks/WindWakerHD_MinimapHD/rules.txt` must exist. Never put it in `downloadedGraphicPacks`, and keep only one copy.
3. Start Cemu → **Options** → **Graphic packs** → **The Legend of Zelda: The Wind Waker HD** → **Mods** → tick **Minimap HD**. Leave its settings at their defaults.
4. Leave **Mods** → **Remove HUD** unticked: it fights the minimap for the same screen space.
5. Pack changes take effect the next time the game starts. To play without it later, untick it, restart the game and turn the enhancement off in this app. Nothing is stored in your save.

Done when: Minimap HD is ticked in the graphic packs list.
:::

:::step{#00-setup-steam-shortcut kind=prep priority=required est=5m verify="No measured Steam Deck report for Cemu 2.6 with this game was found. Whether it launches in Gaming Mode on your Deck, and how often it holds 30 frames per second, is unchecked. To be confirmed while playing"}
### Add the game to Steam and launch it in Gaming Mode
1. In Desktop Mode, open **Steam ROM Manager** from EmuDeck and enable the parser **Nintendo WiiU - Cemu (.wud, .wux, .wua) - Native**. Preview, then save to Steam. Close Steam ROM Manager.
2. Return to **Gaming Mode** (the **Return to Gaming Mode** icon on the desktop).
3. Start **The Wind Waker HD** from your Library. Cemu opens full screen and boots the game. If it opens in a window, use **Options** → **Fullscreen** once in Desktop Mode.
4. At the title screen, press the Steam button → **Exit Game** this one time only, since no save is open yet.

Done when: the game reaches its title screen from its own shortcut in Gaming Mode.
:::

:::step{#00-setup-steam-layout kind=prep priority=required est=10m verify="The back-button keys and the gyro-to-stick settings haven't been tried with Cemu on a Deck, and Steam's menu labels for the gyro can differ between Steam versions. To be confirmed while playing"}
### Set the back buttons and gyro aiming
1. Start the game's shortcut. **Steam button** → **Controller Settings**. If it shows an EmuDeck template (EmuDeck's puts hotkeys on **Select + A/B/X/Y** chords and a quit on **Select + Start**), browse templates and apply the plain **Gamepad** template instead, so no chord is left.
2. **Edit Layout** → **Back Grips**:
   - **L4**: keyboard **Left Control**, then **Add extra command** → keyboard **Tab**. Together they send Ctrl+Tab, which swaps between the TV picture and the GamePad picture.
   - **L5**: keyboard **Left Control** plus extra command keyboard **Q** (Ctrl+Q quits Cemu straight away, with no question). Open its settings (gear icon) → **Activators** and change **Regular Press** to **Long Press**, so a brush of the button does nothing.
   - **R4**: nothing. It brings up this guide.
   - **R5**: nothing.
3. **Gyro**: set the gyro behaviour to drive the **right joystick** as a camera, and set its enable button to **Right Joystick Touch**. Resting your thumb on the right stick then aims with the Deck's motion; the stick still works as normal.
4. Check that no other button or chord sends a keyboard key, and nothing is set to turbo.

Done when: L4 swaps the pictures in game, a short press of L5 does nothing, and resting a thumb on the right stick in first person moves the view with the Deck.
:::

::::step{#00-setup-screen-layout kind=prep priority=required est=4m learn="hb:02-basics#controls-and-the-two-screens" verify="Taps on the Deck screen reaching the game as GamePad touches is from Cemu's code, not tried on a Deck. To be confirmed while playing"}
### Learn the two pictures: TV and GamePad
The Wii U showed two pictures. Cemu shows one at a time, full screen, and **L4** swaps them.

1. **TV picture** (the normal view): the game itself. You play here almost all the time.
2. **GamePad picture** (press **L4**): the **Items** screen, where you drag items onto the **X**, **Y** and **R** slots and where **Save** lives; the **Sea Chart** and dungeon maps; and the **Quest Status** screen. The game keeps running while it shows, so swap only when Link is safe.
3. On the GamePad picture, **tap the Deck's screen** to touch the GamePad: drag an item onto a slot icon, tap tabs, tap **Save**.
4. Press **L4** again to go back to the TV picture.
5. The game's own **Minus** button (Off-TV Play) isn't needed: L4 does the job.

:::variant{when="mod:minimap-hd"}
With Minimap HD the island or dungeon map also draws in a corner of the TV picture, so you'll swap less often. Saving and item slots still need the GamePad picture.
:::

Done when: in game, L4 shows the GamePad picture, a tap on it works, and L4 brings the TV picture back.
::::

:::step{#00-setup-lockdown kind=prep priority=required est=4m}
### Lock out every way round the game's saves
Progress lives only in the game's own saves. Cemu 2.6 adds **no other way to keep or undo progress**, so there is nothing to unbind in Cemu itself. What's left:

1. Leave the Steam layout from the last step as it is: no chord, and **Select + Start** must do nothing.
2. Never use **Tools** → **Title Manager**'s save export and import to go back to an older save. Your backups (a later step) are for a lost or broken save only.
3. Keep every cheat off, and keep the **Picto-Box Fix** pack unticked.
4. With the game running, press **Select + Start**, **Select + A** and **Select + B**. Nothing should happen apart from the game's own reaction to those buttons.

Done when: those presses do nothing outside the game, and no cheat or Picto-Box Fix is on.
:::

:::step{#00-setup-reset-and-exit kind=prep priority=required est=10m learn="hb:02-basics#saving-and-where-you-restart,hb:02-basics#resetting-and-quitting-safely,hb:02-basics#game-over"}
### Learn to save, reset and quit cleanly
Practise on a throwaway file in the **third** Quest Log; your real file starts at the end of this phase.

1. At the file screen pick the third **Quest Log** → **New Game**, any name, and choose **Wii U GamePad** when asked for a controller. Play until you can move Link on the lookout tower.
2. **Save:** press **L4**, tap **Save** on the Items screen, confirm, then press **L4** again. You keep playing after a save. Loading puts Link at a set start point of the island or dungeon, not the exact spot.
3. **Reset:** hold **L5** until Cemu closes. Start the game's shortcut again and load the file. Anything since the save is gone. This is the guide's only reset: the game has no button combination for it.
4. **Game Over:** the game offers to save, then **Continue** or **To Title Screen**. The route never saves here: say **No**, hold **L5**, relaunch and load your last save, so every retry starts from a known spot.
5. **Clean exit:** save, wait until the saving message is gone, then hold **L5**. Never close the game with the Steam menu's **Exit Game** while a file is open.
6. Relaunch, load and check you're where the save put you. Then erase the practice file: at the file screen choose **Erase** → the third Quest Log.

Done when: you've saved, reset with L5, found the save intact after relaunching, and erased the practice file.
:::

:::step{#00-setup-backup kind=prep priority=recommended est=4m}
### Back up your save folder
Backups are only for a save lost or broken by the emulator or a bad shutdown, never to undo something that happened in play.

1. With Cemu closed, in Desktop Mode open `Emulation/roms/wiiu/mlc01/usr/save/00050000/` (also reachable through `Emulation/saves/Cemu/saves`).
2. Copy the whole **`10143500`** folder to somewhere outside `Emulation`, for example a `WWHD backups` folder with the date in its name. Your file is `10143500/user/80000001/cking.sav`.
3. Make a fresh copy every few sessions, and always before your first visit to the Nintendo Gallery: one player's save stopped loading there after it was moved between machines.

Done when: a dated copy of `10143500` sits outside the `Emulation` folder.
:::

:::step{#00-setup-app-switching kind=prep priority=required est=5m verify="R4 switching and pausing were checked on the Deck with Disgaea 5 Complete on 2026-12-17, not yet with Cemu. Whether Cemu freezes and resumes cleanly many times in a row, whether sound and controls come back after the Deck sleeps and wakes, and whether button presses reach the game in Desktop Mode while the guide has focus are unchecked. To be confirmed while playing"}
### Bring this guide up with R4
**R4** (the upper right back button) shows this guide over the game, and **R4** again goes back to it. This needs the Deck setup in this app's **Help → Using it alongside a game**: the Game Guides shortcut running and the Game Guides Switcher plugin installed.

1. Start the **Game Guides** shortcut first, then the game's shortcut. If Steam asks to quit an app, choose **Cancel**.
2. In the game, press **R4**. The guide comes up; in Gaming Mode the game is frozen, so buttons reach only the guide. Press **R4** again: the game carries on from the same moment.
3. Never use the Steam menu's **Exit Game** to switch: it closes the game.
4. Bring the guide up while Link stands somewhere safe: not in a fight, not mid-air or mid-swing, not while the game is saving. At sea, take the sail down first.
5. In **Desktop Mode** the game isn't frozen and Cemu may still read the buttons, so press **+** to open the pause screen before pressing R4.
6. Before putting the Deck to sleep, save. If the game comes back frozen or silent, hold **L5**, relaunch and load your save.
7. On-device check: switch to the guide and back **20 times**, then once across a sleep and wake.

Done when: you've pressed R4 to bring the guide up in the game and again to go back, and the game carried on where it was.
:::

:::step{#00-setup-mod-check kind=info priority=required est=3m when="mod:minimap-hd" learn="hb:04-minimap-hd#buttons" verify="The pack has been tested by its author on Cemu 2.6 with this version, but not on a Deck. To be confirmed while playing" verifyWhen="mod:minimap-hd"}
### On-device check: the minimap shows on Outset
Do this on your real file in the next phase, once Link can walk around Outset Island, and tick it off then.

1. A map of Outset Island shows in a corner of the TV picture.
2. **D-pad Left** hides and shows it; **D-pad Right** switches between the compact and the large map. **D-pad Up** is still the Wind Waker later on.
3. **If nothing shows:** quit, check that `graphicPacks/WindWakerHD_MinimapHD/rules.txt` exists and the pack is ticked, and that the game is version 0. Still nothing: untick the pack, turn the enhancement off in this app and play on. Every step works without it.

Done when: the minimap shows and the D-pad toggles it, or you've switched the enhancement off.
:::

:::step{#00-setup-speed-check kind=info priority=recommended est=5m verify="No measured Steam Deck report for this game on Cemu 2.6 was found. Steady speed, the face smudges some AMD Linux players report, and the fallback order are untested. To be confirmed while playing"}
### On-device check: full speed on Outset, at sea and in the first dungeon
Tick this off in phase 5, once you've sailed and reached Dragon Roost Cavern. The game runs at 30 frames per second on a Wii U, and its speed follows the frame rate: if frames drop, the whole game slows down.

1. Starting settings: Vulkan, async shader compile on, no graphic packs (the game's own picture scales well to the Deck's screen).
2. Watch for slow-down on Outset, while sailing and in the fire-heavy rooms of Dragon Roost Cavern. Stutter the first time you see a place is shaders building and goes away.
3. If it stays slow: tick **Graphics** → **Resolution** and pick its **1280x720** preset. Still slow: tick **Workarounds** → **FPS Slowdown**.
4. If faces show black smudges, try **Graphics API** **OpenGL** instead.

Done when: the game runs at full speed in those three places.
:::

:::step{#00-setup-hero-mode-file kind=prep priority=required est=4m learn="hb:03-hero-mode#what-changes"}
### Start a Hero Mode file
1. Start the **Game Guides** shortcut, then the game.
2. At the file screen pick the first empty **Quest Log** → **New Game**. Before confirming, set the mode to **HERO MODE** (it toggles with **NORMAL MODE** on that screen).
3. Enter a name: it's the name the game calls Link by.
4. Choose **Wii U GamePad** as the controller. The game asks this on every load: always pick the GamePad.
5. Every time you load this file, check the file screen still says **HERO MODE** before you start: the mode can be switched there at each load.

Done when: your new file shows HERO MODE and the opening has started.
:::
