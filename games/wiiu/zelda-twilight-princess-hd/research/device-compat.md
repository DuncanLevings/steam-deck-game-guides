# Device compatibility: Twilight Princess HD (Wii U, USA, v81) on Steam Deck

Stage 2 device research, 2026-12-26. Original summary. Sources in `source-notes/manifest-device.md`. `verified: false` for everything until the owner confirms it on the Deck.

Evidence: **[DOC]** documentation or source code - **[REPORT]** user report - **[DATA]** the owner's dump - **[INF]** inference.

"WWHD DC-nnn" means the claim of that ID in `../../zelda-the-wind-waker-hd/research/device-compat.md` (same Deck, same emulator, settled 2026-12-24; not re-researched).

## Recommendation

- **DC-001** [INF] **Cemu 2.6, native Linux AppImage, installed through EmuDeck** (WWHD DC-010 to DC-012, including the May 2026 tampered-download warning). No save states or rewind (WWHD DC-060), and the chosen toggle is a Cemu graphic pack (mods.md).
- **DC-002** [DOC] A separate native port of the **GameCube** game exists (Dusk). It is not this edition; not assessed. (S108)
- **DC-003** [DATA] The owner's `.wua` (4,559,783,561 bytes, SHA-256 in `source-notes/decoded/wua.sha256`) holds the base game already at v81 plus the v81 update (code and meta). Nothing to install and no keys (WWHD DC-013). [INF] Check Cemu's game list shows version 81.

## Performance and known issues

- **DC-010** [DOC] Cemu wiki rating **Perfect**; no non-default settings needed; 30 fps cap. Test reports stop at Cemu 1.26.2f, none on a Deck. (S100; S101)
- **DC-011** [REPORT] **No Deck report for Cemu 2.x with this game was found** beyond the one below. No measured frame rate. (searched: Cemu issues, web search)
- **DC-012** [REPORT] Cemu 1.x on Deck hid the rupee and ammo counters, Howling Stone notes and some textures; reporters confirm **Cemu 2.x fixes it**. (S102) Never use a 1.x or old EmuDeck Proton build.
- **DC-013** [REPORT] Mini-map and map screen cut diagonally: a macOS (MoltenVK) graphics limit, not Linux Vulkan. Not expected on Deck. (S103)
- **DC-014** [REPORT] Texture glitches (sewers as wolf, Ordon cloud shadows) reported under OpenGL or macOS Metal on Cemu 2.6; one reply says Vulkan looks fine; the reporter's hardware was too slow for Vulkan. Open. (S104) Use **Vulkan**.
- **DC-015** [DOC] The wiki lists the sun lens flare and the arrow aiming reticle as not displaying. Age of the reticle claim unknown. (S101) **Check the bow reticle on device**; it matters for archery and mini-games.
- **DC-016** [REPORT] Old-version problems (audio loss, softlock at a Death Mountain big key on 1.8, crash after the final boss on 1.7) are from Cemu 1.x. (S101) [INF] Not current, but make a save before the final fight anyway.
- **DC-017** [INF] Shader cache: no game-specific crash report found. Vulkan with async shader compile on; stutter on first visits (WWHD DC-027).
- **DC-018** No report found of crashes in cutscenes, fishing or Wolf Link sections on Cemu 2.x. Absence of reports, not a test.
- **DC-019** [INF] A report of Wii U Pro Controller trouble with this game on Deck (search summary only, not read) is moot: use the GamePad.

## Graphic packs (setup items, not toggles)

Cemu > Options > Graphic packs > Download latest community graphic packs; all under "The Legend of Zelda: Twilight Princess HD". All list USA `000500001019E500`. (S105)

| Pack | Use | Note |
|---|---|---|
| Graphics > Screen Mirroring | In-app toggle only; owner: **off** (unticked) | mods.md |
| Graphics > Resolution (getdls) | **Off**: native 1920x1080 downscales to the Deck's screen | Patches aspect code too |
| Graphics > Performance Resolution (getdls) | Fallback if frames drop: 1280x720 preset | Lowers the size of some effect buffers |
| Enhancements > Anisotropic Filtering, Negative Texture LOD, Contrasty | Cosmetic, optional | |
| Graphics > Bloom | Cosmetic, optional | Also alters Twilight colour grading |
| Mods > Distant Fog | Off | Author notes possible disappearing objects |
| Mods > Remove HUD | **Off** | Its own path says it breaks menus |
| Mods > Disable Mirroring (Hero Mode) | **Off** | Second mirror patch; never with Screen Mirroring (MOD-012) |
| Cheats > Mega Cheats | **Off** | Cheats |

