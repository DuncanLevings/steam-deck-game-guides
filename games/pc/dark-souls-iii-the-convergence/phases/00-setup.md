---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Get the mod running well on the Deck, with its own save."
est: 50m
---

The Convergence is a mod for DARK SOULS III that changes nearly every item, spell and boss. Do these steps once and in order. The few that only a Deck can prove are marked.

:::step{#00-setup-base kind=prep priority=required est=8m}
### Start the game once without the mod
1. On the Deck, install **DARK SOULS III** from Steam. Under **Properties** → **DLC**, tick **Ashes of Ariandel** and **The Ringed City**. The mod crashes without them.
2. Start the game. In **System** (the gear), set **Launch Setting** to **Play Offline** and leave it there. The makers warn that playing online with mods gets your account restricted.
3. Make any character, load into the world and walk a few steps. The makers warn that new characters can break if the game was never played before.
4. Press **Menu** → **System** → **Quit Game**, wait for the title screen, then close the game.

If you already play the unmodded guide on this Deck, skip line 3. Leave that character alone: the mod gets its own save.

Done when: the plain game has saved one character, and you are back in Steam.
:::

:::step{#00-setup-exe kind=prep priority=required est=7m verify="The loader needs 1.15.0, and two players ran it that way on a Deck. The swap was not tried on this Deck. To be confirmed while playing"}
### Put in the older game file
The mod needs **DarkSoulsIII.exe** in version **1.15.0**. Steam installs 1.15.2.

1. Go to Desktop Mode: **Steam** button → **Power** → **Switch to Desktop**.
2. In Steam, select the game, press the gear, then **Manage** → **Browse local files**. Open the folder **Game**.
3. Rename **DarkSoulsIII.exe** to **DarkSoulsIII-1152.exe**. That is your way back.
4. Copy **DarkSoulsIII.exe** from the **Game** folder on your own PC, where the mod is already installed. A USB stick works.
5. No PC copy? Use [DS3 Downpatcher](https://www.nexusmods.com/darksouls3/mods/1876) on a copy of the Deck's own file. This way is untested.

**Never download a ready-made exe.** Some video guides link one, but those files come from strangers.

Done when: **Game** holds both files, and the title screen shows **App Ver. 1.15**.
:::

:::step{#00-setup-files kind=prep priority=required est=10m verify="Two players showed these files running on a Deck, but not on this one. To be confirmed while playing"}
### Copy the mod's files
Take them from your PC's **Game** folder. Otherwise download the manual file of version 2.2.1 from the [mod page](https://www.nexusmods.com/darksouls3/mods/672) and unzip it. It is 3.7 GB.

1. Copy these into the Deck's **Game** folder: **dinput8.dll**, **modengine.ini**, **HoodiePatcher.dll**, **HoodiePatcher.ini** and the whole folder **The Convergence**.
2. **Copy no saves from the PC.** This guide starts a new character.
3. Skip the small installer on the mod page. It is a Windows program.
4. In the game's **Properties** → **General** → **Launch Options**, put exactly this:

`WINEDLLOVERRIDES="dinput8=n,b" %command%`

5. In **Properties** → **Language**, pick **English**. Names can be missing otherwise.

Done when: all five are in **Game**, next to **DarkSoulsIII.exe**.
:::

:::step{#00-setup-save kind=prep priority=required est=3m}
### Give the mod its own save
1. Open **modengine.ini** in the text editor.
2. Change `useAlternateSaveFile=0` to `useAlternateSaveFile=1`.
3. Check that `blockNetworkAccess=1` and `loadLooseParams=1` are there. Without the second one, the mod's numbers don't load.
4. Leave the other lines as they are and save.

The mod now writes its characters to **DS30000.sl3**. The plain game keeps **DS30000.sl2**, in the same folder.

**Never load a modded character in the plain game, and never go online with one.** It can get your account punished.

Done when: all three settings are 1.
:::

:::step{#00-setup-test kind=prep priority=required est=8m learn="hb:01-whats-different#the-short-version"}
### Test it at the first bonfire
1. Start the game. The title screen should show **The Convergence**.
2. Your plain character should **not** be in the list. If it is, close the game and check the save setting.
3. Make a throwaway character and load in. Use a spell or a weapon skill and watch the **blue bar**: it should fill again slowly by itself.
4. Go through the graveyard to the first bonfire. It should offer **Level Up**, **Allot Estus** and **Alchemy Crafting**.
5. Quit to the title screen. Part 1 makes your real character.

- **Plain title screen:** check the launch option letter by letter.
- **Crash while loading in:** the exe is not 1.15.0.
- **The camera moves but you can't walk:** move the game to a Steam library with a shorter folder path.

Done when: the bonfire shows all three choices and the blue bar fills by itself.
:::

:::step{#00-setup-me3 kind=prep priority=optional est=3m grants="A second way to start the mod" ifSkipped="Nothing is lost if the test above worked" verify="The settings below are valid for this loader. Nobody was found who ran it with The Convergence on a Deck. To be confirmed while playing"}
### Optional: Use the loader me3 if the test failed
Skip this if the last step worked. Otherwise allow about 15 minutes.

1. In **Game**, delete **dinput8.dll** and **modengine.ini**, and empty the launch options. Keep the 1.15.0 exe.
2. Install **me3** with the line from [its own guide](https://github.com/garyttierney/me3/blob/main/docs/user-guide/installation.md), pasted into **Konsole**.
3. In your **Home** folder, make a folder **ds3mods**. Copy the folder **The Convergence** there and rename it **Convergence**. Copy both **HoodiePatcher** files there too.
4. In **ds3mods**, make a text file called **convergence.me3**:

```
profileVersion = "v1"
savefile = "Convergence.sl2"
start_online = false

[[supports]]
game = "ds3"

[[packages]]
path = '/home/deck/ds3mods/Convergence'

[[natives]]
path = '/home/deck/ds3mods/HoodiePatcher.dll'
```

5. In Steam choose **Games** → **Add a Non-Steam Game** → **Browse**, and add `/home/deck/.local/bin/me3`. Name it **DS3 Convergence**. Launch options:

`launch -p "/home/deck/ds3mods/convergence.me3"`

6. Start it and repeat the test. **From now on, always use this entry.**

If it crashes at the start, add the line `mem_patch = false` under `start_online`. me3 may copy your plain characters into the new save. Don't play them there.

Done when: the test above works from **DS3 Convergence**.
:::

:::step{#00-setup-frames kind=prep priority=required est=4m verify="One player's video on an LCD Deck showed 28 to 53 frames. Nothing was found for the OLED. To be confirmed while playing"}
### Set the graphics and frame rate
1. In the game's graphics settings, pick **1280 × 800** and quality **Medium**. Turn **motion blur** and **depth of field** off.
2. In the Deck's quick menu (the **...** button), open the performance page and cap the speed at **40**.
3. Once you play, stand in the open and turn round. If it stutters, lower **shadows**, then **effects**, then the overall quality to **Low**.
4. Still not steady? Cap it at **30**. An even 30 is easier to dodge in than a jumpy 40.

Done when: the picture is steady while you turn the camera outdoors.
:::

:::step{#00-setup-aspect-ratio kind=prep priority=optional est=8m when="mod:aspect-ratio" grants="The picture fills the whole Deck screen" ifSkipped="Thin black bars stay at the top and bottom" verify="Its author doesn't name version 1.15.0 or this mod, and the renamed file is an untested idea. To be confirmed while playing"}
### Optional: Test Any Aspect Ratio
Do this only after the test above works. Both mods want a file called **dinput8.dll**, so this one gets another name.

1. In Desktop Mode, download the main file from the [mod page](https://www.nexusmods.com/darksouls3/mods/2509) and unzip it in its own folder.
2. Rename **its** **dinput8.dll** to **debug.dll**. Don't touch the one already in **Game**.
3. Copy **debug.dll**, **DS3_ARFix.asi** and **DS3_ARFix.ini** into **Game**. The Convergence already looks for a file of that name.
4. Start the game. The black bars should be gone, and every sign from the test above must still be there.

If you start the game with me3, **Game** has no **dinput8.dll** of its own. Then keep the original file name and use these launch options:

`WINEDLLOVERRIDES="dinput8=n,b" %command% launch -p "/home/deck/ds3mods/convergence.me3"`

**If anything is wrong:** delete the three files and untick this mod in Game settings.

Done when: the picture fills the screen and The Convergence still runs.
:::

:::step{#00-setup-controls kind=prep priority=required est=3m verify="The mod adds no buttons. Switching with R4 was not tried while it runs. To be confirmed while playing"}
### Check the buttons and the way to this guide
This guide says LB, RB, LT and RT. On the Deck those are **L1, R1, L2 and R2**. **View** is the small button at the top left, **Menu** the one at the top right.

1. In the Deck's controller settings for this game, pick the plain **Gamepad** layout. Turn **gyro** off if tilting moves the camera.
2. Leave the **R4** back button free. It shows this guide and goes back to the game. See **Help → Using it alongside a game** in this app.
3. Start the **Game Guides** shortcut first, then the game.
4. The game's own menu never pauses it. Read at a bonfire until you trust the switch.

Done when: you've gone to the guide and back.
:::

:::step{#00-setup-saving kind=prep priority=required est=4m}
### Learn how the single autosave works
1. Each character has **one save**, and the game writes it all the time. You can't go back to an earlier moment.
2. Deaths, spent souls and people you hurt are kept. When a choice can't be undone, this guide says so first.
3. To stop, press **Menu** → **System** → **Quit Game** and wait for the title screen. Only then close the game or put the Deck to sleep.
4. Steam keeps no online copy of this save. Don't delete the game's data on the Deck.
5. For achievements, have the Deck online in Steam. The game itself stays on **Play Offline**. Tick them here by hand either way.

Done when: you know where **Quit Game** is.
:::

:::step{#00-setup-switch kind=info priority=required est=3m}
### Know how to go back to the plain game
Both guides use the same **Game** folder. To play the unmodded game again, do this in Desktop Mode:

1. Move **dinput8.dll**, **modengine.ini** and both **HoodiePatcher** files out of **Game** into a folder of your own. The folder **The Convergence** may stay.
2. Rename the 1.15.0 exe to **DarkSoulsIII-1150.exe**, and **DarkSoulsIII-1152.exe** back to **DarkSoulsIII.exe**.
3. Empty the launch options, or use the ones from the other guide.
4. Check the title screen: **1.15.2**, and no Convergence logo. Only then load a plain character. The mod's characters are not in the list: they are in the other save file.

Reverse the lines to come back. If Steam updates or repairs the game, it puts 1.15.2 in again, so swap the exe once more.

Done when: you know which files make the difference.
:::
