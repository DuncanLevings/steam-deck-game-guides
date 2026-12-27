# Device compatibility: Into the Nexus on the Steam Deck (RPCS3)

> **Owner decision (2026-12-27): the game runs in RPCS3 on the owner's PC (Ryzen 7 7800X3D, RTX 4090, 64 GB) and streams to the Deck with Sunshine (PC) and Moonlight (Deck), with the Unlock FPS patch on.** The Deck-native findings below are kept as the record of why (15–30 fps on the Deck). The plan that applies is "Chosen runtime" at the end.

Runtime (intake): **RPCS3**, owner's Redump image of USA `BCUS99245` (disc APP_VER 01.00), update 01.01 downloaded. Written 2026-12-27. Everything is `verified: false` until the owner runs it on the Deck. Reports for PAL *Nexus* (`BCES01908`, `BCES01949`) and the PSN release (`NPUA80908`) are used where the fault is the same game code, marked as such.

Series-wide facts (save-state lockdown, sleep, focus) come from the [Full Frontal Assault file](../../ratchet-and-clank-full-frontal-assault/research/device-compat.md), the [A Crack in Time file](../../ratchet-and-clank-future-a-crack-in-time/research/device-compat.md) and the [Quest for Booty file](../../ratchet-and-clank-future-quest-for-booty/research/device-compat.md).

## Compatibility and known issues

