---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Install Azahar 2127.1.1, load your cartridge image, pick the screen layout, lock out save states and learn the reset and clean exit."
est: 65m
---

Set the emulator up once so the only way back from a mistake is the game's own save. Menu names are from Azahar 2127.1.1; the on-device checks at the end confirm each part on your Deck.

:::step{#00-setup-requirements kind=info priority=required est=3m}
### Check what you need before starting
1. **Your game file:** the zip `Legend of Zelda, The - Ocarina of Time 3D (USA) (En,Fr,Es).zip` in `D:\Steam Deck Game Files\3DS` on your PC. It holds a decrypted cartridge image (`.3ds`), which Azahar runs as it is. Never use the `.cia` copy: it's encrypted and Azahar refuses it.
2. **The emulator:** **Azahar 2127.1.1**, the AppImage build. Not the Flatpak from Discover (it updates itself), not EmuDeck's copy, not the 2128 alpha, and not the Azahar core inside RetroArch.
3. About **1 GB free** on the Deck for the emulator and the game (the image is 512 MB).
4. A USB stick, or your PC on the same network, to copy files to the Deck.

Done when: you have the zip on hand and at least 1 GB free on the Deck.
:::

:::step{#00-setup-install kind=prep priority=required est=8m learn="hb:01-links#game-and-setup"}
### Install Azahar 2127.1.1 as a Steam shortcut
1. Switch to **Desktop Mode** (**Steam button** → **Power** → **Switch to Desktop**).
2. From the Azahar site (in [Links](hb:01-links#game-and-setup)), open its **GitHub releases** page, find **2127.1.1** and download `azahar.AppImage` (135,600,632 bytes). Ignore the Wayland variant. Move it to a folder that won't be cleaned up, for example `/home/deck/Applications/`.
3. Check the file: open **Konsole** and run `sha256sum ~/Applications/azahar.AppImage`. The result must be `0338235f2391744ec4ce11b624e5d4b1ff59b344175f91d5e7d7c2c65fd59641`. If it differs, delete it and download again.
4. In the **Dolphin** file manager, right-click the AppImage → **Properties** → **Permissions** → tick **Is executable**.
5. Open **Steam** on the desktop → **Games** → **Add a Non-Steam Game to My Library** → **Browse**, set the file type to all files, pick the AppImage and add it. Rename the entry if you like (for example "Ocarina of Time 3D").
6. This AppImage never updates itself. Don't replace it with a newer build mid-guide.

Done when: the checksum matches and the shortcut is in your Steam Library.
:::

:::step{#00-setup-game-file kind=prep priority=required est=8m}
### Extract the cartridge image and add it to Azahar
1. On your PC, open the zip and extract the single `.3ds` file inside. Leave the zip as your backup.
2. Check it: in **PowerShell**, in the folder with the `.3ds`, run `Get-FileHash -Algorithm SHA256 "<file name>.3ds"`. The result must be `6510135AE6C385994FCCDF525824ABDF6BE7AA473ED11EF5A07FF4601B7B3288`. This is the copy the whole guide was checked against.
3. Copy the `.3ds` to the Deck, for example to `/home/deck/ROMs/3ds/`.
4. Start Azahar from its shortcut. Double-click the empty game list and add the folder from step 3. The game appears in the list.
5. Double-click it once: it should reach the title screen. Close it again with **File** → **Exit**.

Done when: the game shows in Azahar's list and has reached its title screen once.
:::

:::step{#00-setup-gaming-mode-check kind=info priority=required est=3m verify="Two Deck users report Azahar closing as soon as a game starts, one only in Gaming Mode; the maintainers couldn't reproduce it. Whether 2127.1.1 launches this game in Gaming Mode on your Deck is unchecked. To be confirmed while playing"}
### On-device check: launch the game in Gaming Mode
1. Return to **Gaming Mode** (the **Return to Gaming Mode** icon on the desktop).
2. Start the Azahar shortcut from your Library and double-click the game.
3. If Azahar closes as soon as the game starts, try once more. If it keeps happening, play from Desktop Mode instead: everything in this guide works there, and your saves are shared.

Done when: the game reaches its title screen in Gaming Mode, or you've decided to play in Desktop Mode.
:::

:::step{#00-setup-controls kind=prep priority=required est=8m learn="hb:02-basics#controls-and-the-touch-screen"}
### Map the Deck's buttons in Azahar
A fresh Azahar install reads only the keyboard, so map the controller once.

1. In Azahar: **Emulation** → **Configure** → **Controls**. Click each 3DS button and press the Deck control:
   - **A** → the Deck's right face button (**B**), **B** → bottom (**A**), **X** → top (**Y**), **Y** → left (**X**). This keeps the 3DS layout, so the game's prompts match the button positions.
   - **L** → **L2**, **R** → **R2** (targeting and shield, held often). **ZL** → **L1**, **ZR** → **R1**.
   - **Start** → **Menu** (☰), **Select** → **View** (⧉). **D-pad** → D-pad. **Circle Pad** → left stick. **C-Stick** → right stick.
   - Leave **Home**, **Power** and the debug entries unmapped.
2. Check that **New 3DS mode** is still on (it's the default). It's what makes ZL, ZR and the C-Stick work.
3. Never map anything to **R4**, **L4**, **L5** or **R5** here: the next steps give the back buttons other jobs.
4. Touch: the Deck's touchscreen taps the 3DS lower screen directly.
5. Later, on the title screen's **Options**, you can turn the game's **motion controls** off so aiming uses only the Circle Pad. This guide assumes they're off.

Done when: in the game, A, B, X, Y, L, R and both sticks do what the 3DS buttons would.
:::

:::step{#00-setup-mod-install kind=prep priority=required est=10m when="mod:ocarina-reframed" learn="hb:02-basics#single-screen-layout-mod-only" verify="Your cartridge image is USA Rev 0; Ocarina ReFramed 2.5.1 lists only Rev 1. The game code matches across both revisions, so the mod folder should work, but it hasn't been run on this copy. If it crashes or misbehaves, the fallback is a decrypted Rev 1 copy of your CIA. To be confirmed while playing" verifyWhen="mod:ocarina-reframed"}
### Install Ocarina ReFramed as a mod folder
Use the **Single Screen**, **Mods** build only. The ROM patch build won't apply to your copy: never force it.

1. From the Ocarina ReFramed releases page (in [Links](hb:01-links#optional-enhancements)), download **2.5.1** → `Ocarina-ReFramed-2.5.1-Single-Screen-Mods.zip` (2,890,001 bytes). Check its SHA-256 is `405bb33d3c4c45edfc6f99a6a34cfe38a40b9b92a622f29175a3e32a36c8451c`.
2. Close the game. In Azahar, right-click the game → **Open** → **Mods Location**. A folder named `0004000000033500` opens.
3. From the zip's **USA** `load` folder, copy `code.ips`, `exheader.bin` and the `romfs` folder into it. If the zip also has a `textures` folder, copy that too and turn on **Use Custom Textures** in Azahar's graphics settings.
4. Don't add any other mod that has its own `code.ips` (a randomizer or a bundled HD pack). A texture-only pack is fine.
5. Start the game normally. In its new options menu, leave **movement speed**, **roll speed**, **roll recovery** and **manual jump** at their defaults: this guide's routes assume normal movement.
6. Check on the title screen and after loading a file: **D-pad Left** and **Down** use items, **D-pad Right** takes out the ocarina, **Select** opens the item menu, and **ZL** shows or hides the minimap.
7. To turn the mod off later, move the `0004000000033500` folder out of the mods folder. Your saves are untouched either way.

Done when: the game boots with the single-screen HUD and the D-pad item buttons work.
:::

::::step{#00-setup-screen-layout kind=prep priority=required est=6m learn="hb:02-basics#controls-and-the-touch-screen" verify="The layout menu paths are inferred from setting names in Azahar's source, not seen in the menus; the lower screen's readability at this size is also unchecked. To be confirmed while playing"}
### Pick the screen layout and turn on fullscreen
:::variant{when="!mod:ocarina-reframed"}
The lower screen holds your hearts, items, map, ocarina and gear, and you tap it often. So it stays visible and large enough to tap, beside a big top screen.

1. **View** → **Screen Layout** → **Large Screen**.
2. In the layout settings (**Emulation** → **Configure** → **Layout**), set the **large screen proportion** to **2** and the **small screen position** to **bottom right**. The top screen is then 914 × 549 pixels and the lower screen 366 × 274.
3. If the lower screen turns out too small to read, use **Single Screen** instead and swap screens (L4, next step) whenever you need it.
:::

:::variant{when="mod:ocarina-reframed"}
The mod draws the items, gear, map, songs and HUD on the top screen, so you only need that one.

1. **View** → **Screen Layout** → **Single Screen**. The top screen fills 1280 × 768.
2. Keep the screen swap (L4, next step) for anything that still shows on the lower screen, such as name entry.
:::

Then, for either layout:

1. If Azahar lets you save the layout per game (right-click the game → **Properties**), save it there; otherwise the global setting is fine.
2. **View** → **Fullscreen** (**F11**). Fullscreen also hides Azahar's menu bar, which keeps its state menus out of reach.

Done when: the game shows in the layout above, fills the screen, and a tap on the lower screen lands where you aimed.
::::

:::step{#00-setup-steam-layout kind=prep priority=required est=8m verify="Back-button bindings that send keyboard keys to Azahar (F9, F6, Ctrl+Q) haven't been tried on a Deck. To be confirmed while playing"}
### Set the back buttons: swap, restart and quit
1. Start the Azahar shortcut. Press the **Steam button** → **Controller Settings**. If it uses an EmuDeck template, switch to the plain **Gamepad** template first: EmuDeck's puts save and load state on Select + L1 and Select + R1, which would be easy to hit.
2. **Edit Layout** → **Back Grips**:
   - **L4**: keyboard **F9** (swap screens).
   - **L5**: keyboard **F6** (restart the game). Open its settings (gear icon) → **Activators** and change **Regular Press** to **Long Press**, so a brush of the button does nothing.
   - **R5**: keyboard **Left Control**, then **Add extra command** → keyboard **Q**. Together they send Ctrl+Q, which closes Azahar after asking you to confirm.
   - **R4**: nothing. It brings up this guide.
3. Check that no other button or chord sends a keyboard key, and that no button is set to speed, turbo or a layout cycle.

Done when: L4 swaps the screens and holding L5 restarts the game at the boot screen. Test R5 in [the reset step](step:00-setup-reset-and-exit).
:::

:::step{#00-setup-lockdown kind=prep priority=required est=8m}
### Lock out save states, speed-up and frame advance
Progress lives only in the game's own save. This removes every shortcut around it.

1. In Azahar: **Emulation** → **Configure** → **Hotkeys**. For each entry below, clear **both** the keyboard key and the controller column (select it and clear or delete the binding):
   - **Save to Oldest Non-Quicksave Slot**, **Load from Newest Non-Quicksave Slot** (older builds may say **Load from Newest Slot**)
   - **Quick Save**, **Quick Load**
   - **Advance Frame**
   - **Toggle Per-Application Speed**, **Increase Speed Limit**, **Decrease Speed Limit**, **Toggle Turbo Mode**, **Turbo Mode (Hold)**, **Enable Turbo**
   - **Toggle Screen Layout**, so the layout you picked stays put
2. Leave **Swap Screens** (F9), **Restart Emulation** (F6) and the exit hotkey (Ctrl+Q) as they are.
3. Leave cheats off. Never open the **Emulation** menu's save-state and load-state entries.
4. With the game running, press **Ctrl+C** and **Ctrl+V** on a keyboard if you have one handy (or skip this). Nothing should happen.

Done when: no save-state, load-state, speed or frame-advance hotkey has a key or button.
:::

:::step{#00-setup-reset-and-exit kind=prep priority=required est=8m learn="hb:02-basics#saving-and-where-you-reload,hb:02-basics#resetting-safely"}
### Learn the save, the reset and the clean exit
Practise on a throwaway file in the **third** slot; the real file comes in the next phase.

1. **Never hold A + B + X + Y while the game boots.** That combination after the 3DS logo erases every save file. Keep your thumbs off the face buttons while the game restarts.
2. **Save:** press **Start**, then choose **Save**. A save made in a dungeon or boss room reloads at that dungeon's entrance. Elsewhere, young Link reloads at his house and adult Link at the Temple of Time.
3. **Reset:** hold **L5** until the game restarts at the boot screen, then load your file. Anything since the last save is gone, which is the point. This is the only reset the guide uses: the game has no button combination of its own.
4. **After a death** the game offers to continue from the area's entrance. Either take it, or reset with L5 and load your save: both are fine on the normal quest.
5. **Clean exit:** save, wait until the save message is gone, then press **R5** and confirm. If R5 does nothing, recheck its binding; until it works, quit from Desktop Mode with **F11** (leave fullscreen) → **File** → **Exit**. Never close Azahar with the Steam menu's **Exit Game** while the game runs.
6. Relaunch, load the file and check you're where you saved. Then delete the throwaway file from the file screen.

Done when: you've saved, reset with L5, quit with R5, and found your save intact after relaunching.
:::

:::step{#00-setup-app-switching kind=prep priority=recommended est=5m verify="R4 switching and pausing were checked on the Deck with Disgaea 5 Complete on 2026-12-17, not yet with Azahar. Whether Azahar freezes and resumes cleanly many times in a row, whether sound and controls come back after the Deck sleeps and wakes, and the exact label and effect of the pause-in-background setting in Desktop Mode are unchecked. To be confirmed while playing"}
### Bring this guide up with R4
**R4** (the upper right back button) shows this guide over the game, and **R4** again goes back to it. This needs the Deck setup in this app's **Help → Using it alongside a game**: the Game Guides shortcut running and the Game Guides Switcher plugin installed.

1. Start the **Game Guides** shortcut first, then the Azahar shortcut. If Steam asks to quit an app, choose **Cancel**.
2. In Azahar: **Emulation** → **Configure** → **General**, tick **Pause emulation when in background**. In Desktop Mode this stops the game while the guide has focus, so buttons pressed in the guide don't also move Link.
3. In the game, press **R4**. The guide comes up; in Gaming Mode the game is frozen, so buttons reach only the guide. Press **R4** again: the game carries on from the same moment, with sound and buttons working.
4. Never use the Steam menu's **Exit Game** to switch: it closes the game.
5. The game runs in real time. Bring the guide up while Link stands somewhere safe, never in a fight, on a moving platform or while the game is saving. Opening the **Start** menu first pauses the action.
6. Before putting the Deck to sleep, save in the game. If the game comes back frozen or silent, hold **L5** to restart and load your file.
7. On-device check: switch to the guide and back **20 times**, then once across a sleep and wake. In Desktop Mode, check the game pauses while the guide is up.

Done when: you've pressed R4 to bring the guide up in the game and again to go back, and the game carried on where it was.
:::

:::step{#00-setup-save-slots kind=info priority=recommended est=2m learn="hb:18-checklist-and-missables#unlocking-master-quest"}
### Plan the save slots
1. **Slot 1** is the normal-quest file: main path only, played through phase 13 to unlock Master Quest.
2. Master Quest has its **own three save slots** on the title screen once it's unlocked; nothing carries over from the normal quest. Its file is the 100% file.
3. Leave the other normal-quest slots empty, apart from the practice file you just deleted.

Done when: you know the normal quest goes in slot 1.
:::

:::step{#00-setup-speed-check kind=info priority=recommended est=5m verify="No measured Steam Deck report for this game on Azahar was found; the 3x internal resolution starting point is untested. To be confirmed while playing"}
### On-device check: full speed in the field and a dungeon
Tick this off later, once you've been inside the Deku Tree (phase 1) and out in Hyrule Field (phase 2).

1. Starting settings: **Vulkan** renderer (the default), **internal resolution 3x**, right-eye rendering off.
2. In Hyrule Field and inside the Deku Tree, watch for slow-down or crackling sound.
3. If it stutters, drop the internal resolution to **2x** and check again.

Done when: the game runs at full speed in Hyrule Field and inside the Deku Tree.
:::

:::step{#00-setup-motion-check kind=info priority=optional est=5m verify="Azahar's motion input on the Deck wasn't researched. To be confirmed while playing"}
### Optional: Try gyro aiming
The guide assumes the Circle Pad for aiming. Try this only if you'd like to aim by tilting the Deck.

1. On the game's **Options** (title screen or **Start** menu), turn **motion controls** on.
2. Aim the slingshot (from phase 1) and tilt the Deck. If the view follows smoothly, keep it; if it drifts or does nothing, turn the option off again.

Done when: you've kept motion aiming on or turned it off.
:::
