# Device compatibility: Full Frontal Assault on the Steam Deck (RPCS3)

Runtime (intake): **RPCS3**, owner's Redump image of USA `BCUS98380` (disc APP_VER 01.00), updates 01.04 and 01.05 downloaded. Written 2026-12-26. Everything is `verified: false` until the owner runs it on the Deck. PAL QForce (`BCES01594`) is the same game for emulator purposes and its reports are used here, marked as such.

Series-wide facts (save-state lockdown, sleep, focus) come from the [A Crack in Time file](../../ratchet-and-clank-future-a-crack-in-time/research/device-compat.md) and the [Quest for Booty file](../../ratchet-and-clank-future-quest-for-booty/research/device-compat.md).

## Compatibility and known issues

| Topic | Finding | Source |
|---|---|---|
| Status | **Ingame** for BCUS98380 and BCES01594, both dated 2018-09-29. The date is far older than the fixes below | [compat API](https://rpcs3.net/compatibility?api=v1&g=BCUS98380) |
| Old series freeze | Fixed in the emulator, merged **2026-10-02**, no patch needed. This game froze every 3 to 10 minutes for some PC users before it. Immediate crashes introduced by the fix were cured the same day, so use a current build | [PR #19606](https://github.com/RPCS3/rpcs3/pull/19606), [#19651](https://github.com/RPCS3/rpcs3/issues/19651), [#19678](https://github.com/RPCS3/rpcs3/issues/19678) |
| Crashes without Strict Rendering Mode | After the fix, one user (BCUS game, Windows, RX 580) still crashed with upscaling and Strict Rendering off; none with it on. Same user crashed with ZCULL Fastest, SPU Block Size Mega/Giga, Multithreaded RSX or Asynchronous Texture Streaming enabled. One machine only | [#19678](https://github.com/RPCS3/rpcs3/issues/19678) |
| Upscaling crash | **Open.** Freezes at raised resolution, repeatably on firing the Sonic Eruptor at 4K (RX 580). Related open crash above 106% in the series | [#19744](https://github.com/RPCS3/rpcs3/issues/19744), [#19466](https://github.com/RPCS3/rpcs3/issues/19466) |
| Freeze on the PAL release | **Unresolved** (closed only for lack of a title). BCES01594 with 01.02 and 01.05, build 0.0.43-20604, NVIDIA: "Invalid RSX method" then "Verification failed", 2 to 8 minutes after loading a save, many settings tried. One reporter | [#20098](https://github.com/RPCS3/rpcs3/issues/20098) |
| HUD bars | Health and weapon XP bars vanish or the minimap flickers, worse in split screen. **Strict Rendering Mode** fixes it | [#15440](https://github.com/RPCS3/rpcs3/issues/15440) |
| Reflections | Broken cubemaps, fixed 2026-04 | [#15427](https://github.com/RPCS3/rpcs3/issues/15427) |
| Old Linux/Deck faults | Boot crash and Deck screen flicker in 2022, both fixed then | [#12729](https://github.com/RPCS3/rpcs3/issues/12729), [#12561](https://github.com/RPCS3/rpcs3/issues/12561) |

Searches, 2026-12-26, `RPCS3/rpcs3`: both disc serials, "Full Frontal Assault", "QForce", "Q-Force", RPCN and split-screen terms.

## Settings

RPCS3's per-title config database, identical for BCUS98380, NPUA80642 and BCES01594 ([config API](https://api.rpcs3.net/config/?api=v1)):

| Setting | Value |
|---|---|
| Video → Read Color Buffers | on |
| Video → Strict Rendering Mode | on |
| CPU → SPU XFloat Accuracy | Approximate |

Planned on top (choices, not Deck findings):

| Setting | Value | Why |
|---|---|---|
| Renderer | Vulkan | Sister files |
| PPU / SPU decoder | LLVM | Sister files |
| Resolution Scale | **100%** | #19744, #19466 |
| SPU Block Size, ZCULL accuracy, Multithreaded RSX, Asynchronous Texture Streaming | leave at defaults (ZCULL not Fastest) | #19678 |
| Frame limit | 60, never "PS3 Native" | Series finding ([#18148](https://github.com/RPCS3/rpcs3/issues/18148)) |
| MSAA | Auto | Default; series finding |

Fallbacks, only if the fault appears:
- Freeze with "Invalid RSX method": Accurate SPU DMA and Accurate Cache Line Stores (helped A Crack in Time, [#20069](https://github.com/RPCS3/rpcs3/issues/20069); did **not** stop it in #20098).
- Crash on new effects: Shader Mode "Async Recompiler (multi-threaded)".

Strict Rendering Mode costs performance; the #19678 reporter calls the cost heavy on a desktop PC when upscaled. Do not turn it off to gain frames: it is what holds off crashes and the HUD fault.

## Performance on the Deck

| Report | Finding | Weight |
|---|---|---|
| [DTF article](https://dtf.ru/playstation/2125991), 2023-09-22 (Russian) | Finished the game on a Deck in RPCS3 with default settings, and says it needs no tuning, unlike Tools of Destruction, Nexus and A Crack in Time. Mentions rare emulator crashes. No frame rate, no model, no build number. Predates the 2026 fix and the current config database | One user |
| [Deck Wizard series video](https://www.youtube.com/watch?v=50bhPanuJVg) | Deck OLED footage across the series. Only title and author could be read; whether and how this game runs in it is **not checked** | Unread |

No measured Deck frame rate was found. With Strict Rendering on, expect it to be slower than the 2023 report. Shader compile stutter on first visits is likely (general RPCS3 behaviour).

## Updates and patches

| Topic | Finding |
|---|---|
| Updates | 01.04 (447,204,592 bytes) and 01.05 (451,931,296 bytes), system 4.30, listed by Sony's [ver.xml](https://a0.ww.np.dl.playstation.net/tpl/np/BCUS98380/BCUS98380-ver.xml). Downloaded and hash-checked (`state.md`). Install in order; end state APP_VER 01.05. Patch notes: not searched here |
| Newest build | 0.0.44-20783, 2026-12-23 ([update API](https://update.rpcs3.net/?api=v2&c=00000000)) |

Official [patch file](https://rpcs3.net/compatibility?api=v1&patch=1&v=1.2) (version 1.2): **one** patch applies to BCUS98380.

| Patch | Version | PPU hash | Note |
|---|---|---|---|
| Unlock FPS (1.0), illusion | 01.05 only (also NPUA80642, BCES01594) | `PPU-a6cf430925b076125e5349a62dc6d646cb342a30` | Above 60 fps only; max is half the Vblank rate. Cutscenes before levels go black (skip with Start+Cross). **Recommend off**: no use on the Deck |

No freeze, resolution or intro-skip patch for this serial. Confirm the PPU hash in `RPCS3.log` on first boot.

## Split-screen co-op with two pads

- The disc's trophy list has "QForce, Activate!" for co-op in **split screen or online**, so split screen satisfies it (`source-notes/data/trp/TROP.SFM`).
- Split screen **runs** in RPCS3: the #15440 reporter used it, and its HUD fault is cured by Strict Rendering Mode. No report of split screen on a Deck was found, nor its frame rate.
- Two pads (general RPCS3 and Steam Input behaviour, untested): pair the second controller, then in Pads set Player 1 and Player 2 to the two SDL devices. In Gaming Mode check the controller order so the Deck stays Player 1. Set Player 2's PS mapping empty too.
- Expect a lower frame rate with two views. The planned short session is enough.

## RPCN and online

- **Not established.** No report that this game's online works, or fails, in RPCS3. The compat API's `network` field is 0 for every title sampled, so it says nothing.
- RPCN provides matchmaking rooms, scoreboards and cloud storage ([README](https://github.com/RipleyTom/rpcn)). Whether this game needs a publisher server as well was not found (the EBOOT on hand is still encrypted).
- Sony's [decommissioned-server list](https://www.playstation.com/en-us/legal/gameservers/) does not list Full Frontal Assault or QForce (read 2026-12-26). That is about real PS3 servers, not RPCN.
- The DTF author assumed online cannot work in the emulator; he did not say he tested it.
- **Plan:** keep Hero Academy (ranked match) excluded, as at intake. P-DEV-03 is the next check. Even with RPCN working, a ranked match needs other players online.

## In-game saves, lockdown, switching

- **Lockdown:** as the sister games ([Quest for Booty table](../../ratchet-and-clank-future-quest-for-booty/research/device-compat.md#save-states-lockdown)): clear Savestate (Ctrl+S), Savestate 1-4 (Alt+Ctrl+1-4), Open Home Menu (Shift+F10) and the pads' PS mapping; keep `savestates/` empty.
- **Saves:** `dev_hdd0/home/00000001/savedata/`. When the game autosaves, and what a mission checkpoint keeps, is for the data and route passes. The DTF article says a mission can be resumed from a per-wave checkpoint by picking the same planet (one source, unverified).
- **Reset:** no soft-reset combo known. Restart (Ctrl+R) or exit and relaunch, then load.
- **Gaming Mode:** R4 opens the guide and freezes the game. No report of RPCS3 surviving the freeze was found. Do not switch during a ranked or online session.
- **Sleep/wake** froze RPCS3 on Deck in 2022 ([#12123](https://github.com/RPCS3/rpcs3/issues/12123)); current behaviour unknown.
- **Desktop Mode:** turn Background input off and Pause on focus loss on (sister files).

## 00-setup plan

1. Install a current RPCS3 build (at least 2026-10-03; newest seen 0.0.44-20783) and current PS3 firmware.
2. Keep `.iso` and `.dkey` together with matching names; add the game.
3. Install update 01.04, then 01.05; let PPU compilation finish.
4. Custom per-game configuration with the settings above; no patches.
5. Pads: SDL, Player 1; clear the PS mapping. Clear the savestate and home menu shortcuts; check `savestates/` is empty.
6. Background input off, Pause on focus loss on.
7. Steam layout: R4 unbound; optionally long press L4 for Ctrl+R.
8. Before the co-op step (not at setup): pair the second pad and map Player 2.
9. Saving: exit only after a save finishes. Reset: restart, then load.
10. "Bring this guide up with R4" step, with a pause-and-resume test just after a save.

## Open (confirm on device)

- Frame rate solo and split screen with Read Color Buffers and Strict Rendering on; which Deck model.
- Freezes on the current build, especially after loading a save (#20098).
- Pause/resume, sleep/wake, focus loss.
- Two-pad order in Gaming Mode.
- RPCN (P-DEV-03); wiki and forum pastes (P-DEV-01, 02).

## Blocked (not worked around)

RPCS3 wiki (403), forum thread 182647 (403), `rpcs3.net/rpcn-compatibility` (403). Paste list: [relay/requests.md](relay/requests.md).

## Owner pastes (2026-12-26)

- **P-DEV-01 (RPCS3 wiki):** confirms the three settings and why: SPU XFloat Approximate stops characters turning invisible; Strict Rendering fixes the HUD meters (only one bar drawn at a time, health and weapon XP bars wrong, mini-map flicker); Read Color Buffers fixes white boxes on some particles. Native resolution 960x704, reconstructed to 1280x720 with 2x MSAA.
- **P-DEV-02 (RPCS3 forum, BCUS98380):** only three posts, 2017–2018 (black screen, then Ingame with frequent hangs, hoverboot and generator graphics faults, low fps). All predate the 2026 fixes; no split-screen or Deck reports.
