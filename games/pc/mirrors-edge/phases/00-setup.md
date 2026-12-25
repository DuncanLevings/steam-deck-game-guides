---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Get the game running well on the Deck and settle every option before the first run."
est: 30m
---

Do this once, online, before you start the story. The game runs well on the Deck after one setting is turned off.

:::step{#00-setup-first-launch kind=prep priority=required est=8m}
### Start the game once
1. Install **Mirror's Edge** from Steam and press Play.
2. If a **PhysX** licence window appears, accept it by touch.
3. If the screen stays on "running install script", close the game and switch to Desktop Mode. Start the game there once, accept the window, and go back to Gaming Mode.

Done when: you've reached the main menu in Gaming Mode.
:::

:::step{#00-setup-options kind=prep priority=required est=5m}
### Turn PhysX off and set the options
PhysX makes the game stutter badly in gunfights and near breaking glass.

1. Open **Options → Audio/Video** and set **PhysX Support** to **off**.
2. Set **Texture Detail** and **Graphics Quality** to their highest. Turn on **Anti-aliasing**.
3. Open **Options → Game Settings**. Turn **Subtitles** on and leave **Runner-Vision** on.
4. Quit and start the game again. The PhysX change needs a restart.
5. On a Deck OLED, open the **… → Performance** menu and set the frame limit to **60**. Some moves stop working properly at higher rates.

Done when: PhysX Support still reads off after the restart.
:::

:::step{#00-setup-full-screen kind=prep priority=optional est=10m grants="A picture that fills the whole Deck screen" verify="No independent report covers this tool on a Deck. To be confirmed while playing"}
### Optional: Fill the whole screen
The game draws a 16:9 picture, and the Deck's screen is a little taller. Skip this if small bars don't bother you. Nothing later depends on it.

The tool is **Mirror's Edge Tweaks**. The original is for Windows only, so this uses an unofficial Linux version by Dwarf1er.

1. Switch to Desktop Mode and open the [download page](https://github.com/Dwarf1er/MirrorsEdgeTweaks-CrossPlatform/releases).
2. Download the **AppImage**. In its **Properties**, allow it to run as a program, then open it.
3. Check that it found the game folder. If it says the user folder wasn't found, click it and choose the game's **TdGame** folder.
4. With the game closed, set the resolution to **1280×800** and apply the **unlocked aspect ratio**.
5. Apply **Skip Online Check** if you want to pass the dead EA login.
6. Leave everything else alone. The console, trainer, save editor and macros would spoil your times.

To undo it, open the game's **Properties → Installed Files** in Steam and verify the files.

Done when: the game starts and fills the screen.
:::

:::step{#00-setup-app-switching kind=prep priority=required est=4m verify="No report covers switching away from this game with PhysX off. To be confirmed while playing"}
### Test the switch between game and guide
1. In Steam's controller settings for the game, check that **R4** does nothing.
2. Start this guide first, then the game.
3. Pause the game with **Menu**, then press **R4** to bring the guide up and **R4** again to go back. Do it five times.
4. If the game freezes, check that PhysX is still off.

Done when: the game still reacts after five switches.
:::

:::step{#00-setup-buttons kind=info priority=required est=3m learn="hb:01-basics#controls"}
### Learn the button names
| Button | Does |
|---|---|
| **L1** | Up: jump, wallrun, climb |
| **L2** | Down: slide, coil, roll, let go |
| **R1** | Turn round |
| **R2** | Attack, open doors |
| **Y** | Disarm, drop a gun |
| **X** | Reaction Time |
| **A** | Press buttons, turn valves |
| **B** | Look at the goal |
| **View** | Objectives screen |

Done when: you can find L1, L2 and R1 without looking.
:::
