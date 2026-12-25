# Device compatibility: The Wind Waker HD (Wii U, USA) on Steam Deck

Stage 2 device research, 2026-12-24. Original summary. Sources in `source-notes/manifest-device.md` (S100-S149 mod, S200-S249 runtimes). `verified: false` for everything until the owner confirms it on the Deck.

Evidence: **[DOC]** documentation or source code - **[REPORT]** user report - **[DATA]** the owner's image (main session's index) - **[INF]** inference.

## Recommendation

- **DC-001** [INF] **Cemu 2.6 (native Linux AppImage), installed through EmuDeck.** Reasons:
  1. It has no save states, load states or rewind at all (DC-060). The native port builds them into its only settings menu and they can't be hidden (DC-105).
  2. Minimap HD is the owner's chosen mod, is written for Cemu, and was tested by its author on Cemu 2.6 with US v0, including the ending (mods.md MOD-003, MOD-004). The port has only a reimplementation with listed gaps (MOD-041).
  3. It is a settled release. The port's repository was created 2026-10-01 and ships releases every few days (DC-101).
- **DC-002** What the owner gives up: the port's single-window GamePad overlay, built-in gyro, 60 fps option and simpler screen setup (DC-102 to DC-104). Choose it only if Cemu runs badly on the device.

## Cemu: install

- **DC-010** [DOC] Newest release **2.6** (2025-02-06); later builds in the release list are older pre-releases. (S200) Flathub also builds tag v2.6. (S201)
- **DC-011** [DOC] EmuDeck installs the AppImage to `~/Applications/Cemu.AppImage`: EmuDeck > Manage Emulators > Cemu > Install Cemu AppImage, then Reset Cemu AppImage to configure it. Native Linux build: never force a Proton compatibility tool on it. (S202) Flatpak is an alternative; its paths differ and EmuDeck's launcher prefers the AppImage. (S203)
- **DC-012** [DOC/REPORT] **Safety:** the 2.6 AppImage and Ubuntu zip on GitHub were replaced with malware for some days from about 2026-05-06 to 2026-05-12, then restored. A copy downloaded in that window must not be run: delete it and follow the advice in the issue. (S204)
- **DC-013** [DOC] A `.wua` is decrypted and needs no `keys.txt`. Put it in `Emulation/roms/wiiu/roms`; do not install it. (S202)
- **DC-014** [DATA] The owner's `.wua` holds only `0005000010143500_v0` (USA base game, no update). Do not install an update: Minimap HD supports v0 only (MOD-003).
- **DC-015** [DOC] Start with the GamePad, not the Pro Controller: motion only works with the Wii U GamePad (S202, "How to Configure Gyro"), and the game asks which one at the start (S205, "Getting Started").

## Cemu: performance and known issues

