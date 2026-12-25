# Device compatibility: The Minish Cap (GBA, USA) on Steam Deck

Stage 2 device research, 2026-12-25. Original summary. Sources: `source-notes/manifest-device.md` (S100-S199). Everything is `verified: false` until the owner confirms it on the Deck.

Evidence: **[DOC]** documentation or source code - **[REPORT]** user report - **[DATA]** owner's dump or decomp - **[INF]** inference.

"SD-nn" points to the shared GBA setup in `../../fire-emblem-sacred-stones/research/device-compat.md`, used by every GBA pack. This file only adds what differs or was re-checked.

## Recommendation

- **DC-001** [INF] **RetroArch on Steam with the free "RetroArch - mGBA" DLC core** (SD-01). Same as the owner's other GBA packs: one lockdown, one set of hotkeys.
- **DC-002** [INF] Not EmuDeck's RetroArch: its defaults bind Select+Start to Quit (half of this game's reset combo) and Select+R1/L1 to save/load state (S100, SD-01). Not mGBA standalone: it would be a second, unresearched lockdown for no gain on a GBA game.
- **DC-003** [DOC] Versions: libretro's newest release is 1.22.2 (2025-11-20); the newest build announced in Steam's news feed is 1.21.0 (S101). The version on the Deck is whatever Steam installs: check it on device. The mGBA DLC shows no user-selectable version.

## Settings

- **DC-010** [DOC] mGBA core defaults are fine: Game Boy model Autodetect, Use BIOS File if Found On (no BIOS needed), Skip BIOS Intro Off, Idle Loop Removal "Remove Known", Frameskip 0, Allow Opposing Directional Input Off (S102). Change nothing for this game.
- **DC-011** [INF] No GBA BIOS is required. One old mGBA report mentions a BIOS helping with random resets (lead only, not confirmed for this game); don't add one unless a problem appears.

## Known game-specific issues

No open mGBA issue shows a reproducible, current fault for this game (S103).

- **DC-020** [REPORT] One freeze in Minish Village, 2022, open, not reproduced (mGBA #2593). A maintainer notes the game can also crash on real hardware, naming dust in the Temple of Droplets as a more common spot. [INF] Lead for the route: save before that dungeon's dust piles if the walkthrough research supports it.
- **DC-021** [REPORT] Closed, old: audio noise and slowdown (#1585, closed as stale), loud sounds around the Ocarina with the removed XQ audio driver (#1888), a video-flicker report that is partly the game's own effect (#1935, open).
- **DC-022** [REPORT] Very slow saving on the 3DS port of mGBA only (#1556). Not applicable.

## Save type and SRAM flush

- **DC-030** [DATA] The cartridge save is **EEPROM, 8 KB**: the game configures the 64 Kbit EEPROM size (`EEPROMConfigure(0x40)`, decomp `src/save.c`) (S104). RetroArch writes it as a `.srm` named after the ROM (S102).
- **DC-031** [DOC] RetroArch autosaves SaveRAM every 10 s on x86_64 (SD-10, S105).
- **DC-032** [DOC/INF] Quit with **Close Content**, then **Quit RetroArch**. A normal quit writes the save; a forced kill exits at once and can lose anything since the last autosave (SD-11). Steam's **Exit Game** behaviour is undocumented: never use it. After saving in game, wait 10 s before quitting or sleeping.

## Save lockdown (apply in `00-setup`)

As SD-06 to SD-09 and SD-14; steps match `../../fire-emblem-sacred-stones/phases/00-setup.md`.

- **DC-040** [DOC] Settings > Input > Hotkeys: press **Start** on each of Save State, Load State, Next and Previous Save State Slot, Rewind, Play Replay, Record Replay, Halt Record/Replay, Save/Prev/Next Replay Checkpoint, Next/Previous Replay Slot (skip any not listed). Menu Toggle and Quit controller combos stay **None**.
- **DC-041** [DOC] Settings > Frame Throttle > Rewind > Rewind Support **Off** (default off, S105). Settings > Saving: Auto Save State **Off**, Auto Load State **Off** (default off, S105).
- **DC-042** [DOC] Settings > User Interface > Menu Item Visibility > Quick Menu: turn off Show 'Save States' Submenu, Show 'Save/Load State', Show 'Undo Save/Load State', Show 'Replay Controls'.
- **DC-043** [DOC] With RetroArch closed, set `input_save_state`, `input_load_state`, `input_state_slot_increase`, `input_state_slot_decrease` and `input_rewind` to `"nul"` in `retroarch.cfg` (keyboard defaults F2, F4, F6/F7, R; SD-09). Never map a Steam Input button or paddle to those keys.

## Reset, menu and hotkeys

- **DC-050** [DATA] The game's own soft reset is exactly **A + B + Select + Start**, checked every frame in the main loop (`SOFT_RESET_KEYS`, decomp `src/main.c`) (S104). It goes back to the title. The second FE combo (L+R+A+B) does **not** exist in this game.
- **DC-051** [DOC] Primary reset: **Reset Content on R3**, Hotkey Enable empty (SD-05). This is the emulator core Restart path (also Quick Menu > Restart).
- **DC-052** [DOC] Menu Toggle on **L3**, bound before the first game loads (SD-02).
- **DC-053** [DATA/INF] No hotkey uses Start, Select, A, B, L or R, so nothing collides with the reset combo or with either patch's chords (Reborn: L+R, L+Select, L+A/B; Definitive Edition: L or R wheels, L+R; see mods.md). GBA never reads L3/R3.

## Clean exit

- **DC-060** [DOC] L3 > Close Content, then Main Menu > Quit RetroArch (SD-11). Keyboard Esc is also a clean quit.

## Switching to the guide (R4), sleep

- **DC-070** [DOC] R4 stays **unbound** in RetroArch and in every Steam Input layout; the Game Guides Switcher plugin reads it directly (S106).
- **DC-071** [DOC/INF] Gaming Mode: the plugin freezes RetroArch while the guide is up and resumes it on the next press (S106). Not yet tried with RetroArch.
- **DC-072** [DOC/INF] Desktop Mode: nothing freezes the game, but RetroArch's `pause_nonactive` defaults to on (SD-12, S105), so losing focus should pause it. Keep it on. Unverified on the Deck: until checked, open the game's pause screen (Start) before pressing R4.
- **DC-073** [INF] This is an action game: bring the guide up while standing somewhere safe, on the pause screen or in a text box, never mid-fight or during a save. If the game returns frozen or silent, press R3 and continue from the last save.
- **DC-074** [REPORT] No sleep/wake report for RetroArch on Deck (SD-14b). Save, wait 10 s, then sleep.

## Plan for 00-setup

1. Extract the ROM from the owner's zip; check SHA-1 `b4bd50e4131b027c334547b4524e2dbbd4227130`.
2. Install RetroArch + mGBA DLC, bind L3 menu, lockdown (DC-040 to DC-043), Reset Content on R3.
3. Learn reset and clean exit.
4. `00-setup-app-switching` in the four-part wording of `guide-authoring.md`.
5. Mod steps behind `when="mod:..."`, each on its own ROM copy and save file (mods.md MOD-060).

## On-device checks (owner; all `verified: false`)

1. RetroArch version shown; ROM loads in mGBA.
2. L3 menu, R3 reset, A+B+Select+Start reset.
3. Quick Menu shows no state or replay entries; `retroarch.cfg` keys stay `"nul"` after a restart.
4. Save in game, wait 10 s, Close Content, Quit, relaunch: save loads.
5. R4 up and back 20 times in Gaming Mode; once in Desktop Mode (does the game pause?); one sleep/wake.
