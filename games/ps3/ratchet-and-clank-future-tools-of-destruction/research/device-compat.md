# Device compatibility: Tools of Destruction on the Steam Deck (RPCS3)

Runtime (intake): **RPCS3**, owner's Redump image of USA `BCUS98127` (disc VERSION 02.00, APP_VER 01.00) with its `.dkey`. Written 2026-12-24. Everything is `verified: false` until the owner runs it on the Deck. **No measured Steam Deck frame rate and no dated Deck settings recipe for this game was found.**

"(source code)" means read in RPCS3's `master` branch on 2026-12-24. "(summary)" marks a claim seen only in a search-result summary. **P04** is the RPCS3 wiki page for the game and **P05** the RPCS3 forum thread for BCUS98127 (both owner-pasted, folded in 2026-12-24).

## Compatibility and known issues

| Topic | Finding | Source |
|---|---|---|
| Status | **Ingame** (not Playable) for BCUS98127, BCES00052 and BCJS30014; entry dated 2025-10-29 | [compat API](https://rpcs3.net/compatibility?api=v1&g=BCUS98127) |
| Old freezes | Fixed in the emulator: the games waited on labels after the RSX FIFO GET pointer reached PUT. Merged **2026-10-02**; the PR says no canary patch is needed. Use a build newer than that | [PR #19606](https://github.com/RPCS3/rpcs3/pull/19606) |
| Random crashes | **Open.** Crashes after 5-7 minutes on the first planet, bisected by the reporter to build 0.0.42-20028 (PR #19538); Windows, AMD RX 580. Reporter says Write Color Buffers stops them when upscaling | [#20065](https://github.com/RPCS3/rpcs3/issues/20065) |
| Crash to desktop | Open; BCES00052, Windows, build 0.0.43-2058x | [#20083](https://github.com/RPCS3/rpcs3/issues/20083) |
| Linux stutter | **Open.** Heavy gameplay stutter on Linux (RTX 4090), not on Windows. A developer suggested shader mode "Async Recompiler (Multithreaded)"; no confirmed fix in the comments read | [#20039](https://github.com/RPCS3/rpcs3/issues/20039) |
| Flame particles | Open: Pyro Blaster/Incinerator fire drops the frame rate (P04), and since PR #19013 the drop lingers afterwards | [#19525](https://github.com/RPCS3/rpcs3/issues/19525), [#12058](https://github.com/RPCS3/rpcs3/issues/12058), P04 |
| Teal screen | Open: screen fills teal after about 10 minutes on Kerchu City; reporter had the 60 fps unlock patch on | [#18303](https://github.com/RPCS3/rpcs3/issues/18303) |
| Graphics | Open: shadow squares over water; flickering textures | [#17186](https://github.com/RPCS3/rpcs3/issues/17186), [#13907](https://github.com/RPCS3/rpcs3/issues/13907) |
| Kerwan saves | A save made on Kerwan replays the opening cutscene on load, keeping weapons and bolts; closed as normal game behaviour (report from a user comment) | [#18449](https://github.com/RPCS3/rpcs3/issues/18449) |
| Missing audio | Dialogue, the wrench swing and grind rail sounds go missing when the system language is English (UK). Fix: English (US). No fixing build named | P04 |
| Muffled audio | The game may set itself to surround. Fix: set stereo in the game's options | P04 |
| Cutscene desync | Dialogue can lag the animation; common on real hardware too, no fix | P04 |
| Freeze, Voran | Freeze on going to the Voran Asteroid Belt (2020-12-23, "latest stable"; hardware only in an unread log). Possibly the old label freeze fixed by #19606 (inference) | P05 #9 |
| Vibration stage | A player on a Logitech F310 (XInput, 2020) could not pass a stage that needs vibration. Stage not named, no answer on page 1. Check that rumble works on Deck | P05 #8 |
| Old Vulkan graphics bug | Seen on a Radeon 5700XT, not with OpenGL (2020-04; screenshot not in paste) | P05 #7 |
| Series tracker | | [#15507](https://github.com/RPCS3/rpcs3/issues/15507) |

## Settings

RPCS3's own per-title config database (downloadable inside the emulator) gives, for BCUS98127 ([config API](https://api.rpcs3.net/config/?api=v1)):

| Setting | Value |
|---|---|
| Video → Frame limit | 60 |
| Video → MSAA | Disabled |
| Video → Accurate ZCULL stats | off |
| Video → Relaxed ZCULL Sync | off |
| Core → SPU Block Size | Mega |

Plan on top of that (standard choices, not game-specific findings): Vulkan, LLVM PPU and SPU decoders, Resolution Scale 100%. Write Color Buffers only as the crash fallback from #20065. Shader mode as above if stutter appears.

P04 (edited about 2 weeks before capture, no build or serial split) agrees: SPU Block Size Mega, anti-aliasing disabled (it makes the game look pixelated), ZCULL accuracy **Approximate** (the two "off" rows above; faster than Relaxed here), Framelimit 60. It adds that **Decryptor puzzles can fail above 60 fps**. Optional and hardware-dependent: Async Texture Streaming (slight gain, shop logo flickers) and Multithreaded RSX (slight gain). P04 lists no game patches.

## Performance expectation

- The game is a 60 fps title on PS3: RPCS3's config caps it at 60, and Insomniac's Mike Acton described the next game, A Crack in Time, as probably the studio's last 60 fps game ([Kotaku](https://kotaku.com/insomniac-dev-ratchet-clank-probably-our-last-60fp-5393106), summary). No frame-rate measurement of the PS3 original was found.
- The game renders at **960x704** natively (note in the [patch file](https://rpcs3.net/compatibility?api=v1&patch=1&v=1.2)).
- Desktop PC reports only (P05): 60 fps start to finish with some screens at 40 (2021-09-08, hardware not given; the poster asked for Playable). An SPU LLVM change added 2-4 fps (2018-09). One 2018 user was concerned about a 4770K + 980 Ti; no result posted.
- On Deck (neither P04 nor P05 mentions the Deck): expect drops below 60. Steam Deck HQ (2026-04-06) says the game has some slowdown, with no figure ([article](https://steamdeckhq.com/news/rpcs3-handheld-experience-improved/)). An older report, relayed by a news article, needed the GPU clock raised ([search summary of Stealth Optional](https://stealthoptional.com/news/steam-deck-ps3-emulation-better/)). Which planets drop on a Deck: **not found**.
- [Deck Wizard's series video](https://www.youtube.com/watch?v=50bhPanuJVg): only the title could be read.

## Install, disc and firmware

| Topic | Finding | Source |
|---|---|---|
| Build | Official Linux AppImage; newest at research time 0.0.44-20783 (2026-12-23) | [update API](https://update.rpcs3.net/?api=v2&c=00000000) |
| EmuDeck | Installs the AppImage to `~/Applications/rpcs3.AppImage`; storage under `Emulation/storage/rpcs3/dev_hdd0`. Its note that ISOs must be decrypted first is out of date | [EmuDeck wiki](https://emudeck.github.io/emulators/steamos/rpcs3/) |
| Encrypted ISO | Redump `.iso` + `.dkey` of the same name in the same folder is decrypted on the fly (also reads keys from RPCS3's `redump/` folder). Merged 2026-04-10. Split encrypted ISOs are not supported. No separate decryption needed | [PR #18498](https://github.com/RPCS3/rpcs3/pull/18498), [ISO.cpp](https://github.com/RPCS3/rpcs3/blob/master/rpcs3/Loader/ISO.cpp) |
| Firmware | File → Install Firmware with `PS3UPDAT.PUP` from Sony | [EmuDeck wiki](https://emudeck.github.io/emulators/steamos/rpcs3/) |
| PPU/SPU caches | First boot compiles PPU modules; shaders and SPU code build during play. **No time figure found** for this game on Deck | |
| Game update | **None for BCUS98127**: Sony's update server answers "Not found" (404) for it, while it serves an update list for BCUS98174 (checked 2026-12-24) | `https://a0.ww.np.dl.playstation.net/tpl/np/BCUS98127/BCUS98127-ver.xml` |

## Patches (options for the owner)

From the official [patch file](https://rpcs3.net/compatibility?api=v1&patch=1&v=1.2), RPCS3: Manage → Game Patches. Patches are tied to the executable's PPU hash, and there are **two different BCUS98127 executables**, both APP_VER 01.00:

- `PPU-c14042df…` labelled "2.0 Greatest Hits". **Probably the owner's disc** (VERSION 02.00), to be confirmed from the hash in `RPCS3.log` on first boot.
- `PPU-f67f3e99…` labelled "1.0 Original".

| Patch | Author | Does | 2.0 | 1.0 | Deck relevance |
|---|---|---|---|---|---|
| Unlock FPS | illusion (FlexBy on 1.0) | raises the cap above 60 | yes | yes | Little or none: the Deck is unlikely to hold 60. Linked to the teal-screen report; Decryptor may fail above 60 (P04) |
| 1280x704 Resolution | Margen67, Alexis | widens the 960x704 render; the file says 1280x720 breaks rendering | **no** | yes | Sharper, more GPU load |
| Skip Any Cutscene | Pappapatu, Alexis (notes "AI tool assisted") | Start jumps to the end of a cutscene | **no** | yes | Convenience |
| Instagib Mode | Aphelion | everything dies in one hit | yes | yes | Cheat; conflicts with the guide's targets |
| Infinite Ammo / Health / Bolts / Raritanium | Bungholio and others | cheats | yes | yes | Same |

**Owner's choice: no game patches.** This table is a record only. No intro-logo skip exists. If the disc is the 2.0 executable, the only non-cheat option is Unlock FPS. The wiki's old canary freeze patch is not in the official file and is superseded by #19606.

## Save states: lockdown

There is **no master "disable savestates" switch** (source code: [system_config.h](https://github.com/RPCS3/rpcs3/blob/master/rpcs3/Emu/system_config.h)). The routes in, and how to close them:

| Route | Default | Closure | Source |
|---|---|---|---|
| Game window "Savestate" | **Ctrl+S** (the same keys as main-window Stop) | Clear in Configuration → Shortcuts | [shortcut_settings.cpp](https://github.com/RPCS3/rpcs3/blob/master/rpcs3/rpcs3qt/shortcut_settings.cpp) |
| "Savestate 1-4" load | Alt+Ctrl+1-4 | Clear | same |
| **Restart (Ctrl+R) boots savestate 1 if one exists** | | Keep the savestates folder empty | [savestate_utils.cpp](https://github.com/RPCS3/rpcs3/blob/master/rpcs3/Emu/savestate_utils.cpp), [gs_frame.cpp](https://github.com/RPCS3/rpcs3/blob/master/rpcs3/rpcs3qt/gs_frame.cpp) |
| Home menu → SaveState page | Opens with **PS** = Guide button **or Start+Select**, or Shift+F10 | The page is always shown and cannot be hidden, so **clear the pad's PS mapping** and the Open Home Menu shortcut | [sdl_pad_handler.cpp](https://github.com/RPCS3/rpcs3/blob/master/rpcs3/Input/sdl_pad_handler.cpp), [home menu](https://github.com/RPCS3/rpcs3/blob/master/rpcs3/Emu/RSX/Overlays/HomeMenu/overlay_home_menu_main_menu.cpp) |

A game with its PS button unmapped loses the in-game home menu, including its Restart and Exit entries. RPCS3 has no rewind feature in these menus.

## Saves and exit

P04 and P05 say nothing about save data.

- In-game saves are PS3 save data under `dev_hdd0/home/00000001/savedata/` (Linux default `~/.config/rpcs3/`, or EmuDeck's storage folder) ([EmuDeck wiki](https://emudeck.github.io/emulators/steamos/rpcs3/)). Folder name for this game: check on device.
- RPCS3 writes a new save to a temporary folder, moves the old one aside and renames ([cellSaveData.cpp](https://github.com/RPCS3/rpcs3/blob/master/rpcs3/Emu/Cell/Modules/cellSaveData.cpp)). Inference: Steam's Exit Game after the save has finished keeps it; killing mid-save risks only the save in progress. No SIGTERM handler was seen in `rpcs3.cpp`; no report either way was found.
- **Reset:** no soft-reset combo for this game was found, and none is assumed. Use RPCS3's Restart (Ctrl+R) or Exit Game and relaunch, then load the in-game save.

## Controls on Deck

- Pad handler **SDL** with Steam Input's virtual pad. SDL defaults map face buttons, shoulders, sticks, D-pad, Start, Select and PS; **no paddle is mapped by default** ([sdl_pad_handler.cpp](https://github.com/RPCS3/rpcs3/blob/master/rpcs3/Input/sdl_pad_handler.cpp)). Leave R4 unbound in Steam Input and RPCS3.
- **Motion (Sixaxis):** skydiving, Robo-Wings flight, Decryptor, Visi-Copter and Tornado Launcher steering use tilt ([Wikipedia](https://en.wikipedia.org/wiki/Ratchet_%26_Clank_Future:_Tools_of_Destruction) confirms flight and some gadgets; the list is a search summary of the fandom wiki, which returned 402). The game can switch these to the left stick, **except the Tornado Launcher, which then cannot be steered** (same summary). **P04 confirms**: SIXAXIS is on by default, turned off under Options → Control Options, and the Tornado Launcher ("Tornado Gun") still uses it.
- **Deck gyro:** sources disagree. EmuDeck says it cannot be used ([manual](https://manual.emudeck.com/tricks/rpcs3/)). A user workaround in [#13196](https://github.com/RPCS3/rpcs3/issues/13196) (2025-05-23): launch options `SDL_GAMECONTROLLER_ALLOW_STEAM_VIRTUAL_GAMEPAD="0" SDL_GAMECONTROLLER_IGNORE_DEVICES="" %command%`, Steam Input gyro set to "As Mouse", handler SDL. Untested, and it changes which pad RPCS3 sees. RPCS3's SDL handler does read accelerometer and gyro when the pad exposes them (source code).

## Freeze, sleep and focus

- Sleep/wake froze RPCS3 on the Deck in 2022; the reporter then hit RSX semaphore timeouts and set `Driver Recovery Timeout: 0`. Closed 2022-10-08; other users still saw freezes in the thread ([#12123](https://github.com/RPCS3/rpcs3/issues/12123)). Current behaviour unknown.
- No report of RPCS3 being paused by a process freeze (the Decky plugin) was found. Must be tested; save before relying on it.
- Desktop Mode: "Background input enabled" is **on** by default and "Pause emulation on RPCS3 focus loss" **off** (source code), so buttons pressed while the guide is in front could reach the game.

## `ratchet-tod-recomp` (record only)

Unofficial static recompilation ([GitHub](https://github.com/Re-TeRo17/ratchet-tod-recomp)): v1.3.0 (2026-11-16), Windows 10/11 x64 with AVX2, Direct3D 12, needs the **European BCES00052** disc, so not the owner's USA disc. No native Linux build; a community guide runs it through Proton (tested on an ROG Ally X, not a Deck). The SourceForge mirror was not checked.

## 00-setup plan

1. Install RPCS3 (AppImage, or through EmuDeck), a build newer than 2026-10-02; install current PS3 firmware.
2. Keep the `.iso` and `.dkey` together with matching names; add the game; let PPU compilation finish.
3. Apply the recommended config (table above) as a custom per-game configuration. Set the system language to English (US) (P04); in game, pick stereo if effects sound muffled.
4. Pad: SDL, player 1; **clear the PS button mapping** (both Guide and Start+Select).
5. Shortcuts: clear Savestate, Savestate 1-4 and Open Home Menu (also Toggle Framelimit). Confirm `savestates/` is empty.
6. Turn Background input off and Pause on focus loss on (check both behave in Gaming Mode).
7. Steam shortcut and layout: R4 unbound; optionally a long press on L4 sends Ctrl+R as the reset.
8. In game: set motion controls to the stick if tilt does not work.
9. Saves: save in game, wait for it to finish, then Exit Game. Reset: Restart or relaunch, then load.
10. "Bring this guide up with R4" step, including a pause-and-resume test just after a save.

## Game-content note from P04

A code entered in Secret Agent Clank (not in this game) unlocks a "Convict Ratchet" skin here: Square, Circle, Square, Circle, Up, Up, Triangle, Down, Up (D-pad for directions). Outside this disc; check scope before using.

## Open (confirm on device)

- PPU hash (which patch set applies); frame rate by planet; crash and stutter behaviour on the current build.
- Whether shortcuts can be cleared in the UI (else edit the `[Shortcuts]` settings file) and whether an empty PS mapping persists.
- Pause/resume, sleep/wake, focus loss; Deck gyro; Tornado Launcher without tilt; whether any skill point needs tilt.
- Rumble (P05 vibration stage); page 2 of the forum thread (not captured, the paste is page 1 of 2, posts #1-10).
- PPU cache build time; save folder name; L4 Ctrl+R reaching the game window.

## Blocked

Not retried or worked around (the wiki page and forum page 1 have since been pasted as P04 and P05):

- `https://rpcs3.net/quickstart` (403). The separate public APIs on rpcs3.net used above answered normally.
- `https://notebookcheck.net/RPCS3-shares-big-news-Beloved-PS3-exclusive-games-now-run-on-PC-without-crashes.1415979.0.html` (403).
- `https://ratchetandclank.fandom.com/wiki/Tools_of_Destruction_controls` (402).

## Forum page 2 (P06, pasted 2026-12-24)

- **Vulkan only.** A 2024 Linux full playthrough (RPCS3 v0.0.33 AppImage, firmware 4.90, desktop RTX 3080) finished with no freezes on Vulkan; OpenGL froze while loading a save, after the ship's flight to the planet (posts 12, 14). Default settings, no patches (post 16).
- **Freezes and "Driver Wake-Up Delay".** A 2025 report (desktop) cured occasional freezes, including a two-day block on Reepor, by raising the Driver Wake-Up Delay (RPCS3 Advanced tab); fps then locked at 60 with brief drops to 30 on the rail-grinding sections; a few cutscenes flickered (post 18). Keep this as the documented fallback if the game freezes; the RPCS3 freeze fix of October 2026 (PR #19606) may make it unnecessary.
- **x86 handheld proxy.** A January 2026 report on a ROG Ally X (Windows 11) played over an hour with no issues using the wiki settings plus the freeze-fix and Unlock FPS patches (post 19). Not a Steam Deck report; the owner chose no patches.
- Still no Steam Deck report and nothing on save data in either forum page.
