---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "RetroArch and the Snes9x core on the Steam Deck, save states locked out, reset on R3, and a clean way to quit."
est: 45m
---

Do this once before starting the game. Afterwards no button or menu can save or load a state, R3 resets the game, and you know how to save and quit without losing progress. Menu names are from RetroArch 1.22.2; Steam's build may put an item slightly elsewhere.

:::step{#00-setup-rom-check kind=prep priority=required est=3m}
### Check the ROM is the clean US release
The whole guide is built on the North American release, revision 1.0, with no copier header.

1. On your PC, unzip the ROM if it's still in a `.zip`, then open **PowerShell** in the folder that holds the `.sfc` file.
2. Run `Get-FileHash -Algorithm SHA1 "<rom file name>.sfc"`.
3. Compare the result with `6D4F10A8B10E10DBE624CB23CF03B88BB8252973`.
4. If it differs, you have another region, a headered or an already patched file. Find the right one before going on; nothing else in this guide fits another version.

Done when: the SHA-1 matches.
:::

::::step{#00-setup-install kind=prep priority=required est=8m}
### Install RetroArch and the Snes9x core
1. In Gaming Mode, open the **Store**, find **RetroArch** (free) and install it. On its store page, also add the free DLC **RetroArch - Snes9x**: that's the SNES core, and Steam installs it with RetroArch.
2. Copy the ROM to the Deck, for example into a `ROMs/SNES` folder in your home folder (`/home/deck/ROMs/SNES`). In Desktop Mode, a USB stick and the **Dolphin** file manager do it.
3. Launch RetroArch from your Library; it opens in its own menu. Set its menu button before loading anything: **Settings** → **Input** → **Hotkeys** → **Menu Toggle**, then press **L3** (click the left stick) when asked. The SNES pad has no stick buttons, and Steam keeps the Steam and Quick Access buttons for itself. Then **Main Menu** → **Configuration File** → **Save Current Configuration**.
4. Go back to **Main Menu** → **Load Content**, open your ROM folder and pick the ROM. If asked, choose the **Snes9x** core.
5. When the game boots, note the message at the bottom of the screen saying which controller was configured. Write it down; it matters if a button ever stops working.
6. Leave the core's own options at their defaults. Snes9x's speed hacks (**Reduce Slowdown**, **Reduce Flickering**) change how the game runs, so keep them off.
7. Press **L3** to open the RetroArch menu and choose **Close Content**.

:::variant{when="mod:redux"}
Loading the plain ROM here is only a test. The next step makes the patched copy you'll actually play, with its own save file.
:::

Done when: the game reaches its title screen in the Snes9x core, and you've closed it again.
::::

:::step{#00-setup-patch-rom kind=prep priority=required est=6m when="mod:redux"}
### Set up the Redux patch
RetroArch applies a BPS patch automatically when it sits next to the ROM with the same name. The plain ROM stays untouched.

1. On your PC, open the Redux project page linked in [Links](hb:01-links#optional-enhancements), go into the **patches** folder and open **`Link to the Past Redux.bps`**. Use the download button to save the file. Take only this one: not the **Retranslation** patch, nothing from **Optional** or **Original HUD**, and no MSU-1 files.
2. In your ROM folder on the Deck, make a **copy** of the checked US ROM and rename the copy to **`Link to the Past Redux.sfc`**.
3. Put `Link to the Past Redux.bps` in the same folder.
4. **Load Content** → `Link to the Past Redux.sfc`. A short on-screen message may confirm that the patch was applied.
5. Play the whole guide on this copy. Its save file is separate from the plain ROM's, so don't switch setups mid-guide.

Done when: the patched copy boots to the title screen. You'll get a second check in the first phase: once you hold two items, **L** and **R** switch between them.
:::

:::step{#00-setup-save-lockdown kind=prep priority=required est=10m}
### Lock out save states, rewind and replays
Progress lives only in the game's own save. This step removes every shortcut around it.

1. Open the RetroArch menu (**L3**) → **Settings** → **Input** → **Hotkeys**.
2. For each of these, highlight it and press **Start**. Start clears the controller button, so the entry shows no button afterwards:
   - **Load State**, **Save State**, **Next Save State Slot**, **Previous Save State Slot**
   - **Rewind**
   - **Play Replay**, **Record Replay**, **Halt Record/Replay**, **Save Replay Checkpoint**, **Prev Replay Checkpoint**, **Next Replay Checkpoint**, **Next Replay Slot**, **Previous Replay Slot** (skip any your version doesn't list)
3. In the same list, check that **Menu Toggle (Controller Combo)** and **Quit (Controller Combo)** are **None**. Never set either to a combo with Start or Select: the game uses both.
4. **Settings** → **Frame Throttle** → **Rewind**: **Rewind Support** off.
5. **Settings** → **Latency** → **Run-Ahead**: **Off** (that is the default).
6. **Settings** → **Saving**: **Auto Save State** off and **Auto Load State** off.
7. **Settings** → **User Interface** → **Menu Item Visibility** → **Quick Menu**: turn off **Show 'Save States' Submenu**, **Show 'Save/Load State'**, **Show 'Undo Save/Load State'** and **Show 'Replay Controls'**.
8. **Main Menu** → **Configuration File** → **Save Current Configuration**.

Done when: Load Content → the game → **L3** opens a Quick Menu with no save-state, undo or replay entries, and no hotkey in the list from step 2 shows a button.
:::

:::step{#00-setup-keyboard-lockdown kind=prep priority=required est=8m}
### Clear the keyboard keys for save states
RetroArch also answers keyboard keys (F2 saves a state, F4 loads one, R rewinds), and the Steam Deck can send keys through Steam Input or its on-screen keyboard. Clearing the buttons didn't touch these, so clear them in RetroArch's settings file.

1. Quit cleanly: **L3** → **Close Content** (if a game is loaded), then **Main Menu** → **Quit RetroArch**. RetroArch rewrites its settings file when it quits, so edit only while it's closed.
2. Switch to **Desktop Mode** (**Steam button** → **Power** → **Switch to Desktop**) and open the **Dolphin** file manager. Press **Ctrl+H** to show hidden folders.
3. Search your home folder for `retroarch.cfg`. If more than one turns up, use the one changed most recently: RetroArch just saved it.
4. Open it in **Kate** (right-click → **Open With**). Find these five lines and change each value to `"nul"`, so they read like `input_save_state = "nul"`:
   - `input_save_state`, `input_load_state`
   - `input_state_slot_increase`, `input_state_slot_decrease`
   - `input_rewind`
5. Save the file and go back to Gaming Mode (the **Return to Gaming Mode** icon on the desktop).
6. In Steam's controller settings for RetroArch, never map a button or back paddle to **F2**, **F4**, **F6**, **F7** or **R**.

Done when: in RetroArch, **Settings** → **Input** → **Hotkeys** shows neither a key nor a button for Save State, Load State, the two slot entries and Rewind.
:::

::::step{#00-setup-achievements kind=prep priority=recommended est=5m verify="RetroArch hashes the patched Redux copy, not the plain ROM, and RetroAchievements appears to list Redux as its own entry with no achievements. retroachievements.org blocks automated reading; relay R07 asks which hashes the set accepts. To be confirmed while playing" verifyWhen="mod:redux"}
### Sign in to RetroAchievements
The achievement checklist in this guide follows the RetroAchievements set for this game. Signing in makes RetroArch show a pop-up the moment one unlocks, which is how the boss steps tell you a challenge counted before you save.

1. If you don't have an account yet, create one on the RetroAchievements website first (on your PC or phone).
2. In RetroArch: **Settings** → **User** → **Accounts** → **RetroAchievements**. Enter your **Username** and **Password** there yourself.
3. **Settings** → **Achievements**: turn **Achievements** on. Leave **Hardcore Mode** as you like: the guide works either way, and turning it on later restarts the game.
4. **Main Menu** → **Configuration File** → **Save Current Configuration**.
5. Load the game. A message at the start says you're signed in and how many achievements the set has.

:::variant{when="mod:redux"}
RetroAchievements identifies a game by its file, and RetroArch reports the patched copy, not the plain ROM. The patched copy probably gets no achievements at all, so no pop-ups will appear. If loading it says the game has no achievements, play on anyway: tick each challenge step yourself when you've met its rule, and the guide's checklist still counts it.
:::

Done when: loading the game shows the RetroAchievements sign-in message.
::::

:::step{#00-setup-reset-button kind=prep priority=required est=3m}
### Bind Reset Content to R3
This game has no button combo of its own for a reset, so this is your only reset: one press, straight back to the title screen.

1. **Settings** → **Input** → **Hotkeys** → **Reset Content**.
2. When it asks for input, press **R3** (click the right stick). The SNES pad has no stick buttons, so the game never reads it.
3. Leave **Hotkey Enable** empty. If you'd rather need two buttons for a reset, set Hotkey Enable to **L2**, but then every hotkey needs L2 held, so the menu becomes **L2 + L3**.
4. Never bind anything to **R4**: it's the button that brings this guide up.
5. **Main Menu** → **Configuration File** → **Save Current Configuration**.

Done when: Reset Content shows R3.
:::

:::step{#00-setup-reset-and-exit kind=prep priority=required est=5m learn="hb:01-basics#saving-and-continuing,hb:01-basics#falling-in-battle-and-resetting"}
### Learn the save, the reset and the clean exit
1. Load the game and wait for the title screen.
2. Press **R3**. The game restarts from the boot logos. That's the reset you'll use whenever a challenge fails.
3. Saving in this game always means quitting to the file select: during play, press **Select** and choose **Save and Quit**. You can try it once your file is past the opening scene of the first phase.
4. To quit RetroArch: **L3** → **Close Content**, then **Main Menu** → **Quit RetroArch**. Never close it with the **Steam button** → **Exit Game** while a game is loaded: that force-closes RetroArch, and the last in-game save can be lost.
5. After every in-game save, wait about 10 seconds before leaving RetroArch or putting the Deck to sleep. RetroArch writes the game's save to storage every 10 seconds.

Done when: you've reset once with R3 and quit once through Close Content.
:::

:::step{#00-setup-save-slots kind=info priority=recommended est=2m learn="hb:01-basics#saving-and-continuing"}
### Plan the three save slots
The file select has three slots. Give each one a job now so a slot is never overwritten by mistake.

1. **Slot 1** is your 100% file. Every phase from the first to the final battle plays on it.
2. **Slot 2** holds backup copies of slot 1 and is never played. It stays empty until the Dark World completion sweep, which copies slot 1 into it before the final tower. The final phase copies over it again before the last fight, because finishing the game rewrites the finished file.
3. **Slot 3** is for the optional second file at the end of the guide. Leave it empty until then.

Done when: you know which slot holds what.
:::

:::step{#00-setup-app-switching kind=prep priority=recommended est=4m verify="R4 switching and pausing were checked on the Deck with Disgaea 5 Complete on 2026-12-17, not yet with RetroArch, and sleep and wake with it running has not been checked. To be confirmed while playing"}
### Bring this guide up with R4
**R4** (the upper right back button) shows this guide over the game, and **R4** again goes back to it. This needs the Deck setup in this app's **Help → Using it alongside a game**: the Game Guides shortcut running and the Game Guides Switcher plugin installed.

1. Start the **Game Guides** shortcut first, then RetroArch. If Steam asks to quit an app, choose **Cancel**.
2. At the title screen, press **R4**. The guide comes up, and in Gaming Mode the game is paused, so your buttons only reach the guide. Press **R4** again: the game carries on from the same screen, with sound and buttons working.
3. This game runs in real time. Bring the guide up while Link stands still somewhere safe, never in a fight or while the screen is scrolling. In Desktop Mode the game isn't paused, so press **Start** first: the item menu stops the action.
4. Never use the Steam menu's **Exit Game** to switch: it closes RetroArch and can lose unsaved progress.
5. Before putting the Deck to sleep, press **Select** → **Save and Quit**, then wait about 10 seconds so RetroArch writes it to storage.
6. If the game ever comes back frozen or silent, press **R3** and load your file.

Done when: you've pressed R4 to bring the guide up in the game and again to go back, and the game carried on where it was.
:::
