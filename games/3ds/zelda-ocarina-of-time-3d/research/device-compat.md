# Device compatibility: Ocarina of Time 3D (3DS, USA) on Steam Deck

Stage 2 device research, 2026-12-24. Original summary. Source IDs are in `source-manifest.md` (S100-S199). `verified: false` for everything until the owner confirms it on the Deck.

Evidence classes: **[DOC]** documentation or source code (what the software is built to do) - **[REPORT]** a user report, not on a Deck unless said - **[DATA]** checked against the owner's cartridge image - **[INF]** our inference.

ReFramed details are in [mods.md](mods.md).

## Runtime

- **DC-001** [DOC] Recommended runtime: **Azahar 2127.1.1**, the latest stable release (published 2026-12-14). It is a fix release on the 2127 branch. 2128.0-alpha1 (2026-12-15) is a pre-release: don't use it. (S110)
- **DC-002** [DOC] The project recommends the Flathub Flatpak (`org.azahar_emu.Azahar`) on Linux and also ships `azahar.AppImage`, plus a Wayland variant it does not recommend. EmuDeck installs the upstream AppImage to its emulators folder. (S112, README "Linux"; S115, `emuDeckAzahar.sh`)
- **DC-003** [INF] Use the **AppImage pinned at 2127.1.1** (135,600,632 bytes, SHA-256 `0338235f2391744ec4ce11b624e5d4b1ff59b344175f91d5e7d7c2c65fd59641`, S110). The file does not update itself; a Flatpak moves with Discover updates. Don't run an EmuDeck emulator update afterwards without rechecking.
- **DC-004** [DOC] Alternatives: Citra is discontinued (Azahar succeeds it). Azahar also publishes a libretro core, which would put RetroArch's state and rewind hotkeys in play. Not recommended.
- **DC-005** [REPORT] Compatibility list: OoT3D (0004000000033500) accepted as "Perfect" after a full playthrough on 2121.2, OpenGL, Intel Celeron PC. Not a Deck report. (S114, issue 60)
- **DC-006** [REPORT] **Open risk.** Two Deck users report Azahar closing when any title is launched: one dates it from 2126.1, one sees it only in Gaming Mode. The issue is open; a maintainer could not reproduce it with a 2127.0 alpha AppImage from EmuDeck. Test Gaming Mode launch first. (S113, issue 2664)
- **DC-007** [REPORT] A Deck user's OoT3D crash on pressing Start came with Henriko Magnifico's 4K texture pack; the issue is closed. The guide doesn't need the pack. (S113, issue 2116)
- **DC-008** No measured OoT3D performance report on a Steam Deck with Azahar was found in this pass (web search, Azahar issues and compatibility list). Reddit and video reports were not reached.
- **DC-009** [INF] Starting settings to test: Vulkan (default), internal resolution 3x, right-eye rendering disabled (2127.1.1 rewrote it, S110), New 3DS mode on (default on, S111 `is_new_3ds`; needed for ZL, ZR and the C-stick).

## Game file

- **DC-010** [DOC] Azahar opens `.3ds`, `.cci`, `.zcci` as cartridge images. It refuses any NCCH that is not flagged NoCrypto, with an "encrypted" error. A `.cia` must first be installed, and an encrypted one can't be read. (S111, `loader.cpp`, `ncch_container.cpp`, `citra_qt.cpp` BootGame)
- **DC-011** [DATA] The owner's decrypted cartridge `.3ds` is flagged NoCrypto (`data.md` DATA-002), so it runs as it is once taken out of its zip. No keys needed. The encrypted `.cia` will not run. **Use the `.3ds`.**

## The two screens in the unmodded game

- **DC-020** [DOC] Top screen: the game, the minimap and the action prompt. Lower screen: hearts, magic, rupees, the large map, the Items, Gear and Map tabs, four item slots (X, Y, I, II), the ocarina button, and the View / Navi button. (S120, "Game Screen", "Gear Subscreen", "Map Subscreen")
- **DC-021** [DOC] Buttons: A action, B sword, X and Y items, L target, R shield, Start save screen and Options, D-pad shows the minimap (hold to hide). (S120, "Controls", "Options")
- **DC-022** [DOC] **Touch is needed for**: items in slots I and II (the manual says touch only), assigning items (touch the item, then the slot), equipping gear, switching tabs, opening the ocarina, View, calling Navi, and viewing the song list. (S120, "Controls", "Game Screen", "Gear Subscreen")
- **DC-023** How often [INF]: constantly in play. Items, ocarina and Navi/View recur all game. Iron and Hover Boots are items in this version and no longer gear, so they use item slots (S121, difference table); slots I and II mean a tap each time.
- **DC-024** [DOC] Motion: aiming and looking can follow the system's movement; an in-game option turns it off, and the Circle Pad still aims. No microphone use is mentioned in the manual. (S120, "Controls", "Options")

