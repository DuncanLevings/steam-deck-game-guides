---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Get the options, controls and saving right before the first chamber."
est: 30m
---

Portal runs well on the Deck as it comes. Set these few things once, before you start a new game.

:::step{#00-setup-mod-list kind=prep priority=required est=2m}
### Tell this guide which extras you use
1. In this guide, open **More → Game settings** for Portal.
2. Switch on each listed extra you will install. Steps that need it then appear.
3. Leave them all off to play the plain game. Nothing in the main route needs them.

Done when: the switches there match what you plan to install.
:::

:::step{#00-setup-first-start kind=prep priority=required est=5m}
### Install Portal and start it once
1. Install **Portal** from your Steam library and start it.
2. Wait for the main menu, then quit.
3. If it doesn't start, open the game's Steam **Properties → Compatibility**, tick **Force the use of a specific Steam Play compatibility tool** and pick the newest Proton. Start it again.

Don't switch between the two later. It isn't known whether both use the same save files.

Done when: you've seen the main menu.
:::

:::step{#00-setup-qol-mod kind=prep priority=required est=8m when="mod:qol-mod"}
### Install the Quality of Life Mod
The Linux version of the game needs every file and folder name in lowercase, so there's one extra command.

1. In Desktop Mode, download **qol_v2_1_full.7z** (84 MB) from its [GameBanana page](https://gamebanana.com/mods/36419).
2. In Steam, right-click **Portal → Manage → Browse local files**. Open the inner **portal** folder.
3. Make a folder there named **custom** if there isn't one.
4. Extract the archive into **custom**, and rename the new folder to **qol**. It must hold **maps**, **materials**, **models**, **scripts** and **sound** directly.
5. Right-click inside the **qol** folder, choose **Open Terminal Here**, and run this line. It renames the few files that have capitals:

`find . -depth -name '*[A-Z]*' -execdir sh -c 'mv "$1" "$(echo "$1" | tr A-Z a-z)"' _ {} \;`

Done when: the folder **portal/custom/qol/maps** holds **stillalive_1.bsp**.
:::

:::step{#00-setup-evic kind=prep priority=required est=4m when="mod:evic"}
### Install the caption and voice extra
1. In Desktop Mode, download the **English** file of **Expanded Voicelines and Improved Captions** (55 MB) from its [GameBanana page](https://gamebanana.com/mods/674858).
2. Extract it. Move the **EVIC_English** folder that comes out into **portal/custom** in the game's files. Make the **custom** folder if there isn't one.
3. Rename that folder to **evic**, in lowercase.

Done when: **portal/custom/evic** exists and the game still reaches its main menu.
:::

:::step{#00-setup-options kind=prep priority=required est=5m learn="hb:02-portals#looking-before-you-step"}
### Set the game options
1. Open **Options → Portal** and set **Portal funnel** to **Enabled**. It guides you into floor portals.
2. Leave **Post-game Radios** on **Enabled**. You need it for the second run.
3. In **Options → Audio**, set **Display captions** to show subtitles.
4. In **Options → Video**, set the resolution to **1280×800**.
5. Turn **Motion Blur** off. You'll turn fast and often.

Done when: Portal funnel says Enabled and the picture fills the screen.
:::

:::step{#00-setup-controls kind=prep priority=required est=5m learn="hb:01-basics#controls-ui"}
### Put quicksave on the D-pad
Portal's own Deck layout has no quicksave button, and the D-pad does nothing during play. R4 has to stay free for this guide.

1. In Gaming Mode, open Portal's page, press the controller icon and choose **Edit Layout**.
2. In the **In-Game Controls** set, give **D-pad up** the action **Quick Save**.
3. Give **D-pad down** the action **Quick Load**.
4. Check that **R4** is empty in that set.
5. Switch to the **Menu Controls** set and clear **R4** there too. The layout uses it for Cancel.

Done when: both D-pad actions are set and R4 is empty in both sets.
:::

:::step{#00-setup-guide-switch kind=prep priority=recommended est=3m verify="No report covers switching or sleep in this game. To be confirmed while playing"}
### Test the guide switch and sleep
1. Start this guide first, then the game.
2. In the game, press **R4** to bring the guide up and **R4** again to go back. Do it five times.
3. Put the Deck to sleep for a minute and wake it. Check the sound and the sticks.
4. If the game misbehaves, pause it before you switch.

Done when: the game still reacts after five switches and one sleep.
:::

:::step{#00-setup-new-game kind=story priority=required est=2m learn="hb:01-basics#saving"}
### Start a new game
1. Choose **New Game** and pick **Testchamber 00**.
2. Leave **commentary** off. Achievements don't count while it's on.
3. When you can move, press **D-pad up**, walk a few steps, then press **D-pad down**. You should jump back.

Done when: you're in the glass room and quicksave and quickload both work.
:::
