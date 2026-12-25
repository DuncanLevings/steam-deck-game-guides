---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Get the game running on the Deck before you start."
est: 45m
---

This game needs a launch fix on many Decks, so test that first. Don't start the story until the game has opened twice in a row.

:::step{#00-setup-first-launch kind=prep priority=required est=12m}
### Start the game with the launch fix
The game looks for an online server that closed. On Linux that often causes a crash or endless loading. These settings fix it for most players.

1. In Steam, open the game's **Properties → Compatibility** and force **Proton 11.0-2** or newer. In October 2026 a player reported that it fixed the freeze on the loading screen. Not in the list? Use **Proton Experimental**.
2. Under **General → Launch Options**, enter:
   `PROTON_DISABLE_NVAPI=1 PROTON_NO_ESYNC=1 PROTON_USE_XALIA=0 %command%`
3. Go online and press **Play**. The EA app installs itself first.
4. In its installer, choose **Customize Setup** by touch and untick the **desktop shortcut**.
5. Sign in to your EA account and tick the box to stay signed in.
6. If the game asks which save to use, stop and go to the save copy step below.

Done when: you've reached the main menu twice, with a full restart of the game between.
:::

:::step{#00-setup-hosts-line kind=prep priority=optional est=10m ifSkipped="Nothing changes if the game already gets past loading."}
### Optional: Block the closed server if it hangs
Do this only if the game stays on the loading screen for more than five minutes.

1. Switch to **Desktop Mode** and open **Konsole**.
2. If you've never set a Deck password, type `passwd` and choose one.
3. Type `sudo nano /etc/hosts` and enter the password.
4. Add this line at the end: `127.0.0.1 winter15.gosredirector.ea.com`
5. Press **Ctrl+O**, **Enter**, then **Ctrl+X**. Start the game again.
6. Still stuck? Try **Proton Experimental**, then **Proton 8.0-5**. With 8.0-5, turn Wi-Fi off when the brightness screen shows.

A SteamOS update can remove the line. Add it again if the hang comes back. Some players never got the game past loading with any version, so ask Steam for a refund early if nothing here works.

Done when: you reach the main menu, or you've tried all three Proton versions with the line in place.
:::

:::step{#00-setup-save-copy kind=prep priority=recommended est=6m ifSkipped="If a cloud save goes wrong, you can't get your progress back."}
### Copy the save folder
Saves go through the EA app, not Steam Cloud, and a few players lost theirs.

1. Start a new game, reach the first moment you control Faith, then quit to the desktop.
2. In **Desktop Mode**, open the file manager and show hidden files.
3. Go to `.local/share/Steam/steamapps/compatdata/1233570/pfx/drive_c/users/steamuser/Documents`.
4. Copy the **Mirrors Edge Catalyst** folder to somewhere safe. Repeat this about once a week.

If the EA app ever offers a **cloud** or a **local** save, make this copy first. Then pick the one with the newer date. Never delete a save folder without a copy.

If the game is on a microSD card, start from the card's own `steamapps` folder. If the save folder isn't there, search `pfx` for its name.

Done when: a copy of the folder sits outside the game's own files.
:::

:::step{#00-setup-graphics kind=prep priority=recommended est=5m ifSkipped="Uneven speed makes jumps harder to time."}
### Set graphics for 60 FPS
1. In the game's video options, set the resolution to **1280×800** and the quality preset to **Medium**.
2. Turn **motion blur** down if fast turns look smeared.
3. Turn **subtitles** on.
4. On a Deck OLED, open **… → Performance** and set the frame limit to **60**.

Done when: running across an open roof stays at or near 60 FPS.
:::

:::step{#00-setup-buttons kind=info priority=required est=4m learn="hb:01-basics#controls"}
### Learn the buttons and free R4
| Button | Does |
|---|---|
| **L1** | Up: jump, wallrun, climb, MAGrope |
| **L2** | Down: slide, coil, roll, let go |
| **R1** | Turn round |
| **R2** | Shift, a short burst of speed |
| **X** / **Y** | Light / heavy attack |
| **A** | Use, open, pick up |
| **View** | Map |

1. In the game's **Options → Controls**, check that the layout is **Default**.
2. This guide opens with **R4**. In Steam's **Edit Layout** for the game, clear anything set on R4.
3. In **Options → Gameplay**, leave **Runner's Vision** on **Full**.

Done when: you can find L1, L2, R1 and R2 without looking, and R4 is empty.
:::

:::step{#00-setup-offline kind=prep priority=recommended est=5m ifSkipped="Play online, or test this before you travel."}
### Try one offline start
The game starts offline only after an online sign-in.

1. Start it once online with the box to stay signed in ticked, then restart the Deck.
2. Set **Steam** to offline mode but leave Wi-Fi on, and start the game again.
3. If that works, quit, turn Wi-Fi off and start it once more.
4. If the EA app asks, choose **Offline Mode**. Its second window can hide behind the first: press the **Steam** button to switch to it and confirm.

The EA app may say that save data is missing. In one player's case the save was still there, so look in the game before you do anything.

Done when: the game opens your save without a connection, or you know it needs one.
:::

:::step{#00-setup-guide-switch kind=prep priority=recommended est=3m verify="No report covers switching or sleep in this game. To be confirmed while playing" ifSkipped="Pause the game each time before you open the guide."}
### Test the guide switch and sleep
1. In the game, press **R4** to bring the guide up and **R4** again to go back. Do it five times.
2. Put the Deck to sleep for a minute and wake it. Check the sound and the sticks.
3. If the game misbehaves, pause it before you switch, and quit it before you put the Deck away.

Done when: the game still reacts after five switches and one sleep.
:::