- **DC-030** [DOC] No 60 fps / FPS++ pack and no workaround pack exists for this game. (S105)

## Screens, GamePad features and layout

- **DC-040** [DOC] The TV picture has the HUD with a **mini-map** (D-pad toggles it), and the full field and dungeon maps open on the main screen with a button. (S106, "Main Screen", "Map Screen")
- **DC-041** [DOC] The GamePad picture holds the **Items** screen (drag an item onto a button icon; bow + bomb combo slot), the map / mini-map view, and touch navigation of menus, without pausing. (S106, "Items Screen", "Mini-map"; S107)
- **DC-042** [DOC] **Quick transform** between human and wolf from a GamePad touch button, without talking to Midna, once unlocked. (S101; S107) Very frequent in the second half: a reason to keep the swap one button away.
- **DC-043** [DOC] Field map accepts a touch to set a marker. (S106)
- **DC-044** [DOC] Ooccoo is an ordinary dungeon item, used from the item slots; no GamePad-only step. (S106, "Ooccoo")
- **DC-045** [INF] **Layout: single screen, TV full size (1280x720 in 1280x800), with L4 swapping to the GamePad picture full size**, and Deck-screen taps as GamePad touch (WWHD DC-042, DC-043). Fallback: hold-to-show (keyboard Tab) instead of toggle. Separate GamePad View needs a second display; not used.
- **DC-046** [DOC][INF] Touch is the documented way to assign items (drag to a button icon, or highlight on the paused Items screen and press X, Y or R) and to quick-transform. Transforming is also possible by talking to Midna, without touch. Miiverse posting is not used. (S106; S101) Whether items can be highlighted with the stick alone is unchecked.
- **DC-047** [DOC] Minus is the game's Off-TV Play. (S106; S109) Not needed: use the swap.
- **DC-048** **amiibo excluded** (owner). The game's amiibo features (Cave of Shadows, save-to-amiibo Quick Start, Hero Mode damage x4 with Ganondorf) are all optional. (S106; S107) Never use Cemu's NFC tag loading.
- **DC-049** [INF] Miiverse is gone: don't set up an online account; don't open the posting screen. Stamps are still picked up from chests (the systems research decides how they count).

## Controls, gyro and hotkeys

- **DC-050** [DOC] In game choose **Wii U GamePad** (S106, "Starting the Game"). EmuDeck profile `Deck-Gamepad-Gyro` (WWHD DC-050; S110).
- **DC-051** [DOC] Gyro aims the slingshot, boomerang, bow and first-person view; Options > **Motion Controls** turns it on; there is also a first/third-person aim option. (S106) On Deck it needs **SteamDeckGyroDSU** (WWHD DC-051), GamePad layout only (S110).
- **DC-052** [INF] No-install fallback: Steam Input gyro to right stick on right-stick touch (WWHD DC-052). Whether this game ignores motion while the stick is deflected is not known. Gyro is optional: the stick aims too (S106).
- **DC-053** [REPORT] Early EmuDeck profiles had dead L and ZL in this game (2022, Cemu 1.x); the fishing rod's controls also confuse players. (S111) Check ZL targeting in the first minutes.
- **DC-054** [DOC] Cemu 2.6 fixed keys and EmuDeck's default Deck chords (which use R4 and Select+Start): WWHD DC-053, DC-054. EmuDeck's current page also lists Start + D-pad Left and Select + Y as screen toggles. (S110)
- **DC-055** [INF] **Layout, saved for this game only** (same as WWHD DC-055): plain Gamepad template; L4 = keyboard Ctrl+Tab; L5 = long press Ctrl+Q; R4 and R5 nothing; no Select+Start quit chord and no other chords.

## Saving, reset and exit

