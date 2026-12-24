# Device compatibility: Size Matters on the Steam Deck

Runtime (intake): **standalone PPSSPP**, owner's disc image PSP USA `UCUS-98633`, DISC_VERSION 1.01 (`sm.iso`, 961,282,048 bytes, SHA-256 `2ccf1168c532759dce531845505bd341776453531404f3d231f3b42b3cfec7ab`). Written 2026-12-24 from `intake-findings.md` §2 (researched 2026-12-23) plus a short check of PPSSPP's own documentation. Everything here is `verified: false` until the owner runs it on the Deck. **No Linux or Steam Deck report of this game exists** (PPSSPP report site, web search 2026-12-23).

## Why standalone PPSSPP

| Option | Status | Source |
|---|---|---|
| Standalone PPSSPP (Discover / Flathub) | **Chosen.** The only build where the diagonal-walk fix (stick calibration + Circular stick input) applies | issue 15491 |
| PPSSPP libretro core (RetroArch) | Rejected: 15491 still open for the core | issue 15491 |
| OpenRAC | No playable build of Size Matters on any system; its decomp is the PS2 port only | intake-findings §2 |
| PS2 port in PCSX2 | Rejected at intake: different disc (not owned), weaker camera, cut multiplayer | intake-findings §2 |

## PPSSPP facts for this disc

