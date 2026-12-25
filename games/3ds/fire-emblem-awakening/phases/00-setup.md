---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Get the game, the controls and the retry method working on the Deck before you start."
est: 75m
deathRisk: low
---

Get everything working once, on a throwaway file. After this, the only way back from a mistake is the game's own save. Menu names are from Azahar 2127.1.1.

:::step{#00-setup-emulator kind=prep priority=required est=8m learn="hb:01-links#steam-deck"}
### Install Azahar 2127.1.1 as a Steam shortcut
Azahar is the 3DS emulator. If you already set it up for another 3DS guide in this app, use the same one and go to the next step.

1. Switch to **Desktop Mode** (**Steam button** → **Power** → **Switch to Desktop**).
2. Go to Azahar's **GitHub releases** page, find **2127.1.1** and download `azahar.AppImage`. Ignore the Wayland variant and the Flatpak in Discover. Move the file to `/home/deck/Applications/`.
3. Open **Konsole** and run `sha256sum ~/Applications/azahar.AppImage`. The result must be `0338235f2391744ec4ce11b624e5d4b1ff59b344175f91d5e7d7c2c65fd59641`. If it differs, download it again.
4. In the **Dolphin** file manager, right-click the AppImage → **Properties** → **Permissions** → tick **Is executable**.
5. In **Steam**: **Games** → **Add a Non-Steam Game to My Library** → **Browse**, show all files, pick the AppImage and add it.
6. Don't swap in a newer version in the middle of the guide.

Done when: the checksum matches and the shortcut is in your Steam Library.
:::

:::step{#00-setup-install kind=prep priority=required est=8m}
### Add the game to Azahar
You need about **2.5 GB** free on the Deck.

1. On your PC, open `Fire Emblem - Awakening (USA).zip` in `D:\Steam Deck Game Files\3DS` and extract the single `.3ds` file. Keep the zip as your backup.
2. Check it: open **PowerShell** in that folder and run `Get-FileHash -Algorithm SHA256 "Fire Emblem - Awakening (USA).3ds"`. The result must be `85FD5F5E904FA13FA7B5883AC589D28BF913D07F569FB109AEB6AA328928EAF4`. This is the copy the guide was checked against.
3. Copy the `.3ds` to the Deck, for example to `/home/deck/ROMs/3ds/`.
4. Start Azahar. Double-click the empty game list and add that folder. The game appears in the list.
5. Double-click the game. Wait for the title screen, then close it with **File** → **Exit**.

Done when: the game shows in Azahar's list and has reached its title screen once.
:::

:::step{#00-setup-buttons kind=prep priority=required est=6m learn="hb:02-basics#controls-and-screens"}
### Map the Deck's buttons
Skip this if you mapped them for another 3DS guide.

1. **Emulation** → **Configure** → **Controls**. Click each 3DS button, then press the Deck control:
   - **A** → right face button (**B**). **B** → bottom (**A**). **X** → top (**Y**). **Y** → left (**X**). This keeps the 3DS positions, so the game's prompts match your thumbs.
   - **L** → **L1**. **R** → **R1**. **ZL** and **ZR** aren't used by this game: put them on **L2** and **R2**.
   - **Start** → **Menu** (☰). **Select** → **View** (⧉).
   - **D-pad** → D-pad. **Circle Pad** → left stick.
2. Leave **Home**, **Power**, **L4**, **L5**, **R4** and **R5** empty.

Done when: every button in the list does what its 3DS name says.
:::

:::step{#00-setup-settings kind=prep priority=required est=6m verify="The layout sizes come from Azahar's code, not from a Deck. Whether the small lower screen is easy to read is unchecked. To be confirmed while playing"}
### Set the picture and the layout
The top screen shows the map. The lower screen shows unit details and battle numbers, so keep both in view.

1. **View** → **Screen Layout** → **Large Screen**.
2. **Emulation** → **Configure** → **Layout**: set the **large screen proportion** to **2** and the **small screen position** to **bottom right**.
3. **Emulation** → **Configure** → **Graphics**: renderer **Vulkan**, internal resolution **3x**. The speed test may change these.
4. **View** → **Fullscreen** (**F11**).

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

:::step{#00-setup-lockdown kind=prep priority=required est=5m}
### Switch off the emulator's shortcuts
Progress lives only in the game's own save slots. This removes every shortcut around them.

1. **Emulation** → **Configure** → **Hotkeys**. Clear the keyboard key **and** the controller column for every entry that saves or loads a state, for **Advance Frame**, for every **speed** or **turbo** entry, and for **Toggle Screen Layout**.
2. Keep **Swap Screens** (F9), **Restart Emulation** (F6) and the exit key (Ctrl+Q).
3. Leave cheats off.
4. In the game, press **Select + L1** and **Select + R1**. Azahar should show no message.

Done when: the cleared entries have no key and no button.
:::

:::step{#00-setup-enhancement kind=prep priority=required est=8m when="mod:rebalanced-awakening" learn="hb:01-links#optional-enhancement,hb:03-changes#difficulty-and-options"}
### Add the Rebalanced Awakening files
Do this before you start any file. A save begun without it isn't suitable for this setup.

1. Open the author's release page from [Links](hb:01-links#optional-enhancement) and download `Rebalanced FE13 v4.21.zip` (1,359,429 bytes).
2. Close the game. In Azahar, right-click the game → **Open** → **Mods Location**. The folder `00040000000A0500` opens.
3. Make a new folder in it called `romfs`, all in small letters.
4. Extract the zip. Copy its folders `b`, `bs`, `data`, `m` and `scripts` into `romfs`. There must be no extra folder in between.
5. Start the game. It should reach the title screen as before. You check that the files are really in use in [the speed test](step:00-setup-speed-test).

Done when: the five folders sit directly inside `romfs` and the game starts.
:::

:::step{#00-setup-extra-maps kind=prep priority=required est=5m learn="hb:13-outrealm-gate#the-maps-in-order" verify="The file passes the format checks Azahar needs, but nobody has reported these maps running on a Deck. You can only try them after Chapter 4. To be confirmed while playing"}
### Install the extra maps
The 25 downloadable maps come in one file. They appear at the **Outrealm Gate**, which opens after Chapter 4.

1. On your PC, find `Fire Emblem - Awakening (USA) (DLC).cia` in `D:\Steam Deck Game Files\3DS` (122,322,368 bytes) and copy it to the Deck.
2. In Azahar: **File** → **Install CIA**, then pick the file.
3. Wait for the message that says it's installed. If it says the file is encrypted, you copied an older version of the file. Copy it again from that folder.

Done when: Azahar says the file was installed.
:::

::::step{#00-setup-speed-test kind=prep priority=required est=15m learn="hb:02-basics#the-goal-of-a-map" verify="One Deck user reports heavy slowdown in this game with other software. No measured report for Azahar was found. To be confirmed while playing"}
### Test the speed in the first battle
Use a throwaway file. Whatever happens in it doesn't matter.

1. In **Gaming Mode**, start Azahar and the game. Choose **New Game**, **Lunatic**, **Classic**. Accept any Robin. If you're asked for a slot, take **slot 3**.
2. Play the short opening battle: select **Chrom** with **A**, move beside the enemy and attack twice.
3. In the next battle, watch five or six fights with animations on. Look for choppy movement or crackling sound.
4. If it's slow, change **one** thing at a time and look again: internal resolution **native**, then renderer **OpenGL**, then OpenGL at native.
5. Still slow? In the game's options, turn **battle animations** off. The map itself matters most.
6. Keep the fastest setting that looks good to you.

:::variant{when="mod:rebalanced-awakening"}
In the second battle, open **Robin's** status screen and look at the skills. Robin must have **Hit Rate +10**. If you see **Veteran**, the files aren't in use: check the folders from the earlier step and start again.
:::

Done when: a whole turn with several fights runs smoothly, with clean sound.
::::

:::step{#00-setup-retry kind=prep priority=required est=8m learn="hb:04-two-runs#restarting-a-map,hb:05-lunatic#how-death-works"}
### Practise a save and a soft reset
A unit that falls is gone for good. The answer is always the same: reset, load the last save, play the map again.

1. Start a second throwaway file on **Normal** and **Classic**, because it's much easier. Play until the game **offers to save**, and save in **slot 3**.
2. Start the next battle and move a unit.
3. **Soft reset:** press **L + R + Start** at the same time. The game jumps back to its opening. Skip to the title screen and load slot 3.
4. You're back at the save and the moved unit never moved. If the buttons did nothing, hold **L5** instead: it restarts the game and does the same job.
5. **Suspend**, in the battle menu, only pauses a map: its file is deleted when you load it. Use it to stop playing, never to retry.
6. **Clean exit:** wait until a save has finished, then press **R5**. Start the game again and check that slot 3 is still there.

Done when: you've saved, reset, loaded, quit and found the save again.
:::

:::step{#00-setup-app-switching kind=prep priority=recommended est=5m verify="Switching with R4 has been checked on the Deck with another game, not yet with Azahar. To be confirmed while playing"}
### Bring this guide up with R4
**R4** shows this guide over the game, and R4 again goes back. It needs the Deck setup in this app's **Help → Using it alongside a game**.

1. Start the **Game Guides** shortcut first, then Azahar. If Steam asks to quit an app, choose **Cancel**.
2. In Azahar: **Emulation** → **Configure** → **General**, tick **Pause emulation when in background**.
3. In the game, press **R4**, then **R4** again. The game must carry on where it was. It's turn-based, so you can switch at any moment except while it saves.
4. Never switch with the Steam menu's **Exit Game**. It closes the game without saving.
5. Before the Deck goes to sleep, save, or use **Suspend** in a battle.

Done when: you've switched to the guide and back, and the game carried on.
:::
