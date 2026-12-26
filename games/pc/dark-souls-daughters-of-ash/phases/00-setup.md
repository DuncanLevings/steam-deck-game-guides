---
id: 00-setup
title: "Setup"
spoilerTitle: "Part 0"
summary: "Install the mod on a separate copy, set up the Deck and learn the save rules."
est: 45m
---

This version of the game replaces the original's files, so it gets a folder of its own. Nobody has reported this exact setup on a Steam Deck, so some of these steps are marked as untested.

:::step{#00-setup-dsfix-files kind=prep priority=recommended est=5m when="mod:dsfix" verify="DSfix with this version wasn't tested on a Deck. To be confirmed while playing"}
### Add DSfix before you install
Do this on your PC, after you've copied the original folder and **before** you run the unpacker.

1. Download the file from the [DSfix page](https://www.nexusmods.com/darksouls/mods/19) and unzip it.
2. Copy everything from the zip into the game's **DATA** folder, next to **DARKSOULS.exe**.
3. Open **DSfix.ini** there and set: `renderWidth 1280`, `renderHeight 720`, `aaQuality 0`, `ssaoStrength 0`, `unlockFPS 0`.

Done when: **DSfix.ini** in **DATA** has those five values.
:::

:::step{#00-setup-build-folder kind=prep priority=required est=15m verify="No report of this installer on Windows 11 with a later copy to a Deck was found, and one player said the game wouldn't start on Windows 11. To be confirmed while playing"}
### Install it on your Windows PC
Work on a fresh copy: most other changes to the game stop it from installing properly.

1. In Steam, set the game language to **English**. Two bosses have no name in other languages. Install **DARK SOULS: Prepare To Die Edition** and let it update.
2. Choose **Manage** → **Browse local files**. Copy the whole folder somewhere else and keep it as your **original** copy.
3. Download the [unpacker](https://www.nexusmods.com/darksouls/mods/1304) and the [Daughters of Ash installer](https://www.nexusmods.com/darksouls/mods/1524) yourself. The installer is 521 MB, and the site needs a login.
4. Put the unpacker in the game's **DATA** folder and run it. It needs 10 GB free. Wait until it says it has finished.
5. Unzip **all** of the installer. Its **data** folder must stay beside **InstallDSDoA.exe**.
6. Run the installer and point it at **DARKSOULS.exe** in **DATA**. Don't copy the data folder by hand.
7. If the page offers a patch with a higher number than the installer, unzip its **PTDE** folder into the game folder.

If it reports a missing **frpg_sm10.fev**, unzip everything again and run the unpacker first.

Done when: the installer reports that it's finished.
:::

:::step{#00-setup-copy-deck kind=prep priority=required est=10m verify="Copying the finished folder from Windows to a Deck is a plan with no report behind it. Running the installer on the Deck itself is untested too. To be confirmed while playing"}
### Copy the finished folder to the Deck
1. On the Deck, install the game from Steam, but don't start it.
2. In Desktop Mode, open **/home/deck/.steam/steam/steamapps/common**. Rename **Dark Souls Prepare to Die Edition** by adding **original** to its name, or move it to a card.
3. Copy the finished folder from your PC into the same place, with the exact old name.
4. In Steam, open the game's **Properties** → **Compatibility** and force **Proton 9.0-4**, or the nearest 9.0 version.

**If the copy won't start:** put the original folder back, then run both tools on the Deck instead. Add each one to Steam as a non-Steam game and force Proton for it. One player got the unpacker working that way. Nobody has reported on the installer.

Never use **Verify integrity of game files** on this copy. It puts the original files back and you must install again.

Done when: the finished folder sits where Steam expects the game.
:::

:::step{#00-setup-saves kind=prep priority=required est=5m missable="Do this before the first launch. Afterwards your old characters may already have been touched."}
### Copy your old save folder once
Characters from the original game may show up in this version, because both seem to use the same save file.

1. In Desktop Mode, open **steamapps/compatdata/211420/pfx/drive_c/users/steamuser/Documents/NBGI**. If the folder isn't there, you have no old saves on this Deck.
2. Copy the **DarkSouls** folder somewhere safe. On Windows it's **Documents\NBGI\DarkSouls**.
3. If old characters appear in the load menu, leave them alone. Never load one here.

This copy protects your characters from the original game. It isn't a way to undo a choice or a death, and this guide never goes back to it.

Done when: the old save folder has a copy, or you've checked there isn't one.
:::

:::step{#00-setup-first-launch kind=prep priority=required est=5m verify="The first launch on this Deck wasn't tested. To be confirmed while playing"}
### Start the game and check the install
1. In Steam, choose **Go Offline**. Stay offline whenever you play: the game's servers are gone, and strangers with the original game could break yours.
2. Start the game and choose **New Game**.
3. Look at the list of gifts. **Etched Ring** and **Sunlight Elixir** must be on it.
4. Go back to the title screen for now.

If those gifts are missing, the installer was pointed at the wrong folder. Later, if every door is already open or the first blacksmith won't speak, the install is broken: start again from a fresh copy.

Done when: you've seen both gifts in the list.
:::

::::step{#00-setup-dsfix-start kind=prep priority=recommended est=8m when="mod:dsfix" verify="DSfix starts for many Linux players but fails for some, and nobody has reported it with this version on a Deck. To be confirmed while playing"}
### Switch DSfix on
Check first that the game starts **without** this, in the step before.

1. In the game's options turn **anti-aliasing off**, then quit the game.
2. In Steam open **Properties** → **General** and put this in **Launch Options**: `WINEDLLOVERRIDES="dinput8=n,b" %command%`
3. Start the game.

**If it won't start:** use Protontricks to install `d3dx9` and `d3dcompiler_42` for the game. If that fails too, delete **DINPUT8.dll** from **DATA**, clear the launch option and play without it.

Done when: the game starts and looks sharper than before.
::::

::::step{#00-setup-textures kind=prep priority=recommended est=10m when="mod:dsfix" verify="These picture files weren't tested with this version. To be confirmed while playing"}
### Add your picture files
Each optional picture mod you switch on in this app adds its link here. With none switched on, tick this step off.

:::variant{when="mod:hd-fonts"}
**Sharper text:** download the files from the [High-Res UI and Subtitle Fonts page](https://www.nexusmods.com/darksouls/mods/21).
:::

:::variant{when="mod:health-bars"}
**Clearer enemy health:** download the file from the [Highly Visible Health Bars page](https://www.nexusmods.com/darksouls/mods/40).
:::

:::variant{when="mod:deck-prompts"}
**Matching buttons:** download the files from the [Steam Deck button prompts page](https://www.nexusmods.com/darksouls/mods/1930).
:::

1. In **DSfix.ini**, set `enableTextureOverride 1`.
2. In Desktop Mode, unzip each download and copy its picture files into **DATA** → **dsfix** → **tex_override**.
3. Start the game after each one, so you know which to remove if something goes wrong.

Done when: the game starts with everything you added showing.
::::

:::step{#00-setup-controls kind=prep priority=required est=4m learn="hb:01-basics#controls" verify="How the picture fits this Deck's screen wasn't tested. To be confirmed while playing"}
### Check the picture and the controls
1. In the options, set the resolution to **1280 × 720**. Thin black bars at the top and bottom are normal.
2. Leave the frame rate alone. The game runs at 30.
3. Check that the left stick moves the menu and **A** confirms.
4. Learn these now: **RB** light attack, **RT** heavy attack, **LB** block, **LT** parry or shield bash, **B** roll, hold **B** to run, **X** use an item, **Y** hold your weapon in both hands. Press the right stick to lock on.

Done when: the menus work and you know which button blocks.
:::

:::step{#00-setup-autosave kind=info priority=required est=2m learn="hb:01-basics#dying-and-saving"}
### Learn how saving works
1. The game saves by itself, all the time, into one file. There is no save menu and no way back.
2. When you die, you drop your souls and humanity where you fell. Reach the spot again to pick them up. Die on the way and they're gone.
3. People you kill or anger stay that way until your next playthrough. This guide warns you first.
4. To stop, open the menu, choose **Quit Game** and wait for the title screen. Do this before the Deck sleeps and before you close the game.

Done when: you know how to quit safely.
:::

:::step{#00-setup-app-switching kind=prep priority=required est=4m verify="R4 switching and sleep weren't tested with this game. To be confirmed while playing"}
### Bring this guide up with R4
**R4**, the upper right back button, shows this guide over the game. It needs the Deck setup from this app's **Help → Using it alongside a game**.

1. Start the **Game Guides** shortcut first, then the game. If Steam asks to quit an app, choose **Cancel**.
2. Press **R4** to bring the guide up, and **R4** again to return.
3. The game's own menu never pauses it. Read at a bonfire with nothing chasing you.
4. Never use **Exit Game** in the Steam menu to switch. It closes the game.
5. If the game comes back from sleep frozen or silent, close it and start it again.

Done when: you've gone to the guide and back, and the game carried on.
:::