- **DC-060** [DOC] Save with **Save Game** on the Collection screen, and at prompts after some events. Loading may put Link somewhere other than where he saved. (S106, "Managing Save Data")
- **DC-061** [DOC] Hero Mode (difficulty) and names are chosen when the file is created and **cannot be changed later**. (S106, "New Game"; S107) Unlike WWHD, there is no per-load toggle to check.
- **DC-062** [DOC] Game Over offers **Retry** (restart from where you left off) or **Return to Title**. (S106, "Game Over") [INF] Return to Title + load is an in-game way back to the last save.
- **DC-063** [DOC] **No button soft reset is documented** in the manual. (S106) [INF] Reset = quit Cemu (L5 long press) and relaunch from Steam (WWHD DC-058, DC-059: release builds have no Stop emulation). Test on device only whether the game reacts to any button combination; assume none.
- **DC-064** [DOC] Clean exit: as WWHD DC-064 (Ctrl+Q closes normally; quit after the save message is gone).
- **DC-065** [DOC] Save folder: `mlc01/usr/save/00050000/1019e500/` (title ID from the dump; layout as WWHD DC-065). File names inside are unchecked: back up the **whole `1019e500` folder** with Cemu closed, for loss or corruption only.
- **DC-066** [REPORT] One unanswered report of "no save file" and failure to create one on a Deck (search summary only, not opened). [INF] Verify save, quit, reload on a throwaway file in 00-setup.

## Save lockdown

- **DC-070** [DOC] Same as WWHD DC-060 to DC-063: Cemu 2.6 has no save states, load states or rewind, so there is nothing to unbind in the emulator. Remove Steam Input chords, don't use Title Manager save export/import as a rollback, keep cheat packs off, turn off automatic update checks. The game has no undo of its own beyond Game Over > Retry (DC-062).

## Switching to the guide, sleep

- **DC-080** [INF] Gaming Mode: the plugin freezes Cemu; no report either way of Cemu surviving freeze/resume (WWHD DC-070). Desktop Mode: Cemu may still read the pad (WWHD DC-071), so open the pause menu first. No focus-loss setting exists.
- **DC-081** [DOC] A 2022 report of a dead right stick after wake, Cemu-wide (S112). [INF] No newer report; save before sleep, check the right stick after waking.
- **DC-082** R4 is unbound in the game's Steam layout (DC-055).

## Plan for 00-setup

1. Requirements: the v81 `.wua` (size in DC-003), EmuDeck, about 6 GB free.
2. Install Cemu 2.6 (reuse WWHD step; if already installed for WWHD, only copy the file to `Emulation/roms/wiiu/roms`). No update install.
3. Cemu settings: updates off, Vulkan, async compile, download graphic packs, all TPHD packs unticked.
4. Controller 1 = Wii U GamePad, Deck-Gamepad-Gyro; SteamDeckGyroDSU.
5. (`when="mod:screen-mirroring"`) tick Screen Mirroring, preset **Off/Normal (GameCube)** (MOD-010).
6. Steam ROM Manager shortcut; Steam layout DC-055 (per game, so set it again even after WWHD).
7. Screen layout and swap step (DC-045), with a readability and touch check.
8. Lockdown step (DC-070).
9. Save / reset (L5) / Game Over / clean exit practice on a throwaway file (DC-060 to DC-066).
10. Back up `1019e500`.
11. R4 step (`00-setup-app-switching`; keep the existing phase's ID convention).
12. New Hero Mode file, GamePad chosen; turn Motion Controls on in Options.
13. On-device checks as info steps.

## On-device checks (owner)

1. Cemu 2.6 launches the `.wua` in Gaming Mode as version 81; 30 fps in Ordon, Hyrule Field, a Twilight area and the first dungeon.
2. Mini-map, rupee and ammo counters, and the bow reticle draw correctly (DC-012, DC-013, DC-015).
3. L4 swaps; taps assign items and transform; L5 long press quits; Select+Start does nothing.
4. Gyro aims the slingshot; ZL targets.
5. New file, save, Ctrl+Q, relaunch, load.
6. R4 up and back 20 times, plus one sleep/wake.
7. With the Screen Mirroring toggle (only if ever used): MOD-020.

## Open

- Which buttons open the map, Collection screen and mini-map toggle: the manual's button symbols did not survive text extraction. Read them from the manual PDF pages or the in-game prompts before writing the controls topic.