| Topic | Finding | Source |
|---|---|---|
| BIOS | **None needed.** PPSSPP simulates the PSP's system software itself (high-level emulation); the README says no BIOS file is required | github.com/hrydgard/ppsspp README |
| Automatic game fixes | `compat.ini` has two entries for `UCUS98633`, applied without any setting: `DeswizzleDepth` (smoke effects, #15859) and `ForceLowerResolutionForEffectsOff` | github.com/hrydgard/ppsspp `assets/compat.ini` |
| Bloom above native | Bloom renders pixelated and too bright at any render resolution above 1x (open issue; covers this game, Secret Agent Clank and Jak: Lost Frontier). Software rendering was fixed 2026-11-25; the hardware renderers are still affected | issue 19370 |
| Skip buffer effects | Breaks the game (2016 report, closed). Keep it off (PPSSPP's default) | issue 8976 |
| Diagonal walk | After a half-tilt, diagonals drop to walking speed (EU build, Linux). Fix in standalone: calibrate the stick and enable **Circular stick input** (Settings → Controls) | issue 15491 |
| Area-load buzzing | Loud buzz on first load of a new area (EU build, 1.14.4): closed 2024-05-22 | issue 17125 |
| Ad hoc crash | Closed; multiplayer is out of scope anyway | issue 13104 |
| Compatibility reports | Owner's build `UCUS98633_1.01`: mostly low-end Android, mixed; one Windows report (1.19.2, Intel HD 4600) Perfect. No Linux/Deck report | report.ppsspp.org/game/UCUS98633_1.01 |
| Frame rate target | Not established | intake-findings §2 |
| Disc updater | The disc's firmware 2.82 updater (`SYSDIR/UPDATE`) is ignored by PPSSPP | local image |

**Plan:** Vulkan backend, **1x PSP (native) render resolution** while 19370 is open, Skip buffer effects off, everything else default. A 2007 PSP game is light for PPSSPP on the Deck's hardware, but performance is unmeasured: `verify`.

## Controls and camera

| Topic | Finding | Source |
|---|---|---|
| Game controls | Move = stick; Cross jump; Circle fire; Square wrench; Triangle quick select (hold for Clank's commands); **L and R turn the camera**; D-pad strafes; Select first person; Start menu. L + R + Cross high jump (long jump while running); Cross in the air hovers | S001 L98-140 |
| In-game camera options | Pause → **CAMERA & CONTROLS**: Camera Up/Down and Camera Left/Right (Normal / Inverted), Camera Type (Follow / Passive), Quick Select Pause | disc text bank TX 174, 181-187 |
| Right-stick camera | PPSSPP's **Control Mapping** binds any PSP button to a host stick direction, so right stick left → L and right → R gives a digital (fixed-speed, horizontal-only) camera. L/R stay on the bumpers too (owner, intake) | forums.ppsspp.org tid=26199 (summary); intake |
| PPSSPP `RightAn.*` binds | Only do anything with a plugin; this game has none for PPSSPP | ppsspp.org/docs/reference/key-bindings |
| Analog camera plugin | "Remastered Controls" exists for **PS Vita (Adrenaline)** only, not PPSSPP | intake-findings §2 |
| Widescreen / 60 FPS cheats | None found; the PSP screen is already 16:9 (480×272) | intake-findings §2-3 |
| R4 | Never bound (guide toggle). L4 → keyboard **Escape** in Steam Input opens PPSSPP's pause screen (Escape is PPSSPP's pause key on desktop) | owner rule; same pattern as the PS2 packs |

## Lockdown (save discipline)

| Item | Setting | Source |
|---|---|---|
| Rewind | Settings → System → **Rewind Snapshot Interval**: off (the default) | ppsspp.org/docs/settings/system |
| Auto load savestate | Settings → System → **Auto load savestate**: Off | same |
| Savestate slot backups | Gives Undo Save / Undo Load; leave off | same |
| Hotkeys | Settings → Controls → **Control Mapping**: clear every key or button on Save State, Load State, Next/Previous Slot, Rewind, Fast-forward and the alternative-speed entries. Exact entry names on the Deck's PPSSPP version are not confirmed by the docs page (which lists only the less obvious binds) | ppsspp.org/docs/settings/controls; key-bindings page |
| Pause screen | PPSSPP's pause screen shows save-state slots and Save/Load State buttons that cannot be hidden (no setting found). Rule of play: never touch them | ppsspp.org docs (no hide setting found) |
| Retry path | Game's own pause menu → **QUIT** to the title, or PPSSPP pause screen → **Reset**, then load the in-game save | TX 176, 230-231; PPSSPP pause screen |

## Saves

| Topic | Finding | Source |
|---|---|---|
| Saving | Manual: pause → **SAVE** (next to LOAD, CAMERA & CONTROLS, AUDIO VISUAL SETTINGS, QUIT). Title screen: LOAD GAME / NEW GAME / CHEATS | TX 172-176, 903-905 |
| Autosave | The game autosaves; after a save error it disables autosave until you save by hand from the options menu. When it autosaves, and to which file, is not stated | TX 2548-2555, 2588 |
| Files | PSP save data, "Single Player Save" (multiplayer saves separately). How many single-player files the save screen offers is not stated | TX 1947-1950 |
| Where PPSSPP keeps them | The `PSP/SAVEDATA` folder of PPSSPP's memory stick; Settings → System → **Show Memory Stick Folder** opens it | ppsspp.org/docs/settings/system |
| Challenge Mode start | Whether starting Challenge Mode writes over the current file is not stated (missables.md). Slot plan: Story, CM1 and CM2 in three separate files | skeleton |
| Hardcore Mode | Saves nothing (TX 1989): excluded | data.md §10 |

## Soft reset

The PSP has no reset button combo. A retry = the game's own **QUIT** to the title (or PPSSPP's **Reset**), then **LOAD GAME** and pick the save. Autosave may already have written a later state: that is why the guide asks for manual saves before one-chance sections.

## Open (confirm on device)

- Full speed at 1x with Vulkan; whether bloom still looks wrong at 1x.
- Exact names of Circular stick input and the save-state/rewind/speed entries in the Deck's PPSSPP version.
- Steam shortcut launch options for the Flatpak build (file access to the image path, full screen).
- R4 switching and the Game Guides Switcher's pause with PPSSPP; sleep and wake.
- Right-stick L/R direction (swap the two bindings if it turns the wrong way).
- Number of save files; when autosave fires; whether starting Challenge Mode overwrites the file.
