---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Get the unmodded game running well on the Deck."
est: 75m
---

Do these steps once and in this order, because each builds on the last. The game alone takes about 45 minutes, and the mods that start ticked add about 30.

:::step{#00-setup-install kind=prep priority=required est=12m verify="Valve rates the game Verified, but it wasn't tested on this Deck. To be confirmed while playing"}
### Install a fresh copy on the Deck
1. On the Deck, open **DARK SOULS III** in your Steam library and press **Install**. Check that both expansions, **Ashes of Ariandel** and **The Ringed City**, are ticked under the game's **Properties** → **DLC**.
2. If Steam offers to copy the game from another computer, choose the normal download. The copy on your PC has another version of the game's mod files in it, and those could come along.
3. Don't bring the save from the PC over either. This guide starts a new character.
4. In the Deck's quick menu (the **...** button), open the performance page and set the refresh rate to **60 Hz**.
5. Start the game once while the Deck is online. Wait for the title screen, then close it.

**If it won't start:** open the game's **Properties** → **Compatibility** and pick **Proton 9.0**.

Done when: the game reaches its title screen on the Deck.
:::

:::step{#00-setup-clean kind=prep priority=required est=5m}
### Check it isn't loading a mod
Do this before you add anything yourself. Leftover files can change enemies, items and prices without any warning.

1. Go to Desktop Mode: press the **Steam** button, then **Power** → **Switch to Desktop**. The **Return to Gaming Mode** icon there brings you back.
2. Open Steam, select the game, press the gear icon, then **Manage** → **Browse local files**.
3. Open the folder **Game**. It holds **DarkSoulsIII.exe**.
4. Look for **dinput8.dll** and **modengine.ini**. A fresh copy has neither.
5. If you find one, the copy isn't clean. Uninstall the game, delete the leftover **DARK SOULS III** folder, then install it again.
6. In the game's **Properties** → **General**, the **Launch Options** line should be empty.
7. Start the game. The title screen should show **App Ver. 1.15.2**.

Done when: neither file is in **Game**, and the title screen shows 1.15.2.
:::

:::step{#00-setup-offline kind=prep priority=required est=3m}
### Set the game to play offline
Offline, no other player can invade you, and nothing you add can put your account at risk.

1. On the title screen, open **System** (the gear) and find the **Network** page.
2. Set **Launch Setting** to **Play Offline**. Some versions of the text say **Start Offline**.
3. Close the game and start it again.

This only stops the game from connecting to its own servers. Steam itself can stay online. Computer-controlled helpers and invaders still appear, and the route uses them.

Done when: the game goes to its title screen without trying to log in.
:::

:::step{#00-setup-picture kind=prep priority=required est=6m verify="Deck players report different speeds for the same settings. To be confirmed while playing"}
### Set the graphics and frame rate
1. In the game's graphics settings, set the resolution to **1280 × 800** and the overall quality to **Medium**.
2. Turn **motion blur** and **depth of field** off. The picture gets clearer and costs less.
3. Leave the frame rate at **60** in the game.
4. Come back to this once you have a character and stand in the open. If the picture stutters, lower **shadows** first, then **lighting** and **effects**.
5. If it still isn't steady, cap the speed at **45** or **40** in the Deck's quick menu. An even 40 feels better than a jumpy 60.

Without extra files, thin black bars at the top and bottom are normal. The game is made for a wider screen.

Done when: the title screen and menus are sharp, and you know where the frame limit is.
:::

:::step{#00-setup-pause kind=prep priority=optional est=8m when="mod:ds3-pause" grants="A real pause" ifSkipped="The game never pauses, so you stop at bonfires" verify="It starts a second program beside the game, and nobody was found reporting that on a Deck. To be confirmed while playing"}
### Optional: Add DS3 Pause
1. In Desktop Mode, download the main file from the [mod page](https://www.nexusmods.com/darksouls3/mods/2439) and unzip it.
2. Copy **dinput8.dll** and **DS3 Pause.exe** into **Game**, next to **DarkSoulsIII.exe**.
3. In the game's **Launch Options**, put exactly this:

`WINEDLLOVERRIDES="dinput8=n,b" %command%`

4. Start the game, load in, then hold **View** and **Menu** together for half a second and let go. Everything should freeze. Do it again to go on.

It only works while the game is offline.

**If nothing freezes or the game won't start:** delete the two files, empty the launch options and untick this mod in Game settings.

Done when: the game freezes and carries on.
:::

::::step{#00-setup-intro-skip kind=prep priority=optional est=5m when="mod:intro-skip" grants="No logos at the start" ifSkipped="You press a button to skip each logo" verify="The author tested it on another Linux computer, not on a Deck, and the launch option is not in the author's instructions. To be confirmed while playing"}
### Optional: Skip the logos with darksouls3-mod
1. In Desktop Mode, open the [mod page](https://github.com/samuel-cavalcanti/darksouls3-mod) and download the newest release.
2. Copy **d3dcompiler_43.dll** into **Game**, next to **DarkSoulsIII.exe**.
3. In the same folder, make a text file called **mod_ds3.ini** with these four lines:

```
fps = 60.0
center_x = false
enable_borderless = false
skip_intro = true
```

4. In the game's **Launch Options**, put `WINEDLLOVERRIDES="d3dcompiler_43=n,b" %command%`

:::variant{when="mod:ds3-pause"}
With DS3 Pause as well, use one line for both: `WINEDLLOVERRIDES="dinput8,d3dcompiler_43=n,b" %command%`
:::

:::variant{when="mod:post-processing | mod:max-drop-rate"}
Skip this step. The mod loader further down already skips the logos.
:::

**If the game won't start:** delete the two files, take the name out of the launch options and untick this mod in Game settings.

Done when: the game goes straight to its title screen.
::::

:::step{#00-setup-aspect-ratio kind=prep priority=optional est=8m when="mod:aspect-ratio" grants="The picture fills the whole Deck screen" ifSkipped="Thin black bars stay at the top and bottom" verify="The launch option is the author's own for the Deck, but the mod is days old and no player report was found. To be confirmed while playing"}
### Optional: Fill the screen with Any Aspect Ratio
1. In Desktop Mode, download the main file from the [mod page](https://www.nexusmods.com/darksouls3/mods/2509) and unzip it.
2. Copy **dinput8.dll**, **DS3_ARFix.asi** and **DS3_ARFix.ini** into **Game**, next to **DarkSoulsIII.exe**.
3. In the game's **Launch Options**, put exactly this:

`WINEDLLOVERRIDES="dinput8=n,b" %command%`

4. Start the game. The bars should be gone, with your health at the top edge and your items at the bottom edge once you play.

It is already set to 1280 × 800 and 60 frames. It also keeps the game offline and skips the logos.

**If the bars are still there:** check the launch option letter by letter. Then look in **Game** for a new file called **DS3_ARFix.log**. If it is missing, the mod never started.

**If the game won't start:** delete the three files, empty the launch options and untick this mod in Game settings.

Done when: the title screen fills the whole display.
:::

::::step{#00-setup-loader kind=prep priority=optional est=12m when="mod:post-processing | mod:max-drop-rate" grants="A way to add changed game files without replacing the originals" ifSkipped="Mods that change game files can't be used" verify="One Linux player ran this game with the loader in the same way, but no report was found from a Deck. To be confirmed while playing"}
### Optional: Install the mod loader me3
me3 reads changed files from its own folder, so the game's files stay untouched. Do all of this in Desktop Mode.

1. Open **Konsole** and paste this line from [me3's own guide](https://github.com/garyttierney/me3/blob/main/docs/user-guide/installation.md), then press Enter:

`curl --proto '=https' --tlsv1.2 -sSfL https://github.com/garyttierney/me3/releases/latest/download/installer.sh | sh`

2. A last message that me3 is **not available on PATH** is fine. It is installed.
3. In your **Home** folder, make a folder called **ds3mods**. In it, make a text file (right-click → **Create New** → **Text File**) called **ds3.me3** with these lines:

```
profileVersion = "v1"
start_online = false

[[supports]]
game = "ds3"
```

4. In Steam choose **Games** → **Add a Non-Steam Game** → **Browse**. Type `/home/deck/.local/bin/me3` as the file name and add it.
5. Open the new entry's **Properties**. Call it **DS3 with mods**. Leave **Compatibility** off. As launch options put exactly this:

:::variant{when="mod:aspect-ratio | mod:ds3-pause"}
`WINEDLLOVERRIDES="dinput8=n,b" %command% launch -p "/home/deck/ds3mods/ds3.me3"`

The first part is for the **dinput8.dll** you added. me3 doesn't use that file name, so the two don't collide.
:::

:::variant{when="!mod:aspect-ratio & !mod:ds3-pause"}
`launch -p "/home/deck/ds3mods/ds3.me3"`
:::

:::variant{when="mod:aspect-ratio"}
Both me3 and your screen mod skip the logos. Let only one do it: in **Game**, open **DS3_ARFix.ini** and under **[Intro]** set `Skip = false`.
:::

6. Start **DS3 with mods**. You should reach the title screen. **From now on, always start the game with this entry.** The normal one starts it without the loader's mods, but both use the same save.

:::variant{when="mod:aspect-ratio"}
Check that the picture still fills the screen. If the bars are back, the launch options above have a typing mistake.
:::

**"Unable to find installation of Proton":** in the normal entry's **Properties** → **Compatibility**, pick **Proton Experimental**, start the game once that way, then try again.

**You can move the camera but not walk:** move the game to a Steam library with a shorter folder path.

**If it never works:** go back to the normal entry and untick every mod that needs me3 in Game settings.

Done when: **DS3 with mods** reaches the title screen.
::::

:::step{#00-setup-post-processing kind=prep priority=optional est=6m when="mod:post-processing" grants="A clearer picture with less bloom and blur" ifSkipped="The game looks as it was made" verify="The author names this loader as the way to install it, but its download couldn't be opened, so the folder names inside may differ. To be confirmed while playing"}
### Optional: Add Improved Post-Processing
1. In Desktop Mode, download the main file from the [mod page](https://www.nexusmods.com/darksouls3/mods/2160) and unzip it.
2. In **ds3mods**, make a folder called **picture**.
3. Copy the mod's game files in. They are the folders with plain names such as **param**, not a folder called **mod** around them. If there is a **mod** folder, copy what is inside it.
4. Add these lines at the end of **ds3.me3**:

```
[[packages]]
path = 'picture'
```

5. Start **DS3 with mods** and check that you reach the title screen. Once you have a character, look at the corners of the screen. They should no longer be darker than the middle.

**If nothing changed:** the files probably sit one folder too deep in **picture**.

**If the game won't start:** take the two lines out again and untick this mod in Game settings.

Done when: the game starts with **picture** in the file.
:::

::::step{#00-setup-drop-rate kind=prep priority=optional est=6m when="mod:max-drop-rate" grants="Covenant and rare items drop every time, which saves hours of farming" ifSkipped="You farm the covenant items at the normal rate, roughly 11 to 13 hours in all" verify="The page only describes replacing the game's own file. The loader reads that file from its folder on Windows, but nobody was found using this mod that way on a Deck. To be confirmed while playing"}
### Optional: Add Max Drop Rate
1. In Desktop Mode, download the main file from the [mod page](https://www.nexusmods.com/darksouls3/mods/2126) and unzip it.
2. It is a single file, **Data0.bdt**. Its own instructions replace the game's file with it. Don't do that. In **ds3mods**, make a folder called **drops** and copy it in there.
3. **Data0.bdt** must lie directly in **drops**, not in a folder inside it.
4. Add these lines at the very end of **ds3.me3**, after everything else:

```
[[packages]]
path = 'drops'
```

5. Start **DS3 with mods** and check that you reach the title screen.

The real test comes with the first farm in this guide: a covenant item should drop from nearly every kill there.

:::variant{when="mod:post-processing"}
**Improved Post-Processing** changes other files, the ones for the picture, so both work together.
:::

**If the game won't start, or items still drop rarely:** take the two lines out and untick this mod in Game settings. The farms then work as described without it.

Done when: the game starts with **drops** in the file.
::::

:::step{#00-setup-controls kind=prep priority=required est=5m learn="hb:01-basics#controls"}
### Check the controls
This guide says LB, RB, LT and RT. On the Deck those are **L1, R1, L2 and R2**. **View** is the small button at the top left of the screen, **Menu** the one at the top right.

1. On the entry you start the game with, open the Deck's controller settings. Choose the plain **Gamepad** layout if another one is active.
2. If the camera moves when you tilt the Deck, turn **gyro** off there.
3. Leave the **R4** back button free. It brings up this guide.
4. When the game asks for a name and no keyboard appears, press **Steam** and **X** together.
5. Part 1 makes your character and lets you try the buttons. The three to remember: click the **right stick** near an enemy to lock on, hold **B** to run, and click the **left stick** while running to jump.

Done when: the plain **Gamepad** layout is on, and the sticks and buttons work in the title menu.
:::

:::step{#00-setup-saving kind=prep priority=required est=3m learn="hb:01-basics#saving"}
### Learn how the single autosave works
1. Each character has **one save**, and the game writes it by itself all the time. You can't go back to an earlier moment.
2. Deaths, spent souls, used items and people you hurt are kept. When a choice can't be undone, this guide says so first.
3. To stop playing, press **Menu**, choose **System** → **Quit Game** and wait for the title screen. Only then close the game.
4. Never use Steam's **Exit Game** in the middle of play, unless the game hangs.
5. Steam keeps no copy of this game's saves online. Don't delete the game's data on the Deck, or your character is gone.

Done when: you know where **Quit Game** is, and that a loss can't be undone.
:::

:::step{#00-setup-online kind=prep priority=required est=2m verify="Players disagree about achievements earned while Steam itself is offline, for this game and for others on the Deck. To be confirmed while playing"}
### Keep Steam online for achievements
The whole game works without internet. Only the achievements care.

1. The safe way is to have the Deck online whenever one is due. The steps that earn one show it.
2. Leave the game's own setting on offline. The two don't get in each other's way.
3. If one was due while you had no internet, reconnect and look at the game's achievement list in Steam. In this guide, you tick the step yourself either way.

Done when: the Deck is online, and Steam shows the game's achievement list.
:::

:::step{#00-setup-app-switching kind=prep priority=required est=6m verify="R4 switching wasn't tested with this game. To be confirmed while playing"}
### Bring this guide up with R4
**R4** (the upper right back button) shows this guide over the game, and **R4** again goes back. This needs the Deck setup from this app's **Help → Using it alongside a game**.

1. Start the **Game Guides** shortcut first, then the game. If Steam asks to quit an app, choose **Cancel**.
2. Press **R4** to bring the guide up, and **R4** again to return. In Gaming Mode the plugin pauses the game. In Desktop Mode nothing does.
3. The game's own menu never pauses it. Until you trust the switch, read at a bonfire with nothing chasing you.

**If R4 does nothing:** press the **Steam** button and pick the guide or the game from the list of running apps.

Done when: you've gone to the guide and back, and the game carried on.
:::

:::step{#00-setup-sleep kind=prep priority=required est=3m verify="One player had crackling sound after waking the Deck, and little else is reported. To be confirmed while playing"}
### Put the Deck to sleep safely
1. Before the Deck sleeps, choose **Quit Game** and wait for the title screen. Your progress is then safe whatever happens.
2. Press the power button.
3. After waking, check the sound and the buttons before you load your character. If something is wrong, close the game and start it again.

Done when: you've slept and woken the Deck once at the title screen.
:::
