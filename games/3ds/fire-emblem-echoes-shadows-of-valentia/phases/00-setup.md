---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Get the game, the extra files and the retry method working on the Deck before you start."
est: 70m
deathRisk: low
---

Get everything working once, on a throwaway file. After this, the only way back from a mistake is the game's own save.

:::step{#00-setup-add-the-game-and-update-to-azahar kind=prep priority=required est=15m learn="hb:01-links#steam-deck"}
### Install Azahar, the game and the update
Azahar is the 3DS emulator. Use version **2126.1**, not the newest one. If you set it up for another 3DS guide, start at action 4.

1. In **Desktop Mode**, open Azahar's **GitHub releases** page ([Links](hb:01-links#steam-deck)), find **2126.1** and download `azahar.AppImage` (103,660,024 bytes), not the Wayland variant. Rename it to `azahar-2126.1.AppImage` and move it to `/home/deck/Applications/`.
2. In **Konsole**, run `sha256sum ~/Applications/azahar-2126.1.AppImage`. It must show `056cca821a4880f58a5ddc50adfb37daf8e25275ac35709799c0d8cd3ef29072`. If not, download it again.
3. Right-click the file → **Properties** → **Permissions** → tick **Is executable**. Then in **Steam**: **Games** → **Add a Non-Steam Game to My Library** → **Browse**, and add it.
4. On your PC, in `D:\Steam Deck Game Files\3DS`, extract the `.3ds` file from `Fire Emblem Echoes - Shadows of Valentia (USA) (En,Fr,Es).zip`. It needs 2.1 GB. Keep the zip as your backup.
5. Copy to the Deck, for example to `/home/deck/ROMs/3ds/`: that `.3ds` file and `Fire Emblem Echoes - Shadows of Valentia (USA) (v1.1, v1056) (Update).cia` (3,130,304 bytes).
6. Start Azahar with the Steam shortcut. Double-click the empty game list and add the folder.
7. **File** → **Install CIA**, then pick the **Update** file. Wait for the message that says it's installed.
8. Start the game, wait for the title screen, then close it with **File** → **Exit**.

Done when: the update is installed and the game has reached its title screen once.
:::

:::step{#00-setup-switch-between-the-game-and-this-guide kind=prep priority=required est=4m verify="Switching with R4 has been checked on the Deck with another game, not yet with Azahar. To be confirmed while playing"}
### Switch between the game and this guide
**R4** shows this guide over the game, and R4 again goes back. It needs the Deck setup in this app's **Help → Using it alongside a game**.

1. Start the **Game Guides** shortcut first, then Azahar. If Steam asks to quit an app, choose **Cancel**.
2. In Azahar: **Emulation** → **Configure** → **General**, tick **Pause emulation when in background**.
3. Press **R4**, then **R4** again. You should be back where you were. You can switch at any moment except while the game saves.
4. Never leave with the Steam menu's **Exit Game**. It closes the game without saving.

Done when: you've switched to the guide and back.
:::

:::step{#00-setup-map-the-buttons kind=prep priority=required est=5m learn="hb:02-basics#the-battle-screen"}
### Map the Deck's buttons
Skip this if you mapped them for another 3DS guide.

1. **Emulation** → **Configure** → **Controls**. Click each 3DS button, then press the Deck control:
   - **A** → right face button (**B**). **B** → bottom (**A**). **X** → top (**Y**). **Y** → left (**X**). The 3DS positions stay the same, so the game's prompts match your thumbs.
   - **L** → **L1**. **R** → **R1**. **ZL** and **ZR** → **L2** and **R2**.
   - **Start** → **Menu** (☰). **Select** → **View** (⧉).
   - **D-pad** → D-pad. **Circle Pad** → left stick.
2. Leave **Home**, **Power**, **L4**, **L5**, **R4** and **R5** empty.

Done when: every button in the list does what its 3DS name says.
:::

:::step{#00-setup-set-the-two-screens-and-the-swap-button kind=prep priority=required est=8m verify="The layout sizes come from Azahar's code, and back buttons that send keyboard keys to Azahar haven't been tried on a Deck. To be confirmed while playing"}
### Set the two screens and the back buttons
In battle, the top screen shows the map and the lower one the full details of the selected unit. In dungeons, the lower screen holds the map. Keep both in view.

1. **View** → **Screen Layout** → **Large Screen**.
2. **Emulation** → **Configure** → **Layout**: set the **large screen proportion** to **2** and the **small screen position** to **bottom right**.
3. **View** → **Fullscreen** (**F11**).
4. **Steam button** → **Controller Settings**. If the shortcut uses an EmuDeck template, change it to the plain **Gamepad** template. EmuDeck's puts emulator functions on **Select + L1** and **Select + R1**.
5. **Edit Layout** → **Back Grips**:
   - **L4**: keyboard **F9**, which swaps the two screens.
   - **L5**: keyboard **F6**, which restarts the game. In its settings (gear icon) → **Activators**, change **Regular Press** to **Long Press**.
   - **R5**: keyboard **Left Control**, then **Add extra command** → keyboard **Q**. Together they close Azahar.
   - **R4**: nothing. It brings up this guide.

Done when: you can read both screens, L4 swaps them and holding L5 restarts the game.
:::

:::step{#00-setup-set-the-picture-and-lock-out-save-states kind=prep priority=required est=6m}
### Set the picture and clear the shortcuts
1. **Emulation** → **Configure** → **Graphics**:
   - Renderer **OpenGL**, internal resolution **3x**.
   - **Disable Right Eye Rendering**: **off**. Switched on, it has frozen this game's title screen.
   - **Asynchronous shader compilation**: **off**. It makes characters flicker or vanish.
2. **Emulation** → **Configure** → **Hotkeys**. Clear the keyboard key **and** the controller column for every entry that saves or loads a state, for **Advance Frame**, for every **speed** or **turbo** entry, and for **Toggle Screen Layout**.
3. Keep **Swap Screens** (F9), **Restart Emulation** (F6) and the exit key (Ctrl+Q).
4. Leave cheats off.
5. In the game, press **Select + L1** and **Select + R1**. Azahar should show no message.

Done when: the picture settings are as listed and the cleared entries have no key and no button.
:::

:::step{#00-setup-add-the-mod-files kind=prep priority=required est=7m when="mod:lunatic" learn="hb:01-links#game,hb:03-changes#enemies" verify="Nobody has reported these files on a Steam Deck, and their author hasn't tested them with update 1.1. No file is in both, so they should work together. To be confirmed while playing"}
### Add the files for the harder game
Do this before you start any file. World-map enemies that a save already holds don't change afterwards.

1. Download `151.7z` (296,935 bytes) from the page in [Links](hb:01-links#game).
2. Close the game. In Azahar, right-click the game → **Open** → **Mods Location**. The folder `00040000001B4000` opens.
3. Extract the archive in **Dolphin** (right-click → **Extract**). Inside `v1.5.1` is a folder named `romfs`. Copy that whole folder into `00040000001B4000`.
4. Check the result: `00040000001B4000/romfs` holds the folders `Data`, `asset` and `m`, with no extra folder in between.
5. Start the game. It must reach the title screen. If it hangs, make sure you started the **2126.1** shortcut.

Done when: the three folders sit directly inside `romfs` and the game starts.
:::

::::step{#00-setup-test-the-first-battle kind=prep priority=required est=12m learn="hb:02-basics#goal-of-this-guide"}
### Test the first battle
Use a throwaway file, only to see that the game runs well.

1. In **Gaming Mode**, start the game. Choose **New Game**, **Hard**, **Classic**.
2. Play the first battle. Keep the children in the south, out of reach, and let **Mycen** fight.
3. Watch a few fights with animations on. A short stutter the first time an effect appears is normal.
4. If it stays slow, change **one** thing at a time: internal resolution **2x**, then **native**, then battle animations off in the game's options.
5. After the win, follow the story in **Ram Village** until three people have joined. Only then can you leave it, which you need for the extra maps. Keep the file open for the next step.

You can't test dungeons yet. If a strange texture fills the view when you run in the first one, raise the **stereoscopic 3D depth** in Azahar's **Graphics** settings a little above 0.

:::variant{when="mod:lunatic"}
**Check the files:** Slayde, the rider in the far north, must be **level 20** with **52 HP**. If you see 28 HP, check the folders from the earlier step.

**You can win this one.** Follow the plan in [Win the first battle](step:001-prologue-win-the-first-battle): Mycen on a grave wins about 19 times in 20. If it still fails three times, this is the way round:

1. Close the game and switch to **Desktop Mode**. In Azahar, right-click the game → **Open** → **Mods Location**, and move the `romfs` folder from there to the Desktop.
2. Start your **real** file: **New Game**, **Hard**, **Classic**. Win the battle. Slayde now has 28 HP.
3. **Save in slot 1** when the save menu opens, right after the battle. Don't play on past it.
4. Close the game, move `romfs` back and load slot 1.
5. Take the **Splitting Axe** in Mycen's house. Its might must be **8**. With 1, the folder is in the wrong place.
6. In Ram Woods the Brigands should be **level 3**. If they're level 1, play on: the map battles of Act 1 stay easier, while dungeons, items and every later act are right.

With this way round, the start of the file and the first battle in the next phase are already done.
:::

Done when: the battle is won, runs smoothly with clean sound, and you stand in Ram Village.
::::

:::step{#00-setup-practise-a-save-and-a-soft-reset kind=prep priority=required est=6m learn="hb:02-basics#saving-and-restarting"}
### Practise a save and a soft reset
A unit that falls is gone for good. The answer is always the same: reset, load the last save, play the battle again.

1. In Ram Village, open the menu with **X** and choose **Save**. Use the **last** slot for this test. The game has exactly three, so take the third: the guide first needs it at the end of Act 1.
2. Pick up one item in the village.
3. **Soft reset:** hold **L + R** and press **Start**. The game jumps back to its title.
4. Load the save. The item is still lying there. If the buttons did nothing, hold **L5** instead: it restarts the game and does the same job.
5. Learn the rule: you can save in towns, on the world map, in dungeons and after battles, but **not inside a battle**. **Bookmark**, in the battle menu, only pauses. Use it to stop playing, never to retry.
6. Keep away from **Extras** → **Erase Data**. It wipes every save.
7. **Clean exit:** wait until a save has finished, then press **R5**. Start again and check that the save is still there.

Done when: you've saved, reset, loaded, quit and found the save again.
:::

:::step{#00-setup-install-the-extra-maps-and-check-that-they-show kind=prep priority=required est=8m learn="hb:15-extra-maps#what-each-map-gives" verify="One Linux player on an older Azahar version had the extra maps installed but not listed. Nobody has reported them on a Deck. To be confirmed while playing"}
### Install the extra maps and check they show
1. Copy `Fire Emblem Echoes - Shadows of Valentia (USA) (DLC).cia` (427,089,728 bytes) from `D:\Steam Deck Game Files\3DS` to the Deck.
2. In **Desktop Mode**, in Azahar: **File** → **Install CIA**, then pick it. Wait for the message that it's installed.
3. Load the test file and leave Ram Village for the **world map**.
4. Open the menu: **Connect** → **Manage DLC** → **Play DLC**. The list should show maps such as **Band of Bandages**. Look only. The guide says when to play them.
5. If the list is empty, try in this order and look again after each:
   - Restart Azahar.
   - Make sure this is the **2126.1** shortcut.
   - Install the update file, then the DLC file, once more.
6. Still empty? You can start the game without them. The main story doesn't need them. Sort it out before you reach the first step that asks for an extra map.

Done when: **Play DLC** lists the maps, or you know they're missing.
:::

:::step{#00-setup-learn-how-to-keep-the-turn-count kind=prep priority=required est=3m when="vanilla" learn="hb:13-turn-count#what-counts"}
### Learn how to keep the turn count
One accolade needs **500 battle turns or fewer** at the ending. The game shows the total only when it's too late to change it, so keep your own.

1. Start a note on your phone or on paper with one number: **0**.
2. After every battle, add the number of the turn it ended on. Battles you retreat from count too, and so do dungeon battles and extra maps.
3. If you reset and load a save, those turns never happened. Don't add them.
4. Never take a risk for a faster win. [If the count gets too high](hb:13-turn-count#when-to-let-it-go), there's another way to earn it.

Done when: your note is ready.
:::
