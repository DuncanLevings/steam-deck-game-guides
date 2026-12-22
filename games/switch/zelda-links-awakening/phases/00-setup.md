---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Install LAS Recomp on the Deck, give it your own 1.1.0 game files, lock away the cheat menus, learn the reset, and start a Hero Mode file."
est: 45m
---

Set the runtime up once so the only way back from a mistake is the game's own save. Everything here happens before the real file is created. Menu names are from LAS Recomp v0.6.4; a later build may move an item.

:::step{#00-setup-requirements kind=info priority=required est=3m}
### Check what you need before starting
The guide runs the game through **LAS Recomp**, a native Linux port that turns your own copy of the game into a program the Deck runs directly. It needs:

1. **Your own dump of the game with update 1.1.0 merged in**: the extracted `exefs` and `romfs` folders from your Switch. LAS Recomp doesn't explain how to make one. Never download the game files.
2. About **12 GB free** on the Deck's internal storage. LAS Recomp keeps the game files, saves, settings and shader caches in `/home/deck/.local/share/lasrecomp/`.
3. A way to copy a folder to the Deck: a USB stick, or your PC over the network.

The Deck meets the rest (AVX2 and FMA, Vulkan 1.3, 8 GB of memory); the project names it as supported. It is beta software: crashes are still possible, and in-game saves stay safe on disk through them.

Done when: you have the 1.1.0 dump on hand and at least 12 GB free.
:::

:::step{#00-setup-install kind=prep priority=required est=10m}
### Install LAS Recomp v0.6.4 as a Steam shortcut
Use this exact release. Newer builds come out often and may change behaviour this guide was written for; nightly builds are untested.

1. Switch to **Desktop Mode** (**Steam button** → **Power** → **Switch to Desktop**).
2. Open the **LAS Recomp releases** page (link in [Links](hb:01-links#game-and-setup)). Find **v0.6.4 "Beta 6.4"** and download `LAS.Recomp-v0.6.4-linux-x86_64.AppImage`. Move it into a folder that won't get cleaned up, for example `/home/deck/Applications/`.
3. Check the file is intact: open **Konsole**, run `sha256sum ~/Applications/LAS.Recomp-v0.6.4-linux-x86_64.AppImage` and compare the result with `d847c2cbcf173fb09604bebe150f2bfa1a14c967488144a81e6bf236e2fd2c8f`. If it differs, delete the file and download it again.
4. In the **Dolphin** file manager, right-click the AppImage → **Properties** → **Permissions** and tick **Is executable**.
5. Open **Steam** on the desktop → **Games** → **Add a Non-Steam Game to My Library** → **Browse**, set the file type to all files, pick the AppImage and add it.
6. In your Library, right-click the new entry → **Properties**. Rename it if you like (for example "Link's Awakening"). Leave **Launch Options** for the next step.

Done when: the AppImage's checksum matches and it shows in your Steam Library.
:::

:::step{#00-setup-update-check kind=prep priority=required est=2m}
### Set the launch options and turn the update check off
The start screen otherwise checks online for newer builds and offers to update, which would move you off the pinned release.

1. In the shortcut's **Properties**, set **Launch Options** to exactly:
   `APPIMAGE_EXTRACT_AND_RUN=1 LARECOMP_NO_UPDATE_CHECK=1 %command%`
2. The first part lets the AppImage start on SteamOS, which lacks a tool AppImages normally need. The second part skips the update check.
3. If the start screen ever offers a newer version anyway, decline it.

Done when: the launch options read as above.
:::

:::step{#00-setup-game-files kind=prep priority=required est=15m verify="LAS Recomp's documentation says first launch sets up the game files and recompiles locally, and that the start screen shows the version it found, but the exact screens and wording weren't captured. To be confirmed while playing"}
### Give LAS Recomp your 1.1.0 game files
1. Copy your dump to the Deck, for example to `/home/deck/Games/LinksAwakening-1.1.0/`, so that folder holds `exefs` and `romfs`.
2. Go back to **Gaming Mode** (the **Return to Gaming Mode** icon on the desktop) and start the shortcut from your Library.
3. On first launch, follow the setup on the start screen. When it asks for the game files, choose the folder from step 1.
4. LAS Recomp now recompiles the game's code on the Deck. This takes a while; let it finish and don't press anything that cancels it.
5. Check the version the start screen names. It must say **1.1.0**. If it says 1.0.0, your dump doesn't have the update merged: redo the dump with the update applied. Version 1.0.0 lacks a fix for a soft-lock on the beach at the start of the game.

Done when: the start screen shows version 1.1.0 and the game reaches its title screen.
:::

:::step{#00-setup-lockdown kind=prep priority=required est=8m}
### Leave the cheat and editor menus alone
LAS Recomp has its own menu with cheats, a save editor and a room warp, one button press away. This guide plays the game exactly as Nintendo made it, so none of them are ever used. You look through the menu once now, then never open those tabs again.

1. With the game running, press **View** and **Menu** together (the two small buttons either side of the screen) to open the LAS Recomp menu. **F1** on a keyboard does the same.
2. **Cheats**: check that **Infinite hearts**, **Infinite ammo** and the max-rupees cheat are all **off**. Close the tab.
3. **Save Editor** and **Warp**: don't change anything. The first rewrites your save, the second teleports Link. Never open them again.
4. **Randomizer**: leave everything off. It reshuffles where items are, and nothing in this guide would match.
5. **Gameplay**: **Walk speed** at its normal speed, **Mirror mode** off, **Hookshot anything** off, the option that disables **Guardian Acorns and Pieces of Power** off. Under **Difficulty**, **Damage taken** stays **Default** and **One-hit KO** stays **off**: Hero Mode, chosen on the file, is the hardest setting this guide uses.
6. Leave every other option (blur, faster text, 360-degree movement, button-prompt style) at its default.
7. **Controls**: don't change the mapping. Note which Deck button acts as the game's **A**, **B**, **X** and **Y**. This guide always uses the game's own button names, the ones its on-screen prompts show.
8. Look through every tab once more for anything that saves or loads a snapshot of the game, or rewinds it. LAS Recomp has none; if a later build adds one, never use it.

Done when: every tab has been checked, everything is at its default, and you know which Deck button is the game's A, B, X and Y.
:::

:::step{#00-setup-app-switching kind=prep priority=recommended est=4m verify="R4 switching and pausing were checked on the Deck with Disgaea 5 Complete on 2026-12-17, not yet with LAS Recomp. Whether it freezes and resumes cleanly many times in a row, and whether it survives the Deck sleeping and waking with it running, are unchecked. To be confirmed while playing"}
### Bring this guide up with R4
**R4** (the upper right back button) shows this guide over the game, and **R4** again goes back to it. This needs the Deck setup in this app's **Help → Using it alongside a game**: the Game Guides shortcut running and the Game Guides Switcher plugin installed.

1. Start the **Game Guides** shortcut first, then the LAS Recomp shortcut. If Steam asks to quit an app, choose **Cancel**.
2. In the game, press **R4**. The guide comes up, and in Gaming Mode the game is paused, so your buttons only reach the guide. Press **R4** again: the game carries on from the same moment, with sound and buttons working. Desktop Mode doesn't pause it, so there press **Plus** first: the pause menu stops the action.
3. Never use the Steam menu's **Exit Game** to switch: it closes the game.
4. If R4 does nothing in the game, check it's free: in the LAS Recomp shortcut, press the **Steam button** → **Controller Settings** and make sure **R4** isn't bound to anything. LAS Recomp itself never uses the back buttons.
5. This game runs in real time. Bring the guide up while Link stands still somewhere safe: never in a fight, on a moving platform, or while the game is saving.
6. In the LAS Recomp menu's **General** tab, leave **Pause on focus lost** and **Allow background inputs** off.
7. Before putting the Deck to sleep, save in the game (**Plus** → **R** to the **System** page → **Save**). If the game comes back frozen or silent, open the LAS Recomp menu → **Reset Game** and load your file. If even that menu won't open, close the game from the Steam menu: your last in-game save is already safe on disk.

Done when: you've pressed R4 to bring the guide up in the game and again to go back, and the game carried on where it was.
:::

:::step{#00-setup-reset-and-exit kind=prep priority=required est=5m learn="hb:02-basics#saving-loading-and-the-reset"}
### Learn the save, the reset and the clean exit
Practise on a spare file now; the real file comes at the end of this phase.

1. On the file screen, start a new file in the **last** slot. Any name and either mode will do: it's thrown away later.
2. Once you can move Link, **save**: press **Plus** to open the pause menu, press **R** to reach the **System** page and choose **Save**. Many pickups also save on their own.
3. Walk a few steps, then **reset**: **Plus** → **System** → **Load**. The game goes back to your last save. This is the reset the whole guide uses: after any death, or any fight that goes wrong.
4. The fallback reset: LAS Recomp menu (**View** + **Menu**) → **Reset Game**. The game restarts from the beginning; load your file from the file screen. Anything since the last save is lost, which is the point.
5. **After a Game Over, never pick an option that saves.** Choose the one that carries on without saving, then reset as in step 3.
6. The **clean exit**: save in the game first, then LAS Recomp menu → **Quit** → **Quit**. LAS Recomp writes the save to disk the moment the game saves, so nothing else is needed. Never close it with the Steam menu's **Exit Game** while it's running normally.

Done when: you've saved, reset with Load, and quit once through the LAS Recomp menu.
:::

:::step{#00-setup-death-count-check kind=info priority=recommended est=5m learn="hb:04-health-and-hero-mode#the-no-death-ending" verify="The remake's exact Game Over options, and whether a death you reload without saving still adds to the file's death count, aren't in any source. To be confirmed while playing"}
### Check how a death is counted, on the spare file
The game rewards a run with no deaths with an extra scene after the credits. A number by a grave icon on each file counts deaths. This check finds out, before the real file exists, whether a death you never save is still counted.

1. Load the spare file. Note the number by the **grave icon** on the file screen first (it should be 0).
2. Let Link die: walk south-west from the village to the beach and let the enemies there hit him until his hearts run out.
3. Write down the **Game Over** options in order. Pick the one that carries on **without** saving.
4. Reset: **Plus** → **System** → **Load**, or LAS Recomp menu → **Reset Game**.
5. Back on the file screen, check the grave-icon number again.
6. If it's still 0, an unsaved death doesn't count, and the reset in [the last step](step:00-setup-reset-and-exit) fully protects the no-death ending. If it rose, every death costs that scene even when you reload, so play carefully and treat the reset as damage control only.
7. Delete the spare file from the file screen if the game offers that; otherwise leave it and never play it again.

Done when: you know whether an unsaved death changes the grave-icon number.
:::

:::step{#00-setup-hero-mode-file kind=prep priority=required est=3m learn="hb:02-basics#hero-mode,hb:04-health-and-hero-mode#what-heals-in-hero-mode"}
### Start your real file on Hero Mode
Hero Mode is the game's hardest setting: enemies deal double damage, no recovery hearts appear from grass, pots or enemies, and mini-bosses leave no fairy. It is chosen once, when the file is made, and can't be changed later.

1. On the file screen, pick the **first** empty slot and enter your name.
2. When the game asks, choose **Hero Mode**.
3. Check the file shows the **monster icon**. Once you're playing, the same icon sits in the bottom-left corner of the screen.
4. LAS Recomp's own **Damage taken** setting stays **Default** (checked in [the lockdown](step:00-setup-lockdown)).

Done when: the file in the first slot shows the monster icon.
:::
