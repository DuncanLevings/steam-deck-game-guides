---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Get the game, the mods and the controls ready on the Steam Deck."
est: 50m
---

Get the game, the mods and the controls ready. Do this once, with the Deck charging and online.

:::step{#00-setup-proton kind=prep priority=required est=10m verify="Reports on the Linux build come from desktop players. To be confirmed while playing"}
### Force Proton, then start the game once
The game has its own Linux version, and many players say it shows a black screen or crashes. The Windows version through **Proton** is the safer choice.

1. In Steam, open the game's **Properties → Compatibility**.
2. Tick the box that forces a compatibility tool, and choose **Proton Experimental**. If it doesn't start, try the newest numbered Proton.
3. Let Steam download the Windows files.
4. Optional: in **Properties → General**, type `-nologos` as a launch option to skip the opening videos.
5. Start the game, get to the main menu, and quit.

Done when: the main menu opened through Proton.
:::

:::step{#00-setup-backup kind=prep priority=required est=3m when="mod:dide-patch|mod:prison-loot|mod:essential-fix"}
### Back up the game's own files
Do this in Desktop Mode, before you copy any mod in.

1. In Steam, open **Properties → Installed Files → Browse**. Open the **DI** folder.
2. Copy `Data0.pak` and `Data2.pak` to a folder outside the game.

To undo everything later, put these two back and delete `Data3.pak`. Steam's file check does the same.

Done when: both files are saved somewhere else.
:::

:::step{#00-setup-mod-balance kind=prep priority=optional est=4m when="mod:dide-patch" verify="The mod wasn't tested through Proton. To be confirmed while playing"}
### Install the Unofficial DIDE Patch
Use the version from 12 October 2026 or later. Older ones could drop loot worth nothing.

1. Open the downloaded archive and find `Data0.pak`.
2. Copy it into the game's **DI** folder, over the old one.

Done when: the game starts with the new `Data0.pak`.
:::

:::step{#00-setup-mod-prison kind=prep priority=optional est=3m when="mod:prison-loot" verify="The mod wasn't tested through Proton. To be confirmed while playing"}
### Install the Unofficial Patch for vendors
It adds the loot list that the last map, the prison roof, lacks in this edition. It changes very little else.

1. Open the archive and find `Data2.pak`.
2. Copy it into the game's **DI** folder, over the old one.

Done when: the game starts with the new `Data2.pak`.
:::

::::step{#00-setup-mod-visual kind=prep priority=optional est=5m when="mod:essential-fix" verify="The mod wasn't tested through Proton. To be confirmed while playing"}
### Install Essential Fix
It takes away the blur and the glow, widens the view and stops gun recoil.

1. Copy its `Data3.pak` into the game's **DI** folder. It's a new file, so it replaces nothing.

:::variant{when="mod:dide-patch"}
Both this mod and the Unofficial DIDE Patch change one settings file, and `Data3.pak` wins. With the plain file you lose the patch's gun bonuses and its half-price repairs. Use the merged `Data3.pak` from this guide's private mods folder (`research/source-notes/mods/merged`) instead.
:::

Done when: the picture on the first beach is sharp, with no blur at the edges.
::::

:::step{#00-setup-display kind=prep priority=required est=8m}
### Set the picture and the controller
1. In the game's video options, choose **1280×800** and turn on VSync.
2. In the controls options, choose the **Xbox** controller layout. Without it, some buttons don't work.
3. In the Deck's quick menu (**…** button), set the frame limit to **60**. Higher rates can break animations.
4. If the picture stutters, drop the graphics preset one level. One player reports a steady 60 on the Quality preset, with about 2.5 hours of battery.

Done when: the menu fills the screen and every button answers.
:::

:::step{#00-setup-app-switching kind=prep priority=required est=7m verify="R4 switching and sleep weren't tested with this game. To be confirmed while playing"}
### Bring this guide up with R4
**R4** (the upper right back button) shows this guide over the game, and **R4** again goes back. This needs the Deck setup from this app's **Help → Using it alongside a game**.

1. In the game's Steam Input layout, make sure **R4** has nothing on it.
2. Start the **Game Guides** shortcut first, then Dead Island. If Steam asks to quit an app, choose **Cancel**.
3. Press **R4** to bring the guide up, and **R4** again to return. In Gaming Mode the plugin pauses the game. In Desktop Mode nothing does, so open the pause menu first.
4. Read in a safe house or after a fight. Don't switch during a video, a loading screen or a fight, or while you play online.
5. Never use the Steam menu's **Exit Game** to switch: it closes the game.
6. Before sleep, return to the game and open the pause menu. If the game is frozen or silent afterwards, press **R4** twice. If that doesn't help, close it and carry on from the last checkpoint.

Done when: you've gone to the guide and back, and the game carried on.
:::

:::step{#00-setup-options kind=prep priority=required est=5m learn="hb:01-basics#difficulty"}
### Set fighting, online play and One Punch Mode
1. In **Options → Controls**, set the fight type to **Digital**. You press R2 to swing. Analog uses the right stick, and you need it later for one arena achievement only.
2. Turn **online play off**. Strangers can't join, and saving is more reliable.
3. Make sure **One Punch Mode** is **off**. It stops achievements.

Done when: Digital is on, and online play and One Punch Mode are off.
:::

:::step{#00-setup-new-game kind=prep priority=required est=5m learn="hb:01-basics#saving-and-checkpoints,hb:04-sam-b#why-sam-b"}
### Start a new game as Sam B
1. The game saves by itself, at checkpoints only. To retry, use **Load last checkpoint** in the pause menu.
2. Achievements in this guide are ticked by hand. If Steam doesn't show one, look in the game's **Extras → Achievements**.
3. Choose the main campaign, a new game, and **Sam B**.

Done when: Sam B wakes up in a hotel room.
:::
