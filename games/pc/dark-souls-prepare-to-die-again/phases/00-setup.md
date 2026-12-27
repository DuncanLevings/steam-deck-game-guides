---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Build the modded copy, move it to the Deck and test that it starts."
est: 60m
---

This version replaces the original game's files, so it gets a folder of its own. You build that folder on your Windows PC, then move it to the Deck. Nobody has reported this setup on a Steam Deck, so some steps are marked as untested: **run the launch test before you put hours in**.

:::step{#00-setup-copy-folder kind=prep priority=required est=5m}
### Copy the original game folder on your PC
Your normal game stays as it is. All the work happens in a copy.

1. In Steam on the PC, open **DARK SOULS: Prepare To Die Edition** → **Properties** and set the language to **English**. In other languages many items lose their names.
2. Install the game and let it update.
3. Choose **Manage** → **Browse local files**. Go up one folder.
4. Copy the whole **Dark Souls Prepare to Die Edition** folder somewhere outside Steam, such as **C:\Games\PTDA**.

The copy must come from an untouched game. If another big mod is already in it, reinstall the game first.

Done when: you have a second, unchanged copy of the game folder outside Steam.
:::

:::step{#00-setup-dsfix-files kind=prep priority=recommended est=4m when="mod:dsfix" verify="DSfix with this version wasn't tested on a Deck. To be confirmed while playing"}
### Add DSfix to the copy
Do this **before** you unpack the game in the next step.

1. Download the file from the [DSfix page](https://www.nexusmods.com/darksouls/mods/19) and unzip it.
2. Copy everything in the zip into the copy's **DATA** folder, next to **DARKSOULS.exe**.
3. Open **DSfix.ini** there and set: `renderWidth 1280`, `renderHeight 720`, `aaQuality 0`, `ssaoStrength 0`, `unlockFPS 0`.

Done when: **DSfix.ini** in **DATA** has those five values.
:::

:::step{#00-setup-build kind=prep priority=required est=10m}
### Unpack the copy and add the new version
1. Download three things: the [unpacker](https://www.nexusmods.com/darksouls/mods/1304), and version **9.4** plus the **9.4.2 hotfix** from the [Prepare to Die Again page](https://www.nexusmods.com/darksouls/mods/1372). Skip any you already have.
2. Put the unpacker in the copy's **DATA** folder and run it there. It needs 10 GB free. If it warns that the folder isn't in the usual place, check the path is your copy and go on.
3. Wait until it says it has finished.
4. Unpack version 9.4. It's a **.rar** file: if Windows can't open it, use 7-Zip. Open its **DATA** folder and copy everything **inside** it into the copy's **DATA** folder. Replace all files.
5. Do the same with the **DATA** folder of the 9.4.2 hotfix. It must go in **second**.

If step 4 doesn't ask to replace anything, you're in the wrong folder.

Done when: both sets of files are in the copy's **DATA** folder, the hotfix last.
:::

:::step{#00-setup-to-deck kind=prep priority=required est=8m verify="No report of moving this finished folder from Windows to a Deck was found. To be confirmed while playing"}
### Move it to the Deck and add it to Steam
1. Copy the finished folder to the Deck, for example to **/home/deck/Games/PTDA**. A USB drive or a card works.
2. In Desktop Mode, open Steam and choose **Add a Game** → **Add a Non-Steam Game** → **Browse**. Pick **DARKSOULS.exe** in the folder's **DATA** folder.
3. Open the new entry's **Properties** and name it **Prepare to Die Again**, so you never start the wrong one.
4. Under **Compatibility**, force **Proton 9.0-4** or the nearest 9.0 version.

Never lay these files over another big mod, and never use one folder for two versions.

Done when: **Prepare to Die Again** has its own entry in your library.
:::

::::step{#00-setup-launch-options kind=prep priority=required est=2m verify="These options come from how Proton works and weren't tested with this version. To be confirmed while playing"}
### Set the launch options
This version comes with an extra file that must load with the game. Open the entry's **Properties** and paste this line into **Launch Options**.

:::variant{when="!mod:dsfix"}
`WINEDLLOVERRIDES="d3d9=n,b" %command%`
:::

:::variant{when="mod:dsfix"}
`WINEDLLOVERRIDES="dinput8=n,b;d3d9=n,b" %command%`
:::

Done when: the line is saved in **Launch Options**.
::::

::::step{#00-setup-launch-test kind=prep priority=required est=6m verify="The first launch on this Deck wasn't tested. To be confirmed while playing"}
### Test it before you play
1. In Steam, choose **Go Offline**. Stay offline whenever you play this version.
2. Start **Prepare to Die Again**. The title screen should look different from the original's.
3. Choose **New Game** and look at the list of gifts. **White Seance Ring** and **Red-Blossom Ring** must be in it, and **Master Key** must not.
4. Make any character and start. Within a few seconds, the bag should hold a **Contract of Caitha**. **Don't use it.** Quit to the title screen.

:::plan
**If something is wrong**
1. **It won't start:** make a text file called **steam_appid.txt** in **DATA** with only `211420` in it, then try again.
2. **It still won't start:** make a new, untouched copy and build it again. Check that the unpacker finished.
3. **New title screen, old gifts:** the unpacking or one of the two copies failed. Build it again.
4. **Items called ?GoodsName?:** the game isn't in English.
5. **Last resort:** put the finished folder inside Steam's own game folder under the original's name, after moving the original out. Copy your old save folder somewhere safe first, because the two then share one save file.
:::

Done when: you've seen the new gifts and the contract in the bag. You can delete this test character.
::::

::::step{#00-setup-dsfix-start kind=prep priority=recommended est=4m when="mod:dsfix" verify="DSfix works for many Linux players and fails for some. Nobody has reported it with this version on a Deck. To be confirmed while playing"}
### Check that DSfix works
1. In the game's options, turn **anti-aliasing off**. Quit and start again.
2. The picture should be sharper than the plain game's.

:::plan
**If it won't start or the picture flickers**
1. Use Protontricks to install `d3dx9` and `d3dcompiler_42` for this entry.
2. If that fails, delete **DINPUT8.dll** from **DATA** and use `WINEDLLOVERRIDES="d3d9=n,b" %command%` as the launch option. You lose only the sharper picture.
:::

Done when: the game starts with a sharp picture, or you've taken DSfix out.
::::

::::step{#00-setup-textures kind=prep priority=recommended est=6m when="mod:dsfix" verify="This version has menu pictures of its own, so some of these files may do nothing. To be confirmed while playing"}
### Add your picture files
Each optional picture mod you switch on in this app adds its link here. With none switched on, tick this step off.

:::variant{when="mod:hd-fonts"}
**Sharper text:** the [High-Res UI and Subtitle Fonts page](https://www.nexusmods.com/darksouls/mods/21).
:::

:::variant{when="mod:health-bars"}
**Clearer enemy health:** the [Highly Visible Health Bars page](https://www.nexusmods.com/darksouls/mods/40). It may have no effect here.
:::

:::variant{when="mod:deck-prompts"}
**Matching buttons:** the [Steam Deck button prompts page](https://www.nexusmods.com/darksouls/mods/1930). It may have no effect here.
:::

1. In **DSfix.ini**, set `enableTextureOverride 1`.
2. Unzip each download and copy its picture files into **DATA** → **dsfix** → **tex_override**.
3. Start the game after each one. If something looks wrong, take the last one out again.

Done when: the game starts with the files you added.
::::

:::step{#00-setup-controls kind=prep priority=required est=4m learn="hb:01-basics#controls" verify="How the picture fits this Deck's screen wasn't tested. To be confirmed while playing"}
### Check the picture and the controls
1. In the options, set the resolution to **1280 × 720**. Thin black bars at the top and bottom are normal.
2. Leave the frame rate alone. The game runs at 30.
3. Check that the left stick moves the menu and **A** confirms.
4. Learn these now: **RB** light attack, **RT** heavy attack, **LB** block, **LT** parry or shield bash, **B** roll, hold **B** to run, **X** use an item, **Y** hold your weapon in both hands.
5. Press the **right stick** to lock on to an enemy. Press it again to let go.

Done when: the menus work and you know which button blocks.
:::

:::step{#00-setup-autosave kind=info priority=required est=2m learn="hb:01-basics#dying-and-saving"}
### Learn how saving works
1. The game saves by itself, all the time, into one file. There is no save menu and no way back.
2. When you die, you drop your souls and humanity where you fell. Reach the spot to pick them up. Die on the way and they're gone.
3. People you kill or anger stay that way until your next playthrough. This guide warns you first.
4. To stop, open the menu, choose **Quit Game** and wait for the title screen.

Done when: you know how to quit safely.
:::

:::step{#00-setup-save-copy kind=prep priority=recommended est=3m ifSkipped="A damaged save file would cost you the whole playthrough" verify="Where this entry keeps its saves on a Deck wasn't tested. To be confirmed while playing"}
### Learn where the save folder is
Steam doesn't back up a game you added yourself. A copy guards against one thing only: a damaged file.

1. Quit the game completely.
2. In Desktop Mode, open **/home/deck/.steam/steam/steamapps/compatdata**. This game's folder has a long number and today's date.
3. Inside it, follow **pfx/drive_c/users/steamuser/Documents/NBGI**. Copy the **DarkSouls** folder to a card or your PC.
4. Do this again every week or so.

Never put a copy back to undo a death or a choice. The guide never asks for it.

Done when: you have one copy of the **DarkSouls** folder outside the Deck's game files.
:::

:::step{#00-setup-app-switching kind=prep priority=required est=4m verify="R4 switching and sleep weren't tested with this version. To be confirmed while playing"}
### Bring this guide up with R4
**R4**, the upper right back button, shows this guide over the game. It needs the Deck setup from this app's **Help → Using it alongside a game**.

1. Start the **Game Guides** shortcut first, then the game. If Steam asks to quit an app, choose **Cancel**.
2. Press **R4** to bring the guide up, and **R4** again to return.
3. The game's own menu never pauses it. Read at a bonfire with nothing chasing you.
4. Never use **Exit Game** in the Steam menu to switch. It closes the game.
5. Choose **Quit Game** in the game's menu before the Deck sleeps. If the game comes back frozen or silent, close it and start it again.

Done when: you've gone to the guide and back, and the game carried on.
:::
