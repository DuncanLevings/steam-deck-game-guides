---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Install the overhaul on a clean copy, test it and learn how saving works."
est: 45m
---

Install the overhaul on a clean copy, test it and learn how saving works. Do the steps in this order, because each one builds on the last. You only do this once.

:::step{#00-setup-install kind=prep priority=required est=8m verify="Valve rates the game Verified, but it wasn't tested on this Deck. To be confirmed while playing"}
### Install a clean copy and start it once
1. On the Deck, open **DARK SOULS II: Scholar of the First Sin** in your Steam library and press **Install**. The three extra areas come with it.
2. If Steam offers to copy the game from another computer, choose the normal download instead. A copy with mods in it won't do.
3. In the Deck's quick menu (the **...** button), open the performance page and set the refresh rate to **60 Hz**.
4. Start the game with no mods yet and wait for the title screen. Thin black bars at the top and bottom are normal.
5. Close the game from its title screen.

**Black screen with sound:** in Desktop Mode, start the game, set its resolution to 1280 × 800, then go back to Gaming Mode.

**Opening film freezes, or it won't start:** open the game's **Properties** → **Compatibility** and pick **Proton Experimental**.

Done when: the game without mods reaches its title screen.
:::

:::step{#00-setup-overhaul kind=prep priority=required est=8m learn="hb:16-differences#known-bugs"}
### Add Bearer of the Curse Edition
You need the main file **1.5.1** (about 760 MB) from the [download page](https://www.nexusmods.com/darksouls2/mods/1328?tab=files), and an account on that site.

1. In Desktop Mode, download the main file and unzip it into its own folder.
2. In Steam choose **Manage** → **Browse local files** and open the **Game** folder. It holds the game's **.exe**.
3. Copy **dinput8.dll**, **modengine.ini** and the folder **BoTC_Edition** into **Game**, right beside the **.exe**.
4. Leave the page's other optional files out. This guide describes the main file on its own.

Done when: **Game** holds all three parts.
:::

:::step{#00-setup-offline kind=prep priority=required est=2m}
### Check that the overhaul keeps you offline
Playing online with changed files can get your account banned from this game's servers. The overhaul has a switch that blocks its connection.

1. Open **modengine.ini** in the **Game** folder with a text editor.
2. Find the line that starts with **blockNetworkAccess**. It must say `blockNetworkAccess=1`.
3. If it says **0**, change it to **1** and save.

Never turn this off, whatever the download page says about the number. The route needs no other player. Steam itself can stay online.

Done when: the line reads `blockNetworkAccess=1`.
:::

:::step{#00-setup-launch-option kind=prep priority=required est=3m verify="Several Deck players say this line works, but nobody reported on version 1.5.1. To be confirmed while playing"}
### Set the launch option
Without this line, the Deck uses its own **dinput8** in place of the overhaul's. The plain game then starts, with no warning.

1. In Steam, select the game and press the gear icon, then **Properties** → **General**.
2. In **Launch Options**, put exactly this:

`WINEDLLOVERRIDES="dinput8.dll=n,b" %command%`

Any other mod you add has to share this one line. Its step gives you the new version. The test two steps on shows whether the line works, and what to check if it doesn't.

Done when: the line stands in **Launch Options**.
:::

:::step{#00-setup-textures kind=prep priority=required est=3m}
### Set textures and characters to High
The overhaul needs the high-quality files. On lower settings it can load forever.

1. Start the game. On the title screen, open the picture settings.
2. Set the **texture** quality to **High**, and the **character** quality to **High** too.
3. If you need more speed later, lower other things. Keep **shadows** at **Low** or higher.

Done when: both settings read **High**.
:::

:::step{#00-setup-test kind=prep priority=required est=6m verify="No report was found for version 1.5.1 on a Deck. To be confirmed while playing"}
### Test that the overhaul is running
The overhaul uses **the same save file** as the game without mods. Always start a **new character**. An old one would miss keys and items, so never load one.

1. Choose **New Game**. If the opening film crashes the game, start again and skip the film.
2. Walk to the house: along the path and over the small bridge. Talk to the old women inside until you can choose a gift.
3. The gifts should include a **Silvercat Ring**, an **Estus Flask Shard** and a **Rotunda Lockstone**. If you see **Life Ring** or **Healing Wares**, the overhaul isn't loaded.
4. If it isn't loaded, close the game. Check the launch option letter by letter, then check that **dinput8.dll** sits right beside the game's **.exe**. Delete that test character and start a new one.
5. If the game loads forever, set textures and characters to High again.

Part 1 helps you choose a class and gift. Make your character, then come back here for the next steps.

Done when: you see the **Silvercat Ring** and the **Estus Flask Shard** in the gift list.
:::

:::step{#00-setup-controls kind=prep priority=required est=4m learn="hb:01-basics#controls,hb:16-differences#rolling-drinking-and-jumping" verify="The button layout comes from written lists and wasn't tested on this Deck. To be confirmed while playing"}
### Set the jump button
This guide says LB, RB, LT and RT. On the Deck those are **L1, R1, L2 and R2**.

1. As soon as you can move, press **Start**, then **System** → **Game Options**.
2. Set **Jump controls** to **clicking the left stick**. On **B**, you jump when you meant to roll.
3. Turn **Subtitles** on.
4. Leave the **R4** back button free. It brings up this guide.

The overhaul lets you jump without running first. Don't press the stick in by accident near a drop. If that keeps happening, open the Deck's controller settings for the game and make the stick click need a **long press**.

**If a button does something else:** open the Deck's controller settings for the game and choose the plain **Gamepad** layout. Then look at the button list in the game's own options.

Done when: clicking the left stick makes you jump.
:::

:::step{#00-setup-saving kind=prep priority=required est=3m learn="hb:01-basics#saving"}
### Learn how saving works
1. Each character has **one save**, and the game writes it by itself all the time. You can't go back to an earlier moment.
2. Deaths, spent souls and people you hurt are kept. When a choice can't be undone, this guide says so first.
3. To stop playing, press **Start**, then **System** → **Quit Game**. Wait for the title screen before you close the game.
4. Never use the Steam menu's **Exit Game** in the middle of play, unless the game hangs.

The save stays on this Deck. Steam keeps no copy online for this game, so don't delete the game's data.

Done when: you've used **Quit Game** once and carried on from the title screen.
:::

:::step{#00-setup-online kind=prep priority=required est=2m verify="Players say achievements unlock with this overhaul. What happens to one earned while Steam is offline isn't settled. To be confirmed while playing"}
### Keep Steam online for achievements
The whole game works offline. The network block only stops the game's own servers, and Steam can still record achievements.

1. The safe way is to have the Deck online whenever an achievement is due. Steps that earn one show it.
2. Start the game once while online before you take the Deck anywhere.
3. If you do earn one while offline, reconnect, then check the game's achievement list in Steam. If it is missing there, repeat the deed online when you get the chance.

Done when: you've started the game once with the Deck online.
:::

:::step{#00-setup-app-switching kind=prep priority=required est=4m verify="R4 switching wasn't tested with this game. To be confirmed while playing"}
### Bring this guide up with R4
**R4** (the upper right back button) shows this guide over the game, and **R4** again goes back. This needs the Deck setup from this app's **Help → Using it alongside a game**.

1. Start the **Game Guides** shortcut first, then the game. If Steam asks to quit an app, choose **Cancel**.
2. Press **R4** to bring the guide up, and **R4** again to return. In Gaming Mode the plugin pauses the game. In Desktop Mode nothing does.
3. The game's own menu never pauses it. Until you trust the switch, read at a bonfire with nothing chasing you.

**If R4 does nothing:** press the **Steam** button and pick the guide or the game from the list of running apps.

Done when: you've gone to the guide and back, and the game carried on.
:::

:::step{#00-setup-sleep kind=prep priority=required est=2m verify="Nobody was found reporting how this game wakes from sleep on a Deck. To be confirmed while playing"}
### Put the Deck to sleep safely
1. Before the Deck sleeps, choose **Quit Game** and wait for the title screen. Your progress is then safe whatever happens.
2. Press the power button.
3. After waking, check that the buttons work before you load your character. If they don't, close the game and start it again.

Done when: you've slept and woken the Deck once at the title screen.
:::

::::step{#00-setup-lighting kind=prep priority=optional est=20m when="mod:lighting-engine" grants="New lighting, shadows and fog" ifSkipped="The game looks as it was made and runs faster" verify="Players report black screens and a plastic look with this overhaul, and it wasn't tested on this Deck. To be confirmed while playing"}
### Optional: Install DS2 Lighting Engine
Play an hour without it first. It is heavy for the Deck. If the game slows down with it, remove it.

1. In Desktop Mode, download the main file (**not** the PathTracing one) from the [mod page](https://www.nexusmods.com/darksouls2/mods/1146) and unzip it.
2. Copy its files into the **Game** folder. If it wants to replace **dinput8.dll**, **modengine.ini** or anything in **BoTC_Edition**, say no. Those belong to the overhaul.
3. In **BoTC_Edition**, delete the folder **filter**. It clashes with the new lighting.
4. Change the launch option to: `WINEDLLOVERRIDES="dinput8.dll,dxgi.dll=n,b" %command%`
5. In the game, set the picture quality to **High** and anti-aliasing off.
6. Give a back button other than R4 the **F1** key. It opens the mod's menu.
7. If people look like plastic, set **Character light style** to **Classic** there.

:::variant{when="mod:fps-unlock"}
With DS2 FPS Unlock as well, use this launch option instead: `WINEDLLOVERRIDES="dinput8.dll,dxgi.dll,xinput1_3.dll=n,b" %command%`. If the screen stays black, turn the Steam overlay off for the game.
:::

**Black screen:** rename **dxgi.dll** to **d3d11.dll** and write `d3d11.dll` in place of `dxgi.dll` in the launch option.

**To remove it:** delete **dxgi.dll** and the mod's folders, and take its name out of the launch option. Copy **BoTC_Edition** in again from the unzipped overhaul to get **filter** back. Then use **Properties** → **Installed Files** → **Verify integrity**, and check that the overhaul's three parts are still in **Game**.

Done when: the game starts, and it holds a speed you're happy with.
::::

::::step{#00-setup-fps kind=prep priority=optional est=10m when="mod:fps-unlock" grants="The picture fills the whole Deck screen" ifSkipped="Thin black bars stay at the top and bottom" verify="No report was found of this mod together with the overhaul, or on a Deck. To be confirmed while playing"}
### Optional: Fill the screen with DS2 FPS Unlock
Use this mod **only** to remove the black bars. Leave the frame rate at 60.

1. In Desktop Mode, download the Scholar version from the [mod page](https://www.nexusmods.com/darksouls2/mods/1740) and unzip it.
2. Copy its files into **Game**, next to the game's **.exe**. Its loader must be called **xinput1_3.dll**.
3. Never use the name **dinput8.dll** for it. That one belongs to the overhaul, and there can only be one.
4. Open the mod's settings file. Turn **FixAspect** on and set **FPSUnlock=false**.
5. Change the launch option to: `WINEDLLOVERRIDES="dinput8.dll,xinput1_3.dll=n,b" %command%`
6. In the game, choose fullscreen at 1280 × 800. Check that the buttons still work.

:::variant{when="mod:lighting-engine"}
With DS2 Lighting Engine as well, use this launch option instead: `WINEDLLOVERRIDES="dinput8.dll,dxgi.dll,xinput1_3.dll=n,b" %command%`
:::

**If the game won't start or the buttons fail, remove it:** delete the files you added and take its name out of the launch option.

Done when: the bars are gone and the controls work.
::::

:::step{#00-setup-sprint-jump kind=prep priority=optional est=5m when="mod:sprint-jump" grants="You only jump while running, as in the game without mods" ifSkipped="You can jump from a standstill" verify="It was made for an older version, and one player says long jumps then fall short. To be confirmed while playing"}
### Optional: Install Restore Sprint to Jump
Only add this if you keep jumping by accident. A player who used it could no longer reach some ledges.

1. On the overhaul's [download page](https://www.nexusmods.com/darksouls2/mods/1328?tab=files), find it among the **Misc** files.
2. Unzip it and see which files in **BoTC_Edition** it replaces. Copy it in over them.
3. Start the game and try a jump from a standstill, then from a run.

**To remove it:** copy **BoTC_Edition** in again from the unzipped overhaul. Do this too if a jump in this guide falls short.

Done when: you only jump while running, and the game still starts.
:::
