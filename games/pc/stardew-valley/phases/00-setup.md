---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Install the game and its mods on the PC, test them, and stream the game to the Deck."
est: 3h
---

Install the game and its mods on your Windows PC, test them on a spare farm, then stream the game to the Deck. Add the mods in the order below, so that you know which group caused a problem.

:::step{#00-setup-version kind=prep priority=required est=10m learn="hb:02-mods#playing-a-long-time-after-you-downloaded"}
### Check the game's version
The mods in this guide were chosen for version **1.6.15**.

1. On the PC, install **Stardew Valley** from Steam and start it once without mods.
2. Read the version number on the title screen, then close the game.
3. In Steam, open the game's **Properties** → **Updates** and choose to update it only when you launch it.

If the number is higher than 1.6.15, don't install the stored zips. Get the newest version of every mod first.

Done when: the title screen says 1.6.15, or you have a full set of newer mods.
:::

:::step{#00-setup-download kind=prep priority=required est=1h30m learn="hb:02-mods#how-the-folders-work"}
### Fill the mods folder
Skip what is already in the folder. You need an account on Nexus Mods to download from there.

1. On the PC, open the guide's own folder `games/pc/stardew-valley/mods`. It has one folder for each group.
2. Get the installer of **SMAPI**, the mod loader, from [smapi.io](https://smapi.io). Put it in **0-loader**.
3. Go through the [mod list](hb:02-mods#libraries) and save each zip in the folder of its group. Leave the zips packed.
4. Read the list of required mods on each page. If one isn't in the list here, put it in **1-libraries**.

Done when: every mod in the list has a zip in its folder.
:::

:::step{#00-setup-loader kind=prep priority=required est=10m requires="00-setup-version"}
### Install the mod loader
1. Unzip the SMAPI installer anywhere **outside** the game's folder.
2. Run `install on Windows.bat` and follow the text on screen.
3. In Steam, open the game's **Properties** → **General** and put this line in **Launch Options**, so that achievements work:

`"D:\SteamLibrary\steamapps\common\Stardew Valley\StardewModdingAPI.exe" %command%`

4. If the game sits somewhere else, use **Manage** → **Browse local files** to find it, and change the line to match.
5. Start the game from Steam. A second window with text opens beside it. Leave that window open while you play.

Done when: the game starts from Steam with the text window beside it.
:::

:::step{#00-setup-libraries kind=prep priority=required est=20m requires="00-setup-loader" learn="hb:02-mods#libraries,hb:02-mods#expansions" verify="No report was found of all four villages running together, and the set hasn't been tested. To be confirmed while playing"}
### Add the libraries and expansions
1. Open the game's **Mods** folder: `D:\SteamLibrary\steamapps\common\Stardew Valley\Mods`
2. Unzip everything from **1-libraries** and **2-expansions**. Put the folders from inside the zips into **Mods**, not the zips themselves. Some zips hold several folders: copy all of them.
3. For **Stardew Valley Expanded**, leave its optional farm maps out for now.
4. Start the game and read the text window. Red lines name a mod that is missing something, broken or out of date.
5. Fix every missing mod before you go on. The first start can take several minutes.

**Something won't load:** take out **Sunberry Village** first, then **Sword & Sorcery**, and start again each time. Those two have the least proof of working with the rest.

Done when: the title screen appears and no red line says that a mod was skipped.
:::

:::step{#00-setup-other-mods kind=prep priority=required est=40m requires="00-setup-libraries" learn="hb:02-mods#overhauls"}
### Add the other groups one at a time
1. Unzip **3-overhauls** into **Mods**, start the game and read the text window.
2. Do the same for **4-new-content**, **5-time-savers**, **6-easier-grinds**, **7-information-controls** and **8-looks-sound-story**, one group per start.
3. If a group causes red lines or a crash, take that group out and add its mods back in halves until you find the one.

Done when: the game reaches the title screen with all groups in and no mod skipped.
:::

:::step{#00-setup-mod-settings kind=prep priority=required est=15m requires="00-setup-other-mods" learn="hb:03-mod-settings#must-change" verify="These settings were read in the mods' files, not tried in the game. To be confirmed while playing"}
### Change how the mods play
Do this **before you make a farm**. On the title screen, press the gear button to open the settings of each mod.

1. **Yet Another Fishing Mod**: turn **Skip Minigame** off. It is on by default and catches every fish for you.
2. In the same mod, set **Difficulty Multiplier** to **0.75** and **Bar Size Multiplier** to **1.25**.
3. **Cornucopia - Artisan Machines**: turn **SVE Compat Patch** off. Left on, it removes the butter that Expanded's bundles ask for.
4. **Cornucopia - Artisan Machines** and **More Crops**: turn **Require Items For Perfection** off. Otherwise you must ship every one of their goods.
5. **TimeSpeed**: set every place to **1.0** second per minute and leave all freeze options off. A day then lasts about 20 real minutes, up from about 14.
6. **Stardew Valley Expanded**: turn **Stronger Monsters** on. Leave **Harder Building Construction**, **Balanced Crafting** and **Hard Community Bundles** off.
7. Leave the other mods as they are. [Mod settings](hb:03-mod-settings#expansions) says what the rest do.

Done when: all of these still read as above after you restart the game.
:::

:::step{#00-setup-buttons kind=prep priority=required est=15m requires="00-setup-mod-settings" learn="hb:03-mod-settings#buttons-to-change" verify="These settings were read in the mods' files, not tried in the game. To be confirmed while playing"}
### Give clashing buttons a place of their own
Four mods use a left stick click as they come. **Ars Venefici** keeps it, for its spells.

1. **Star Control**: clear the button of **Instant Actions**.
2. **Convenient Inventory**: clear the controller button of quick stack and set its keyboard key to **NumPad 6**.
3. **Zoom Level**: clear the stick clicks for increase and decrease.
4. **Stardew Druid**: change the rite button from **LB** to a **right stick click**.
5. **TimeSpeed**: clear the reload key.
6. **UI Info Suite 2**: set the calendar to **NumPad 1**, the quest board to **NumPad 2** and special orders to **NumPad 3**.
7. **Horse Flute Anywhere**: set summon horse to **NumPad 4**.
8. **Ferngill Simple Economy**: set the forecast to **NumPad 5**.

Done when: a left stick click changes nothing but your spells.
:::

:::step{#00-setup-wheel kind=prep priority=recommended est=10m requires="00-setup-buttons" learn="hb:03-mod-settings#the-button-wheel" verify="These settings were read in the mods' files, not tried in the game. To be confirmed while playing"}
### Fill the button wheel
**Star Control** lets you use the mods' keys from the controller.

1. Load any farm and hold the **right trigger**. Pick **Star Control Settings**.
2. Open **Actions** and press **+** for a new item.
3. Link it to the key of a mod. Add these eight: **Chests Anywhere**, **quick stack**, **summon tractor**, **summon horse**, **calendar**, **quest board**, **special orders** and **price forecast**.
4. Save, then hold the right trigger and try each one. The tractor and the horse do nothing until you own them.

Done when: the calendar and your list of chests open from the wheel.
:::

:::step{#00-setup-test-farm kind=prep priority=required est=20m requires="00-setup-buttons"}
### Play a few days on a spare farm
1. Start a new farm that you don't mind losing.
2. Play **three days**. Sleep each night, as that is when the game saves.
3. Walk through the town, the bus stop and the beach. Look for holes in the ground and paths that don't let you pass. Several mods change those maps.
4. Close the game, start it again and load the farm.

Delete this farm afterwards. Your real one starts in the next part.

Done when: three days are saved, the farm loads again and you found no blocked path.
:::

:::step{#00-setup-stream kind=prep priority=required est=15m requires="00-setup-test-farm" verify="Streaming this game with these mods to the Deck wasn't tested, and the menu names come from general guides. To be confirmed while playing"}
### Stream the game to the Deck
1. Connect the PC to your router by cable if you can. Use 5 GHz Wi-Fi for the Deck.
2. Sign in to the same Steam account on both, and leave the PC switched on.
3. In Steam's settings on the PC **and** on the Deck, open **Remote Play** and turn it on.
4. On the Deck, open **Stardew Valley** in your library. Press the small arrow beside **Install** or **Play**, choose your PC, then press **Stream**.
5. If text is too small, raise the interface size and zoom in the game's options.

Done when: you can walk around your spare farm with the Deck's controls.
:::

:::step{#00-setup-app-switching kind=prep priority=required est=5m requires="00-setup-stream" verify="R4 switching was checked on the Deck with another game, not with a streamed one. To be confirmed while playing"}
### Bring this guide up with R4
**R4** (the upper right back button) shows this guide over the game, and **R4** again goes back. This needs the Deck setup from this app's **Help → Using it alongside a game**.

1. Start the **Game Guides** shortcut first, then the stream. If Steam asks to quit an app, choose **Cancel**.
2. In the game, **open the menu first**. In single-player, that stops the clock. The game runs on the PC, so pausing the Deck may not pause it.
3. Press **R4** to bring the guide up, and **R4** again to return.
4. Never use the Steam menu's **Exit Game** to switch: it closes the game.
5. Before you put the Deck to sleep, go to bed in the game and wait for the new day. Quit to the title screen, then end the stream.

Done when: you've pressed R4 to bring the guide up in the game and again to go back, and the game's clock hadn't moved.
:::

:::step{#00-setup-saving kind=prep priority=required est=2m}
### Learn how saving works
1. The game saves only when you **go to sleep**. Quitting in the middle of a day loses that day.
2. Each farm has one save. There is no way to choose an older one in the game.
3. The farm lives on the PC, not on the Deck.
4. Once you start your real farm, don't add, remove or update mods without a good reason.

Done when: you know that sleeping is the only way to save.
:::