## Layouts on 1280x800

Sizes are arithmetic from Azahar's layout code (S111, `framebuffer_layout.cpp`, fullscreen, gap 0), not measurements. Native screens: top 400x240, bottom 320x240.

| Layout (`layout_option`) | Top | Bottom |
|---|---|---|
| Single Screen | 1280x768 | 1067x800 when swapped |
| Large Screen, proportion 2 | 914x549 | 366x274 |
| Large Screen, proportion 4 (default) | 1067x640 | 213x160 |
| Large Screen 2, swapped | 492x295 | 788x591 |
| Default (stacked) | 667x400 | 533x400 |
| Side by Side | 711x427 | 569x427 |
| Hybrid (EmuDeck's preset) | 886x532 plus a repeat of the top view | 394x295 |

- **DC-030** [DOC] Setting names and defaults: `layout_option` (Default), `swap_screen` (false), `large_screen_proportion` (4.0, range 1-16), `small_screen_position` (BottomRight), `screen_gap` (0). These can be set per game. Custom-layout coordinates are global only. (S111, `settings.h`, `config.cpp` ReadLayoutValues)
- **DC-031** [INF] **Vanilla: Large Screen, proportion 2, small screen bottom right, plus screen swap.** The lower screen is touched often and watched rarely, so it must stay visible and tappable. At 366x274 it is slightly above native pixel size but roughly 70% of the physical width of a 3DS lower screen: item icons should be easy, small text marginal. Swap (788x591) for the map, gear and item assignment. Readability: verify on device. Fallback: Single Screen plus swap.
- **DC-032** [INF] **ReFramed: Single Screen, top only (1280x768).** The mod draws items, gear, map, songs and HUD on the top screen (mods.md). Keep swap bound for anything that still appears below. Readability is good at 3.2x.
- **DC-033** [INF] EmuDeck's preset (`layout_option=5`, Hybrid; S115) shows the top view twice and leaves the large copy smaller than Large Screen 2. Change it.

## Buttons and hotkeys

- **DC-040** [DOC] Azahar defaults: Swap Screens F9, Toggle Screen Layout F10, Restart Emulation F6, Stop F5, Exit Ctrl+Q, Fullscreen F11, Pause F4. Hotkeys also have a separate controller binding (one or two buttons), empty by default. (S111, `config.cpp` default_hotkeys, `hotkeys.cpp`, `hotkey_monitor.cpp`)
- **DC-041** [DOC] EmuDeck's Deck template "EmuDeck - Controller Hotkeys" binds: **L4 and R4 = change layout**, L5 and R5 = swap screens (long press L5/R5 has a second stop/exit-type action), **Select+L1 = load state, Select+R1 = save state**, Select+L3 = reset, Start+L3 = leave fullscreen. (S115, `emudeck_controller_steamdeck.vdf`)
- **DC-042** [DOC] EmuDeck's Azahar pad profile maps L/R to the triggers (L2/R2) and ZL/ZR to L1/R1. Its config turns exit confirmation off and pause-in-background off. (S115, `qt-config.ini`)
- **DC-043** [INF] **Don't keep the EmuDeck template as it is.** R4 brings up the guide; with ReFramed, Select opens Items and L/R change tabs, so a state chord is easy to hit by accident. Plan:
  - R4: nothing (guide).
  - L4: keyboard F9 (swap screens). Not part of any combo.
  - L5 long press: keyboard F6 (Restart Emulation).
  - R5: nothing.
  - No state, slot, speed or layout-cycle bindings.

## Reset and exit

- **DC-050** [DOC] The game's manual lists no soft-reset button combination. It lists one boot-time combo, A+B+X+Y after the 3DS logo, which **erases all save data**. (S120, "Getting Started > Erasing All Data"; "Exiting the Game")
- **DC-051** [DOC] Reset is **Azahar's Restart** (Emulation > Restart, F6). It shuts the game down and boots it again, with no confirmation in that code path. (S111, `citra_qt.cpp` action_Restart, BootGame) [INF] Warn: don't hold the face buttons while it reboots.
- **DC-052** [DOC] Saving: Start, then Save, almost anywhere outside certain events. Loading puts Link at his house (child), the Temple of Time (adult) or the dungeon entrance. Choosing Continue after death restarts at the area or dungeon entrance. (S120, "Getting Started", "Exiting the Game", "Game Over")
- **DC-053** [INF] Zero-loss use of Continue is not needed (no permadeath). For a rollback: Restart, then load the file.
- **DC-054** [DOC] Clean exit: File > Exit or Ctrl+Q. Azahar asks first unless confirmation is off. (S111, `ConfirmClose`; `uisettings.h` confirm_before_closing default true)
- **DC-055** [INF] The game's save is written to Azahar's virtual SD card as ordinary files when the game saves. A kill after the save finishes should not lose it, but this is untested. An open pull request about flushing on shutdown concerns Virtual Console titles that save on a timer (S113, PR 2484). Rule for the guide: wait for the save to finish, then quit from the menu; never Steam's Exit Game.

## Save lockdown

- **DC-060** [DOC] Azahar has save states (menu Emulation > Save State / Load State, stored in its `states` folder). Keyboard defaults: **Ctrl+C** save to oldest slot, **Ctrl+V** load newest slot; Quick Save and Quick Load are unbound. (S111, `config.cpp`, `savestate.cpp`)
- **DC-061** Lockdown steps, in Emulation > Configure > Hotkeys, clearing both the keyboard and controller columns:
  - `Save to Oldest Non-Quicksave Slot`
  - `Load from Newest Non-Quicksave Slot`
  - `Quick Save`, `Quick Load`
  - `Advance Frame`
  - `Toggle Per-Application Speed`, `Increase Speed Limit`, `Decrease Speed Limit`, `Toggle Turbo Mode`, `Turbo Mode (Hold)`, `Enable Turbo`
  - `Toggle Screen Layout` (so the chosen layout stays)
  [DOC] for the names (S111); EmuDeck writes some older action names (`Load from Newest Slot`), so check the list on device (S115).
- **DC-062** [DOC] No rewind hotkey and no auto save/load state setting appear in the hotkey list or desktop UI settings read. No setting to hide the state menus was found; fullscreen hides the menu bar. (S111, `config.cpp`, `uisettings.h`, `citra_qt.cpp`)
- **DC-063** [INF] Also remove the Steam Input chords that send state keys (DC-041), and leave cheats off.

## Switching to the guide

- **DC-070** No report about freezing and resuming Azahar (Gaming Mode plugin) or about sleep on the Deck was found. Untested: verify.
- **DC-071** [DOC] `pauseWhenInBackground` (General settings, "pause emulation when in background") is off by default. When on, Azahar pauses on losing focus and resumes on regaining it. `muteWhenInBackground` is separate, also off. (S111, `uisettings.h`, `citra_qt.cpp` OnAppFocusStateChanged)
- **DC-072** [DOC] Azahar tells SDL to deliver controller input while the window is not focused. (S111, `sdl_impl.cpp`, SDL_HINT_JOYSTICK_ALLOW_BACKGROUND_EVENTS)
- **DC-073** [INF] **Turn pause-in-background on.** In Desktop Mode, without it, buttons pressed for the guide can also move Link. In Gaming Mode the plugin already freezes the process.
- **DC-074** [DOC/INF] R4: Azahar has no default on it, but EmuDeck's template does (DC-041). Unbind it in the game's Steam layout.

## Plan for 00-setup

1. Install Azahar 2127.1.1 AppImage; add the `.3ds` (extracted from its zip) as the game.
2. Optional mod: ReFramed Single Screen (mods.md), New 3DS mode on.
3. Layout (DC-031 or DC-032), saved per game; bind L4 to swap; clear R4.
4. Lockdown (DC-061, DC-063).
5. Reset (L5 long press = Restart), save-then-quit routine, never A+B+X+Y at boot.
6. Pause-in-background on; "Bring this guide up with R4".

## On-device checks (owner; all `verified: false`)

1. Azahar 2127.1.1 launches the game in Gaming Mode as well as Desktop Mode (DC-006).
2. Full speed at 3x in Hyrule Field and in a dungeon.
3. Layout: lower screen readable and tappable at 366x274 (vanilla); taps land where aimed, in both layouts and while swapped.
4. R4: guide up and back 20 times, plus one sleep/wake; audio and controller return.
5. Desktop Mode: the game pauses when the guide is up, and resumes.
6. L4 swaps; L5 long press restarts; Select+L1, Select+R1, Ctrl+C and Ctrl+V do nothing.
7. Save in-game, quit from the menu, relaunch and load.
8. Gyro aiming, only if wanted (Azahar motion input was not researched); the Circle Pad is the default plan.
