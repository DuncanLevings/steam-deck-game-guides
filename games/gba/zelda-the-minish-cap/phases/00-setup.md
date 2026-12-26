---
id: "00-setup"
title: "Setup"
summary: "Check the ROM, install RetroArch with the mGBA core on Steam, lock out every shortcut that undoes play, put the menu on L3 and the reset on R3, learn the soft reset and the clean exit, and bring the guide up with R4."
est: "30m"
---

Do this once before the first file. Afterwards no button or menu can save or load a state, R3 resets the game, and you know how to quit without losing a save. Menu names are from RetroArch 1.22.2; Steam's build may put an item slightly elsewhere.

:::step{#00-setup-rom-check kind=prep priority=required est=3m}
### Check the ROM is the unpatched US release
The whole guide is written for the North American cartridge, revision 0.

1. On your PC, open **PowerShell** in the folder that holds the ROM.
2. Run `Get-FileHash -Algorithm SHA1 "<rom file name>.gba"`.
3. Compare the result with `B4BD50E4131B027C334547B4524E2DBBD4227130`.
4. If it differs, you have another release or an already patched file. Find the right one before going on: room layouts and text in this guide fit only this version.
5. Keep this checked file untouched. Every other copy in this setup is made from it.

Done when: the SHA-1 matches.
:::

::::step{#00-setup-install kind=prep priority=required est=5m}
### Install RetroArch and the mGBA core
1. In Gaming Mode, open the **Store**, find **RetroArch** (free) and install it. On its store page, also add the free DLC **RetroArch - mGBA**: that's the Game Boy Advance core, and Steam installs it with RetroArch.
2. Copy the ROM to the Deck, for example into a `ROMs/GBA` folder in your home folder (`/home/deck/ROMs/GBA`). In Desktop Mode, a USB stick and the **Dolphin** file manager do it. Name it `Minish Cap.gba`, so its save file gets the matching name.
3. Launch RetroArch from your Library; it opens in its own menu. Set its menu button before loading anything: **Settings** → **Input** → **Hotkeys** → **Menu Toggle**, then press **L3** (click the left stick) when asked. The game never reads the stick buttons, and Steam keeps the Steam and Quick Access buttons for itself. Then **Main Menu** → **Configuration File** → **Save Current Configuration**.
4. Go back to **Main Menu** → **Load Content**, open your ROM folder and pick the ROM. If asked, choose the **mGBA** core. No BIOS file is needed, and the core's default options are right for this game.
5. When the game boots, note the message at the bottom of the screen saying which controller was configured. Write it down; it matters if a button ever stops working.
6. Press **L3** to open the RetroArch menu and choose **Close Content**.

:::variant{when="mod:reborn"}
Loading the plain ROM here is only a test. The next step builds the patched copy you'll actually play, with its own save file.
:::

:::variant{when="mod:definitive-edition"}
Loading the plain ROM here is only a test. The next step makes the patched copy you'll actually play, with its own save file.
:::

Done when: the game reaches its title screen in the mGBA core, and you've closed it again.
::::

:::step{#00-setup-build-reborn kind=prep priority=required est=10m when="mod:reborn" learn="hb:03-reborn-changes#building-and-running-it"}
### Build the Minish Cap Reborn ROM
Reborn is built on the European release, so the US ROM is converted first and then patched. RetroArch can't do this on the fly: you make one finished file on your PC. Already built it? Go straight to item 5.

1. Download the **Patcher64+ Tool** from its GitHub page (Admentus64, Patcher64Plus-Tool). Its download carries both patches you need, under **Files** → **Games** → **The Minish Cap**: `reborn.bps` (version 1.1) and, in the **Downgrade** folder, `us_rev0_to_eu_rev0.bps`.
2. **With the tool** (Windows): start it, pick **The Minish Cap**, select a copy of your checked US ROM, tick the Reborn patch and leave every additional option unticked (Kinstone Boost, the Music House change, the Rupee Like change, button swap, voices, low-health sound). Press **Patch Selected Options**. The tool converts the US ROM to European itself.
3. **Or with any BPS patcher** (for example Floating IPS), in this order: apply `us_rev0_to_eu_rev0.bps` to a copy of the US ROM; the result must have SHA-1 `CFF199B36FF173FB6FAF152653D1BCCF87C26FB7`. Then apply `reborn.bps` to that European file. Never apply `reborn.bps` straight to the US ROM: it refuses, because it checks for the European file.
4. Name the result `Minish Cap Reborn.gba`.
5. Check it in PowerShell: `Get-FileHash -Algorithm SHA1 "Minish Cap Reborn.gba"` must give `ADCD3E1AA167AAD3577528483B3509583251EDD2`. A different hash means an option was ticked or a step ran out of order: start again from the clean US ROM.
6. Copy it to the Deck next to the plain ROM, with no patch file beside it, and play every file on this copy. It keeps its own save, `Minish Cap Reborn.srm`. Never copy a save between it and the plain ROM: the save layouts differ.

Done when: `Minish Cap Reborn.gba` has the SHA-1 above and boots to the title screen in RetroArch.
:::

:::step{#00-setup-patch-definitive-edition kind=prep priority=required est=5m when="mod:definitive-edition" learn="hb:04-definitive-edition-changes#patching-it"}
### Patch a copy for Minish Cap Definitive Edition
Use version 1.4 and only its US patch. An IPS patch doesn't check what it's applied to, so it goes only onto the checked US ROM.

1. From `MinishCapDefinitiveEdition_1.4_IPS.7z`, take **`MinishCapDefinitiveEdition_USA1.4.ips`**. Not the Europe file.
2. **Patched file (recommended):** on your PC, apply it with any IPS patcher (for example Floating IPS) to a **copy** of the checked US ROM, and name the result `Minish Cap DE.gba`. In PowerShell, `Get-FileHash -Algorithm SHA1 "Minish Cap DE.gba"` must give `5DE00D88ECC367C9D374C6B2601CAA51A17CA743`. Copy it to the Deck.
3. **Or let RetroArch patch it on load:** on the Deck, copy the checked US ROM to `Minish Cap DE.gba` and put the patch beside it renamed to `Minish Cap DE.ips`. RetroArch applies a patch with the same name automatically; the ROM file itself stays clean. This way there's no hash to check, so be sure the copy came from the checked ROM.
4. Play every file on `Minish Cap DE.gba`. It keeps its own save, `Minish Cap DE.srm`; never copy a save between it and the plain ROM.

Done when: `Minish Cap DE.gba` boots to the title screen (and, for the patched file, its SHA-1 matches).
:::

:::step{#00-setup-save-lockdown kind=prep priority=required est=8m}
### Lock out save states, rewind and replays
Progress lives only in the game's own saves. This step removes every shortcut around them.

1. Open the RetroArch menu (**L3**) → **Settings** → **Input** → **Hotkeys**.
2. For each of these, highlight it and press **Start**. Start clears the controller button, so the entry shows no button afterwards:
   - **Load State**, **Save State**, **Next Save State Slot**, **Previous Save State Slot**
   - **Rewind**
   - **Play Replay**, **Record Replay**, **Halt Record/Replay**, **Save Replay Checkpoint**, **Prev Replay Checkpoint**, **Next Replay Checkpoint**, **Next Replay Slot**, **Previous Replay Slot** (skip any your version doesn't list)
3. In the same list, check that **Menu Toggle (Controller Combo)** and **Quit (Controller Combo)** are **None**. Never set either to Start + Select: those are half of the game's own reset combo.
4. **Settings** → **Frame Throttle** → **Rewind**: **Rewind Support** off.
5. **Settings** → **Saving**: **Auto Save State** off and **Auto Load State** off.
6. **Settings** → **User Interface** → **Menu Item Visibility** → **Quick Menu**: turn off **Show 'Save States' Submenu**, **Show 'Save/Load State'**, **Show 'Undo Save/Load State'** and **Show 'Replay Controls'**.
7. **Main Menu** → **Configuration File** → **Save Current Configuration**.

Done when: Load Content → the game → **L3** opens a Quick Menu with no save-state, undo or replay entries, and no hotkey in the list from item 2 shows a button.
:::

:::step{#00-setup-keyboard-lockdown kind=prep priority=required est=6m}
### Clear the keyboard keys for save states
RetroArch also answers keyboard keys (F2 saves a state, F4 loads one, R rewinds), and the Deck can send keys through Steam Input or its on-screen keyboard. Clearing the buttons didn't touch these, so clear them in RetroArch's settings file.

1. Quit cleanly: **L3** → **Close Content** (if a game is loaded), then **Main Menu** → **Quit RetroArch**. RetroArch rewrites its settings file when it quits, so edit only while it's closed.
2. Switch to **Desktop Mode** (**Steam button** → **Power** → **Switch to Desktop**) and open the **Dolphin** file manager. Press **Ctrl+H** to show hidden folders.
3. Search your home folder for `retroarch.cfg`. If more than one turns up, use the one changed most recently.
4. Open it in **Kate** (right-click → **Open With**). Find these five lines and change each value to `"nul"`, so they read like `input_save_state = "nul"`:
   - `input_save_state`, `input_load_state`
   - `input_state_slot_increase`, `input_state_slot_decrease`
   - `input_rewind`
5. Save the file and go back to Gaming Mode (the **Return to Gaming Mode** icon on the desktop).
6. In Steam's controller settings for RetroArch, never map a button or back paddle to **F2**, **F4**, **F6**, **F7** or **R**.

Done when: in RetroArch, **Settings** → **Input** → **Hotkeys** shows neither a key nor a button for Save State, Load State, the two slot entries and Rewind, and the five lines still read `"nul"` after RetroArch has been opened and quit once more.
:::

:::step{#00-setup-reset-button kind=prep priority=required est=2m}
### Bind Reset Content to R3
This is your retry button: one press, straight back to the title screen without saving.

1. **Settings** → **Input** → **Hotkeys** → **Reset Content**.
2. When it asks for input, press **R3** (click the right stick).
3. Leave **Hotkey Enable** empty. Leave **R4** unbound everywhere, in RetroArch and in Steam's layout: it's reserved for bringing up this guide.
4. **Main Menu** → **Configuration File** → **Save Current Configuration**.

Done when: Reset Content shows R3 and nothing in the hotkey list uses Start, Select, A, B, L, R or R4.
:::

::::step{#00-setup-reset-and-exit kind=prep priority=required est=3m learn="hb:02-basics#resetting-and-quitting-safely,hb:02-basics#saving-and-where-you-restart"}
### Learn the reset and the clean exit
Every retry in this guide is the same: reset, then load your last in-game save.

1. Load the game and wait for the title screen.
2. Press **R3**. The game restarts from the boot logos. That's the reset you'll use.
3. The game's own reset is the fallback: hold exactly **A + B + Select + Start** together, nothing else. Try it once from the title screen. This game has no other reset combo.
4. To quit: **L3** → **Close Content**, then **Main Menu** → **Quit RetroArch**. Never close it with the **Steam button** → **Exit Game** while a game is loaded: that can force-close RetroArch, and the last in-game save can be lost.
5. After every in-game save, wait about 10 seconds before leaving RetroArch or putting the Deck to sleep. RetroArch writes the game's save to storage every 10 seconds.

:::variant{when="mod:definitive-edition"}
The pause screen gains a **RESET** option. It **saves first** and then goes to the title, so it can never undo a mistake. Use R3 for retries.
:::

Done when: you've reset once with R3, once with the button combo, and quit once through Close Content.
::::

:::step{#00-setup-app-switching kind=prep priority=recommended est=3m verify="R4 switching and pausing were checked on the Deck with Disgaea 5 Complete, not yet with RetroArch; whether RetroArch pauses itself in Desktop Mode and how it behaves after sleep have not been checked. To be confirmed while playing"}
### Bring this guide up with R4
**R4** (the upper right back button) shows this guide over the game, and **R4** again goes back to it. This needs the Deck setup in this app's **Help → Using it alongside a game**: the Game Guides shortcut running and the Game Guides Switcher plugin installed.

1. Start the **Game Guides** shortcut first, then RetroArch. If Steam asks to quit an app, choose **Cancel**.
2. At the title screen, press **R4**. The guide comes up, and in Gaming Mode the game is paused, so your buttons only reach the guide. Press **R4** again: the game carries on from the same screen, with sound and buttons working.
3. Never use the Steam menu's **Exit Game** to switch: it closes RetroArch and can lose unsaved progress.
4. This is an action game: bring the guide up only when Link is standing somewhere safe, on the pause screen (**Start**) or in a text box. Never mid-fight, mid-jump or while the game is saving. In Desktop Mode, press **Start** to pause first, because nothing may freeze the game there.
5. Before putting the Deck to sleep, save from the pause screen, wait about 10 seconds, then sleep.
6. If the game ever comes back frozen or silent, press **R3** and load your last save.

Done when: you've pressed R4 to bring the guide up in the game and again to go back, and the game carried on where it was.
:::

::::step{#00-setup-new-file kind=prep priority=required est=3m learn="hb:02-basics#difficulty"}
### Start a new file
1. On the file screen, pick an empty file and enter a name. The game saves the new file at once and returns you to the file list.
2. The game has no difficulty option, so there's nothing else to set. Optional: highlight the file and press **R** to set message speed and brightness, then confirm with **A**.
3. Select the file with **A** to start. The guide's route begins in the next phase.

:::variant{when="mod:reborn"}
Set the hardest level, **Wind**, before you start:

1. Highlight the new file and press **R** to open its options.
2. Under message speed and brightness sits a row of four element icons: **Earth** (as shipped), **Fire**, **Water**, **Wind**, left to right. The current one blinks.
3. Press **L** until the fourth icon, Wind, blinks. Each press moves one step and wraps round.
4. Press **A**, then confirm the save.

Wind means four times the damage taken, a quarter of the damage dealt, and no hearts or fairies from enemies, grass or pots. It's stored in the file itself and you can change it here at any time; the guide assumes Wind all game. If the file screen's cursor or language ever jumps back to its default after a reset, that's a harmless quirk of this level: your file and its difficulty are untouched. See [Difficulty levels](hb:03-reborn-changes#difficulty-levels).
:::

:::variant{when="mod:definitive-edition"}
Set the hardest difficulty, **Hero**, before you start:

1. Highlight the new file and press **R** to open its options screen.
2. Set **Difficulty** to **Hero**, then confirm with **A** and save.

Hero means three times the damage taken, the sword hitting two points weaker (other items keep their damage) and no ordinary heart drops. A Game Over would refill your hearts, but this guide never continues from one: reset and load your save instead. You can change difficulty here at any time; the guide assumes Hero all game. See [Difficulty and the Hero setting](hb:04-definitive-edition-changes#difficulty-and-the-hero-setting).
:::

Done when: the new file has started and Link is in his house.
::::
