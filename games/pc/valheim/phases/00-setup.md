---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Install the game and mods, lock the settings and prove that achievements still count."
est: 75m
---

Install the game and any mods, then make a new character and a Very Hard world. Mods go in first, because they place things when the world is made.

:::step{#00-setup-mod-list kind=prep priority=required est=2m}
### Set your mod list in this app
1. Open this game's mod settings in the app.
2. Turn on exactly the mods you will install. Steps and handbook pages change to match.
3. Leave all of them off if you play the game as Steam installs it.

Done when: the switches match what you will play with.
:::

:::step{#00-setup-install kind=prep priority=required est=10m}
### Install the Windows version and start it once
The Deck may pick the Linux version by itself. This guide uses the Windows one, and the two keep local saves in different places, so settle this before making a character.

1. In Steam, highlight **Valheim** and open **Properties** → **Compatibility**.
2. Turn on the option to force a compatibility tool and pick the newest numbered **Proton**.
3. Install the game, or let it download again.
4. Start it, wait for the main menu, then quit from the menu.

If it won't start, try **Proton Experimental**.

Done when: the main menu has appeared and shows version 1.0.32.
:::

:::step{#00-setup-mod-files kind=prep priority=required est=15m when="mod:bepinex" learn="hb:03-mods"}
### Copy the mods into the game folder
Everything is already laid out in `games/pc/valheim/mods/ready` in this guide's project on the PC, with the approved settings filled in. It is about 830 MB.

1. Copy the `ready` folder to the Deck, by USB stick or over the network.
2. On the Deck, switch to **Desktop Mode**. In Steam choose **Valheim** → **Manage** → **Browse local files**. This is the **game folder**: it holds `valheim.exe`.
3. Copy everything **inside** `ready` into the game folder. Merge folders if you are asked.
4. Leaving a mod out? Delete its folder in `BepInEx/plugins`.

Done when: `winhttp.dll` and the `BepInEx` folder sit beside `valheim.exe`.
:::

::::step{#00-setup-mod-start kind=prep priority=required est=10m when="mod:bepinex" learn="hb:03-mods#approved-settings" verify="These mods have not been started together on this game version or on a Deck. To be confirmed while playing"}
### Start the game with mods and check the log
1. In Steam open **Properties** → **General** and paste this into **Launch Options**:

`WINEDLLOVERRIDES="winhttp=n,b" %command%`

2. Start the game and wait for the main menu. The first start with mods is slow.
3. Quit from the menu. In Desktop Mode open `BepInEx/LogOutput.log` in the game folder. It should be new and name each mod you kept.
4. Search the log for `Error`. A missing library is the usual cause of a mod that doesn't load.

:::variant{when="mod:achievement-enabler"}
5. Search the log for `Vanilla content was not recorded`. If it is there, the option that keeps the completion lists to the original game isn't working.
:::

On a Windows PC, leave the launch option out.

Done when: the log is new, lists your mods, and the game reaches the main menu.
::::

:::step{#00-setup-loot-preset kind=prep priority=required est=5m when="mod:epic-loot" learn="hb:03-mods#approved-settings"}
### Apply the minimal loot preset
Magic loot at its normal strength cancels out Very Hard. Set this before the first item drops.

1. At the main menu, press **Mod Config**.
2. Choose the **minimal** balance preset and save, even if it is already shown. This makes sure the smaller bonuses are really in use.
3. Compare the other values with the settings table in the handbook. They were filled in for you.
4. Quit and start the game again.

Done when: after the restart, the balance preset reads minimal.
:::

:::step{#00-setup-graphics kind=prep priority=required est=4m verify="Based on other players' reports of the unmodded game on a Deck. To be confirmed while playing"}
### Set graphics and frame limit
1. Open **Settings** and choose the **Performance** graphics preset.
2. Turn **Motion blur** off.
3. Open the Deck's Quick Access menu → **Performance** and set the frame limit to **40**. Raise it to 60 later if the game holds it.

If a large base stutters, lower point lights and their shadows first, then draw distance.

Done when: the main menu runs at a steady 40 frames per second.
:::

:::step{#00-setup-controls kind=prep priority=required est=5m learn="hb:01-basics#controls-on-the-deck" verify="Switching away from this game and back has not been tested. To be confirmed while playing"}
### Check the controls and the guide switch
1. In Valheim's settings, keep the **Default** controller layout.
2. In Steam's controller settings for Valheim, keep the official layout and check that **R4** has nothing assigned.
3. Start the **Game Guides** shortcut first, then the game. If Steam asks to quit an app, choose **Cancel**.
4. Press **R4** to bring the guide up and **R4** again to return. Do it ten times.

**In play:** open the pause menu with **Start** before you switch. Playing alone, that stops time. The inventory, map and crafting screens don't.

Done when: R4 switches both ways, and the game still takes input and plays sound.
:::

:::step{#00-setup-world kind=prep priority=required est=8m learn="hb:02-very-hard" achievement="arrived"}
### Create the character and the world
1. Choose **Start Game** → **New** and make a new character. Don't reuse an old one: this guide counts from zero.
2. On the **Select World** screen choose **New**. Any name of five or more characters works, and a random seed is fine.
3. Open the world's modifiers. Move only the **Combat** slider, to **Very Hard**.
4. Leave everything else at its default. Don't press the **Hard** or **Hardcore** buttons: they change other settings too.
5. Start the world and wait until you stand at the stones.

Done when: you are standing in the world, and its Combat setting reads Very Hard.
:::

::::step{#00-setup-achievement-test kind=achievement priority=required est=5m learn="hb:24-lists" verify="No report was found of this exact mod list earning achievements. To be confirmed while playing"}
### Check that achievements count
Entering the world earns **I Have Arrived!**, so you can test this now instead of after many hours.

1. Open Valheim's achievement list in Steam and look for it. Allow a minute, and be online.
2. If it is there, go on.

:::variant{when="mod:bepinex"}
If it isn't there, the game has switched progress off because it sees mods:

1. In **Settings** → **Gameplay**, turn on **Enable Console**.
2. In the world, hold **LT + LB** and press **Start**.
3. Open the keyboard with **Steam + X** and enter `yesiuseddevcommandsbutiwantmyachievementsanyway 1`. It should answer that the bypass is on.
4. Leave the world and enter it again, then look once more. Your first house is the second test.

This is the developers' own switch for modded play. Never use other console commands: they mark the character as cheated.
:::

Done when: I Have Arrived! shows as earned.
::::

:::step{#00-setup-backup kind=prep priority=recommended est=5m grants="A way back from a corrupted save" ifSkipped="A corrupted save could cost the whole run"}
### Find the save folder and copy it once
Copies are only for a damaged save, never to undo a death.

1. Press **Start** → **Save**, then quit from the menu.
2. In Desktop Mode, show hidden files and open `~/.local/share/Steam/steamapps/compatdata/892970/pfx/drive_c/users/steamuser/AppData/LocalLow/IronGate/Valheim`.
3. Copy the whole `Valheim` folder somewhere safe. A world is a folder of many files, so always copy all of it.
4. If your character isn't in there, it is saved to Steam Cloud instead.

Repeat the copy after each boss.

Done when: you have a copy outside the game's folder.
:::
