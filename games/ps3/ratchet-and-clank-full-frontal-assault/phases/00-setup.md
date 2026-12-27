---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Install a current RPCS3, add the disc image with its key and updates 01.04 then 01.05, set the per-game config, lock out save states, keep R4 for this guide, and start a new game on Hard."
est: 52m
---

RPCS3 reads the encrypted disc image when its key file sits beside it, the two official updates go on top, and the first boot compiles the game. Every emulator shortcut that could undo an outcome is removed before you start, because this game only ever saves by itself.

<!-- Device setup has no in-game place, so no ::area bands. Evidence: research/phase-notes/00-setup.md. -->

:::step{#00-setup-install-rpcs3-build-dated kind=prep priority=required est=8m}
### Install a recent RPCS3 and the PS3 system software
The Ratchet & Clank games on PS3 froze at random in RPCS3 (this one every few minutes for some players) until a fix merged on **2 October 2026**. Any build after that date has it; no game patch is needed.

1. Switch to **Desktop Mode** (**Steam button** → **Power** → **Switch to Desktop**).
2. Install RPCS3 one of two ways:
   - **EmuDeck** (if you use it): run EmuDeck's update so RPCS3 is current. It keeps the AppImage at `~/Applications/rpcs3.AppImage`.
   - **By hand**: download the Linux **AppImage** from rpcs3.net's download page, put it in `~/Applications/`, then right-click it → **Properties** → **Permissions** → tick **Is executable**.
3. Start RPCS3 once. The version shows in the window title; it must be **0.0.44** or newer (0.0.44-20783 from 23 December 2026 was current when this guide was written). If RPCS3 offers an update on start, accept it.
4. In a browser, open Sony's official **PS3 System Software Update** page on playstation.com and download `PS3UPDAT.PUP`. The game's updates need system software 4.30 or later; the current one is fine.
5. In RPCS3: **File** → **Install Firmware** → pick `PS3UPDAT.PUP`. Wait for the install and the module compile after it to finish, then close the message.

Done when: RPCS3's title shows version 0.0.44 or newer and the firmware install window has closed.
:::

:::step{#00-setup-add-iso-its-matching kind=prep priority=required est=15m}
### Add your disc image, install updates 01.04 and 01.05, let the game compile
This guide is written for the **USA** disc, serial **BCUS98380**, with both official updates installed. Every price, experience value and wave in this guide uses the 01.05 numbers: the updates changed defence prices, weapon levelling (the cap went from V3 to **V5**) and several waves.

1. If your image is zipped, unzip it first. Keep the disc image (`.iso`) and its key file (`.dkey`) in **the same folder** with **the same name** apart from the extension, for example `Ratchet & Clank - Full Frontal Assault (USA) (En,Fr,Es).iso` and `...(En,Fr,Es).dkey`. RPCS3 then decrypts the image as it plays.
2. In RPCS3: **File** → **Add Games** → pick that folder. The game appears with serial **BCUS98380**. If the serial differs, stop: the European QForce disc and the PSN release are other builds.
3. Copy both update packages to the Deck:
   - `UP9000-BCUS98380_00-RATCHETQFORCE001-A0104-V0100-PE.pkg`, **447,204,592 bytes**
   - `UP9000-BCUS98380_00-RATCHETQFORCE001-A0105-V0100-PE.pkg`, **451,931,296 bytes**
4. **File** → **Install Packages** (the entry may read **Install Packages/Raps/Edats**) → pick the **A0104** package. Wait for it to finish. Then do the same with the **A0105** package. Order matters: 01.04 first.
5. Check the game's row in the list: version **01.05**. If it shows 01.00 or 01.04, install the missing package again.
6. Add no game patches (**Manage** → **Game Patches** stays untouched). The only patch for this disc unlocks the frame rate above 60, which the Deck's screen can't use.
7. Double-click the game. The first boot compiles the game's code (**PPU modules**) with a progress bar; let it finish however long it takes. Shaders also build during play, so the first minutes in each new level may stutter.
8. When the title screen appears, close the game window. Don't start yet.

Done when: the list shows BCUS98380 at version 01.05, and the game has reached its title screen once.
:::

:::step{#00-setup-custom-per-game-config kind=prep priority=required est=5m verify="The three database settings and why they matter come from RPCS3's own database and its wiki page for this game. No measured Steam Deck frame rate exists: one 2023 report finished the game on a Deck with default settings and rare crashes, before the 2026 fix and before Strict Rendering was advised. Whether the Deck keeps a playable frame rate with Read Color Buffers and Strict Rendering both on, in solo and in split screen, and whether the freeze seen 2 to 8 minutes after loading a save on the European disc happens here, were not checked. To be confirmed while playing."}
### Create the game's custom configuration
RPCS3's database has three tested settings for this disc. Each fixes a fault you'd otherwise see:

- **SPU XFloat Accuracy: Approximate** stops characters turning invisible.
- **Strict Rendering Mode: on** draws the health and weapon-XP bars properly (without it only one bar shows at a time and the minimap flickers, worse in split screen). One player who turned it off to gain speed also got crashes again, so leave it on even though it costs frames.
- **Read Color Buffers: on** removes white boxes on some particle effects.

1. In the game list, right-click the game → **Create Custom Configuration From Database Settings**. (If that entry is missing, use **Create Custom Configuration From Global Settings** and set the three values above by hand.) Everything set here applies to this game only.
2. **CPU** tab: **PPU Decoder**: **LLVM**; **SPU Decoder**: **LLVM**; **SPU XFloat Accuracy**: **Approximate**.
3. **GPU** tab:
   - **Renderer**: **Vulkan**.
   - **Framelimit**: **60**. Never **PS3 Native**: that limiter drops some graphics in Insomniac games.
   - **Anti-Aliasing**: **Auto** (the default).
   - **Resolution Scale**: **100%**. Higher settings freeze this game, repeatably when the Sonic Eruptor fires.
   - **Strict Rendering Mode**: on.
   - **ZCULL Accuracy**: leave it at its default (never **Fastest**). **Asynchronous Texture Streaming** and **Multithreaded RSX**: off (the defaults). One player crashed with each of these changed.
4. **Read Color Buffers**: on (in the **Advanced** tab in current builds).
5. **SPU Block Size**: leave at its default (not **Mega** or **Giga**). **Save**.
6. **Only if you see these problems later**, change one thing at a time in this config:
   - The game **freezes** and the RPCS3 log shows "Invalid RSX method": **Advanced** → turn on **Accurate SPU DMA** and **Accurate Cache Line Stores**. This stopped a freeze in A Crack in Time; on the European QForce disc it didn't, so if it doesn't help here either, switch it back off.
   - A **crash on new effects**: **GPU** → **Shader Mode**: **Async Shader Recompiler (multi-threaded)**. Effects may then pop in late.
   - **Audio crackle**: **Audio** tab → turn on **Enable Time Stretching**.

Done when: the custom configuration is saved with the values above.
:::

:::step{#00-setup-pads-sdl-player-1 kind=prep priority=required est=4m learn="hb:02-basics#controls-on-the-steam-deck" verify="RPCS3's code shows the PS button maps to Guide, or Start and Select together, by default, and that a right-click clears a binding. Whether the cleared PS binding stays cleared after RPCS3 restarts, and whether L4's long press of Ctrl+R reaches the game window, were not checked on a Deck. To be confirmed while playing."}
### Set up the pad, clear the PS button, leave R4 empty
RPCS3's **PS** button opens its own home menu, which has a save-state page that can't be hidden. Clearing the PS button removes that route. Neither RPCS3 nor Steam ever gets **R4**: it brings this guide up. The second pad for split-screen co-op waits until [the co-op step](step:05-zurgos-lair-pair-second-pad-map).

1. Right-click the game → **Create Custom Gamepad Configuration**.
2. **Player 1** tab: **Handler**: **SDL**; **Device**: the Deck's pad (Steam's virtual controller).
3. Check the default mapping: face buttons, shoulders, triggers, both sticks, D-pad, **Start** = **☰**, **Select** = **⧉**.
4. **Right-click** the **PS** button's field to clear it. It defaults to the Guide button **and** Start + Select together, and both must go. The field should end up empty.
5. Check that nothing is mapped to a back button. **Save**.
6. In Steam, open the game entry's **Controller** layout (once it exists, in [the focus and Steam step](step:00-setup-background-input-off-pause)): **R4** → nothing. **L4** → **Long Press**: keyboard **Ctrl+R** (RPCS3's Restart). **L5** and **R5** empty.

Done when: the PS field is empty after a RPCS3 restart, and nothing is bound to R4.
:::

:::step{#00-setup-remove-save-state-routes kind=prep priority=required est=4m}
### Remove RPCS3's save-state shortcuts
RPCS3 can save and load save states, and its **Restart** loads save state 1 if one exists. Any of these could undo a lost base or a failed timed run, so every route in is closed. There is no single "off" switch, so each one is cleared by hand.

1. RPCS3 → **Configuration** → **Shortcuts**. Clear these with the clear button (✕) at the end of each field: **Savestate** (Ctrl+S in the game window), **Savestate 1**, **Savestate 2**, **Savestate 3**, **Savestate 4**, **Open Home Menu** (Shift+F10) and **Toggle Framelimit** (Ctrl+F10). **Save**.
2. Keep **Restart** (Ctrl+R): it's the normal retry ([reset step](step:00-setup-retry-reset-routine-rpcs3)).
3. Open RPCS3's **savestates** folder in the file manager: `~/.config/rpcs3/savestates/` (turn on **Show Hidden Files** to see `.config`; with EmuDeck it may sit under `Emulation/storage/rpcs3/`). It must be **empty** or missing. If it holds anything, delete its contents.
4. With the PS button cleared ([pad step](step:00-setup-pads-sdl-player-1)), the home menu can't open in the game. Check: press every Deck button once in the game; none should open an RPCS3 overlay.
5. **Rules of play** for what RPCS3 won't let you remove: in the game list's right-click menu, never use **Boot with last SaveState** or **Choose SaveState to boot** (they only appear if a save state exists), and never use **Manage Game Patches** or a cheat tool.

Done when: the seven shortcuts are empty, the savestates folder is empty, and no button opens an RPCS3 overlay.
:::

:::step{#00-setup-background-input-off-pause kind=prep priority=required est=5m verify="RPCS3's code shows Enable Background Input on and Pause emulation on RPCS3 focus loss off by default, and it has the --no-gui and --fullscreen options; starting the image straight from a Steam launch option, and how pausing on focus loss behaves in Gaming Mode, were not tried on a Deck with this game. To be confirmed while playing."}
### Stop the game reacting while the guide is up, and add it to Steam
By default RPCS3 keeps reading the pad when another window is in front, so presses meant for this guide could reach the game in Desktop Mode.

1. Right-click the game → **Change Custom Configuration** → **I/O** tab → **Enable Background Input**: off. **Save**.
2. RPCS3 → **Configuration** → **I/O** tab → **Enable Background Input**: off as well, so the global setting matches.
3. RPCS3 → **Configuration** → **Emulator** tab → **Pause emulation on RPCS3 focus loss**: on. **Save**.
4. **Add the game to Steam** for Gaming Mode: in Desktop Mode, Steam → **Games** → **Add a Non-Steam Game to My Library** → **Browse** → pick the RPCS3 AppImage (`~/Applications/rpcs3.AppImage`) → **Add Selected Programs**.
5. Right-click the new entry → **Properties**. Rename it **Full Frontal Assault**. In **Launch Options**, enter `--no-gui --fullscreen` followed by a space and the full path of your `.iso` in quotes, for example `--no-gui --fullscreen "/home/deck/Games/PS3/Ratchet & Clank - Full Frontal Assault (USA) (En,Fr,Es).iso"`. The `.dkey` stays beside it.
6. Set the controller layout from [the pad step](step:00-setup-pads-sdl-player-1) on this entry.
7. Switch to Gaming Mode and start the entry. The game should boot full screen with no RPCS3 window around it. If RPCS3's game list opens instead, check the path's spelling and quotes; if it still won't boot, clear the launch options, start the entry, and double-tap the game in the list with the touchscreen.
8. Once the new game runs, test in Desktop Mode: click this guide's window, press a few buttons, click back. Your hero should not have moved, and the game should resume.

Done when: both input settings are set, the Steam entry starts the game full screen from Gaming Mode, and the game ignores the pad while another window is in front.
:::

:::step{#00-setup-app-switching kind=prep priority=required est=2m verify="R4 switching was checked on the Deck with another game, not with RPCS3: whether RPCS3 survives being paused while the guide is up, whether sleep and wake work with RPCS3 running (it froze on a Deck in 2022), and whether the game resumes cleanly when the guide is brought up just after an autosave, are unchecked. To be confirmed while playing."}
### Bring this guide up with R4
**R4** (the upper right back button) shows this guide over the game, and **R4** again goes back. The one-time Deck setup (the Game Guides shortcut, the KWin script and the Game Guides Switcher plugin) is in this app's **Help → Using it alongside a game**.

1. Start the **Game Guides** shortcut first, then the **Full Frontal Assault** entry. If Steam asks to quit an app, choose **Cancel**.
2. Press **R4**: the guide comes up. Press **R4** again to go back. In Gaming Mode the plugin pauses the game while the guide is up, so your presses reach only the guide. Desktop Mode doesn't pause it: there, pause the game with **Start** first.
3. Never use the Steam menu's **Exit Game** to switch: it closes RPCS3, and anything since the last autosave is lost.
4. **When it's safe:** this game never stops its invasions while you read, so in Desktop Mode always pause with **Start** first. Best moments are between waves at your base, or standing at an open weapon pod. Never while the **save icon** spins (it shows after node captures and after each wave at the base), and not on hoverboots, a grind rail or the Swingshot.
5. **Test once just after a save:** capture something or finish a wave, wait for the save icon to stop, press R4, wait a few seconds, press R4 again. The game should carry on.
6. Before putting the Deck to sleep, pause the game. If it comes back frozen or silent, [hold L4 to Restart](step:00-setup-retry-reset-routine-rpcs3) and carry on from your last autosave.

Done when: you've brought the guide up with R4 in the game and gone back, once just after an autosave, and the game carried on where it was.
:::

:::step{#00-setup-how-game-saves-game kind=prep priority=required est=3m learn="hb:02-basics#saving-and-retrying-on-rpcs3" verify="The save rules come from the game's scripts and text. Two details weren't settled: whether launching a planet again after Return to Phoenix (or after a restart) resumes its partial progress at once or first offers a choice in the lobby, and whether the lobby's level choice can start a planet from the beginning while partial progress exists. To be confirmed while playing."}
### Learn how the game saves
This game has **no save menu**. It saves by itself, and only the game's own saves are used in this guide. RPCS3 keeps them in `dev_hdd0/home/00000001/savedata/`.

1. **When it saves:** after each key node capture, at the end of each invasion wave at your base (during a Major Assault it saves without the message), when you press the base button that starts the reboot, at a few fixed points in each level, and when a level is completed. A spinning save icon shows while it writes: **never quit, restart or bring up the guide then.**
2. **Weapon pods count only once saved.** A pod you open is remembered for the level only at the next autosave. If you restart before that, it's closed again.
3. **No save while the base is down.** The game refuses to save when no generator is standing, so a lost base can't be locked into your save.
4. **One level's progress at a time.** Partway through a level, the game keeps that level's progress (pods, defences, generators, bolts, the clock). Starting a **different** planet throws it away: the game warns first, and the guide never asks you to accept that warning mid-level. Finish each level before moving on.
5. **The pause menu** (**Start**) has **Continue**, **Restart Level**, **Return to Phoenix**, the options and the controller layout, plus your current time against the level's target times. **Restart Level** wipes the level's progress and its clock and starts it fresh; use it only when a step says so.
6. **A full base loss** (all six generators gone) ends the run: the game reloads the last checkpoint by itself. On **Hard**, generators that were already destroyed stay destroyed after that reload. The loss is written to your save at once, so that run can no longer earn **Saved All Generators** or **Protector**, even after a restart and reload ([why](hb:03-bases-and-defences#generators-and-repairs)). Only a fresh run of the level clears it.
7. **Deaths** cost you nothing but time: your hero comes back and the level goes on.
8. **Never use Cross Save** (the main menu's cloud upload and download). It needs the online service and could replace your save.
9. **Safety copies:** every few sessions, in Desktop Mode, copy RPCS3's `savedata` folder (under `~/.config/rpcs3/dev_hdd0/home/00000001/`, or EmuDeck's `Emulation/storage/rpcs3/`) to a USB stick. Restore a copy only if a save is damaged, never to undo something that happened in play.

Done when: you know the save points, the one-level rule, and what Restart Level does.
:::

:::step{#00-setup-retry-reset-routine-rpcs3 kind=prep priority=required est=2m learn="hb:02-basics#saving-and-retrying-on-rpcs3" verify="The main menu's labels for carrying on with a campaign save (PLAY or CONTINUE) were read from the text bank, not seen on screen. To be confirmed while playing."}
### Learn how to retry, reset and quit cleanly
The game has no reset button combo. Every retry in this guide is the same: **use RPCS3's Restart (or Stop and boot the game again), then carry on from the in-game save**, which is always the last autosave.

1. **Restart:** hold **L4** (it sends **Ctrl+R**). RPCS3 reboots the game to its title screen. Carry on with your campaign save from the main menu, then launch the same planet: it resumes from the last autosave. Because the savestates folder is empty, Restart always boots the game fresh.
2. **Stop and boot again:** if Restart does nothing, close the game with the Steam menu's **Exit Game** and start the entry again, then carry on the same way.
3. **What a retry gives back:** everything since the last autosave, including generators that fell after it, as long as the base was never fully lost. It can't bring back a full base loss or the time already on a level's clock (the clock is saved with the level).
4. **Fresh attempt** (timed runs, Defenseless, a lost Saved All Generators): pause → **Restart Level** and confirm. The level and its clock start over.
5. **Clean exit for the session:** finish a wave or capture a node, wait until the save icon has stopped, then pause → **Return to Phoenix** (or quit to the main menu) and confirm. Anything since the last autosave is lost. Then Steam menu → **Exit Game**.
6. **If the game freezes or goes silent** (after sleep, or at random): hold L4 to Restart and carry on. If one place keeps freezing, see the fallbacks in [the config step](step:00-setup-custom-per-game-config).

Done when: you've restarted once with L4, carried on from your save, and quit once after an autosave.
:::

:::step{#00-setup-new-game-pick-hard kind=prep priority=required est=4m learn="hb:02-basics#difficulty-in-the-lobby" verify="The 01.05 lobby lists Normal and Hard only (read from its menu file). Where the DIFFICULTY setting sits in the campaign lobby, whether it keeps Hard between launches and after a restart, and whether it can be changed for a replay of a finished level, were not seen in play. To be confirmed while playing."}
### Start a new game on Hard
Every level is launched from a **lobby** screen, where you pick the location, the difficulty and (after the credits) cheats, then press **Start** to launch. The 01.05 lobby offers **Normal** and **Hard**. This guide is written for **Hard** on every launch: it's the hardest setting, and no trophy or skill point depends on the difficulty, so nothing is lost by it ([Difficulty](hb:02-basics#difficulty-in-the-lobby)).

1. Boot the Steam entry. At the title, press **Start**. If the game asks to create save data, accept.
2. Main menu → **PLAY** → the **campaign** for one player, offline (never Online, Competitive or Cross Save).
3. In the lobby, find **DIFFICULTY** and set **HARD**.
4. Leave **CHEATS** off. They open only after the credits; this guide never uses them.
5. Before you launch, go to the main menu's **OPTIONS** once:
   - **Speaker mode**: **Stereo** (the Deck has stereo speakers).
   - **Help text**: on for the first run; the tips are short.
   - **Subtitles**: your choice.
   - **3D**: off.
6. **Every later launch:** look at the lobby's difficulty before pressing Start. If it shows Normal, set **HARD** again. A level played on Normal still counts for everything, but the guide's advice assumes Hard.
7. Do the checks from earlier steps once the game is running: the focus test in Desktop Mode ([focus step](step:00-setup-background-input-off-pause)), one R4 round trip ([R4 step](step:00-setup-app-switching)) and one Restart ([reset step](step:00-setup-retry-reset-routine-rpcs3)). The hero pick and the first mission follow in [the next phase](step:01-korgon-refinery-phoenix-ii-pick-hero).

Done when: the lobby shows HARD, cheats are off, and the three checks are done.
:::