- **DC-020** [REPORT] The Cemu wiki's later testers mostly report a steady 30 fps (the console rate), with dips in fire and particle scenes (Dragon Roost Cavern, Gohma, Puppet Ganon). Old builds and hardware; none is a current Deck measurement. (S206)
- **DC-021** [REPORT] **No measured Deck report for 2.6 was found.** Open reports from Deck users: black smudges on characters' faces on Deck and other AMD Linux (Vulkan; some say OpenGL avoids it, one says a system update fixed it) (S207 #1991).
- **DC-022** [REPORT] **Nintendo Gallery crash** on first entry after moving a save from a PC to a Deck; open, no fix (S207 #1412). Affects 100%: keep a save backup before the first Gallery visit.
- **DC-023** [REPORT] Picto Box error 103-9999 when showing a picture to certain people, open (S207 #1709). One commenter says the dialog needs A, then Yes. The community pack "Picto-Box Fix" (S208) only makes Lenzo accept any picture. **Do not enable it** (it skips a requirement).
- **DC-024** [REPORT] Low fps looking at the sky in places on Apple GPUs; the reporter notes the game's speed follows the frame rate (S207 #1687). [INF] A Deck that drops frames would run the game slow, not skip.
- **DC-025** [DOC] Old wiki entries list freezes and hangs on Cemu 1.x. (S206) None is a current report.
- **DC-026** [DOC/INF] Tingle Bottles need Miiverse, which is gone. The port's authors found the original game simply does nothing when the bottle is used (S212, #859/#868), so [INF] expect the same or a stall in Cemu. Don't use the bottle and don't set up an online account. Untested in Cemu.
- **DC-027** [REPORT] Shader cache: no Wind Waker specific cache crash report found. Keep **Async shader compile** on (General settings > Graphics; Vulkan). Expect stutter on first visits. (S206; S209)
- **DC-028** [INF] Starting settings: Vulkan, async compile on, CPU mode Auto, no resolution pack (the game's own 1920x1080 downscales well to 1280x800). If frames drop, try the Resolution pack's 1280x720 preset, then the "FPS Slowdown" workaround (DC-030).

## Cemu: graphic packs

Get them with Options > Graphic packs > Download latest community graphic packs. (S209; S208)

| Pack (under The Wind Waker HD) | Use here | Touches game logic? |
|---|---|---|
| Mods > Minimap HD (separate, manual) | On (mods.md) | Yes, hooks HUD and map code |
| Graphics > Resolution (320x180 to 7680x4320, 21:9, 32:9) | Off unless needed | Render and aspect patches |
| Graphics > Shadow Resolution | Off; Low if slow | No [INF] |
| Enhancements > Anisotropic Filtering, Negative LOD, No SSAO; Contrasty | Cosmetic, optional | No [INF] |
| Workarounds > FPS Slowdown | Only if frames drop | **Yes**: suspends one game thread (the Miiverse manager, by its name) |
| Workarounds > Picto-Box Fix | **Off** | Cheat |
| Workarounds > Intel iGPU fixes | Off (Deck is AMD) | - |
| Mods > Remove HUD | Off | Conflicts with the minimap [INF] |

- **DC-030** [DOC] **No 60 fps or FPS++ pack exists for this game** in the community packs (S208). Don't add one from elsewhere: speed follows frame rate (DC-024).

## Screens and layout

- **DC-040** [DOC] The TV shows play; the GamePad holds items (and item assignment), sea chart and dungeon maps, Tingle Bottles, **Save** and Options. Choosing items or saving needs the GamePad picture. (S205, "Item Screen", "Saving")
- **DC-041** [INF] Layout: **single screen, TV full size (1280x720 in 1280x800), plus a swap to the GamePad picture full size**. Separate GamePad View needs a second display. Both pictures are readable at full size.
- **DC-042** [DOC] Cemu's keys: holding **Tab** shows the GamePad picture; **Ctrl+Tab** toggles it. A "show screen" mapping plus the **toggle screen** checkbox (Options > Input settings) does the same from a pad button. (S210)
- **DC-043** [DOC] Touch: Cemu turns a left click on the shown picture into GamePad touch (S210, `update_touch`). [INF] Deck touchscreen taps in Gaming Mode should work; check on device.
- **DC-044** [DOC] The game's Minus button is its own Off-TV Play (GamePad-only). (S205; S211) Not needed: use the swap.

## Controls, gyro and hotkeys

- **DC-050** [DOC] EmuDeck profile `Deck-Gamepad-Gyro`: Wii U GamePad, buttons from the Steam Virtual Gamepad, motion from a DSU server at 127.0.0.1:26760. (S213) Load it in Options > Input settings; check A/B/X/Y against the on-screen prompts.
- **DC-051** [DOC] **Gyro aiming:** EmuDeck requires **SteamDeckGyroDSU** (a third-party background service serving port 26760). (S202; S214) Last release v2.1.1 (2024-01). It gives motion only. Then turn gyro on in the game's Options. Cemu's own SDL motion [INF] can't see the Deck's gyro through the Steam virtual pad (the port documents that Steam hides the built-in controller: S212 gyro doc).
- **DC-052** [INF] No-install fallback: Steam Input gyro to right stick, active on right-stick touch. The right stick aims in first person. Note the game ignores motion while the right stick is off centre (S212 gyro doc, from the game's code).
- **DC-053** [DOC] Cemu 2.6 has no hotkey settings. Fixed keys: Ctrl+Q or Alt+F4 quit, F11/Alt+Enter full screen, Esc leave full screen, F12 screenshot, Tab/Ctrl+Tab screens. (S215; S210)
- **DC-054** [DOC] EmuDeck's Deck layout binds **R4** and L4 to Tab, L5/R5 to Ctrl+Tab with long-press Alt+F4, and Select+Start to stop. (S216; S217)
- **DC-055** [INF] Our layout, saved for this game only:
  - L4: keyboard Ctrl+Tab (swap screens).
  - L5: long press Ctrl+Q (quit, our reset). No short press.
  - R4: **nothing** (guide). R5: nothing.
  - Remove the Select+Start quit chord.
  - Game actions stay on their default buttons: ZL target, ZR shield, X/Y/R items, D-pad Up Wind Waker, R3 first person, + pause and items.

## Saving, reset and exit

- **DC-056** [DOC] Saves are made from the GamePad Item screen (Save) or at Game Over. Reloading may start from a set point, not the exact spot. (S205, "Saving and Deleting Data", "Game Over")
- **DC-057** [DOC] **No button soft reset**: the manual lists none. The in-game routes to the title are Save-and-quit and Game Over > To Title Screen (which follows a save offer). (S205)
- **DC-058** [INF] **Reset without saving: quit Cemu (L5 long press) and relaunch from Steam.** Never save at Game Over before doing this.
- **DC-059** [DOC/INF] Cemu 2.6 release builds have no "Stop emulation" menu entry (debug builds only), so quitting the app is the only restart. (S215)
- **DC-064** [DOC] Exit: Ctrl+Q and File > Exit call the normal window close, which saves settings and shuts the title down. (S215, `OnKeyDown`, `OnClose`) [INF] The game writes saves as ordinary files under mlc01, so a finished save should survive Steam's Exit Game too; still quit with Ctrl+Q, after the save message is gone. Kill behaviour untested.
- **DC-065** [DOC] Save location: `mlc01/usr/save/00050000/10143500/user/80000001/cking.sav` (USA, first account). (S212 README) With EmuDeck, `Emulation/saves/Cemu/saves` links to `mlc01/usr/save` (S202); find the real folder with File > Open MLC folder (S215). Back up: copy the whole `10143500` folder with Cemu closed, to somewhere outside the save folder. Backups are for loss or corruption only, never to undo play.

## Save lockdown

- **DC-060** [DOC] Cemu 2.6 has no save-state, load-state or rewind feature: none in its menus, keys or source tree. (S215)
- **DC-061** [INF] Remove the Steam Input chords of DC-054 that we don't use. No emulator setting needs changing for states.
- **DC-062** [INF] Don't use Tools > Title Manager's save import/export as a rollback. Keep any cheat pack off.
- **DC-063** [INF] General settings: untick **Automatically check for updates** (S209) so the runtime the mod was tested on stays.

## Switching to the guide, sleep

- **DC-070** [INF] Gaming Mode: the plugin freezes Cemu. No report either way of Cemu surviving freeze/resume.
- **DC-071** [DOC] Cemu's SDL input allows background events (S218), so in Desktop Mode (no freeze) controller presses may still reach the game while the guide is in front; no pause-on-focus-loss setting was found. Tell the player to open the pause screen (+) first in Desktop Mode.
- **DC-072** [REPORT] Sleep/wake: a 2022 hang after resume was reported fixed by SteamOS 3.4 (S207 #484). No newer report. Save before sleeping.
- **DC-073** R4 is unbound in the game's Steam layout (DC-055).

## Plan for 00-setup

1. EmuDeck > Manage Emulators > Cemu > install (check DC-012); put the `.wua` in `Emulation/roms/wiiu/roms`; no update installed.
2. Cemu (Desktop Mode): Options > General settings: untick Automatically check for updates; Graphics: Vulkan, Async shader compile on.
3. Options > Graphic packs > Download latest community graphic packs. Leave Picto-Box Fix off. Install Minimap HD (mods.md MOD-020).
4. Options > Input settings: Controller 1 Wii U GamePad, profile Deck-Gamepad-Gyro. Install SteamDeckGyroDSU through EmuDeck (menu label not confirmed; EmuDeck's page is "SteamDeckGyroDSU").
5. Steam ROM Manager parser "Nintendo WiiU - Cemu (.wud, .wux, .wua) - Native" (S202). Steam layout DC-055.
6. In game: choose GamePad; new file with **Hero Mode** on the file screen (S205 "File Selection Screen"); Options: gyro on.
7. Reset and quit routine DC-058, DC-064; back up saves (DC-065).
8. Guide on R4; Desktop Mode pause first (DC-071).

## The native port (assessed, not recommended)

Wind Waker HD Recomp, a static recompilation (no Cemu underneath). (S212)

- **DC-100** [DOC] Linux x86-64 AppImage for SteamOS; accepts a `.wua` with no keys; supports USA **version 0** only, which matches the owner's dump. Builds the game from the dump on first start. Release v0.6.2 (2026-12-10) plus a rolling development build. (S212)
- **DC-101** [DOC] Created 2026-10-01; v0.2.11 (10-09) to v0.6.2 (12-10) in two months; 29 open issues. README says players have finished the game. (S212; S219)
- **DC-102** [DOC] Steam Deck Gaming Mode starts full screen with the GamePad as picture-in-picture (modes: window, pip, auto, off, gamepad-only). Settings open by holding View. (S212)
- **DC-103** [DOC/REPORT] Built-in Deck gyro under Steam Input; in 0.6.2 motion stops until the Steam menu is opened (#1127), fixed in a development build (one user confirms). (S212; S219)
- **DC-104** [REPORT] 60 fps does not hold on Deck (about 53 fps in a heavy scene on a development build, #178). 30 fps is the default. (S219)
- **DC-105** [DOC] **Save states are part of it:** five slots in the Saves tab of the settings menu, a "Last session" state written on quit, optional Auto save and Crash Recovery, Shift+F1 to F5 / F2 to F6 keys. No option removes the tab. If ever chosen: At start "Intro as usual", Auto save Off, Full save states off, Crash Recovery off, clear the save/load Shortcuts, `WWHD_LAST_SESSION=0` in launch options (documented as a test switch). (S212)
- **DC-106** [DOC] Same `cking.sav` format as Cemu and Wii U, so saves move between them. AppImage save: `~/.local/share/wwhd`. (S212)
- **DC-107** [REPORT] Other open items: GPU device-lost crash near a salvage point (#836, desktop AMD card). (S219)
- **DC-108** [DOC] Quit: Settings > Quit Game. No button soft reset documented. (S212)

## On-device checks (owner; all `verified: false`)

1. Cemu 2.6 launches the `.wua` in Gaming Mode; 30 fps on Outset, at sea, Dragon Roost Cavern.
2. Face smudges present or not (DC-021); try OpenGL only if bad.
3. L4 swaps TV and GamePad; taps set items and press Save; L5 long press quits; Select+Start does nothing.
4. Gyro aims in first person; right stick still works.
5. Minimap shows on Outset; `log.txt` shows the pack applied.
6. New file, save, quit with Ctrl+Q, relaunch, load. Then save, quit with Steam's Exit Game, check the save (once, on a throwaway file).
7. R4 guide up and back 20 times, plus one sleep/wake.
8. First Nintendo Gallery entry: back up first (DC-022).
