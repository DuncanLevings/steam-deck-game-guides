# Device compatibility: Quest for Booty on the Steam Deck (RPCS3)

Runtime (intake): **RPCS3**, owner's Redump image of Europe `BCES00301` (disc VERSION 01.01, APP_VER 01.00) with its `.dkey`. Written 2026-12-25. Everything is `verified: false` until the owner runs it on the Deck. **No Steam Deck frame rate and no Deck settings recipe for this game was found.**

Settled generic facts are carried over from the [Tools of Destruction file](../../ratchet-and-clank-future-tools-of-destruction/research/device-compat.md) (checked 2026-12-24). "(source code)" means read there in RPCS3's `master` branch. "(disc text)" means the game's own text banks, decoded from the owner's disc (`source-notes/data/text_all.tsv`, private).

## Compatibility and known issues

| Topic | Finding | Source |
|---|---|---|
| Status | **Ingame** (not Playable). BCES00301 and BCAS20052 dated 2026-09-27; NPUA80145 and NPEA00088 dated 2021-04-18 | [BCES00301](https://rpcs3.net/compatibility?api=v1&g=BCES00301), [NPUA80145](https://rpcs3.net/compatibility?api=v1&g=NPUA80145) |
| Series freezes | Label-wait freezes in the PS3 Ratchet games fixed in the emulator, merged **2026-10-02**. Use a build newer than that | [PR #19606](https://github.com/RPCS3/rpcs3/pull/19606) |
| Final cutscene silent | BCES00301 lost audio in the last cutscene with audio buffering on. Closed; confirmed fixed on master 2026-10-03 | [#12830](https://github.com/RPCS3/rpcs3/issues/12830) |
| Black screen between areas | Intermittent, seen with SPU LLVM (ASMJIT was a workaround). Reporter closed it 2025-05-08 as gone | [#12846](https://github.com/RPCS3/rpcs3/issues/12846) |
| Prologue turret crash | Intermittent fatal error at the turret; the assert was lowered to a warning (2023). One commenter tied crashes to the Unlock FPS patch | [#14103](https://github.com/RPCS3/rpcs3/issues/14103) |
| "Verification failed" freeze | Closed as fixed (2023) | [#12839](https://github.com/RPCS3/rpcs3/issues/12839), [#11937](https://github.com/RPCS3/rpcs3/issues/11937) |
| Water graphics | Pixelated, high-contrast water across the series; closed after a fix in February 2026 | [#12439](https://github.com/RPCS3/rpcs3/issues/12439), [PR #18216](https://github.com/RPCS3/rpcs3/pull/18216) |
| Water glitch on Linux | 2021, BCES00301/NPUA80145; cleared by a newer NVIDIA driver | [#9892](https://github.com/RPCS3/rpcs3/issues/9892) |
| Oversized text | Large text overflowed the interface (a Steam Deck user saw it in the series); fixed 2023 | [#12451](https://github.com/RPCS3/rpcs3/issues/12451) |

No open issue naming this game's serial or title as broken on x64 was seen in a tracker search.

### Wiki and forum pastes (P04-P06, folded in 2026-12-25)

Owner pastes in `source-notes/raw/` (P05 holds page 1 of 2 only: 10 of 14 posts). All forum reports are desktop PCs on 2017-2022 builds, so they describe old emulator states, not the Deck on a current build.

| Topic | Finding | Source |
|---|---|---|
| Wiki settings | One deviation from defaults: **Anti-aliasing Disabled** ("looks pixelated" otherwise). Agrees with the config database's MSAA Disabled above. Internal resolution 960x704 with 2xMSAA. The wiki no longer lists a Driver Wake-Up Delay | P04 L22, L34 |
| Serials | Adds NPHA80046 to the known IDs; BCES00301 and BCAS20052 have IRDs. Points to the series-wide tracker issue | P04 L21, L35 |
| Length | 3-4 hours | P04 L29 |
| Old boot failures | 2017-2020: black screens, crashes in the intro, SPU fatal error at start | P05 L15-31, L132-173; P06 L14-38 |
| Collision | 2018 and 2020: characters fell through the world until it loaded; reloading the save fixed it | P05 L79-80, L115; P06 L57 |
| Grind-rail texture | 2022 (RTX 3070): rail textures broken throughout | P05 L189-195 |
| Performance (desktop) | 2020, Vega 56, SPU LLVM: 30-60 fps, dips in big scenes and below 30 only in turbine-top cutscenes; water wrong; final cutscene silent (later fixed, #12830) | P06 L81-94 |
| Freeze at Sprocket | 2021, RX 570, Vulkan, Driver Wake-Up Delay 200 (then on the wiki): RSX "Verification failed" in `texture_cache.h` (`upload_scaled_image`) at the Lythoin boss; cleared by deleting the game's caches, passing that point once on OpenGL, then going back to Vulkan. Also a freeze after the second prologue catapult, and missing sound on some boots (a reboot fixed it) | P06 L109-145 |

Effect on the claims above: no contradiction. The 2021 Sprocket freeze is the same "Verification failed" family as #12839, closed as fixed in 2023; keep "clear caches, try OpenGL for that fight" as a last-resort fallback in `00-setup`/the Sprocket step. Missing sound on boot: relaunch.

## Settings

RPCS3's per-title config database gives the same two values for BCES00301, BCAS20052, NPUA80145 and NPEA00088 ([config API](https://api.rpcs3.net/config/?api=v1)):

| Setting | Value |
|---|---|
| Audio → Enable Buffering | off |
| Video → MSAA | Disabled |

Plan on top of that (standard choices, not findings for this game): Vulkan, LLVM PPU and SPU decoders, Resolution Scale 100%, Frame limit 60. Fallbacks borrowed from the sister game: SPU Block Size Mega; raise Driver Wake-Up Delay if it freezes ([ToD file](../../ratchet-and-clank-future-tools-of-destruction/research/device-compat.md)).

## Performance expectation

**Not found**: no measured frame rate for this game on a Steam Deck, and no Deck report beyond the text bug above. Expect behaviour close to Tools of Destruction (same engine; inference), where drops below 60 are expected ([Steam Deck HQ](https://steamdeckhq.com/news/rpcs3-handheld-experience-improved/)). The game renders at 960x704 natively (note in the [patch file](https://rpcs3.net/compatibility?api=v1&patch=1&v=1.2)).

## Install, disc, firmware and updates

| Topic | Finding | Source |
|---|---|---|
| Build | Official Linux AppImage; newest at research time 0.0.44-20783 (2026-12-23) | [update API](https://update.rpcs3.net/?api=v2&c=00000000) |
| EmuDeck | AppImage at `~/Applications/rpcs3.AppImage`; storage under `Emulation/storage/rpcs3/dev_hdd0`. Its "decrypt ISOs first" note is out of date | [EmuDeck wiki](https://emudeck.github.io/emulators/steamos/rpcs3/) |
| Encrypted ISO | `.iso` + `.dkey` of the same name in the same folder is decrypted on the fly. Split encrypted ISOs are not supported | [PR #18498](https://github.com/RPCS3/rpcs3/pull/18498), [ISO.cpp](https://github.com/RPCS3/rpcs3/blob/master/rpcs3/Loader/ISO.cpp) |
| Firmware | File → Install Firmware with current `PS3UPDAT.PUP` (the disc asks for 2.41 or later) | [EmuDeck wiki](https://emudeck.github.io/emulators/steamos/rpcs3/) |
| Game update | **None found.** Sony's update server answers BCES00301 with an empty 200 (no package listed), and the same for BCAS20052, NPUA80145, NPEA00088, NPEA00106 and NPJA00033. A title with updates returns a package list (checked 2026-12-25) | `https://a0.ww.np.dl.playstation.net/tpl/np/BCES00301/BCES00301-ver.xml` |
| Disc vs PSN | The patch file groups BCES00301 with BCAS20052, NPEA00088, NPEA00106 and NPJA00033 under one executable hash; US PSN NPUA80145 has a different one. Content differences: not found | [patch file](https://rpcs3.net/compatibility?api=v1&patch=1&v=1.2) |

serialstation.com answered with a bot check, so it was not used.

## Patches (options for the owner)

From the official [patch file](https://rpcs3.net/compatibility?api=v1&patch=1&v=1.2) (RPCS3: Manage → Game Patches). All three are listed for BCES00301, all app versions, on `PPU-f07f7086588a4ea86a28bd768f0cbe710f5b813b`. Confirm that hash in `RPCS3.log` on first boot; the disc executable was not hashed here.

| Patch | Author | Version | Does | Deck relevance |
|---|---|---|---|---|
| Unlock FPS | illusion | 1.0 | raises the frame cap above 60 | Little: 60 is unlikely to be exceeded. One crash comment in #14103 |
| 1280x704 Resolution | Rib | 1.0 | widens the 960x704 render (the file says 1280x720 breaks rendering) | Sharper, more GPU load |
| Infinite Ammo | Aphelion | 1.0 | cheat | Conflicts with the guide's targets |

No freeze, intro-skip or cutscene-skip patch is listed for this game.

## Controls on Deck

- Pad handler **SDL** with Steam Input's virtual pad. SDL defaults map no paddle ([sdl_pad_handler.cpp](https://github.com/RPCS3/rpcs3/blob/master/rpcs3/Input/sdl_pad_handler.cpp)). Leave R4 unbound in Steam Input and RPCS3.
- **Motion sensor toggle:** the pause menu's Control Options has "Motion sensor function" on/off, and the game offers the stick instead of tilt (disc text).
- **Tornado Launcher:** its tornado is steered with the motion sensor (disc text; [review summaries](https://www.vgchartz.com/games/gamereviewdisp.php?id=24668&reviewid=2911)). Whether the stick works with the toggle off is unconfirmed; in Tools of Destruction it did not (ToD file).
- **Other motion prompts in the text:** shake and tilt prompts (a pirate jig, Visi-Copter hover, Gyro-cycle roll, Robo-Wings flight, "steer through traffic"). The text banks are shared with Tools of Destruction, so **their presence does not show the sections are in this game**. The route pass must check which occur.
- No Wrench or tether puzzle prompt mentioning motion was found in the text; a [review](https://www.trustedreviews.com/reviews/ratchet-and-clank-quest-for-booty) describes the new tether without mentioning tilt (search summary). Confirm on device.
- **Deck gyro:** sources disagree. EmuDeck says it cannot be used ([manual](https://manual.emudeck.com/tricks/rpcs3/)). A user workaround in [#13196](https://github.com/RPCS3/rpcs3/issues/13196) (2025-05-23): launch options `SDL_GAMECONTROLLER_ALLOW_STEAM_VIRTUAL_GAMEPAD="0" SDL_GAMECONTROLLER_IGNORE_DEVICES="" %command%`, Steam Input gyro "As Mouse", handler SDL. Untested.

## Trophies

**No trophy list.** The disc's file tree has no `TROPDIR` folder (disc image), and a [2008 GamesRadar review](https://www.gamesradar.com/ratchet-clank-future-quest-for-booty-ps3-network/) notes the lack of trophies (search summary).

## Save states: lockdown

No master disable switch exists ([system_config.h](https://github.com/RPCS3/rpcs3/blob/master/rpcs3/Emu/system_config.h)). Routes and closures:

| Route | Default | Closure | Source |
|---|---|---|---|
| Game window "Savestate" | Ctrl+S | Clear in Configuration → Shortcuts | [shortcut_settings.cpp](https://github.com/RPCS3/rpcs3/blob/master/rpcs3/rpcs3qt/shortcut_settings.cpp) |
| "Savestate 1-4" load | Alt+Ctrl+1-4 | Clear | same |
| Restart (Ctrl+R) boots savestate 1 if one exists | | Keep the savestates folder empty | [savestate_utils.cpp](https://github.com/RPCS3/rpcs3/blob/master/rpcs3/Emu/savestate_utils.cpp), [gs_frame.cpp](https://github.com/RPCS3/rpcs3/blob/master/rpcs3/rpcs3qt/gs_frame.cpp) |
| Home menu → SaveState page | PS (Guide or Start+Select), or Shift+F10 | **Clear the pad's PS mapping** and the Open Home Menu shortcut | [sdl_pad_handler.cpp](https://github.com/RPCS3/rpcs3/blob/master/rpcs3/Input/sdl_pad_handler.cpp), [home menu](https://github.com/RPCS3/rpcs3/blob/master/rpcs3/Emu/RSX/Overlays/HomeMenu/overlay_home_menu_main_menu.cpp) |

With PS unmapped the in-game home menu (including its Restart and Exit) is gone. RPCS3 has no rewind in these menus.

## Saves, exit, sleep and focus

- Saves are PS3 save data under `dev_hdd0/home/00000001/savedata/` ([EmuDeck wiki](https://emudeck.github.io/emulators/steamos/rpcs3/)).
- The game **auto-saves**, with an indicator during writes (disc text). Never exit or suspend while it writes.
- RPCS3 writes a save to a temporary folder and renames it ([cellSaveData.cpp](https://github.com/RPCS3/rpcs3/blob/master/rpcs3/Emu/Cell/Modules/cellSaveData.cpp)). Inference: exiting after a save finishes keeps it.
- Autosave writes to the current slot (the last one saved or loaded), a new game saves right after the difficulty choice (medium-high), and story beats, Slag power-ups, turbines and Smuggler purchases autosave (`confirm-code.md` #7). A save made after the finale only replays the ending (`confirm-code.md` #2).
- **Reset:** no soft-reset combo is known. Use Restart (Ctrl+R) or exit and relaunch, then load the in-game save.
- Sleep/wake froze RPCS3 on Deck in 2022; current behaviour unknown ([#12123](https://github.com/RPCS3/rpcs3/issues/12123)).
- Desktop Mode: "Background input enabled" is on and "Pause on focus loss" off by default (source code), so button presses made over the guide could reach the game.

## 00-setup plan

1. Install RPCS3 (AppImage or EmuDeck), a build newer than 2026-10-03; install current PS3 firmware.
2. Keep the `.iso` and `.dkey` together with matching names; add the game; let PPU compilation finish.
3. Make a custom per-game configuration with the settings above.
4. Pad: SDL, player 1; **clear the PS button mapping**.
5. Shortcuts: clear Savestate, Savestate 1-4 and Open Home Menu (also Toggle Framelimit). Confirm `savestates/` is empty.
6. Turn Background input off and Pause on focus loss on.
7. Steam shortcut and layout: R4 unbound; optionally a long press on L4 sends Ctrl+R.
8. In game: pick stereo; turn the motion sensor function off if tilt does not work.
9. Saves: save in game, wait for the write to finish, then exit. Reset: restart or relaunch, then load.
10. "Bring this guide up with R4" step, with a pause-and-resume test just after a save.

## Open (confirm on device)

- PPU hash; frame rate by area; crashes, black screens and final-cutscene audio on the current build.
- Whether shortcuts can be cleared in the UI (else edit `[Shortcuts]`) and whether an empty PS mapping persists.
- Pause/resume, sleep/wake, focus loss; Deck gyro; Tornado Launcher with motion off; which motion prompts actually occur.
- Which code sites autosave and whether arriving in a level does (T-AUTOSAVE); save folder name; PPU cache build time; L4 Ctrl+R reaching the game window.
- P05 page 2 (4 more posts) was not pasted; optional.

## Blocked

Not retried or worked around: the RPCS3 wiki and forums (not fetched; owner pasted P04-P06 on 2026-12-25); `gamerevolution.com` and `gamespot.com` (403); `serialstation.com` (bot check).
