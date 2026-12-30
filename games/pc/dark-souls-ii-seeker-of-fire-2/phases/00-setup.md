---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Install the overhaul on a clean copy and test it before you start."
est: 50m
---

Install the overhaul on a clean copy and test it before you start. Do the steps in this order, because each one builds on the last. You only do this once.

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

:::step{#00-setup-save kind=prep priority=required est=6m learn="hb:01-basics#saving" verify="The folder is worked out from how Steam lays out other Windows games on a Deck. It wasn't checked on this one. To be confirmed while playing"}
### Keep your old save apart
Have you never played this game on the Deck? Then there is nothing to keep. Tick this and go on.

The overhaul uses **the same save file** as the game without mods. A character from one isn't safe in the other. This step only looks after old characters. It isn't a way to undo anything in this playthrough.

1. In Desktop Mode, open the file manager and show hidden files.
2. In the Steam library folder that holds the game, go to **steamapps** → **compatdata** → **335300** → **pfx** → **drive_c** → **users** → **steamuser** → **AppData** → **Roaming**.
3. Copy the whole **DarkSoulsII** folder to your Documents, **once**, before you add the overhaul.
4. From now on, never load an old character with the overhaul on. Always start a new one.

Done when: your old save sits in Documents, or you had none.
:::

:::step{#00-setup-overhaul kind=prep priority=required est=12m learn="hb:16-differences#known-bugs"}
### Add Seeker of Fire 2 and its update
You need two files from the [download page](https://www.nexusmods.com/darksouls2/mods/978?tab=files), and an account on that site.

1. In Desktop Mode, download the **main file 2.1.5** (about 1 GB) and the **update 2.1.6**. Don't take the **Seamless Co-op** version.
2. Unzip each one into its own folder.
3. In Steam choose **Manage** → **Browse local files** and open the **Game** folder. If an older copy of this overhaul is in there, delete it first.
4. From 2.1.5, copy **dinput8.dll**, **modengine.ini** and the folder **SeekerOfFire_2** into **Game**, next to the game's **.exe**.
5. From 2.1.6, copy **only** its **SeekerOfFire_2** folder over the first. Choose to merge the folders and replace files. Leave **SeekerOfFire_Seamless** out.

The order matters. The update is tiny and only replaces a few files of the main download.

Done when: **Game** holds all three parts, with the update copied last.
:::

:::step{#00-setup-offline kind=prep priority=required est=3m verify="Nobody was found saying whether achievements unlock with the network block on. The next part tests it with the first one. To be confirmed while playing"}
### Check that the overhaul keeps you offline
Playing online with changed files can get your account banned from this game's servers. The overhaul has a switch that blocks its connection.

1. Open **modengine.ini** in the **Game** folder with a text editor.
2. Find the line that starts with **blockNetworkAccess**. It must say `blockNetworkAccess=1`.
3. If it says **0**, change it to **1** and save. Some early downloads of 2.1.5 had it wrong.

Never turn this off. The route needs no other player. Steam itself can stay online.

Done when: the line reads `blockNetworkAccess=1`.
:::

:::step{#00-setup-launch-option kind=prep priority=required est=3m}
### Set the launch option
Without this line, the Deck uses its own **dinput8** in place of the overhaul's. Then parts of the overhaul, or all of it, don't load.

1. In Steam, select the game and press the gear icon, then **Properties** → **General**.
2. In **Launch Options**, put exactly this:

`WINEDLLOVERRIDES="dinput8=n,b" %command%`

Any other mod you add has to share this one line. Its step gives you the new version.

Done when: the line stands in **Launch Options**.
:::

:::step{#00-setup-textures kind=prep priority=required est=3m}
### Set textures and characters to High
The overhaul needs the high-quality files. On lower settings it can load forever or crash when you make a character.

1. Start the game. On the title screen, open the picture settings.
2. Set the **texture** quality to **High**, and the **character** quality to **High** too.
3. If you need more speed later, lower other things. Keep **shadows** at **Low** or higher.

Done when: both settings read **High**.
:::

:::step{#00-setup-test kind=prep priority=required est=5m verify="No report was found for versions 2.1.5 or 2.1.6 on a Deck. To be confirmed while playing"}
### Test that the overhaul is running
1. Start a **new character** and walk to the house: along the path and over the small bridge. **Keep out of the gap with glowing flies and a warning sign**, on the right in the first clearing. Talk to the women inside until you see the list of classes.
2. The list should have a **Thief** and a **Hunter** in it. An **Explorer** or a **Bandit** means that the overhaul isn't loaded.
3. If it isn't loaded, check the launch option letter by letter. Then check that **dinput8.dll** sits right beside the game's **.exe**.
4. If the screen hangs at the house, set the textures to High again.
5. Turn off anything that draws over the game, such as Discord. It can crash it.

Part 1 helps you choose a class and gift. Make your character, then come back here for the next steps.

**To remove the overhaul:** delete the three parts from **Game** and empty the launch options. Then use **Properties** → **Installed Files** → **Verify integrity**. Its characters aren't safe to load afterwards.

Done when: you see **Thief** and **Hunter** in the list.
:::

:::step{#00-setup-controls kind=prep priority=required est=3m learn="hb:01-basics#controls" verify="The button layout comes from written lists and wasn't tested on this Deck. To be confirmed while playing"}
### Set the jump button
This guide says LB, RB, LT and RT. On the Deck those are **L1, R1, L2 and R2**.

1. As soon as you can move, press **Start**, then **System** → **Game Options**.
2. Set **Jump controls** to **clicking the left stick**. On **B**, you can jump off a ledge when you meant to roll.
3. Turn **Subtitles** on.
4. Leave the **R4** back button free. It brings up this guide.

The overhaul lets you jump without running first. Don't press the stick in by accident near a drop.

Done when: clicking the left stick makes you jump.
:::

:::step{#00-setup-saving kind=prep priority=required est=2m learn="hb:01-basics#saving"}
### Learn how saving works
1. Each character has **one save**, and the game writes it by itself all the time. You can't go back to an earlier moment.
2. Deaths, spent souls and people you hurt are kept. When a choice can't be undone, this guide says so first.
3. To stop playing, press **Start**, then **System** → **Quit Game**. Wait for the title screen before you close the game.
4. Never use the Steam menu's **Exit Game** in the middle of play.

The save stays on this Deck. Steam keeps no copy online for this game, so don't delete the game's data. Use **Quit Game** now and then even in a long session: one player lost an hour to a crash.

Done when: you've used **Quit Game** once and carried on from the title screen.
:::

:::step{#00-setup-app-switching kind=prep priority=required est=3m verify="R4 switching wasn't tested with this game. To be confirmed while playing"}
### Bring this guide up with R4
**R4** (the upper right back button) shows this guide over the game, and **R4** again goes back. This needs the Deck setup from this app's **Help → Using it alongside a game**.

1. Start the **Game Guides** shortcut first, then the game. If Steam asks to quit an app, choose **Cancel**.
2. Press **R4** to bring the guide up, and **R4** again to return. In Gaming Mode the plugin pauses the game. In Desktop Mode nothing does.
3. The game's own menu never pauses it. Until you trust the switch, read at a bonfire with nothing chasing you.

Done when: you've gone to the guide and back, and the game carried on.
:::

:::step{#00-setup-sleep kind=prep priority=required est=2m verify="Nobody was found reporting how this game wakes from sleep on a Deck. To be confirmed while playing"}
### Put the Deck to sleep safely
1. Before the Deck sleeps, choose **Quit Game** and wait for the title screen. Your progress is then safe whatever happens.
2. Press the power button.
3. After waking, check that the buttons work before you load your character. If they don't, close the game and start it again.

Done when: you've slept and woken the Deck once at the title screen.
:::

::::step{#00-setup-lighting kind=prep priority=optional est=20m when="mod:lighting-engine" grants="New lighting, shadows and fog" ifSkipped="The game looks as it was made and runs faster" verify="Players report bright white areas and stutter with this overhaul, and one gives 30 to 35 frames a second on a Deck. It wasn't tested on this one. To be confirmed while playing"}
### Optional: Install DS2 Lighting Engine
Play an hour without it first. It is heavy for the Deck. If the game slows down with it, remove it.

1. In Desktop Mode, download the main file (**not** the PathTracing one) from the [mod page](https://www.nexusmods.com/darksouls2/mods/1146) and unzip it.
2. Copy its files into the **Game** folder and let them replace the old ones.
3. It comes with ready settings files for the Deck. Use one of them, renamed **ds2le_user_settings.ini**.
4. In **SeekerOfFire_2**, move the folder **filter** out to your Documents. It clashes with the new lighting.
5. Change the launch option to: `WINEDLLOVERRIDES="dinput8,dxgi=n,b" %command%`
6. In the game, set the picture quality to **High** and anti-aliasing off.
7. Give a back button other than R4 the **F1** key. It opens the mod's menu.

:::variant{when="mod:fps-unlock"}
With DS2 FPS Unlock as well, use this launch option instead: `WINEDLLOVERRIDES="dinput8,dxgi,xinput1_3=n,b" %command%`. If the screen stays black, turn the Steam overlay off for the game.
:::

**Black screen:** rename **dxgi.dll** to **d3d11.dll** and write `d3d11` in place of `dxgi` in the launch option.

**To remove it:** delete **dxgi.dll** and the mod's folders, and put **filter** back. Take its name out of the launch option, then use **Properties** → **Installed Files** → **Verify integrity**. Check afterwards that the overhaul's three parts are still in **Game**.

Done when: the game starts, and it holds a speed you're happy with.
::::

::::step{#00-setup-fps kind=prep priority=optional est=10m when="mod:fps-unlock" grants="The picture fills the whole Deck screen" ifSkipped="Thin black bars stay at the top and bottom" verify="No report was found of this mod together with the overhaul, or on a Deck. To be confirmed while playing"}
### Optional: Fill the screen with DS2 FPS Unlock
Use this mod **only** to remove the black bars. Leave the frame rate at 60.

1. In Desktop Mode, download the Scholar version from the [mod page](https://www.nexusmods.com/darksouls2/mods/1740) and unzip it.
2. Copy its files into **Game**, next to the game's **.exe**. Its loader must be called **xinput1_3.dll**.
3. Never use the name **dinput8.dll** for it. That one belongs to the overhaul, and there can only be one.
4. Open the mod's settings file. Turn **FixAspect** on and set **FPSUnlock=false**.
5. Change the launch option to: `WINEDLLOVERRIDES="dinput8,xinput1_3=n,b" %command%`
6. Start the game and check that the buttons still work.

:::variant{when="mod:lighting-engine"}
With DS2 Lighting Engine as well, use this launch option instead: `WINEDLLOVERRIDES="dinput8,dxgi,xinput1_3=n,b" %command%`
:::

**To remove it:** delete the files you added and take its name out of the launch option.

Done when: the bars are gone and the controls work.
::::

:::step{#00-setup-sprint-jump kind=prep priority=optional est=5m when="mod:sprint-jump" grants="You only jump while running, as in the game without mods" ifSkipped="You can jump from a standstill" verify="It was made for version 2.1. Whether it is safe on top of 2.1.6 isn't known, because it may bring back older files. To be confirmed while playing"}
### Optional: Install Restore Sprint to Jump
Only add this if you keep jumping by accident.

1. On the overhaul's [download page](https://www.nexusmods.com/darksouls2/mods/978?tab=files), find it among the optional files.
2. Look inside before you copy it. Note which files in **SeekerOfFire_2** it would replace, and keep the old ones somewhere safe.
3. Copy it in **last**, after the 2.1.6 update.
4. Start the game and try a jump from a standstill, then from a run.

**To remove it:** put the old files back.

Done when: you only jump while running, and the game still starts.
:::
