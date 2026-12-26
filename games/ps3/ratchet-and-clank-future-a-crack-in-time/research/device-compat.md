# Device compatibility: A Crack in Time on the Steam Deck (RPCS3)

Runtime (intake): **RPCS3**, owner's Redump image of USA `BCUS98124` (disc VERSION 01.01, APP_VER 01.00) with its `.dkey`. Written 2026-12-25. Everything is `verified: false` until the owner runs it on the Deck. **No Steam Deck frame rate and no Deck settings recipe for this game was found.**

Settled generic facts come from the [Quest for Booty file](../../ratchet-and-clank-future-quest-for-booty/research/device-compat.md) and the [Tools of Destruction file](../../ratchet-and-clank-future-tools-of-destruction/research/device-compat.md). "(disc text)" means the US English text bank, `core_text_tags.us.pkg` in `GLOBAL_CACHED.PSARC`, decoded from the owner's disc with `source-notes/tools/textbank.cjs`. Numbers after it are entry indexes. The bank holds some strings from other games, so a string alone does not prove a section exists.

## Compatibility and known issues

| Topic | Finding | Source |
|---|---|---|
| Status | **Ingame** (not Playable). BCUS98124, BCES00511, BCES00726, BCES00748 dated 2026-10-23; NPUA80966, NPEA00453 dated 2019-01-13 | [BCUS98124](https://rpcs3.net/compatibility?api=v1&g=BCUS98124), [NPUA80966](https://rpcs3.net/compatibility?api=v1&g=NPUA80966) |
| Old series freeze | Fixed in the emulator, merged **2026-10-02**, no patch needed. Closes this game's freeze reports [#8653](https://github.com/RPCS3/rpcs3/issues/8653) and [#19160](https://github.com/RPCS3/rpcs3/issues/19160) (BCUS98124). Use a newer build | [PR #19606](https://github.com/RPCS3/rpcs3/pull/19606) |
| Freezes since the fix | **Open.** BCES00511 update 1.20, build 0.0.43-20582, Windows, NVIDIA. "Invalid RSX method" then "Verification failed". Great Clock A/C about 3 minutes after loading (stopped with Accurate SPU DMA + Accurate Cache Line Stores, one user). Space Sector 3 after 17-20 minutes (no fix found). One reporter; no developer reply beyond asking for a title | [#20069](https://github.com/RPCS3/rpcs3/issues/20069) |
| Resolution crash | **Open.** Resolution Scale above 106% crashes at the Orvus chamber gift cutscene in the Great Clock, every time. 100% passes | [#19466](https://github.com/RPCS3/rpcs3/issues/19466) |
| Loading freeze | **Open**, last chased 2026-06. Full hang on the Lumos loading screen (before the October fix) | [#17811](https://github.com/RPCS3/rpcs3/issues/17811) |
| Flames | **Open.** Pixelated image near flames with upscaling; a commenter saw black rectangles in Zolar Forest on Vulkan | [#12375](https://github.com/RPCS3/rpcs3/issues/12375) |
| Transparent bars | Bars across transparent textures (2026-11, AMD RX 6600). MSAA off removed them; the developer called that a diagnosis step, not a fix | [#15507 comments](https://github.com/RPCS3/rpcs3/issues/15507) |
| Frame limiter | **Open.** "PS3 Native" limiter drops some graphics (seen in other titles; a commenter suspects Insomniac games). Do not use it | [#18148](https://github.com/RPCS3/rpcs3/issues/18148) |
| Shader interpreter | Crashes with the interpreter shader mode; closed 2026-07. "Async Recompiler (multi-threaded)" was the workaround | [#19073](https://github.com/RPCS3/rpcs3/issues/19073), [#19001](https://github.com/RPCS3/rpcs3/issues/19001) |
| Foliage glow | Zolar Forest, AMD Vulkan; closed 2026-08 after an emulator change | [#19001](https://github.com/RPCS3/rpcs3/issues/19001) |
| Rail fall-through | 2021: fell through grind rails and hoverboot sections failed, more often with Multithreaded RSX. Closed as a performance matter | [#10514](https://github.com/RPCS3/rpcs3/issues/10514) |
| Other 2026 reports | Two freeze reports after the fix, closed as invalid (no usable detail) | [#19919](https://github.com/RPCS3/rpcs3/issues/19919), [#19926](https://github.com/RPCS3/rpcs3/issues/19926) |

[#20098](https://github.com/RPCS3/rpcs3/issues/20098) reports a similar "Invalid RSX method" freeze in QForce. So #20069 may not be specific to this game (inference).

Searches run 2026-12-25 on `RPCS3/rpcs3` with `gh search issues`: BCUS98124, BCES00511, BCES00748, NPUA80966, "Crack in Time", "A Crack in Time".

## Settings

RPCS3's per-title config database gives the same two values for all six serials above ([config API](https://api.rpcs3.net/config/?api=v1)):

| Setting | Value |
|---|---|
| Video → Read Color Buffers | on |
| Video → Vulkan → Asynchronous Texture Streaming | off |

Read Color Buffers costs performance (general knowledge; not measured here).

Plan on top of that (choices, not Deck findings):

| Setting | Value | Why |
|---|---|---|
| Renderer | Vulkan | Sister files |
| PPU / SPU decoder | LLVM | Sister files |
| Resolution Scale | **100%** | #19466 |
| Frame limit | 60, never PS3 Native | #18148 |
| Multithreaded RSX | off | #10514 |
| Shader mode | Async Recompiler (multi-threaded) if crashes on new effects | #19073 |

Fallbacks, only when the fault appears:
- Freeze with "Invalid RSX method": turn on Accurate SPU DMA and Accurate Cache Line Stores (#20069).
- Bars or rectangles on screen: MSAA Disabled (#15507).
- Other freezes: raise Driver Wake-Up Delay; SPU Block Size Mega (ToD file).

## Performance expectation

**Not found** for this game on a Deck. The game renders at 960x704 natively ([patch file](https://rpcs3.net/compatibility?api=v1&patch=1&v=1.2) note). Expect drops below 60, and possibly more than in Tools of Destruction, since Read Color Buffers is wanted here (inference). Steam Deck HQ (2026-04-06) reports slowdown in Tools of Destruction only ([article](https://steamdeckhq.com/news/rpcs3-handheld-experience-improved/)). [Deck Wizard's series video](https://www.youtube.com/watch?v=50bhPanuJVg) exists; only its title and author could be read. The [r/SteamDeck thread 1atohg4](https://www.reddit.com/r/SteamDeck/comments/1atohg4/) returned 403 (P-DEV-03).

Shader compile stutter: no report for this game on a Deck. Expect some on first visits to new areas (general RPCS3 behaviour). With the asynchronous shader mode, effects can pop in late instead ([#19001](https://github.com/RPCS3/rpcs3/issues/19001)).

Sections to watch on device: Great Clock (freeze, Orvus cutscene), Space Sector 3 (freeze), Lumos loading screen, Zolar Forest (graphics), grind rails on Torren IV and the Axiom City hoverboot run (old report).

## Install, disc, firmware and updates

| Topic | Finding | Source |
|---|---|---|
| Build | Official Linux AppImage; newest at research time 0.0.44-20783 (2026-12-23) | [update API](https://update.rpcs3.net/?api=v2&c=00000000) |
| EmuDeck, encrypted ISO | As in the sister files: `.iso` + `.dkey` with the same name decrypt on the fly | QfB file |
| Firmware | File → Install Firmware with a current `PS3UPDAT.PUP`. The disc also carries `/PS3_UPDATE/PS3UPDAT.PUP`: that is system firmware, not a game patch | disc file list (`source-notes/data/tree.txt`), [EmuDeck wiki](https://emudeck.github.io/emulators/steamos/rpcs3/) |
| Game update | **Exists: version 01.20**, 14,615,824 bytes, SHA-1 `63b5141a7f3612ffab495e7316aeed01b7ebd33e`, needs system 02.70. Only package listed | [ver.xml](https://a0.ww.np.dl.playstation.net/tpl/np/BCUS98124/BCUS98124-ver.xml) |
| What it fixes | **Not found.** No patch notes turned up in two searches | |

Sony's server uses a certificate this PC does not trust, so the XML was read with certificate checking off (2026-12-25, no login). No package was downloaded.

**Update: owner's choice at the gate.** Lean: install 01.20. It is the newest official version, and the recent reports (#19466, #20069) are on 1.20. It does not cure them. It changes the executable, so the patch list changes too. The guide's data is decoded from the 01.00 disc; if the update is chosen, check whether it replaces any data files.

## Patches (options for the owner)

From the official [patch file](https://rpcs3.net/compatibility?api=v1&patch=1&v=1.2) (version 1.2; RPCS3: Manage → Game Patches). Patches are tied to the executable's PPU hash. Confirm the hash in `RPCS3.log` on first boot; it was not computed here.

**Disc only, APP_VER 01.00**, `PPU-0997e35d2b6738f5cecfda1d76380acca0828365`:

| Patch | Author | Does | Deck relevance |
|---|---|---|---|
| Unlock FPS (1.0) | illusion | lifts the frame cap above 60 | Little: the Deck is unlikely to pass 60 |
| Infinite Ammo (1.0) | Bungholio | cheat | Conflicts with the guide's targets |

**With update 01.20**, `PPU-2811d9292fb4a664f9cf9050dabbe0cae6fd6a44`:

| Patch | Author | Does | Deck relevance |
|---|---|---|---|
| Unlock FPS (1.0) | illusion | as above | Little |
| Infinite Ammo (1.0) | Aphelion | cheat | Conflicts with targets |
| Skip Intro Logos (1.0) | illusion, FlexBy | skips boot logos. Note: main menu has no music the first time | Small convenience |
| 1280x720 Resolution (1.0) | Margen67, FlexBy | renders 720p instead of 960x704. Note: needs Anti-Aliasing on Auto; some things stay half resolution | Sharper, more GPU load; rules out the MSAA-off fallback |

The official file lists no freeze-fix or cutscene-skip patch for BCUS98124.

## Controls and motion (SIXAXIS)

- Pad handler **SDL** with Steam Input's virtual pad. No paddle is mapped by default. Leave R4 unbound in Steam Input and RPCS3 (sister files).
- The game has a **Motion sensor function** option under Control Options, and asks whether to use the stick instead of tilt (disc text 269, 910, 1175, 4086).
- Motion prompts in the bank: steering through traffic (2561, 3440), steering a "dynamo" (4085), "Shake!" (1847, 2581), a pirate jig with shaking (2173, with a stick version at 3171), a tilt hint (4005). The jig and others may be leftovers. The route pass must check which occur.
- A forum anecdote says the toggle does not cover everything, naming some puzzles and Robo-Wings flight (search summary of a forum thread; not read directly; weak).
- **Deck gyro:** unconfirmed, as in the sister files. A workaround is in [#13196](https://github.com/RPCS3/rpcs3/issues/13196), untested.
- Rumble: not researched further; check on device.

## In-game saves

| Topic | Finding | Source |
|---|---|---|
| Autosave | Exists. The game warns not to power off while the drive indicator blinks | disc text 1252, 3703 |
| Manual saves | The game has save points and a "Save game" entry. **Autosave overwrites manual saves**, so a manual slot is not a safe older copy | disc text 851, 3020, 4278 |
| Quitting | One message says quitting keeps progress from the last save point, and keeps weapons, bolts, health and XP. Which quit it means is unknown | disc text 1692 |
| Challenge Mode | Creates a new save file and keeps weapons, armour and bolts | disc text 2580, 2953 |
| After the ending | The game offers a time warp back to before the last boss. This is the game's own feature, not a save state | disc text 2979 |

Saves live in `dev_hdd0/home/00000001/savedata/`. Exit only after a save finishes (sister files).

- **Reset:** no soft-reset combo is known. Use RPCS3 Restart (Ctrl+R) or exit and relaunch, then load the in-game save.
- **Lockdown:** same settings as the sister games ([QfB table](../../ratchet-and-clank-future-quest-for-booty/research/device-compat.md#save-states-lockdown)): clear Savestate (Ctrl+S), Savestate 1-4 (Alt+Ctrl+1-4), Open Home Menu (Shift+F10) and the pad's PS mapping; keep `savestates/` empty.

## Switching to the guide, sleep and focus

- Gaming Mode: R4 opens the guide and freezes the game. **No report of RPCS3 surviving that freeze was found. Unverified.**
- Sleep/wake froze RPCS3 on Deck in 2022; current behaviour unknown ([#12123](https://github.com/RPCS3/rpcs3/issues/12123)).
- Desktop Mode: "Background input enabled" is on and "Pause on focus loss" off by default, so buttons pressed over the guide could reach the game (sister files, source code).

## 00-setup plan

1. Install RPCS3, a build newer than 2026-10-02, and current PS3 firmware.
2. Keep `.iso` and `.dkey` together with matching names; add the game.
3. Owner's choice: install the 01.20 update. Then let PPU compilation finish.
4. Custom per-game configuration with the settings above.
5. Pad: SDL, player 1; clear the PS mapping. Clear the savestate and home menu shortcuts; check `savestates/` is empty.
6. Background input off, Pause on focus loss on.
7. Steam layout: R4 unbound; optionally long press L4 for Ctrl+R.
8. In game: pick stereo or surround; turn the motion sensor off if tilt does not work.
9. Saving: save at a save point or wait for autosave to finish, then exit. Reset: restart, then load.
10. "Bring this guide up with R4" step, with a pause-and-resume test just after a save.

## Unofficial PC port (record only)

[HighDrexler/RACiT](https://github.com/HighDrexler/RACiT) exists (intake). Only a search summary was seen. Not researched.

## Open (confirm on device)

- PPU hash; frame rate by area; whether Read Color Buffers is affordable on the Deck.
- Freezes on the current build (Great Clock, Space Sector 3, Lumos).
- What update 01.20 changes.
- Pause/resume, sleep/wake, focus loss.
- Which motion sections occur, and whether all work with the stick.
- Whether shortcuts can be cleared in the UI and an empty PS mapping persists.
- PPU cache build time; save folder name; L4 Ctrl+R.
- Pastes P-DEV-01 to 03.

## Blocked

Not worked around.

- RPCS3 wiki and forums, `rpcs3.net/quickstart`: not fetched (known 403; paste files made for the two game pages).
- Reddit thread 1atohg4: 403 (P-DEV-03).
- `overclock3d.net` article on the freeze fix: 403. Not needed; the pull request covers it.

## New sites

- `a0.ww.np.dl.playstation.net/tpl/np/<serial>/<serial>-ver.xml`: lists title updates with version, size and hash (needs certificate checking off with curl).
- `rpcs3.net/compatibility?api=v1&g=<serial>` also returns the forum thread number for each serial, which gives the paste link.

## Pastes folded in (2026-12-26)

- **Update 01.20 installed by the owner.** RPCS3 wrote only `dev_hdd0/game/BCUS98124/` with `PARAM.SFO` (APP_VER 01.20, system 02.70), icon, logo and a new `USRDIR/EBOOT.BIN` (14,518,224 bytes, SHA-256 1e69b44c…c4f214). No data files change, so the disc decode stands. The patch list for 01.20 applies; the owner picked none.
- **RPCS3 wiki (P-DEV-01):**
  - DW-01: Read Color Buffers **on** (fixes black boxes in particles). Anti-aliasing must stay on **Auto**, or the whole screen pixelates (the game draws some transparent effects at half resolution). Native resolution 960x704, reconstructed to 1280x720.
  - DW-02: **Hoverboot boost pads** sometimes stop Ratchet dead on the pad, which can cause a death. All pads still work; it may take several attempts, especially in the final boss fight. Route impact: save before Hoverboot sections; the final fight's retries are expected.
  - DW-03: **Rail grinding on metal rails** can drop Ratchet through the rail after a jump: on Torren IV (Molonoth Fields) right after a mid-rail lightning trap (jump just as or after the trap hits, and hold jump), and at the start of the final fight's grind (don't jump over the first two bombs). Strong CPUs near 60 fps avoid it; the Deck will not.
  - DW-04: expect a heavy frame-rate drop with the RYNO V.
  - DW-05: save bonuses: a Tools of Destruction save gives 25% off Mr. Zurkon, Buzz Blades, Mag-Net Launcher and the Groovitron (the wiki says 25%; one walkthrough's prices imply half); a Quest for Booty save gives Captain Ratchet. Not used: the owner starts with no earlier saves. The Bancho Ratchet skin is a D-pad and button code entered in game (in the wiki and the walkthrough).
- **RPCS3 forum thread 189234 (P-DEV-02):** page 1 only, 2017–2021 reports on old builds (black screens, invisible projectiles, a Vorselon-ship hang, a softlock in Clank's second subconscious level). All predate the current builds and the 2026 freeze fix; kept as history, no setting taken from it. One 2019 report ties a crash to holding left Ctrl in combat (keyboard binding, irrelevant with a pad).
- **r/SteamDeck 1atohg4 (P-DEV-03):** one Deck owner 100%'d the game on RPCS3: big fights drop to the low 20s or teens, the RYNO to about 12 fps, and it "crashes a bit" (less than Tools of Destruction). Default settings. Other comments, general: CryoUtilities with a 4 GB UMA buffer, GPU clock 1200 MHz, audio time stretching against crackle. **This is the only Deck report: playable to 100%, with low frame rates in heavy combat.** Route impact: save often (crashes), and save before big arena fights.
- **P01 (PlayStationTrophies):** the owner reports "page not found". Closed; the other trophy sources already cover all 37 trophies.