| Topic | Finding | Source |
|---|---|---|
| Status | **Ingame** for BCUS99245, BCES01908 and BCES01949, all dated 2019-04-13. Far older than the fixes below | [compat API](https://rpcs3.net/compatibility?api=v1&g=BCUS99245) |
| Old series freeze | Fixed in the emulator (RSX FIFO fix), merged **2026-10-02**. No patch needed on a current build | [PR #19606](https://github.com/RPCS3/rpcs3/pull/19606) |
| Runs on a Deck | A regular RPCS3 tester said on 2026-09-05 that they had just replayed the game on their PC **and their Steam Deck** and it looked fine. No settings or frame rate given | [#15507 comment](https://github.com/RPCS3/rpcs3/issues/15507) |
| Shader glitch regression, 2026-08/09 | One user saw blocky coloured shader garbage and poor speed on builds after 2026-08-10, rolled back. Another saw the same kind of fault in A Crack in Time. A shader-interpreter fix landed in testing in 2026-11 ([#20118](https://github.com/RPCS3/rpcs3/pull/20118)); whether the current build is clean is unknown | [#15507 comments](https://github.com/RPCS3/rpcs3/issues/15507) |
| Memory leak | **Open** (2026-05). Crash after a few minutes once VRAM fills, on Linux at **250% resolution**, with Read Color Buffers. Not reported at native resolution | [#18688](https://github.com/RPCS3/rpcs3/issues/18688) |
| Igliak swingshot crash | PPU Trap crash on build 18413 at the first Igliak swingshots (2025-11), from an SPU change. Closed the same day after the cache file was sent; treated as fixed on current builds | [#17772](https://github.com/RPCS3/rpcs3/issues/17772) |
| Meero Ruins crash | 2022 report of crashes in the Yerek Meero Ruins with heavy non-default settings; developer could not reproduce. Old | [#11495](https://github.com/RPCS3/rpcs3/issues/11495) |
| Black screen when a save exists (PAL) | 2020–2022 reports that the game cannot reach the main menu once a save exists, on some Intel CPUs. Fixed, came back, last comment 2022-01. Watch for it after the first save | [#7182](https://github.com/RPCS3/rpcs3/issues/7182) |
| Graphics | Misoriented effects with SPU XFloat Approximate (fixed 2024-02, [#15186](https://github.com/RPCS3/rpcs3/issues/15186)); texture flicker (fixed 2023, [#14196](https://github.com/RPCS3/rpcs3/issues/14196)); cubemaps (fixed 2026-04, [#15427](https://github.com/RPCS3/rpcs3/issues/15427)); z-fighting on jetpack fuel stations (open, cosmetic, #15507) | as linked |
| Old Linux/Deck fault | Crash after boot on Steam Deck/Linux in 2022, fixed then | [#12729](https://github.com/RPCS3/rpcs3/issues/12729) |

Searches, 2026-12-27, `RPCS3/rpcs3` issues and pull requests: "Into the Nexus", "Ratchet Nexus", `BCUS99245`, `BCES01908`, `NPUA80908`.

## Settings

RPCS3's per-title config database, identical for BCUS99245, BCES01908, BCES01949 and NPUA80908 ([config API](https://api.rpcs3.net/config/?api=v1)):

| Setting | Value |
|---|---|
| Video → Read Color Buffers | on |

Planned on top (choices, not Deck findings):

| Setting | Value | Why |
|---|---|---|
| Renderer | Vulkan | Sister files |
| PPU / SPU decoder | LLVM | Sister files |
| Resolution Scale | **100%** | #18688 (leak at 250%); series upscale crashes in the FFA file |
| SPU XFloat Accuracy | default (Accurate) | Unlike FFA, the database doesn't set Approximate here, and #15186 shows Approximate once broke this game's effects |
| ZCULL, SPU Block Size, Multithreaded RSX, Async Texture Streaming | defaults | Series finding (FFA #19678) |
| Frame limit | 60, never "PS3 Native" | Series finding ([#18148](https://github.com/RPCS3/rpcs3/issues/18148)) |

Fallbacks, only if the fault appears:
- HUD bars missing or flickering: Strict Rendering Mode (fixed the same HUD in FFA, #15440).
- Freeze with "Invalid RSX method": Accurate SPU DMA and Accurate Cache Line Stores (helped A Crack in Time, [#20069](https://github.com/RPCS3/rpcs3/issues/20069)).
- Shader garbage after a build update: try the previous build, and report it.

## Performance on the Deck

| Report | Finding | Weight |
|---|---|---|
| RPCS3 tester, #15507, 2026-09-05 | "looked fine" on PC and Steam Deck | One user, no numbers |
| [DTF article](https://dtf.ru/playstation/2125991), 2023-09-22 (Russian; read for FFA) | Says *Nexus* needs tuning on the Deck, unlike FFA. No detail kept in our notes | One user, old |
| [Deck Wizard series video](https://www.youtube.com/watch?v=50bhPanuJVg&t=584s) | "ALL Ratchet & Clank Games Tested On Steam Deck" (OLED). The stub links 9:44 for this game; the footage was not watched | Unread |
| [Reddit, Deck on Windows](https://www.reddit.com/r/RatchetAndClank/comments/1dq4gxz/), mid-2024 (P-DEV-03) | Finished the whole campaign on a Deck running Windows 10. About 30 fps in closed areas, 20–25 in fights, down to 15 in fights in wide areas. Kragg runs well; **Thram is the heaviest** (worse when flying high). The Peacemaker (Warmonger V3) lags. Needed the wiki canary patch then, or the game froze at random; the 2026-10 emulator fix replaces it. Used Lossless Scaling frame generation (a Windows app) | One user, older build |
| [Reddit, 60 FPS thread](https://www.reddit.com/r/RatchetAndClank/comments/1fzkais/), 2024 (P-DEV-04) | The game targets 30 fps and dipped well below it on a real PS3 (players report the 20s, 10 at worst). The RPCS3 60 fps patch "needs a beefy PC" | Several users |

The only Deck numbers (P-DEV-03, Windows, 2024) are 15–30 fps, below the PS3's own 30 cap in fights; SteamOS is usually faster than Windows on the Deck, and current builds are newer, but nothing measures that. Expect first-visit shader stutter (general RPCS3 behaviour). Thram is the place to judge performance.

## Updates and patches

| Topic | Finding |
|---|---|
| Update | **01.01** (18,103,568 bytes, system 4.40), listed by Sony's [ver.xml](https://a0.ww.np.dl.playstation.net/tpl/np/BCUS99245/BCUS99245-ver.xml). Downloaded 2026-12-27; SHA-1 of the file minus its 32-byte trailer matches Sony's. Copy in `D:\Steam Deck Game Files\PS3\`. End state APP_VER 01.01 |
| Newest build | 0.0.44-20783, 2026-12-23 ([update API](https://update.rpcs3.net/?api=v2&c=00000000)); the owner's PC already has it |

Official [patch file](https://rpcs3.net/compatibility?api=v1&patch=1&v=1.2) (version 1.2): **one** patch applies to BCUS99245.

| Patch | Version | PPU hash | Note |
|---|---|---|---|
| Unlock FPS (1.0), illusion | 01.01 only (same hash for NPUA80908 and the PAL serials at 01.01) | `PPU-fadb0af6fb7bd0113e88fb9af3eb78fe3be05d08` | Lifts the 30 fps cap; the patch notes say the most it reaches is half the Vblank rate. The stub's "60 FPS patch" Reddit link is presumably this; reports call it demanding. **Recommend off** on the Deck (owner chooses at the gate) |

The #18688 reporter also names a "no crash patch"; it is not in the official file, so it is probably a wiki canary patch (P-DEV-01). Confirm the PPU hash in `RPCS3.log` on first boot.

## In-game saves, lockdown, switching

- **Lockdown:** as the sister games ([Quest for Booty table](../../ratchet-and-clank-future-quest-for-booty/research/device-compat.md#save-states-lockdown)): clear Savestate (Ctrl+S), Savestate 1-4 (Alt+Ctrl+1-4), Open Home Menu (Shift+F10) and the pads' PS mapping; keep `savestates/` empty.
- **Saves:** `dev_hdd0/home/00000001/savedata/`. Save behaviour (autosave, slots) comes from the data and route passes.
- **Reset:** no soft-reset combo known. Restart (Ctrl+R) or exit and relaunch, then load.
- **Gaming Mode:** R4 opens the guide and freezes the game. No report of RPCS3 surviving the freeze was found.
- **Sleep/wake** froze RPCS3 on Deck in 2022 ([#12123](https://github.com/RPCS3/rpcs3/issues/12123)); current behaviour unknown.
- **Desktop Mode:** Background input off and Pause on focus loss on (sister files).

## 00-setup plan

1. Current RPCS3 build (at least 2026-10-03) and current PS3 firmware.
2. Keep `.iso` and `.dkey` together with matching names; add the game.
3. Install update 01.01; let PPU compilation finish.
4. Custom per-game configuration with the settings above; no patches unless the owner picks one.
5. Pads: SDL, Player 1; clear the PS mapping. Clear the savestate and home-menu shortcuts; check `savestates/` is empty.
6. Background input off, Pause on focus loss on.
7. Steam layout: R4 unbound; optionally long-press L4 for Ctrl+R.
8. Saving: exit only after a save finishes. Reset: restart, then load. First save: relaunch once to check the main menu still loads (#7182).
9. "Bring this guide up with R4" step, with a pause-and-resume test just after a save.

## Open (confirm on device)

- Frame rate, and which Deck model.
- Freezes or shader garbage on the current build.
- Main menu loads with a save present.
- Pause/resume, sleep/wake, focus loss.

## Blocked (not worked around)

RPCS3 wiki and forum thread 199069 (403, checked 2026-12-27), Reddit (block page). Paste list: [relay/requests.md](relay/requests.md).

## Owner pastes (2026-12-27)

- **P-DEV-01 (RPCS3 wiki):** one recommended setting, Read Color Buffers (fixes black boxes on some particles). Native resolution 960×704, reconstructed to 1280×720 with 2× MSAA. Points to the series tracking issue (#15507). No canary patch is listed on the page now.
- **P-DEV-02 (RPCS3 forum, BCUS99245):** five posts from 2018 (cutscene lag, then a regression before the cutscene). Nothing current.
- **P-DEV-03, P-DEV-04:** folded into Performance above. The 60 fps patch stays recommended off: the Deck cannot hold even 30 in fights.

## Chosen runtime: PC RPCS3 streamed to the Deck (owner, 2026-12-27)

**Why:** the only Deck numbers are 15–30 fps (P-DEV-03), Thram worst; the owner streams PS3 games that can't hold 30 on the Deck.

| Piece | Plan | Source |
|---|---|---|
| PC host | **Sunshine** (current release v2026.914, 2026-09-15), Windows installer. Pair the Deck in its Web UI. On first run the Web UI asks for a virtual gamepad driver (`gamepad_driver`); ViGEmBus is end-of-life and emulates only Xbox 360 / DualShock 4, which is all RPCS3 needs | [Sunshine docs](https://github.com/LizardByte/Sunshine/tree/master/docs): getting_started.md, configuration.md |
| Deck client | **Moonlight** (v6.2.0, 2026-10-04) from Discover (Flathub `com.moonlight_stream.Moonlight`) in Desktop Mode, then "Add to Steam" so it launches from Gaming Mode | [moonlight-qt README](https://github.com/moonlight-stream/moonlight-qt) |
| Moonlight gamepad combos | **Start+Select+L1+R1 quits the stream**; **holding Start ~0.75 s toggles mouse emulation**. Neither is a game reset; tap Start normally to pause | `app/streaming/input/gamepad.cpp` lines 419, 451 |
| RPCS3 pads (PC) | Player 1 = the Sunshine virtual pad: **XInput** handler for an Xbox 360 pad (or DualShock 4 handler if Sunshine emulates a DS4). Clear the PS button mapping | RPCS3 behaviour, sister files |
| Unlock FPS patch | **On** (owner). Official patch for 01.01, PPU hash `PPU-fadb0af6fb7bd0113e88fb9af3eb78fe3be05d08`. Its notes cap it at half the Vblank rate, so set **Advanced → Vblank Frequency 120** for 60 fps, and Frame limit **Off** (or 120) so RPCS3 doesn't hold it back. Sunshine/Moonlight at 60 fps | patch file; data below |
| Patch side effects | None reported for this game: no RPCS3 issue mentions it, and its notes give no warning (the FFA patch, by contrast, warns of black pre-level cutscenes). The patch rewrites two frame-timing constants at level load. Insomniac's engine is time-step based (A Crack in Time ran at 60 on PS3), but this is not proven for Nexus. **Play checks:** arena timers (Doom Canyon ≤60 s, Pest Control 30 s on Legend) count real seconds; the Netherverse target times; physics on jumps and grind rails. Fallback: patch off, relaunch | patch file; RPCS3 issue search 2026-12-27 ("Nexus unlock fps", "Nexus 60fps") |
| Resolution | 100% (720p) is enough for the Deck's 1280×800 stream. 150% is safe headroom on a 4090 for a sharper downscale; avoid 250% (#18688 leak) | #18688 |
| Other settings | As above: Read Color Buffers on, Vulkan, LLVM, other defaults | config DB |

**Bringing the guide up while streaming:** the game runs on the PC, so pressing R4 on the Deck does **not** pause it. **Pause in-game first (Start), then R4.** Moonlight keeps the stream open in the background; coming back resumes the picture at once. Never quit Moonlight mid-save.

**Lockdown and saves on the PC:** the savestate and home-menu shortcuts are cleared in the PC's RPCS3 (same list as above). Saves live in the PC's `dev_hdd0/home/00000001/savedata/`. Guide progress stays on the Deck as usual.

**Reset:** restart in RPCS3 on the PC (Ctrl+R from the PC keyboard, or exit and relaunch from the Deck via Sunshine), then load.

**Network:** wired Ethernet on the PC; the Deck on 5 GHz Wi-Fi near the router. Moonlight's on-screen stats show dropped frames if it stutters.

### Revised 00-setup plan (supersedes the Deck-native plan above)
1. PC: current RPCS3 (0.0.44-20783 is already installed) and firmware; game added from the `.iso` + `.dkey`; update 01.01 installed (done 2026-12-27).
2. PC: per-game config with the settings table above; enable the Unlock FPS patch in Manage Game Patches; Vblank 120; Frame limit Off.
3. PC: RPCS3 pad = Sunshine virtual pad (after step 5); clear the PS mapping, savestate and home-menu shortcuts; `savestates/` empty.
4. PC: install Sunshine, set a Web UI login, choose the gamepad driver, add RPCS3 as an app (command: RPCS3 with `--no-gui` and the game path, or the Desktop app and launch from RPCS3).
5. Deck: install Moonlight from Discover, pair with the PC (PIN), Add to Steam; set 1280×800, 60 fps.
6. First boot: check the PPU hash in `RPCS3.log` matches the patch, then a 60 fps check on Nebulox Seven.
7. Habit step: pause in-game, then R4. Exit only after a save finishes.

### Open (confirm while playing)
- 60 fps holds and game timers stay correct with the patch (above).
- Stream latency feels fine in the arena and the Netherverse.
