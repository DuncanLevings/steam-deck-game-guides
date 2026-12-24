# Phase note: 00-setup (2026-12-24)

Evidence: `research/device-compat.md` (written this pass from `intake-findings.md` §2 and gate G-11), disc text bank (`source-notes/data/tables/text_en.txt`, private) for the game's own menus and save messages, PPSSPP documentation pages read 2026-12-24 (`ppsspp.org/docs/settings/system/`, `/docs/settings/controls/`, `/docs/reference/key-bindings/`), PPSSPP README (no BIOS needed). Structure modelled on the Deadlocked and Up Your Arsenal 00-setup phases.

## Decisions
- Standalone PPSSPP from Discover (libretro core rejected: issue 15491). No BIOS step.
- Disc check by SHA-256 of the owner's image (known hash), not by an in-app info screen whose fields weren't confirmed.
- Per-game config: Vulkan, 1x PSP, Skip buffer effects off (issues 19370, 8976); OpenGL as the comparison if bloom still looks wrong.
- Stick: Calibrate analog stick + Circular stick input (issue 15491).
- Right stick left/right added as second bindings on L/R (owner, intake); RightAn.* cleared; L4 → Escape in Steam Input; R4 empty.
- Lockdown: clear Save State, Load State, slot, Rewind, Fast-forward and speed bindings; Rewind Snapshot Interval off; Auto load savestate Off; Savestate slot backups off (it provides Undo Save/Load); rules of play for the pause-screen state buttons (no hide setting found in the docs). Cheats menu, PSP clock and language off-limits (clock ties to the excluded Treehouse clock trick).
- Saves: game menu SAVE / LOAD / QUIT (TX 172-176), title LOAD GAME / NEW GAME / CHEATS (TX 903-905), autosave with disable-on-error messages (TX 2548-2555, 2588). Three-file plan from the skeleton (story / CM1 / CM2; new file in phases 14 and 27). Backups of `PSP/SAVEDATA` via Show Memory Stick Folder.
- Retry = game QUIT to the title + LOAD GAME; PPSSPP Reset as the freeze fallback; never die on purpose.
- Est raised 40m → 45m (11 steps; the stick step was split from controls).
- Handbook 02-10 written alongside; the 100% table in 02-basics counts from coverage.json groups (Dan skin and Hardcore cheat excluded).

## Verify flags (all in steps; to add to to-confirm.md by the coordinator)
1. `00-setup-picture`: Deck performance at 1x Vulkan; bloom at 1x on the hardware renderer; per-game settings path (Create game config → Game settings). Tried: PPSSPP report site (no Linux/Deck report), web search 2026-12-23. Next: play the first planet.
2. `00-setup-stick`: exact location of Circular stick input; whether the Deck's stick shows the diagonal problem. Tried: issue 15491, PPSSPP controls docs (lists Calibrate analog stick, not Circular stick input).
3. `00-setup-controls`: PPSSPP's default gamepad mapping on the Deck; camera direction from L/R. Tried: forum summary of Control Mapping, key-bindings docs.
4. `00-setup-lockdown`: hotkey entry names in Control Mapping (docs list only the uncommon binds). System settings names are confirmed by the docs.
5. `00-setup-steam-shortcut`: launch option with the image path for the Flatpak build; Flatpak file access.
6. `00-setup-app-switching`: R4 switching, pause and sleep with PPSSPP in Gaming Mode.
7. `00-setup-saves`: when autosave fires and to which file; number of save files; whether starting Challenge Mode writes over the current file. Tried: the disc text bank (messages only, no trigger), S001-S004 (silent), missables.md.

## Handbook notes (02-10)
- Facts are from data.md, stages.md, systems.md, difficulty.md, rates.md, endgame.md and S001-S004 sections cited there. New source reads this pass: S001 L98-140 (controls), L227-262 (Challenge Mode), L640-682 (Giant Clank), L1360-1440 (set effects), L1535-1880 (weapons, mods, gadgets); S002 L200-340 (controls, mechanics, grind locks), L2160-2360 (arena), L4877-4925 (Skyboard), L5789-5870 (Treehouse), L5960-6010 (money loops); S003 L924-968 (combination sets); S004 L228-341 (Giant Clank scoring).
- The end-of-game prompt (TX 1583) offers Challenge Mode **or a time warp back to before Otto Destruct**: this answers gate gap G-8 (post-credits return) from the disc's own text. Not my phase; reported to the coordinator.
- Effects of the Explosive (Agents of Doom) and Smart Reflector (Sniper Mine) mods are not described in any source; the handbook says so.
- Skyboard bolt prizes are S002 (PS2) numbers, labelled as such.
- Combination-set bonus (`0x5E0`) unconfirmed; the handbook tells the player to trust the armour menu total.
