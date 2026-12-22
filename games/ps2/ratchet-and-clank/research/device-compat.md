# Device compatibility — Ratchet & Clank (2002) on the Steam Deck

Runtime (intake): **OpenRAC native Linux port**, NTSC-U v1.00 disc image. PCSX2 is the fallback. Everything here is `verified: false` until the owner runs it on the Deck. No Steam Deck report of OpenRAC was found (searches only; Reddit, YouTube and OpenRAC's Discord not read).

## OpenRAC (primary)

| Topic | Finding | Source |
|---|---|---|
| Install | Launcher v1.2.0 (2026-12-06): Linux x86-64 AppImage / .deb / .rpm, lists SteamOS. Make an ISO or CHD of your own disc and pick it in the launcher ("Set up from your disc", then "Build the game", then "Play"). | D003 openrac.dev/install; launcher README |
| Discs | RAC1 NTSC-U v1.00 and PAL v2.00 are supported by the mods we use. Greatest Hits RAC1 is not mentioned anywhere. | D003 mod pages |
| Deck setup | Steam Deck Pack (experimental, 0.3.1): extract the AppImage to a permanent folder (a `/tmp/.mount_*` path is refused), run its `setup_deck.py` in Desktop Mode, add the generated `start.sh` to Steam as a non-Steam game with **Proton off**, set Steam's per-game resolution to 1280×800, then set up Steam Input by hand (the pack's layout is a reference file, not imported). Turn off the `keyboard-mouse` and `xbox-icons` mods first. | D003 steam-deck-pack |
| Display | Balanced preset (default): 1280×800, 100% render scale, 60 FPS cap. Battery preset: 75% scale, 40 FPS cap (`OPENRAC_DECK_PRESET=battery %command%`). | D003 steam-deck-pack |
| **R4 conflict** | The pack's reference Steam Input layout puts the wrench (Square, "X" on Xbox naming) on **R4**. R4 is reserved for the guide toggle: our own Steam Input layout must leave R4 unbound (wrench stays on Square). | D003 steam-deck-pack; guide-authoring Save discipline |
| Menu button | OpenRAC's overlay menu opens with `menu_button`, default **Start + Select together** (that chord never reaches the game). The setting also offers `paddle1`, which is the Deck's **R4**: never choose it. | D003 docs/port/SETTINGS.md:123 |
| Saves | The game's own memory card, stored as files in `~/.local/share/openrac/memcard/<serial>/` (or `$XDG_DATA_HOME/openrac`). The launcher shows slots, keeps backups and can import saves from a PCSX2 `.ps2` card. | launcher README |
| Save states | The port has snapshot primitives, but save states exist only through a separate optional mod ("Project Save Clank", Shift+Numpad keys). Without that mod the game follows its normal code. **Never install it.** | D003 docs/port/speedrun/SAVESTATES.md |
| Developer keys | Keyboard-only shortcuts in `controls/global.ini`: Pause (F5), Step one tick (F6), Slower (F7), Faster (F8), Level select (F1). Lockdown: set each to empty (`shortcut_level_select =` etc.) so no key does it. | D003 docs/port/CONTROLS.md §8 |
| Save editor | The launcher's Saves panel can edit a slot (bolts, weapons, gold bolts, skill points) and restore backups with Undo. Off-limits for play: it would undo or skip the game's own outcomes. Backups for data safety are fine. | launcher README |
| Optional mods to keep off | Restored Debug Menu (R3), Travel Anywhere (L1+R1+Select), Save Manager, Difficulty, any "practice" or savestate mod. | D003 llms-full.txt |
| Background | `mute_unfocused` silences the game when another window has focus (Desktop Mode). Behaviour when Steam pauses or suspends the process: **not documented**; the pack says overlay and suspend are unverified. | SETTINGS.md:124; steam-deck-pack |
| Known issues | Gaspar Pilot's Helmet cutscene could crash when lava sparks filled the object pool (original-game bug that the console survives); fixed in 0.8.4 by skipping the actor. A Difficulty-mod crash on Blarg Station landing was fixed later. | D003 docs/port/KNOWN_ISSUES.md |
| Quit | Not documented; assume the pause menu's quit / closing the window after an in-game save. To confirm on device. | — |

## Soft reset

The PS2 game has no soft-reset combo found in any source. A retry = quit to the title (or close and relaunch OpenRAC) and load the last in-game save. Deaths in this game only return you to the last checkpoint and cost ammo, so resets are rarely needed.

## PCSX2 (fallback)

- GameIndex SCUS-97199: compatibility 5, EETimingHack (fixes SPR errors going in-game), halfPixelOffset 4, nativeScaling 1 (S016).
- One forum thread reports a black screen / crash on starting a new file on the Deck (title only seen; page blocked 403).
- Save lockdown for PCSX2 is not researched yet (only needed if the owner falls back).

## 00-setup plan

1. Install OpenRAC launcher (AppImage extracted to a permanent folder), set up from the owner's NTSC-U ISO, build.
2. Mods: Lock-strafe on, Steam Deck Pack on (its setup script), `keyboard-mouse` and `xbox-icons` off, every debug/practice/savestate mod off.
3. Steam shortcut (Proton off), resolution 1280×800, Steam Input layout with R4 empty.
4. Lockdown: empty the developer shortcuts in `controls/global.ini`; menu button stays Start+Select (never `paddle1`); never use the launcher's save editor or backup restore to undo outcomes.
5. "Bring this guide up with R4" (`00-setup-app-switching`).
6. Saves and exits: save at a ship or save point, quit from the game, check slots in the launcher.

## Open (to confirm on device)
- Performance; pause/suspend/resume under the Game Guides Switcher; quit path; whether Lock-strafe and the Steam Deck Pack conflict.
