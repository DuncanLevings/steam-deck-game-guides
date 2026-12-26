---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Get the game running well on the Deck and make a new character."
est: 45m
---

Set the game up once on the Deck, check that it runs, then make the character you'll use for all three playthroughs.

:::step{#00-setup-proton kind=prep priority=required est=10m verify="Players report Proton 9.0-4 working on the Deck. It wasn't tested on this one. To be confirmed while playing"}
### Install the game and pick a Proton version
1. Install **DARK SOULS: Prepare To Die Edition** from your Steam library.
2. Open its page, press the gear icon, then **Properties** → **Compatibility**.
3. Turn on **Force the use of a specific Steam Play compatibility tool** and choose **Proton 9.0-4**, or the nearest 9.0 version listed.
4. Start the game and wait for the title screen.

If the screen stays black, choose another Proton version and try again.

Done when: the game reaches its title screen.
:::

:::step{#00-setup-picture kind=prep priority=required est=5m verify="How the picture fits the Deck's screen wasn't tested. To be confirmed while playing"}
### Check the picture and the controls
1. From the title screen open the options and set the resolution to **1280 × 720**.
2. Expect thin black bars at the top and bottom. The game is made for a slightly wider screen.
3. Check that the left stick and A work in the menus.
4. Leave the frame rate alone. The game is built for 30 frames a second.

Done when: you can move through the options with the sticks and buttons.
:::

::::step{#00-setup-dsfix kind=prep priority=recommended est=15m when="mod:dsfix" verify="DSfix starts for many Linux players but fails for some, and wasn't tested on this Deck. To be confirmed while playing"}
### Install DSfix
1. In the game's own options turn **anti-aliasing off**, then quit the game.
2. In Desktop Mode, download the file from the [mod page](https://www.nexusmods.com/darksouls/mods/19) and unzip it.
3. In Steam choose **Manage** → **Browse local files** for the game and open the **DATA** folder. Copy everything from the zip into it, next to **DARKSOULS.exe**.
4. Open **DSfix.ini** in that folder and set: `renderWidth 1280`, `renderHeight 720`, `aaQuality 0`, `ssaoStrength 0`, `unlockFPS 0`.
5. In Steam open **Properties** → **General** and put this in **Launch Options**: `WINEDLLOVERRIDES="dinput8=n,b" %command%`
6. Start the game.

**If it won't start:** check that the two effects above are 0. Next, use Protontricks to install `d3dx9` and `d3dcompiler_42` for the game. If that fails too, delete **DINPUT8.dll** from **DATA** and play without it.

:::variant{when="mod:fps-unlock"}
With DS1 FPS Unlock as well, use this launch option instead: `WINEDLLOVERRIDES="dinput8=n,b;xinput1_3=n,b" %command%`. Keep `unlockFPS 0`.
:::

Done when: the game starts and looks sharper than before.
::::

::::step{#00-setup-textures kind=prep priority=recommended est=10m when="mod:dsfix" verify="These picture files weren't tested on this Deck. To be confirmed while playing"}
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

:::step{#00-setup-fps kind=prep priority=optional est=10m when="mod:fps-unlock" grants="Smoother motion at up to 60 frames a second" ifSkipped="The game runs at 30, as it was made to" verify="This mod is new and wasn't tested on this Deck. To be confirmed while playing"}
### Optional: Install DS1 FPS Unlock
1. Play the first area at 30 first. Come back here only if it runs well.
2. In Desktop Mode, download the Prepare to Die version from the [project page](https://github.com/zofrea1/DS1-FPS-Unlock-PTDE-Remastered/releases).
3. Copy its files into **DATA**, next to **DARKSOULS.exe**.
4. If it is your only mod, set this launch option: `WINEDLLOVERRIDES="xinput1_3=n,b" %command%`
5. In the Deck's performance menu, set the frame limit to the highest number the game holds steadily.

Don't slide down ladders if a landing ever goes wrong. Climb instead.

Done when: the game runs above 30 and you can climb a ladder without falling through the floor.
:::

:::step{#00-setup-saves kind=prep priority=required est=5m}
### Protect the saves you have
1. From the title screen, look at the character list. Steam may bring back characters from years ago.
2. Leave them alone. This guide uses a new character.
3. In Desktop Mode, copy the save folder somewhere safe, in case a file is ever damaged. It is in the game's **compatdata/211420** folder, under **Documents/NBGI/DarkSouls**.

A copy is only insurance against a broken file. This route never goes back to an older save to undo a mistake.

Done when: the save folder has a copy.
:::

:::step{#00-setup-app-switching kind=prep priority=required est=5m verify="R4 switching and sleep weren't tested with this game. To be confirmed while playing"}
### Bring this guide up with R4
**R4** (the upper right back button) shows this guide over the game, and **R4** again goes back. This needs the Deck setup from this app's **Help → Using it alongside a game**.

1. Start the **Game Guides** shortcut first, then Dark Souls. If Steam asks to quit an app, choose **Cancel**.
2. Press **R4** to bring the guide up, and **R4** again to return. In Gaming Mode the plugin pauses the game. In Desktop Mode nothing does.
3. The game's own menu never pauses it. Read at a bonfire with nothing chasing you.
4. Never use the Steam menu's **Exit Game** to switch: it closes the game.
5. Before the Deck sleeps, choose **Quit Game** in the game's menu and wait for the title screen. If the game comes back frozen or silent, close it and start it again.

Done when: you've gone to the guide and back, and the game carried on.
:::

:::step{#00-setup-character kind=prep priority=required est=5m learn="hb:03-stats#starting-classes-and-gifts" missable="Your gift is chosen once. The Master Key opens shortcuts this route uses."}
### Create your character
1. Choose **New Game**.
2. Pick the class your build names in the **Build** tab. With no build, take **Knight**: it starts with the most health and good armour.
3. For the **Gift**, choose the **Master Key**. A Thief has one already and can take any gift.
4. Looks, body and name change nothing.

This one character plays all three playthroughs.

Done when: the opening film ends and you stand in a cell.
:::
