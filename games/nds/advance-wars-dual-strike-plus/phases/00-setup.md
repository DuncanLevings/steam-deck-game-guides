---
id: "00-setup"
title: "Setup"
spoilerTitle: "Setup"
summary: "Set up the emulator, the two DS screens, the controls and in-game saves, then check the version and balance settings."
est: 50m
---

Set up the emulator once, lock out save states and prove that the game's own saves survive a clean exit. None of this has been tried on the Deck with this game yet, so every step ends with a check.

::::step{#00-setup-install kind=prep priority=required est=8m}
### Install RetroArch and the DS core
Already playing another DS game from this library? Do point 2, load the ROM as in point 4, then go to the screen layout step.

1. In Gaming Mode, open the **Store**, find **RetroArch** (free) and install it. On its store page, also add the free DLC **RetroArch - DesmuME**, which is the DS core.
2. Copy your patched **Dual Strike+ 1.10.8** ROM to the Deck, for example into `/home/deck/ROMs/NDS`. In Desktop Mode, a USB stick and the **Dolphin** file manager do it. You need no BIOS or firmware files.
3. Start RetroArch from your Library. Set its menu button first: **Settings** → **Input** → **Hotkeys** → **Menu Toggle**, then click the left stick (**L3**) when asked. Then **Main Menu** → **Configuration File** → **Save Current Configuration**.
4. **Main Menu** → **Load Content**, open your ROM folder and pick the ROM. If asked for a core, choose **DeSmuME**.
5. Wait for the title screen. The menus must be in English.

Done when: the title screen shows, and L3 opens RetroArch's **Quick Menu**.
::::

:::step{#00-setup-patch kind=prep priority=required est=6m learn="hb:13-version-differences"}
### Check that the ROM is Dual Strike+ 1.10.8
1. The patch goes on a clean **North American** Advance Wars: Dual Strike ROM, on your computer. Keep the clean copy.
2. Use version **1.10.8**. Other versions can have different maps, unit values and save layouts.
3. On the main menu, look for the **Gamestyle** room. The original game doesn't have it, so if it's missing, you loaded the unpatched ROM.
4. Stay on this version until you've finished. A save from the original game doesn't carry over, so start fresh.

Done when: the main menu shows the Gamestyle room.
:::

:::step{#00-setup-screens kind=prep priority=required est=6m}
### Make the lower screen the big one
You give every order on the **lower** DS screen. The upper one shows details, or a second battle in some missions. So the lower screen gets most of the space, with the upper one beside it.

1. With the game loaded, press **L3** → **Quick Menu** → **Core Options** → **Manage Core Options** → **Save Game Options**. From now on your changes apply to this game only.
2. Back in **Core Options**, open **Screen**. Left and right on the D-pad change a value. Set:
   - **Screen Layout**: **Hybrid/Bottom**
   - **Screen Gap**: **0**
   - **Hybrid Layout: Ratio**: **2:1**
   - **Hybrid Layout: Scale So Small Screen is 1:1px**: **enabled**. Without it, the small screen can't be read.
   - **Hybrid Layout: Show Both Screens**: **disabled**
   - **Hybrid Layout: Cursor Always on Small Screen**: **disabled**, so taps land on the big screen.
3. In the other core options, set **Pointer Type** to **Touchscreen**, **Mouse/Pointer** to **enabled** and **Firmware Language** to **English**. Leave **Use External BIOS/Firmware** on **disabled**, **Internal Resolution** on **256x192** and **Frameskip** on **0**.
4. **Quick Menu** → **Close Content**, then load the game again.
5. Tap the title screen, which asks for a touch. The large picture should be the lower screen, and the tap should land where you put your finger.

If the small screen is hard to read in a battle on two screens, set **Screen Layout** to **Left/Right**. Both are then the same size, but the map is a quarter smaller.

Done when: a tap starts the game, and you can read the text on the small screen at your normal playing distance.
:::

:::step{#00-setup-buttons kind=prep priority=required est=6m learn="hb:01-basics#controls-and-the-two-screens"}
### Set L2 to swap screens, L3 to menu and R3 to restart
1. With the game loaded: **L3** → **Quick Menu** → **Controls** → **Port 1 Controls**. Set **L3**, **R3** and **R2** to blank (**---**), so the game no longer reads them.
2. In the same list, set **L2** to **Quick Screen Switch**. Left alone, L2 closes the pretend DS lid and puts the game to sleep.
3. Back in **Controls**: **Manage Remap Files** → **Save Game Remap File**.
4. **Main Menu** → **Settings** → **Input** → **Hotkeys** → **Reset Content**, then click the right stick (**R3**) when asked.
5. In the same list, check that **Menu Toggle** shows L3 and **Hotkey Enable** is empty. **Menu Toggle (Controller Combo)** and **Quit (Controller Combo)** must be **None**: the game's own reset is **L + R + Start + Select**, and a combo there would steal it.
6. **Main Menu** → **Configuration File** → **Save Current Configuration**.
7. Learn the face buttons. The game's **A** is the Deck's right face button (labelled B), **B** is the bottom one (labelled A), **X** is the top one and **Y** the left one. This guide always uses the game's names.

Done when: L2 swaps the large and small screens and swaps them back, and R3 restarts the game from the boot screens.
:::

:::step{#00-setup-save-lockdown kind=prep priority=required est=8m}
### Lock out save states and rewind
Your progress lives only in the game's own saves. This removes every shortcut around them.

1. **L3** → **Main Menu** → **Settings** → **Input** → **Hotkeys**. Highlight each of these and press **Start** to clear its button: **Save State**, **Load State**, **Next Save State Slot**, **Previous Save State Slot**, **Rewind**, and every entry with **Replay** in its name.
2. **Settings** → **Frame Throttle** → **Rewind**: turn **Rewind Support** off.
3. **Settings** → **Saving**: turn **Auto Save State** and **Auto Load State** off.
4. **Settings** → **User Interface** → **Menu Item Visibility** → **Quick Menu**: turn off the entries for save states, undo save or load, and replay controls.
5. **Main Menu** → **Configuration File** → **Save Current Configuration**. Then **Close Content** in the Quick Menu, and **Main Menu** → **Quit RetroArch**.
6. RetroArch also listens to keyboard keys. In Desktop Mode, open **Dolphin**, press **Ctrl+H**, and search your home folder for `retroarch.cfg`. If there are several, take the one changed last.
7. Open it in **Kate** while RetroArch is closed. Change these five values to `"nul"`, then save: `input_save_state`, `input_load_state`, `input_state_slot_increase`, `input_state_slot_decrease`, `input_rewind`.

Done when: the Quick Menu shows no save-state entry, and the **Hotkeys** list shows no key or button for saving, loading or rewinding a state.
:::

:::step{#00-setup-new-file kind=prep priority=required est=5m learn="hb:01-basics#saving-slots-and-resets"}
### Start the Campaign and test a save
1. Choose **Campaign**, then **New Game**. Press **Start** to skip talking scenes.
2. When the first mission gives you control, open the map menu with **Start** and choose **Save**. If you can't save yet, win the mission first and save then.
3. Wait until the message has gone, then about ten seconds more.
4. Press **L3** → **Close Content**, then **Main Menu** → **Quit RetroArch**.
5. In Desktop Mode, search your home folder for `.dsv`. A file named like your ROM should be there. That file is your whole game, so copy it to a USB stick now and then.
6. Start the game again and continue your file.

Done when: the `.dsv` file exists and the game continues from where you saved.
:::

:::step{#00-setup-reset-and-exit kind=prep priority=required est=4m learn="hb:01-basics#saving-slots-and-resets"}
### Learn to reset and quit cleanly
1. Hold **L + R + Start + Select** together. The game returns to its title screen. **R3** does the same through RetroArch.
2. Both throw away everything since the last save.
3. To stop playing: save, wait ten seconds, then **L3** → **Close Content** → **Main Menu** → **Quit RetroArch**. Never use Steam's **Exit Game** with a game loaded, because it can cut off the save.
4. Never hold **Select + L + right** while the game starts. That opens the option to erase all saved data.

Done when: you have reset once with the buttons, once with R3, and quit once through Close Content.
:::

:::step{#00-setup-app-switching kind=prep priority=recommended est=5m verify="R4 switching was checked on the Deck with another game, not yet with RetroArch. To be confirmed while playing"}
### Bring this guide up with R4
**R4** (the upper right back button) shows this guide over the game, and **R4** again goes back. It needs the setup in this app's **Help → Using it alongside a game**.

1. Start the **Game Guides** shortcut first, then the game. If Steam asks to quit an app, choose **Cancel**.
2. In a battle, wait for your own turn and press **R4**. Nothing happens in the game while you read.
3. Press **R4** again and carry on.
4. Don't switch while the game is saving. In real-time Combat, pause with **Start** first.

Done when: you've gone to the guide and back during your own turn, with sound and buttons still working.
:::

:::step{#00-setup-balance kind=prep priority=required est=3m learn="hb:01-basics#extra-menus" verify="By the game's code a new save starts on the default Plus balance. This wasn't seen on a played save. To be confirmed while playing"}
### Check the balance settings are on their default
Every number in this guide is for the **Plus** balance, which a new save should already use.

1. From the main menu, open the **Gamestyle** room.
2. Check that the units and the commanders are both on their **Plus** setting. Change nothing else.
3. Go back to the main menu.
4. In the first mission, put the cursor on your **Tank**. It should show **6** shots.

**If it shows 9**, the units are on the original balance. Set them back to Plus and restart the mission.

Done when: a full Tank shows 6 shots.
:::
