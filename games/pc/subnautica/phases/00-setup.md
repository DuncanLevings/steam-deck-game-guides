---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Install the game and any mods, set the options, and start a new Survival save."
est: 60m
---

Install the game and any mods, set the options, and start a new Survival save. Mods go in before the first save, because some of them only work properly in a new one.

:::step{#00-setup-mod-list kind=prep priority=required est=2m}
### Set your mod list in this app
1. Open this game's mod settings in the app.
2. Turn on exactly the mods you will install. Steps, numbers and handbook pages change to match.
3. Leave all of them off if you play the game as Steam installs it.

Done when: the switches match what you will play with.
:::

:::step{#00-setup-install kind=prep priority=required est=8m}
### Install the game and start it once
1. In Steam on the Deck, install **Subnautica**.
2. Leave **Properties** → **Compatibility** alone. No forced Proton version is needed.
3. Start the game, wait for the main menu, then quit from the menu.

Done when: the main menu has appeared on the Deck.
:::

:::step{#00-setup-loader kind=prep priority=required est=8m when="!vanilla" verify="The loader's own instructions cover the Deck, but no report was found of this game version running modded on one. To be confirmed while playing"}
### Install the mod loader and test it
The zip files are in `games/pc/subnautica/mods` in this guide's project on the PC.

1. Copy that whole `mods` folder to the Deck, by USB stick or over the network.
2. On the Deck, switch to **Desktop Mode**. In Steam choose **Subnautica** → **Manage** → **Browse local files**. This is the **game folder**: it holds `Subnautica.exe`.
3. Extract the zip from `1-loader` into the game folder. A `BepInEx` folder now sits beside `Subnautica.exe`.
4. In Steam open **Properties** → **General** and paste this into **Launch Options**:

`WINEDLLOVERRIDES="winhttp=n,b" %command%`

5. Start the game from Steam. A loader screen should appear before the menu. Quit at the main menu.

On a Windows PC, leave the launch option out. The game won't start with it there.

Done when: the file `BepInEx/LogOutput.log` exists in the game folder.
:::

:::step{#00-setup-mods kind=prep priority=required est=12m when="!vanilla" learn="hb:02-mod-changes"}
### Install the libraries and mods
Keep the game closed. Install every zip in `2-libraries`, then the zips in `3-story-and-creatures` and `4-convenience` for the mods you turned on in this app.

Open each zip and look at the first folder inside. It tells you where to extract:

| First folder in the zip | Extract into |
|---|---|
| `BepInEx` | The game folder |
| `plugins` | `BepInEx` |
| The mod's own name | `BepInEx/plugins` |

1. Choose to merge folders if you are asked.
2. Check `BepInEx/plugins`: every mod has its own folder or file there, with no second `plugins` folder inside.
3. Start the game from Steam. The first start with mods is slow.
4. At the main menu, open **Options** and look for the **Mods** tab.

If loading never ends, quit and read the last lines of `BepInEx/LogOutput.log`. A missing library is the usual cause.

Done when: the main menu appears and Options has a Mods tab.
:::

::::step{#00-setup-mod-options kind=prep priority=required est=6m when="mod:the-prototype | mod:de-extinction | mod:bloop-and-blaza | mod:aggressive-fauna | mod:tweaks-and-fixes | mod:quick-slots-plus" learn="hb:02-mod-changes"}
### Set the mod options before the first save
Open **Options** → **Mods** at the main menu. Anything not named here stays as installed.

:::variant{when="mod:aggressive-fauna"}
**Aggressive Fauna.** It installs near its maximum, so change these first:

| Setting | Value |
|---|---|
| Changes during the day | Off |
| Changes at night | On |
| Aggression warnings | On |
| Detection radius | 2 |
| Aggression multiplier | 3 |
| Player prioritisation | 2 |
| Attack and bite cooldown | 70% each |
| Detection through terrain | Off |
| Detection through bases | Off |
| Ignore befriending | Off |
| No fear of electricity | Off |
| Attack unoccupied vehicles | Off |
| Everything bites vehicles | Off |
| Everything bites subs | Off |
:::

:::variant{when="mod:bloop-and-blaza"}
**Bloop and Blaza.** Blaza spawns on, deep bloops on, shallow early bloops off.
:::

:::variant{when="mod:de-extinction"}
**De-Extinction.** Leave every creature and egg switched on. Each one is a databank entry you need.
:::

:::variant{when="mod:the-prototype"}
**The Prototype.** Move the controller button for its locator off D-pad left, which already changes quick slots.
:::

:::variant{when="mod:tweaks-and-fixes"}
**Tweaks and Fixes.** Leave the sliders alone. They start at the normal game's values. To see the game's tutorial messages, quit, open `BepInEx/config/TweaksAndFixes/ConfigToEdit.cfg` in a text editor and turn on **Tutorial messages**.
:::

:::variant{when="mod:quick-slots-plus"}
**Quick Slots Plus.** Set the quickbar style to **Item Wheel**. In play, hold D-pad right to choose an item.
:::

Then quit and start the game again, so every change takes hold.

Done when: the options still show your values after a restart.
::::

:::step{#00-setup-graphics kind=prep priority=required est=4m verify="These settings come from other players' reports of the unmodded game, not from a test on your Deck. To be confirmed while playing"}
### Set graphics and frame limit
1. At the main menu open **Options** → **Graphics** and choose **Medium**. The **Detail** setting can only be changed from the main menu.
2. Turn motion blur down or off.
3. In **Options** → **General**, raise **UI scale** if the text is hard to read.
4. Open the Quick Access menu → **Performance**. Set the refresh rate and frame limit to **40**.

If a large base stutters later, drop to Low and 30.

Done when: the main menu holds 40 frames per second.
:::

:::step{#00-setup-coordinates kind=prep priority=required est=5m learn="hb:01-basics#finding-your-way" verify="Players confirm the F1 display on a keyboard. Sending F1 from a Deck back button has not been tried here. To be confirmed while playing"}
### Put the coordinate display on R5
The game can show your exact position, and this guide gives places as positions. The key for it is **F1**, so give it a back button.

1. In Gaming Mode, highlight Subnautica and open the controller settings (the gamepad icon).
2. Edit the layout and open the back buttons.
3. Set **R5** (the lower right back button) to the keyboard key **F1**.
4. Check that **R4** has nothing assigned. The guide switch uses it.

You will test it in your first minute of play. F1 only shows information. It isn't the command console, which blocks achievements.

Done when: the layout shows F1 on R5 and nothing on R4.
:::

:::step{#00-setup-guide-r4 kind=prep priority=required est=4m verify="Switching away and back has not been tested with this game. To be confirmed while playing"}
### Learn the guide switch
**R4** (the upper right back button) shows this guide over the game, and **R4** again goes back. This needs the Deck setup from this app's **Help → Using it alongside a game**.

1. Start the **Game Guides** shortcut first, then the game. If Steam asks to quit an app, choose **Cancel**.
2. Press R4 to bring the guide up, then R4 to return. Do it ten times in a row.
3. In play, always press **Menu** first. The pause menu stops time. Without it you keep using oxygen while you read.

Done when: you have gone to the guide and back ten times and the game carried on.
:::

:::step{#00-setup-new-game kind=prep priority=required est=4m learn="hb:01-basics#difficulty"}
### Start a new Survival game
1. Choose **Play** → **New Game** → **Survival**.
2. Watch the opening. You can't save during it.
3. As soon as you can move, press **R5**. Numbers appear with your position. Press it again to hide them.
4. Press **Menu** and choose **Save**. The game doesn't save by itself, so do this often.

Never open the command console, and don't start a Creative game for this save. Either one stops achievements.

Done when: you stand in the lifepod in a Survival game, with one save made.
:::
