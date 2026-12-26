---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Get the game, the controls and the retry method working on the Deck before you start."
est: 80m
deathRisk: low
---

Get everything working once, on a throwaway file. After this, the only way back from a mistake is the game's own save.

:::step{#00-setup-emulator kind=prep priority=required est=8m learn="hb:01-links#steam-deck"}
### Install Azahar 2126.1 as a Steam shortcut
Azahar is the 3DS emulator. This guide uses version **2126.1**, not the newest one: there is an open report of 2127.1.1 hanging at the start of this game.

1. Switch to **Desktop Mode** (**Steam button** → **Power** → **Switch to Desktop**).
2. Go to Azahar's **GitHub releases** page, find **2126.1** and download `azahar.AppImage` (103,660,024 bytes). Ignore the Wayland variant and the Flatpak in Discover.
3. Rename it to `azahar-2126.1.AppImage` and move it to `/home/deck/Applications/`. If you use a newer Azahar for another guide, keep both files. They share their settings.
4. Open **Konsole** and run `sha256sum ~/Applications/azahar-2126.1.AppImage`. The result must be `056cca821a4880f58a5ddc50adfb37daf8e25275ac35709799c0d8cd3ef29072`. If it differs, download it again.
5. In the **Dolphin** file manager, right-click the file → **Properties** → **Permissions** → tick **Is executable**.
6. In **Steam**: **Games** → **Add a Non-Steam Game to My Library** → **Browse**, show all files, pick it and add it.
7. Always play Fates with this shortcut, and don't change version in the middle of the guide.

Done when: the checksum matches and the shortcut is in your Steam Library.
:::

:::step{#00-setup-app-switching kind=prep priority=recommended est=5m verify="Switching with R4 has been checked on the Deck with another game, not yet with Azahar. To be confirmed while playing"}
### Bring this guide up with R4
**R4** shows this guide over the game, and R4 again goes back. It needs the Deck setup in this app's **Help → Using it alongside a game**.

1. Start the **Game Guides** shortcut first, then Azahar. If Steam asks to quit an app, choose **Cancel**.
2. In Azahar: **Emulation** → **Configure** → **General**, tick **Pause emulation when in background**.
3. Press **R4**, then **R4** again. You should be back where you were. The game is turn-based, so you can switch at any moment except while it saves.
4. Never leave with the Steam menu's **Exit Game**. It closes the game without saving.

Done when: you've switched to the guide and back.
:::

:::step{#00-setup-install kind=prep priority=required est=8m}
### Add the game to Azahar
You need about **3 GB** free on the Deck.

1. On your PC, open `Fire Emblem Fates - Special Edition (USA).zip` in `D:\Steam Deck Game Files\3DS` and extract the single `.3ds` file. Keep the zip as your backup.
2. Check it: open **PowerShell** in that folder and run `Get-FileHash -Algorithm SHA256 *.3ds`. The Fates file must show `A89BE7A4CB6A471BCFEAC4FECA55EEEC68937D90D7FED18B1CF967399363F449`. This is the copy the guide was checked against.
3. Copy the `.3ds` to the Deck, for example to `/home/deck/ROMs/3ds/`.
4. Start Azahar. Double-click the empty game list and add that folder.
5. Double-click the game. Wait for the title screen, then close it with **File** → **Exit**.

Done when: the game shows in Azahar's list and has reached its title screen once.
:::

:::step{#00-setup-buttons kind=prep priority=required est=6m learn="hb:02-basics#the-battle-screen"}
### Map the Deck's buttons
Skip this if you mapped them for another 3DS guide.

1. **Emulation** → **Configure** → **Controls**. Click each 3DS button, then press the Deck control:
   - **A** → right face button (**B**). **B** → bottom (**A**). **X** → top (**Y**). **Y** → left (**X**). This keeps the 3DS positions, so the game's prompts match your thumbs.
   - **L** → **L1**. **R** → **R1**. **ZL** and **ZR** → **L2** and **R2**.
   - **Start** → **Menu** (☰). **Select** → **View** (⧉).
   - **D-pad** → D-pad. **Circle Pad** → left stick.
2. Leave **Home**, **Power**, **L4**, **L5**, **R4** and **R5** empty.

Done when: every button in the list does what its 3DS name says.
:::

:::step{#00-setup-layout kind=prep priority=required est=6m verify="The layout sizes come from Azahar's code, not from a Deck. Whether the small lower screen is easy to read is unchecked. To be confirmed while playing"}
### Set the two screens
The top screen shows the map. The lower screen shows unit details and battle numbers, so keep both in view.

1. **View** → **Screen Layout** → **Large Screen**.
2. **Emulation** → **Configure** → **Layout**: set the **large screen proportion** to **2** and the **small screen position** to **bottom right**.
3. **View** → **Fullscreen** (**F11**).

Done when: the game fills the screen and you can read the text on both screens.
:::

:::step{#00-setup-back-buttons kind=prep priority=required est=6m verify="Back buttons that send keyboard keys to Azahar haven't been tried on a Deck. To be confirmed while playing"}
### Set the back buttons
1. Start the Azahar shortcut, then **Steam button** → **Controller Settings**. If it uses an EmuDeck template, change it to the plain **Gamepad** template. EmuDeck's template puts emulator functions on **Select + L1** and **Select + R1**, right next to this game's reset buttons.
2. **Edit Layout** → **Back Grips**:
   - **L4**: keyboard **F9**, which swaps the two screens.
   - **L5**: keyboard **F6**, which restarts the game. In its settings (gear icon) → **Activators**, change **Regular Press** to **Long Press**.
   - **R5**: keyboard **Left Control**, then **Add extra command** → keyboard **Q**. Together they close Azahar.
   - **R4**: nothing. It brings up this guide.

Done when: L4 swaps the screens and holding L5 restarts the game.
:::

:::step{#00-setup-settings kind=prep priority=required est=8m}
### Set the picture and clear the shortcuts
1. **Emulation** → **Configure** → **Graphics**:
   - Renderer **OpenGL**. Players finished the game with it.
   - Internal resolution **3x**. The speed test may change this.
   - **Disable Right Eye Rendering**: off. It breaks effects in this game.
   - **Asynchronous shader compilation**: off. It makes characters flicker or vanish.
2. **Emulation** → **Configure** → **Hotkeys**. Clear the keyboard key **and** the controller column for every entry that saves or loads a state, for **Advance Frame**, for every **speed** or **turbo** entry, and for **Toggle Screen Layout**.
3. Keep **Swap Screens** (F9), **Restart Emulation** (F6) and the exit key (Ctrl+Q).
4. Leave cheats off.
5. In the game, press **Select + L1** and **Select + R1**. Azahar should show no message.

Done when: the four picture settings are as listed and the cleared entries have no key and no button.
:::

:::step{#00-setup-enhancement kind=prep priority=required est=8m when="mod:abyssal-bloodline" learn="hb:01-links#optional-enhancement,hb:03-changes#rules-and-items" verify="Nobody has reported these files on a Steam Deck. The version of Azahar was chosen because it loads such files on Windows. To be confirmed while playing"}
### Add the Abyssal Bloodline files
Do this before you start any file. A save begun without it isn't suitable for this setup.

1. Open the download page from [Links](hb:01-links#optional-enhancement) and get `release_121.zip` (4,780,884 bytes).
2. Close the game. In Azahar, right-click the game → **Open** → **Mods Location**. The folder `0004000000179800` opens.
3. Extract the zip. Inside `Release 1.2.1` is a folder named `romfs`. Copy that whole folder into `0004000000179800`.
4. Check the result: `0004000000179800/romfs` holds folders such as `GameData`, `Scripts`, `castle` and `m`, with no extra folder in between.
5. Start the game. It must reach the title screen. If it hangs, make sure you started the **2126.1** shortcut.

You check that the files are really in use in [the speed test](step:00-setup-speed-test).

Done when: the folders sit directly inside `romfs` and the game starts.
:::

:::step{#00-setup-extra-maps kind=prep priority=required est=8m learn="hb:15-extra-maps#how-they-open" verify="The file passes the format checks Azahar needs, but nobody has reported these maps running on a Deck. You can only try them after Chapter 6. To be confirmed while playing"}
### Install the extra maps
The 18 downloadable maps and two gifts come in one file. They appear in your castle, which opens after Chapter 6. The file is labelled **Birthright**, and that is right: this edition uses the same one.

1. On your PC, find `Fire Emblem Fates - Birthright (USA) (DLC).cia` in `D:\Steam Deck Game Files\3DS` (567,792,768 bytes) and copy it to the Deck.
2. In Azahar: **File** → **Install CIA**, then pick the file.
3. Wait for the message that says it's installed.

Done when: Azahar says the file was installed.
:::

::::step{#00-setup-speed-test kind=prep priority=required est=15m learn="hb:02-basics#goal-of-this-guide" verify="No measured report of this game in Azahar on a Steam Deck was found. To be confirmed while playing"}
### Test the speed in the first battles
Use a throwaway file. Whatever happens in it doesn't matter.

1. In **Gaming Mode**, start Azahar and the game. Choose **New Game**, **Hard**, **Classic**. Accept any Corrin.
2. Play the short Prologue: select **Corrin** with **A**, move below the enemy and attack. Go on through Chapter 1, a duel, into Chapter 2.
3. Watch several fights with animations on. Look for choppy movement, missing people or crackling sound. The first time an effect appears, a short stutter is normal.
4. If it's slow, change **one** thing at a time and look again: internal resolution **2x**, then **native**.
5. Still slow, or it closes during a fight? Turn **battle animations** off in the game's options. The map itself matters most.
6. Azahar closes as soon as the game starts? Start it from **Desktop Mode** and play there.

:::variant{when="mod:abyssal-bloodline"}
In Chapter 2, open the status screen of the **Samurai** at the top of the map. They must carry **Iron Katanas**. If you see Brass Katanas, the files aren't in use: check the folders from the earlier step and start again.
:::

Done when: a whole turn with several fights runs smoothly, with clean sound.
::::

:::step{#00-setup-retry kind=prep priority=required est=8m learn="hb:02-basics#saving-and-restarting"}
### Practise a save and a soft reset
A unit that falls is gone for good. The answer is always the same: reset, load the last save, play the map again.

1. When the throwaway file **offers to save** after a chapter, save in **slot 4**. The game has nine slots on three pages, and slot 4 is the first one on page two.
2. Start the next battle and move a unit.
3. **Soft reset:** press **L + R + Start** at the same time. The game jumps back to its opening. Skip to the title screen, then **Continue** → **Save** → slot 4.
4. You're back at the save and the unit never moved. If the buttons did nothing, hold **L5** instead: it restarts the game and does the same job.
5. **Bookmark**, in the battle menu, only pauses a map. Use it to stop playing, never to retry.
6. **Clean exit:** wait until a save has finished, then press **R5**. Start the game again and check that slot 4 is still there.

Done when: you've saved, reset, loaded, quit and found the save again.
:::
