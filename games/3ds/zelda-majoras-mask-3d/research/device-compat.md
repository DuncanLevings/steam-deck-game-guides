# Device compatibility: Majora's Mask 3D (3DS, USA) on Steam Deck

Stage 2 device research, 2026-12-24. Original summary. Sources in `source-notes/manifest-device.md` (S200-S249). General Azahar facts are reused from the OoT3D pack and cited as **OoT3D DC-nnn** (`games/3ds/zelda-ocarina-of-time-3d/research/device-compat.md`); they were not re-researched. `verified: false` for everything until the owner confirms it on the Deck.

Evidence: **[DOC]** documentation or source code - **[REPORT]** user report - **[DATA]** the owner's image - **[INF]** inference.

## Runtime

- **DC-001** [INF] **Azahar 2127.1.1 AppImage, pinned** (hash and reasons: OoT3D DC-001 to DC-003). Still the newest stable on 2026-12-24; 2128.0-alpha1 is a pre-release. (S202) Don't let EmuDeck update it without rechecking.
- **DC-002** [REPORT] Compatibility list: MM3D USA (0004000000125500) accepted as "Perfect" after a full playthrough and side quests on 2123.1, OpenGL, Ryzen PC; a second "Perfect" on Windows. Neither is a Deck or uses Project Restoration. (S204)
- **DC-003** [REPORT] Two open risks: Project Restoration crash reports on Azahar (mods.md MOD-020), and the Deck launch crash in OoT3D DC-006.
- **DC-004** [REPORT] Custom-texture packs have crashed MM in Azahar, linked to texture preload (closed unfixed). The plan needs no packs. (S205)
- **DC-005** No measured MM3D performance report on a Deck was found.
- **DC-006** [INF] Starting settings: Vulkan, internal resolution 3x, New 3DS mode on, **Disable Right Eye Rendering off** at first. That option froze MM3D's blur effects (intro, mask transformations) before 2127.1.1 rewrote it; the report was closed stale, not confirmed fixed (S203; S202). If speed is short, turn it on and test the intro and a transformation. If Vulkan glitches, try OpenGL.

## Game file

- **DC-010** [DATA] The owner's decrypted `.3ds` is NoCrypto (DATA-001) and runs as is once unzipped; no keys (OoT3D DC-010). Install no update (mods.md MOD-005).

## The two screens

- **DC-020** [DOC] Top: the game, the clock and the A action icon. Lower: hearts, magic, rupees, map, View/Pictograph icon, Gear, Items, Masks and Map screens, item slots X, Y, I, II, and the ocarina icon. (S200, "Game Screen"; S206 gives positions)
- **DC-021** [DOC] Vanilla buttons: A action, B sword, R shield, L target, X/Y items, START Bombers' Notebook. (S200, "Basic Controls"; S206)
- **DC-022** [DOC] **Vanilla needs touch for** slots I and II (manual: tap only), the ocarina, View/Pictograph, masks and items menus and assignment (tap and slide), gear, map. (S200)
- **DC-023** [INF] Constantly: hearts are watched on the lower screen and the ocarina and masks recur all game.
- **DC-024** [DOC] **With Project Restoration** every routine action has a button (mods.md MOD-034 to MOD-037): transform, ocarina, I/II, View, open Items/Notebook/Gear/Map, arrows. The menus and the HUD still draw on the lower screen with the base patch. Unchecked: reaching the Masks screen and navigating every subscreen by button alone, name entry, minigames.
- **DC-025** [DOC] Motion: looking can follow system movement. (S200) Circle Pad and the right stick (Circle Pad Pro) also look. Gyro through Azahar was not researched.
- **DC-026** No microphone use appears in the manual. (S200)

## Layouts on 1280x800

