# To-confirm pass: web, repositories and game data (2026-12-21)

Sources S017-S022 in source-manifest.md. "Snippet" means a web search result summary of a page that agents can't open (not read in full, never worked around): weak by itself. Nothing here was run on a Deck.

## 00-setup-install-launcher
- **Answer**: unresolved for hardware (running and performance on a Deck). Settled: launcher v1.2.0 (latest stable, 2026-12-06) ships `OpenRAC.Launcher_1.2.0_amd64.AppImage`; the project lists SteamOS, and its release notes 0.9.0 and 0.10.0 carry Linux AppImage and Steam Deck launcher fixes. The installed launcher carries the game already built.
- **Also**: a new settings file on desktop Linux starts at the "Cinematic" preset (SETTINGS.md, Preset row). It concerns the Enhanced graphics options, which should stay off on the Deck.
- **Evidence**: S017, S019.
- **Confidence**: settled (packaging) / unresolved (device).
- **Tried**: OpenRAC repo docs and release notes, pcport/PlayPorted pages, two web searches for Deck reports. One search summary cited a SteamOS playthrough report at github.com/OpenRAC/rac1-decomp/issues/249; that page is 404 (issues disabled), so it is not used. **Left**: play it.

## 00-setup-deck-pack
- **Answer**: settled from the setup script. For a default launcher install:
  - `--version ntsc`
  - `--data /home/deck/OpenRAC/active/rac1/data`
  - `--package /home/deck/OpenRAC/active/rac1/data/plugins/steam-deck-pack` (after adding the mod in the launcher's Mods tab by repo address `https://github.com/momo1212221/steam-deck-pack` or its release zip; the script is `extras/tools/setup_deck.py` inside that folder)
  - `--game` = the native `openrac-rac1-ntsc` inside the extracted AppImage (`--appimage-extract`; then `find squashfs-root -name openrac-rac1-ntsc`; expected `usr/lib/OpenRAC Launcher/openrac/port/build/release/`, inferred from the Tauri resource mapping)
  - `--output /home/deck/Games/OpenRAC-Deck` (must not exist). `--dry-run` checks without writing. Add `--disable-keyboard-mouse` if the script says keyboard-mouse is enabled.
  - Prerequisites the script checks: `data/port/ntsc/level_99/manifest.json` (levels prepared) and `data/iso_data/rac1/disc.iso`.
- **IMPORTANT finding**: the generated `start.sh` does not pass `--window`, and the game (v1.2.0 and develop) opens a window only with `--window` (otherwise "headless (no SDL window)"). The script forwards its arguments, so the Steam launch options need `%command% --window` (battery: `OPENRAC_DECK_PRESET=battery %command% --window`). From code; not run.
- **Evidence**: setup_deck.py (`plan`, `install`, argparse) at momo1212221/steam-deck-pack v0.3.1; README "Set up on SteamOS"; OpenRAC `port/game/common/program/options.cpp` (`--window`) and `main.cpp` `if (g_options.window)` at tag launcher-v1.2.0; `launcher/actions.json` rac1/ntsc `play` passes `--window`; `launcher/core/src/install.rs:56` data_dir.
- **Confidence**: settled (arguments); strong (`--window`, binary path).

## 00-setup-steam-shortcut
- **Answer**: no AppRun or manual shortcut is needed. Launcher 1.2.0 can add the game itself: in Desktop Mode, the game's page has its own Steam entry ("starts without the launcher's window"), which writes a non-Steam game running the AppImage with `--play rac1-ntsc`. So no Play button to touch in Gaming Mode. Start the launcher outside Steam from the AppImage kept at a permanent path (Flatpak Steam is not supported). The entry gets no controller configuration and none of the pack's 16:10 profile.
- **Alternative**: the Deck pack's `start.sh` (plus the `--window` launch option above).
- **Evidence**: `launcher/core/src/steam.rs` header and `shortcut.rs`, `launcher/src/lib/modsText.ts` SHORTCUT_TEXT, `src-tauri/src/lib.rs` `steam_add` / `start_from_shortcut`, all at launcher-v1.2.0.
- **Confidence**: settled that the feature exists; unresolved whether it works on the Deck (a later commit, 2026-12-20 "make Add to Steam safe", is not in 1.2.0; closing Steam before adding is the cautious step). **Left**: try it.

## 00-setup-lockdown
- **Answer**: the pack output has its own settings files (`<output>/profiles/balanced.ini`, `battery.ini`, copied from `~/.local/share/openrac/settings/rac1-ntsc.ini` when the pack is made) but **no controls folder of its own**: controls stay in `~/.local/share/openrac/controls/` (`global.ini`, `rac1.ini`) because `start.sh` passes `--settings` and not `--controls`. So developer shortcuts are emptied once, in `global.ini`. Set menu options before making the pack, or in each profile.
- **Also**: Level select and the other Developer rows in the Start+Select menu appear only with developer tools on; leave them off. The keys (F1, F5-F8) need a keyboard.
- **Evidence**: setup_deck.py `install`; `program/options.cpp` `fill_defaults` (controls = data home/controls); CONTROLS.md sections 1 and 8; `debug/menu_items.cpp` (`it.shown = s.developer`) at 1.2.0.
- **Confidence**: settled.

## 00-setup-app-switching
- **Answer**: game side settled: OpenRAC **keeps running when its window loses focus**, and it asks SDL to keep delivering **controller input in the background**. Pause the game (Start) before pressing R4, and don't use sticks or buttons while the guide is up. `mute_unfocused = 1` silences it. Opening the OpenRAC menu (Start+Select) also holds the game.
- **Evidence**: `port/platform/window.cpp:269-277` (launcher-v1.2.0); SETTINGS.md `mute_unfocused`; menu_catalog "Keep paused" text.
- **Confidence**: settled (game code). Unresolved: whether Gaming Mode routes input to the unfocused game anyway, sound on resume, sleep and wake (pack README says overlay and suspend are untested). **Left**: test on the Deck.

## 00-setup-saves
- **Answer**: not autosave-only. The pause menu's **Options** page has HelpDesk, **Save**, **Load**, Sound, Camera, Subtitles, Quit Game. There are 5 slots. At New Game you pick a slot and the new game is written to it at once; autosaves then go to that slot. OpenRAC keeps the card in `~/.local/share/openrac/memcard/<serial>/`. The port's Start+Select menu is not needed for saving (the optional Save Manager mod is unnecessary).
- **Evidence**: OpenRAC `port/game/common/pause_options.h` (file comment: Options page items, "both discs"); decomp `src/game/ui/pause.c` LIST_SAVES/LIST_LOADS (~l.1200), `saving_data_menu`, `start_memory_card_save` ("the same for a new game", ~l.7170); `include/structs/memcard.h:7` MEMORY_CARD_SLOTS 5.
- **Confidence**: settled (manual Save exists); strong (New Game slot flow). Also answers "pre-route: manual save".

## 00-setup-reset-and-exit
- **Answer**: yes, three ways. (1) In a level: pause, Options, **Quit Game**, Circle = yes (Triangle = no): back to the title screen. (2) Start+Select menu, **Program** tab, **Quit game**, then confirm: closes the program ("progress since the last save is lost"). (3) Title screen main menu has an **Exit** row (Yes/No). So no need to close from the Steam menu; progress already saved is on the card.
- **Evidence**: decomp `pause.c` `Menu_BackInput` / `DrawQuitGameMenu` (~l.3030-3100); OpenRAC `menu_catalog.cpp` (Id::Quit) and `menu_items.cpp` (`quit_confirm_rows`, `quit_game`), `exit_menu.h/.cpp`, at launcher-v1.2.0.
- **Confidence**: settled. Closing from the Steam menu after the save icon is gone is inference (nothing left to write).

## 00-setup-pcsx2-fallback
- **Answer**: lockdown settled from PCSX2 source (current master):
  - Hotkey defaults to clear (Controller settings, Hotkeys, Save States and System): Save State To Selected Slot **F1**, Load State From Selected Slot **F3**, Select Next Slot **F2**, Previous **Shift+F2**; Open Pause Menu **Escape** (its menu has Load State and Save State). Frame Advance, Reset and Shut Down have no default. Make sure no controller or back button is bound to any of them.
  - Setting **Save State On Shutdown**: default off; keep off (Advanced settings in the desktop UI; `[EmuCore] SaveStateOnShutdown`).
  - Exit: the confirm dialog has a **Save State For Resume** box (leave unticked); the full-screen menu offers **Exit Without Saving** / Exit And Save State: always the former. Never accept a "Load Resume State" prompt. PCSX2 has no rewind.
  - Menu entries can't be removed: it is a rule of play.
  - GameIndex SCUS-97199 applies EETimingHack automatically.
- **Unresolved**: the black screen on New Game on a Deck (one forum thread, blocked 403). PCSX2 GitHub issues searched by serial and by game name: nothing matching.
- **Evidence**: `pcsx2/SIO/Pad/Pad.cpp` `SetDefaultHotkeyConfig` (~l.219-280), `pcsx2/Hotkeys.cpp:265-290`, `pcsx2-qt/Settings/AdvancedSettingsWidget.cpp:64`, `pcsx2-qt/MainWindow.cpp:1743`, `pcsx2/ImGui/FullscreenUI.cpp:1850`, GameIndex.yaml.
- **Confidence**: settled (lockdown) / unresolved (black screen).

## 02-kerwan-hidden-swing
- **Answer**: located in the game data. Kerwan has a lone Swingshot Versa-Target (class 758, uid 589) at **x 156.0, y 304.1, z 68.0**; the other 758 (uid 401) is a pair with the swinging target uid 403 near x 138, y 94-105. It is the one seen **on top of a building during the taxi ride back to the ship** (the ride from the crate building with a gold bolt). One report: heli-pack glide toward that building to reach it; another: latching on can drop you to your death, which is fine if the swing already counted.
- **Evidence**: `data/levels/level_03/gameplay_ntsc.bin` via `mob.cjs 758 803`; coordinates match the figure a search summary attributes to TCRF (155,304,68); ratchet-galaxy.com forum thread 20589 (taxi ride); snippet for approach and fall.
- **Confidence**: settled (which target and where in data); strong (taxi-ride landmark); weak (approach). **Left**: the exact jump-off spot.

## 02-kerwan-every-crate
- **Answer**: Kerwan's placements hold **302 bolt crates (class 500), 33 ammo crates (511), 17 explosive crates (505, "Oom Oom box" in the decomp) and 11 nanotech crates (501)**: 363 breakables, 346 without the explosive ones. No metal crates. The set's text is "destroy all boxes in the whole level at least once" (R-A01 L1507 area), which suggests totals can build up across visits.
- **Confidence**: settled (placement counts); unresolved (which classes the achievement counts, one visit or many, whether any placement is unreachable or script-spawned).
- **Tried**: R-A01, web searches. **Left**: the achievement page's comments (relay), or play.

## 02-kerwan-course-time
- **Answer**: unresolved. The rule is 1:08.00, reset on death, no Heli-Pack or jetpack, no on-screen timer known.
- **Tried**: two searches; only trigger descriptions found are for the 2016 remake's trophy (a different game, not applicable). **Left**: RA achievement page comments (relay); in play, treat the course start as the start and go as fast as possible.

## 05-rilgar-umbris-box-breakquist
- **Answer**: unresolved which crates are on the track. Rilgar (level 05) places **346 bolt crates** (plus 215 explosive, 21 ammo, 23 nanotech, 10 metal); the race track can't be separated from the rest by position alone without the race path. No source gives a method beyond the rule: 100 unique bolt crates in one race session. A GameFAQs bolt-tricks FAQ (snippet) says crates come back if you keep losing a race and stop after a win; it doesn't name the race, so: try this before winning, or in Challenge Mode.
- **Tried**: two searches, placement clustering. **Left**: decode the race path and count crates along it; RA comments (relay); play.

## 05-rilgar-umbris-ring-of-heroes
- **Answer**: unresolved. Set text: after beating Umbris, reach the Snagglebeast pit entrance in 3:10.00 or less, "reset by loading or changing planets". That suggests the clock runs from arriving on (loading into) Umbris. Whether the three-button doors stay open was not found.
- **Confidence**: weak (clock start). **Left**: play; door persistence could be traced in the level 07 overlay.

## 11-gemlik-oltanis-tang
- **Answer**: a method is reported, not proven. Snippets of the achievement page (273955): Taunter (and Slingshot) use does not break the rule; lure enemies with the **Taunter** into hazards and into each other or their own fire; one player uses the **Doom robots** (Glove of Doom) for the flyers and another a Visibomb shot first, which conflicts with "no weapons", so avoid both. The set's forum thread calls it in effect a third Taunter challenge.
- **Confidence**: weak. **Unresolved**: enemy count on Gemlik Base and which kills count.
- **Tried**: three searches. **Left**: RA page comments by relay (retroachievements.org/achievement/273955); play.

## 16-challenge-start-kill-rules
- **Answer**: dying resets (achievement text "retry by dying"). Snippets of the set's forum topic 18041 add: bosses, respawning spawner enemies and harmless drones/creatures/vehicles don't count; a **5-second cooldown after switching weapons**; gold-weapon kills also count for the plain version. Whether leaving a planet resets is **not stated anywhere found**; a session spanning "the first 10 planets" suggests not, but keep a count on one visit where possible.
- For Passive Aggressive (also 19/22 taunter entries), reported spots: Nebula G34 vendor room with frogs and two Blarg Flamers near the Queen's nest (die once so you respawn there, spam Taunter); robot hounds into a laser on the Veldin Orbit missile cruiser; Kalebo III commandos and timed bomb balls; equip the Taunter before travelling to the planet. All snippet-level.
- **Confidence**: strong (dying resets); weak (the rest). **Left**: relay forum topic 18041; play.

## 26-challenge-dreks-fleet-everything
- **Answer**: unresolved. Set text: hold every gadget, item, weapon and gold weapon at once. No source says whether Raritanium, Zoomerator, CodeBot or the Nanotech upgrades are read. Keep the current advice (have everything).
- **Tried**: two searches, decomp (Challenge Mode kept list, earlier). **Left**: RA page comments (relay).

## 06-batalia-bolt-thieves
- **Answer**: **settled from data and code.** The two that can escape are **uid 61** at (213.3, 199.4), right beside the gold bolt at (214.1, 204.0) near the landing area, and **uid 62** at (311.6, 222.7), further east by the tank at (272, 202) (the "first tank bridge" one in the phase notes). The third, **uid 64** at (217.2, 279.4) by the walled-city tanks, has a second looping path and **never escapes** (it circles and keeps its distance), so it is not one of "the two before they escape".
- **Evidence**: level 08 pvars (indices 374, 375, 376): `side.path_id` = -1, -1, 52; `l08_batalia/cannon_gunship_bolt_thief.c` `Batalia_BoltThiefUpdate` case 5 (side path -1: `DeleteMoby` at the path's end) and cases 6/7 (loop).
- **Confidence**: settled (which escape); strong (they are the achievement's two: the count matches). Affects phase 06 wording and the phase 09 line about shooting a thief in the walled city: that one is the third.
