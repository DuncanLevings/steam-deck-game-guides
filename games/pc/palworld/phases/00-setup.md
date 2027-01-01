---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Install the game and any mods, set the options, and create the world with the right difficulty."
est: 45m
---

Install the game and any mods, set the options, and create a new world. Mods go in before the world is made, so nothing changes under it later.

:::step{#00-setup-mod-list kind=prep priority=required est=2m}
### Set your mod list in this app
1. Open this game's mod settings in the app.
2. Turn on exactly the mods you will play with. Steps and handbook pages change to match.
3. Turn all of them off if you play the game as Steam installs it.

Done when: the switches match what you will play with.
:::

:::step{#00-setup-install kind=prep priority=required est=8m}
### Install the game and start it once
1. In Steam on the Deck, install **Palworld**.
2. Leave **Properties** → **Compatibility** alone.
3. Start the game, wait for the title screen, then quit.

Done when: the title screen has appeared on the Deck.
:::

::::step{#00-setup-mods kind=prep priority=required est=12m when="!vanilla" verify="No report was found of these Workshop mods running on a Deck with this game version. To be confirmed while playing"}
### Subscribe to the mods and switch them on
1. In the game's Steam Workshop, subscribe to each mod you turned on in this app, and to anything its page lists as required. The links are in this app's mod settings.
2. Wait for Steam to finish downloading, then start the game.
3. Open **Mod Management**, allow mods and enable each one.
4. Restart the game.
5. In Desktop Mode, open the game folder and look for `Mods/NativeMods/UE4SS/UE4SS.log`. It should exist and name your mods.

If that file is missing, open the game's **Properties** → **General** in Steam and paste this into **Launch Options**, then try again. Use it on the Deck only.

`WINEDLLOVERRIDES="dwmapi=n,b" %command%`

:::variant{when="mod:quality-of-life"}
**QualityOfLife:** if you have an older copy, delete its files before subscribing, as its page asks. Its base and storage settings overlap with other mods, so let only one mod control each.
:::

Done when: the game reaches the title screen and the log names your mods.
::::

:::step{#00-setup-graphics kind=prep priority=required est=4m verify="These settings come from other players' reports, not from a test on your Deck. To be confirmed while playing"}
### Set graphics and frame limit
1. In the game's options, choose the **Low** graphics preset and set view distance to **Low**.
2. Turn off motion blur and VSync.
3. Leave HDR off. It can garble the menus.
4. Open the Quick Access menu → **Performance** and set the frame limit to **30**.

If the game slows down after an hour or two, return to the title screen and restart it.

Done when: the options are saved and the frame limit reads 30.
:::

:::step{#00-setup-guide-r4 kind=prep priority=required est=4m verify="Switching away and back has not been tested with this game, and sources disagree on whether its menus stop time. To be confirmed while playing"}
### Learn the guide switch
**R4** (the upper right back button) shows this guide over the game, and **R4** again goes back. This needs the Deck setup from this app's **Help → Using it alongside a game**.

1. Check in the game's controller layout that R4 has nothing assigned.
2. Start the **Game Guides** shortcut first, then the game. If Steam asks to quit an app, choose **Cancel**.
3. Press R4 to bring the guide up, then R4 to return. Do it ten times in a row.
4. In play, stand somewhere safe first. Assume that time keeps running.

Done when: you have gone to the guide and back ten times and the game carried on.
:::

:::step{#00-setup-world kind=prep priority=required est=8m learn="hb:01-basics#how-hard-this-world-is,hb:04-levels#exp-rate"}
### Create the world with these settings
Choose **Start Game** and create a new world. Pick **Hard**, then **Custom**, and open **Custom Settings**. Set every value below, even if it already looks right.

| Setting | Value |
|---|---|
| EXP Rate | 0.3 |
| Pal Capture Rate | 0.8 |
| Damage from Player Multiplier | 0.5 |
| Damage to Player Multiplier | 2 |
| Player Auto Health Regeneration Rate | 0.5 |
| Gatherable Items Multiplier | 0.5 |
| Dropped Items Multiplier | 0.5 |
| Death Penalty | Drop all items and all Pals in party |
| Time to incubate Massive Egg | 2 hours |
| Random Pal Mode | No Randomization |
| Hardcore Mode | Off |
| Multiplayer | Off |

Leave the rest alone. Random Pal Mode and Hardcore Mode can't be changed after the world is made. The EXP rate can, and the route tells you when to raise it.

Done when: the new world has started and you can move.
:::