Sizes and setting names: OoT3D DC-030 and its table (arithmetic from Azahar's code, not measurements).

- **DC-030** [INF] **Both modes: Large Screen, proportion 2, small screen bottom right** (top 914x549, bottom 366x274), plus a swap button. The lower screen holds hearts, so it must stay visible. Swap (top 492x295, bottom 788x591) for map, gear and item assignment. Save per game. Verify heart and icon readability on device.
- **DC-031** [INF] Fallback: Side by Side (711x427 / 569x427) if the lower screen is too small to read.
- **DC-032** [INF] Single Screen (top only) is not advised with the base patch: it hides hearts and menus. Only reconsider if the owner picks the HD HUD build (mods.md MOD-060), which moves hearts to the top; menus would still need swap.
- **DC-033** [INF] Replace EmuDeck's Hybrid preset (OoT3D DC-033).
- **DC-034** One-screen hacks searched: none fits USA 1.0 on stock Azahar (mods.md MOD-080, MOD-081).

## Buttons and hotkeys

- **DC-040** [DOC] Azahar defaults and controller bindings: OoT3D DC-040.
- **DC-041** [DOC] EmuDeck's Deck template binds L4/R4 to layout, L5/R5 to swap/stop, Select+L1 load state, Select+R1 save state, Select+L3 reset (OoT3D DC-041). Its pad profile puts the 3DS L/R on L2/R2 and ZL/ZR on L1/R1 (OoT3D DC-042).
- **DC-042** [INF] Don't keep that template. With Restoration, SELECT opens Items and L1/R1 are ZL/ZR, so a state chord is easy to hit. Plan:
  - R4: nothing (guide).
  - L4: keyboard F9 (swap screens).
  - L5 long press: keyboard F6 (Restart Emulation).
  - R5: nothing.
  - No state, slot, speed or layout-cycle bindings.
- **DC-043** [INF] ZR is a modifier with Restoration (ZR+A, X, Y, START, SELECT, Up). Keep ZL/ZR as plain buttons; hold the button while mapping in the emulator, or ZR can stick (mods site troubleshooting, S100).

## Saving, reset and exit

- **DC-050** [DOC] Save at an owl statue or quill (feather) statue: in this version the save is permanent, not a suspend. Song of Time does not save by itself (Restoration offers to: mods.md MOD-040). (S200, "Saving and Erasing Game Data"; S207)
- **DC-051** [DOC] The manual lists no soft-reset combination. Erase one file from file select; **erase all data with a four-button hold after the 3DS logo, before the title**. The button pictures did not extract: [INF] likely A+B+X+Y as in OoT3D (OoT3D DC-050). (S200) Hold no buttons while booting or restarting.
- **DC-052** [INF] Reset is Azahar's Restart (F6; OoT3D DC-051), then load the file: rolls back to the last statue save.
- **DC-053** [DOC] Game over restarts at the dungeon entrance, or the map's entry point elsewhere. (S200, "Game Over")
- **DC-054** [INF] Exit: save at a statue, wait for it to finish, then File > Exit or Ctrl+Q; never Steam's Exit Game (OoT3D DC-054, DC-055).

## Save lockdown

- **DC-060** In Emulation > Configure > Hotkeys, clear keyboard and controller columns (names and defaults: OoT3D DC-060, DC-061):
  - `Save to Oldest Non-Quicksave Slot` (Ctrl+C)
  - `Load from Newest Non-Quicksave Slot` (Ctrl+V)
  - `Quick Save`, `Quick Load`
  - `Advance Frame`
  - `Toggle Per-Application Speed`, `Increase Speed Limit`, `Decrease Speed Limit`, `Toggle Turbo Mode`, `Turbo Mode (Hold)`, `Enable Turbo`
  - `Toggle Screen Layout`
- **DC-061** Also remove the Steam Input chords that send state keys (DC-041) and leave cheats off. No rewind hotkey exists in Azahar's list (OoT3D DC-062).

## Switching to the guide

- **DC-070** [INF] Turn **pause emulation when in background** on (off by default; EmuDeck turns it off). Azahar still receives controller input unfocused, so guide presses could move Link in Desktop Mode. In Gaming Mode the freeze plugin handles it. (OoT3D DC-071 to DC-073)
- **DC-071** R4: unbind it in this game's Steam layout (OoT3D DC-074).
- **DC-072** Freeze/resume and sleep are untested; also check Restoration still works after sleep (mods.md MOD-076).

## Plan for 00-setup

1. Azahar 2127.1.1 AppImage; add the unzipped `.3ds`; no update.
2. Project Restoration (mods.md MOD-010), New 3DS mode on, Circle Pad Pro on in game Options.
3. Layout DC-030, saved per game; L4 swap; clear R4.
4. Lockdown DC-060, DC-061.
5. Reset on L5 long press; save-then-quit routine; no buttons held at boot.
6. Pause-in-background on; guide on R4.

## On-device checks (owner; all `verified: false`)

1. Azahar 2127.1.1 launches the game in Gaming Mode and Desktop Mode.
2. With Restoration: title jingle plays; new file through the intro to playable Deku Link; statue save, quit, relaunch, load.
3. Vanilla (folder moved out): the same save loads; switch back.
4. Full speed at 3x in Clock Town and Termina Field; blur effects (mask transformation) don't freeze.
5. Layout: hearts and icons readable at 366x274; taps land in both layouts and while swapped.
6. With Restoration: D-pad transforms and ocarina, ZR+X/Y, SELECT items, masks reachable without touch (yes/no), START notebook once owned.
7. L4 swaps; L5 long press restarts; Select+L1, Select+R1, Ctrl+C, Ctrl+V do nothing.
8. R4 guide up and back 20 times plus one sleep/wake; Restoration still active.
9. Desktop Mode: game pauses while the guide is up.
10. Note which buttons the manual's erase-all picture shows (e-manual, page 5).
