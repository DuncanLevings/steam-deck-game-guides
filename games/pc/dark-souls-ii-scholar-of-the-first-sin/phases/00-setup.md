---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Install a clean copy, set the controls and learn how saving works."
est: 45m
---

Install a clean copy, set the controls and learn how saving works. You only do this once.

:::step{#00-setup-install kind=prep priority=required est=10m verify="Valve rates the game Verified, but it wasn't tested on this Deck. To be confirmed while playing"}
### Install a clean copy from Steam
1. On the Deck, open **DARK SOULS II: Scholar of the First Sin** in your Steam library and press **Install**. The three extra areas come with it.
2. If Steam offers to copy the game from another computer, choose the normal download instead. The copy on your PC has mods in it, and they change the game this guide describes.
3. Don't copy the PC's game folder or its save either.
4. Press the gear icon, then **Properties** → **General**. **Launch Options** should be empty.
5. In **Properties** → **Language**, pick the language you want.

Done when: the game shows **Play** and its launch options are empty.
:::

:::step{#00-setup-picture kind=prep priority=required est=8m verify="How this game starts and looks on this Deck wasn't tested. To be confirmed while playing"}
### Start it and check the picture
1. In the Deck's quick menu (the **...** button), open the performance page. Set the refresh rate to **60 Hz**, with no lower frame limit. The game may run in slow motion below 60.
2. Start the game and wait for the title screen.
3. Expect thin black bars at the top and bottom. The game is made for a slightly wider screen.
4. Leave the picture settings as they are. If you ever lower them, keep shadows at **Low** or higher. With shadows off, fire effects can halve the frame rate.

**Black screen with sound:** in Desktop Mode, start the game, set its resolution to 1280 × 800, then go back to Gaming Mode.

**Opening film freezes or won't play:** in Desktop Mode, get **ProtonUp-Qt** from the Discover store and use it to add **GE-Proton**. Restart Steam, then pick it in the game's **Properties** → **Compatibility**.

Done when: you see the title screen and hear its sound.
:::

:::step{#00-setup-controls kind=prep priority=required est=7m learn="hb:01-basics#controls" verify="The button layout comes from written lists and wasn't tested on this Deck. To be confirmed while playing"}
### Set the controls
This guide says LB, RB, LT and RT. On the Deck those are **L1, R1, L2 and R2**.

1. Start a new character and play until you can move. Press **Start**, then **System** → **Game Options**.
2. Check **Jump controls**. This guide assumes you jump by **clicking the left stick while running**. You can move the jump to **B** if that feels better.
3. Turn **Subtitles** on.
4. Leave the **R4** back button free. It brings up this guide.

If the sticks feel as if they only move in eight directions, that is the game itself, not a fault.

Done when: both sticks and A do what you expect, and you know where **Game Options** is.
:::

:::step{#00-setup-saving kind=prep priority=required est=5m learn="hb:01-basics#saving"}
### Learn how saving works
1. Each character has **one save**, and the game writes it by itself all the time. You can't go back to an earlier moment.
2. Deaths, spent souls and people you hurt are kept. When a choice can't be undone, this guide says so before you make it.
3. To stop playing, press **Start**, then **System** → **Quit Game**. Wait for the title screen before you close the game.
4. Never use the Steam menu's **Exit Game** in the middle of play.
5. The save stays on this Deck. Steam doesn't keep a copy online for this game, so don't delete the game's data.

Done when: you've used **Quit Game** once and carried on from the title screen.
:::

:::step{#00-setup-online kind=prep priority=required est=5m verify="One guide says achievements earned while Steam is offline are lost for good. Many players say Steam adds them later. Not settled for this game. To be confirmed while playing"}
### Decide how to play offline
The whole game works offline, and this route never needs another player.

1. The safe way is to have the Deck online whenever an achievement is due. Steps that earn one show it.
2. Start the game once while online before you take the Deck anywhere.
3. If you do earn one while offline, reconnect, then check the game's achievement list in Steam.
4. While you're connected, other players may invade your game. Offline, only computer-controlled ones do.

Done when: you've started the game once with the Deck online.
:::

:::step{#00-setup-app-switching kind=prep priority=required est=7m verify="R4 switching wasn't tested with this game. To be confirmed while playing"}
### Bring this guide up with R4
**R4** (the upper right back button) shows this guide over the game, and **R4** again goes back. This needs the Deck setup from this app's **Help → Using it alongside a game**.

1. Start the **Game Guides** shortcut first, then the game. If Steam asks to quit an app, choose **Cancel**.
2. Press **R4** to bring the guide up, and **R4** again to return. In Gaming Mode the plugin pauses the game. In Desktop Mode nothing does.
3. The game's own menu never pauses it. Until you trust the switch, read at a bonfire with nothing chasing you.

Done when: you've gone to the guide and back, and the game carried on.
:::

:::step{#00-setup-sleep kind=prep priority=required est=3m verify="Nobody was found reporting how this game wakes from sleep on a Deck. To be confirmed while playing"}
### Put the Deck to sleep safely
1. Before the Deck sleeps, choose **Quit Game** and wait for the title screen. Your progress is then safe whatever happens.
2. Press the power button.
3. After waking, check that the buttons work before you load your character. If they don't, close the game and start it again.

Done when: you've slept and woken the Deck once at the title screen.
:::

::::step{#00-setup-lighting kind=prep priority=optional est=15m when="mod:lighting-engine" grants="New lighting, shadows and fog" ifSkipped="The game looks as it was made and runs faster" verify="One older report gives 30 to 35 frames a second in the first town on a Deck. It wasn't tested on this one. To be confirmed while playing"}
### Optional: Install DS2 Lighting Engine
Play an hour without it first. It is heavy for the Deck. If the game slows down with it, remove it.

1. In Desktop Mode, download the main file (**not** the PathTracing one) from the [mod page](https://www.nexusmods.com/darksouls2/mods/1146) and unzip it.
2. In Steam choose **Manage** → **Browse local files** and open the **Game** folder. Copy the mod's files into it and let them replace the old ones.
3. The mod comes with ready settings files for the Deck. Use one of them, renamed **ds2le_user_settings.ini**.
4. In **Properties** → **General** → **Launch Options**, put: `WINEDLLOVERRIDES="dxgi=n,b" %command%`
5. In the game set the picture quality to **High** and anti-aliasing off. Give a back button other than R4 the **F1** key. It opens the mod's menu.

:::variant{when="mod:fps-unlock"}
With DS2 FPS Unlock as well, use this launch option instead: `WINEDLLOVERRIDES="dxgi,xinput1_3=n,b" %command%`. If the screen stays black, turn the Steam overlay off for the game.
:::

:::variant{when="mod:hd-icons"}
This mod already loads the icon files. If you installed the separate loader for them, delete the loader's files **before** you add this. With both, the screen stays black.
:::

**Black screen:** rename **dxgi.dll** to **d3d11.dll** and write `d3d11` in place of `dxgi` in the launch options.

**To remove it:** delete **dxgi.dll** and the mod's folders, empty the launch options, then use **Properties** → **Installed Files** → **Verify integrity**. The mod replaces some of the game's own files, and this brings them back.

Play offline while any mod is installed.

Done when: the game starts, and it holds a speed you're happy with.
::::

::::step{#00-setup-icons kind=prep priority=optional est=10m when="mod:hd-icons" grants="Sharper item icons on the small screen" ifSkipped="The original icons, which are readable but softer" verify="These files weren't tested on this Deck, and the loader's launch option is a guess. To be confirmed while playing"}
### Optional: Install DS3 HD Icons Expanded
The icons need something that loads them. Use **one** loader, never two.

1. In Desktop Mode, download the icons from the [mod page](https://www.nexusmods.com/darksouls2/mods/1174) and unzip them.
2. In Steam choose **Manage** → **Browse local files** and open the **Game** folder.
3. Put the icon files in a folder there named **tex_override**, laid out as the mod page shows.
4. Set up the loader as below, then start the game and open your inventory.

:::variant{when="mod:lighting-engine"}
**Loader:** DS2 Lighting Engine does this job. Install it and nothing else. Never add the separate **DS Texoverride** file: with both, the screen stays black.
:::

:::variant{when="!mod:lighting-engine"}
**Loader:** download the small optional file **DS Texoverride 0.2** from [its page](https://www.nexusmods.com/darksouls2/mods/1146?tab=files), and take only that file. Copy it into **Game**. If the icons don't change, look at which **.dll** file it added and name it in the launch options, without the ending. For **dxgi.dll** that is `WINEDLLOVERRIDES="dxgi=n,b" %command%`
:::

Play offline while any mod is installed.

Done when: the game starts and the icons look sharper.
::::

::::step{#00-setup-fps kind=prep priority=optional est=10m when="mod:fps-unlock" grants="The picture fills the whole Deck screen" ifSkipped="Thin black bars stay at the top and bottom" verify="This mod is new and wasn't tested on this Deck. To be confirmed while playing"}
### Optional: Fill the screen with DS2 FPS Unlock
Use this mod **only** to remove the black bars. Leave the frame rate at 60.

1. In Desktop Mode, download the Scholar version from the [mod page](https://www.nexusmods.com/darksouls2/mods/1740) and unzip it.
2. In Steam choose **Manage** → **Browse local files**, open the **Game** folder and copy the files in, next to the game's **.exe**.
3. Open the mod's settings file. Turn **FixAspect** on and set **FPSUnlock=false**.
4. In **Properties** → **General** → **Launch Options**, put: `WINEDLLOVERRIDES="xinput1_3=n,b" %command%`
5. Start the game and check that the buttons still work.

:::variant{when="mod:lighting-engine"}
With DS2 Lighting Engine as well, use this launch option instead: `WINEDLLOVERRIDES="dxgi,xinput1_3=n,b" %command%`
:::

**To remove it:** delete the files you added and take its name out of the launch options.

Play offline while any mod is installed.

Done when: the bars are gone and the controls work.
::::
