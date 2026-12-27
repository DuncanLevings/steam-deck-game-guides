---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Get the game and Remnant: From Hell running, protect the old save, and make a new character."
est: 55m
---

Get the game and Remnant: From Hell running on the Deck, protect the old save, and make a new character. You play this route alone, start to finish, on one character.

:::step{#00-setup-install-both-dlcs-pick kind=info priority=required est=10m}
### Install both DLCs and pick Proton
1. In your Steam library, open the game → the gear icon → **Properties** → **DLC**. Check that **Swamps of Corsus** and **Subject 2923** are both ticked.
2. Leave the Proton version alone. The game is rated Verified on the Deck and runs on Steam's default choice.
3. Start it once while online and wait for the title screen.
4. Only if it won't start: **Properties** → **Compatibility** → force **Proton 9.0-4** or a 10.0 version. Avoid GE versions. One player's character couldn't walk with some of them.

Done when: the game reaches its title screen.
:::

:::step{#00-setup-set-graphics-frame-cap kind=prep priority=required est=5m verify="Reports from Deck owners are three to five years old. Not tested on this Deck. To be confirmed while playing"}
### Set the graphics and frame cap
1. In the game, open **Settings** and set the graphics to **Medium**.
2. Press the **…** button, open the performance tab and set the frame limit to **30**.
3. For smoother aiming, try **40** with the screen at 40 Hz. You'll need to turn some settings down to Low.

Done when: the frame rate holds steady while you turn the camera quickly.
:::

:::step{#00-setup-copy-save-folder-game kind=prep priority=required est=10m learn="hb:21-saves#copying-the-save-folder"}
### Copy the save folder with the game closed
The game only saves by itself, and players have lost whole profiles to damaged files. This copy is for that and nothing else. Your older character is in the same file, so it's covered too.

The mod uses **the same save folder** as the normal game. Make this copy before you start the game with the mod for the first time.

1. Close the game fully and switch to **Desktop Mode**.
2. Open the file manager, turn on **Show Hidden Files**, and go to your Steam folder → **steamapps** → **compatdata** → **617290** → **pfx**.
3. From there open **drive_c** → **users** → **steamuser** → **AppData** → **Local** → **Remnant** → **Saved**.
4. Copy the whole **SaveGames** folder somewhere outside the game, such as **Documents**. Put today's date in its name.

Done when: the copy holds **profile.sav** and at least one other save file.
:::

:::step{#00-setup-install-from-hell kind=prep priority=required est=10m learn="hb:02-from-hell-changes#at-a-glance" verify="Never tested through Proton on this Deck. To be confirmed while playing"}
### Install Remnant: From Hell
1. In Desktop Mode, sign in on the [mod's files page](https://www.nexusmods.com/remnantfromtheashes/mods/36?tab=files) and download the main file, **version 1.2.4.2** (about 332 MB). Unzip it.
2. In Steam, right-click the game → **Manage** → **Browse local files**. Open **Remnant** → **Content** → **Paks**.
3. Make a folder named **~mods** there and put the **.pak** file in it.
4. Start the game and begin to create a character. The difficulty list should end with **Hell**. Back out for now.

**Don't add Vanilla Bug Fixes.** The mod already contains it.

To play without the mod again, close the game, move the file out of **~mods**, and put your copy of the save folder back in place of the modded one. Keep a copy of the modded folder first. Never open this route's character without the mod: it owns items the normal game doesn't know.

Done when: the difficulty list shows **Hell**.
:::

:::step{#00-setup-small-mods-one-by kind=info priority=optional est=5m verify="Nobody has reported all of these mods together with Remnant: From Hell. To be confirmed while playing"}
### Optional: add small mods one at a time
Skip this for a first try. Nothing in the route needs them.

The makers of Remnant: From Hell advise against mixing it with other mods. If you want small extras anyway:

1. Get the game running with From Hell alone.
2. In this app, open **More → Game settings** and switch on **one** mod. Its install step appears below.
3. Install it, start the game and load your character.
4. Add the next one only when that works. If the game breaks, take the last file out again.

Done when: every mod you want is in and the game still starts, or you've decided to do without.
:::

:::step{#00-setup-mod-intro kind=prep priority=recommended est=5m when="mod:no-intro" verify="Never tested through Proton on this Deck. To be confirmed while playing"}
### Install No Intro
1. In Desktop Mode, download the file from the [mod page](https://www.nexusmods.com/remnantfromtheashes/mods/204) and unzip it.
2. In Steam, right-click the game → **Manage** → **Browse local files**. This is the root folder. It holds another folder that is also called **Remnant**.
3. Copy the unzipped contents into the root folder, not the inner one. Let them replace the two logo videos.
4. Start the game. You may hear the old sound for a few seconds.

To undo it, use Steam's **Verify integrity of game files**.

Done when: the game goes to its title screen without the logo videos.
:::

:::step{#00-setup-mod-stamina kind=prep priority=recommended est=5m when="mod:better-stamina" verify="Never tested through Proton on this Deck. To be confirmed while playing"}
### Install Explorer
1. In Desktop Mode, download **Explorer** from the [mod page](https://www.nexusmods.com/remnantfromtheashes/mods/136) and unzip it.
2. In Steam, right-click the game → **Manage** → **Browse local files**. Open **Remnant** → **Content** → **Paks**.
3. Put the **.pak** file in a folder named **~mods** there. Create the folder if it's missing, and use the same one for every such file.
4. Start the game. If it won't start, take the file out again.

Done when: sprinting in Ward 13 doesn't use stamina.
:::

:::step{#00-setup-mod-beams kind=prep priority=recommended est=5m when="mod:loot-beams" verify="Never tested through Proton on this Deck. To be confirmed while playing"}
### Install Extremely Larger Loot Beams
1. In Desktop Mode, download **ALotBiggerLootBeams XL** from the [mod page](https://www.nexusmods.com/remnantfromtheashes/mods/235) and unzip it.
2. In Steam, right-click the game → **Manage** → **Browse local files**. Open **Remnant** → **Content** → **Paks**.
3. Put the **.pak** file in a folder named **~mods** there. Create the folder if it's missing, and use the same one for every such file.
4. Start the game. If it won't start, take the file out again.

Dark Slivers keep their normal look.

Done when: the game starts normally. The first ring, amulet or trait book you find has a tall beam.
:::

:::step{#00-setup-mod-flash kind=prep priority=recommended est=5m when="mod:no-flashbang" verify="Never tested through Proton on this Deck. To be confirmed while playing"}
### Install Remove Checkpoint Flashbang
1. In Desktop Mode, download **Remove Flashbang** from the [mod page](https://www.nexusmods.com/remnantfromtheashes/mods/200) and unzip it.
2. In Steam, right-click the game → **Manage** → **Browse local files**. Open **Remnant** → **Content** → **Paks**.
3. Put the **.pak** file in a folder named **~mods** there. Create the folder if it's missing, and use the same one for every such file.
4. Start the game. If it won't start, take the file out again.

Done when: resting at a checkpoint no longer turns the screen white.
:::

:::step{#00-setup-mod-traits kind=prep priority=recommended est=5m when="mod:trait-cap-60" verify="Never tested through Proton on this Deck. Players disagree on whether it works on every character. To be confirmed while playing"}
### Install Trait Max Level Cap 60
1. In Desktop Mode, download **Trait Max Level Cap 60** from the [mod page](https://www.nexusmods.com/remnantfromtheashes/mods/57) and unzip it.
2. In Steam, right-click the game → **Manage** → **Browse local files**. Open **Remnant** → **Content** → **Paks**.
3. Put the **.pak** file in a folder named **~mods** there. Create the folder if it's missing, and use the same one for every such file.
4. Start the game. If it won't start, take the file out again.

It replaces two trait files that From Hell also changes. From Hell's fix for the [Amulet of Epicaricacy](db:trinkets/trk-amulet-of-epicaricacy) may stop working. Everything else stays.

Traits you raise above 20 stay there if you remove it later, until you reset your points. Don't add an experience-boosting mod beside it. A player reports that it breaks them.

Done when: the trait screen shows a maximum of 60.
:::

:::step{#00-setup-mod-slots kind=prep priority=recommended est=5m when="mod:extra-slots" verify="Never tested through Proton on this Deck. It is weeks old. Its author reports that it works beside Remnant: From Hell and Explorer. To be confirmed while playing"}
### Install Extra Ring and Amulet Slots
1. In Desktop Mode, download **ExtraRingAmuletSlots_P** from the [mod page](https://www.nexusmods.com/remnantfromtheashes/mods/239) and unzip it.
2. In Steam, right-click the game → **Manage** → **Browse local files**. Open **Remnant** → **Content** → **Paks**.
3. Put the **.pak** file in a folder named **~mods** there. Create the folder if it's missing, and use the same one for every such file.
4. Start the game. If it won't start, take the file out again.

Keep **_P** at the end of the file name. Before you ever remove it, take off the extra ring and amulet.

Done when: the character screen shows three ring slots and two amulet slots.
:::

:::step{#00-setup-mod-loot kind=prep priority=optional est=15m when="mod:auto-loot" verify="Newer Proton versions may fail to load the script loader. Never tested on this Deck. To be confirmed while playing"}
### Optional: install Auto Loot
Do this only once the game runs well without it. It needs a script loader called **UE4SS**.

1. From the [files page](https://www.nexusmods.com/remnantfromtheashes/mods/195?tab=files), download **AutoLoot V2** and the optional file **UE4SS V3.0.1 946**.
2. In the game's files, open **Remnant** → **Binaries** → **Win64**. Unzip the loader there, so that **dwmapi.dll** and a folder named **ue4ss** sit beside the game's program.
3. Unzip AutoLoot into **ue4ss** → **Mods**.
4. In Steam, open **Properties** → **General** and put this in the launch options: `WINEDLLOVERRIDES="dwmapi=n,b" %command%`
5. Start the game. If it won't start, delete **dwmapi.dll** and clear the launch options.
6. If the frame rate drops, open **UE4SS-settings.ini** and turn off **bUseUObjectArrayCache**.

Never switch characters from the main menu with this on. Close the game and start it again instead.

Done when: scrap dropped by an enemy is picked up without touching it.
:::

:::step{#00-setup-app-switching kind=prep priority=required est=5m learn="hb:04-healing#the-game-never-pauses" verify="R4 switching and sleep weren't tested with this game. To be confirmed while playing"}
### Bring this guide up with R4
**R4** (the upper right back button) shows this guide over the game, and **R4** again goes back. This needs the Deck setup from this app's **Help → Using it alongside a game**.

1. Start the **Game Guides** shortcut first, then the game. If Steam asks to quit an app, choose **Cancel**.
2. Press **R4** to bring the guide up, and **R4** again to return. In Gaming Mode the plugin pauses the game. In Desktop Mode nothing does.
3. The game itself **never pauses**, not even in its menus. Read at a checkpoint, in Ward 13 or in an area you've cleared.
4. Never use the Steam menu's **Exit Game** to switch: it closes the game.

Done when: you've gone to the guide and back, and the game carried on.
:::

:::step{#00-setup-start-game-once-airplane kind=prep priority=recommended est=5m verify="Offline play with both DLCs wasn't tested. To be confirmed while playing"}
### Start the game once in airplane mode
1. Close the game. Press the **…** button and turn on airplane mode.
2. Start the game and wait for the title screen.
3. Check that it still lists your characters, then turn airplane mode off again.

Done when: the game reached its title screen offline, or you know that it needs a connection.
:::

:::step{#00-setup-create-new-character-empty kind=prep priority=required est=5m learn="hb:05-hell#where-difficulty-is-chosen"}
### Create a new character in an empty slot
1. On the title screen, open the character list and pick an **empty** slot. Leave every older character alone: they were made without the mod.
2. Choose the **normal** mode, never Hardcore. A Hardcore character is deleted when it dies.
3. Set the difficulty to **Hell**. It's the last of the four settings, after Hard, Nightmare and Apocalypse. If the list still starts with Normal, the mod isn't loaded: go back to [its step](step:00-setup-install-from-hell).
4. Play the opening on the shore instead of skipping it. It teaches the controls.

Done when: your new character is standing on the shore.
:::

:::step{#00-setup-learn-controls kind=info priority=required est=5m learn="hb:01-basics#controls"}
### Learn the controls
- **Move and look:** left stick and right stick. **L3** sprints.
- **A** dodges. Without a direction it steps back. Near a ledge it vaults.
- **LT** aims and **RT** fires. Without aiming, **RT** swings your melee weapon.
- **X** reloads and interacts. **Y** changes gun. **B** crouches.
- **LB** uses the Dragon Heart, your healing item. **RB** uses the weapon mod.
- **D-pad** uses quick items. **R3** looks through a scope.
- The menu button opens your inventory. The game keeps running behind it.
:::
