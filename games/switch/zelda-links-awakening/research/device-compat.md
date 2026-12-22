# Device compatibility — Link’s Awakening (Switch 2019) on Steam Deck

Stage 2 device research, 2026-12-22. All text is original summary; sources are listed at the bottom (S100+).
Evidence classes used on every claim:

- **[DECK]** measured or reported on a real Steam Deck
- **[PC]** reported on other hardware (desktop, ROG Ally, Windows)
- **[DOC]** project documentation or source code (what the software is built to do, not a play report)
- **[INF]** our inference; needs on-device confirmation

## 1. Game version

- **DC-001** [DOC] The latest update is **Ver. 1.1.0, released 3 June 2025**, not 1.0.1. It improves visuals for the Switch 2 screen and high-resolution TVs and adds HDR support in TV mode. Nothing gameplay-related is listed. (S100, "Ver. 1.1.0" entry)
- **DC-002** [DOC] Ver. 1.0.1 (24 Oct 2019) fixed a soft-lock where Marin could stop moving on Toronbo Shores, and repairs saves already affected. (S100, "Ver. 1.0.1" entry)
- **DC-003** [DOC] LAS Recomp says 1.1.0's main program and romfs are the same as 1.0.1's. Only `exefs/main.npdm` differs, so both versions share one address table and one compiled game-code build. (S103, `runtime/game_addresses/versions.h` header comment and GA_RELEASE lines; S104, PR #323 body)
- **DC-004** [INF] Gameplay facts for the guide are the same on 1.0.1 and 1.1.0 (DC-001, DC-003). The owner's "latest update" means 1.1.0. Record it as the pinned version and treat 1.0.1 as equivalent.
- **DC-005** [DOC] The game's title ID is 01006BB00C6F0000. (S103, `runtime/kernel.c` line 846)

## 2. LAS Recomp (native static recompilation)

### Release and packaging

- **DC-010** [DOC] Latest stable release: **v0.6.4 "Beta 6.4"**, published 2026-12-18, built from commit fe43794. It ships `LAS.Recomp-v0.6.4-linux-x86_64.AppImage`, sha256 `d847c2cbcf173fb09604bebe150f2bfa1a14c967488144a81e6bf236e2fd2c8f`. There is also a rolling `nightly` tag (latest build 2026-12-22) and several `test-*` tags. Pin v0.6.4, not the nightly. (S101, release `v0.6.4` body; release list)
- **DC-011** [DOC] The project is beta and moving fast: 6 stable releases between 2026-10-23 and 2026-12-18. The README says crashes and graphics issues are still expected. (S101 release list; S102, README "Status")
- **DC-012** [DOC] Linux x86-64 is distributed as an AppImage only, with no Flatpak. The README's Steam Deck section says to add the AppImage to Steam as a non-Steam game. If it won't start, add the launch option `APPIMAGE_EXTRACT_AND_RUN=1 %command%`. (S102, README "Steam Deck"; S105, docs/linux.md "Running the AppImage")
- **DC-013** [DOC] The start screen checks online for updates. Release builds offer newer builds, and aarch64 users are moved to nightlies. `LARECOMP_NO_UPDATE_CHECK=1` skips the check. (S105, "Linux" intro; S106, docs/debug-hooks.md "Running and test runs" table)

### Game files the owner must supply

- **DC-014** [DOC] The owner supplies their own extracted game files for v1.0.0, 1.0.1 or 1.1.0: a folder containing `exefs` and `romfs`, or their contents. The project gives no instructions for obtaining them. First launch sets up the files and **recompiles the game code locally** with a bundled compiler. (S102, README note under the ultrawide screenshot; "Building from source")
- **DC-015** [DOC] Setup needs about 12 GB free disk space. The CPU needs AVX2 and FMA, the GPU needs Vulkan 1.3, and 8 GB RAM is the minimum. The README names the Steam Deck as supported. (S102, "System requirements" table)
- **DC-016** [INF] For 1.1.0, the owner's extracted files must have the update already merged into `exefs`/`romfs`. LAS Recomp identifies the version from the main program's build ID (DC-003). A base-game 1.0.0 dump alone would run 1.0.0, without the Marin soft-lock fix. Verify the version shown on the start screen. (S104 notes that the start screen shows which version it found.)

### Measured Steam Deck reports

- **DC-020** [DECK] Beta 4 (Oct 2026): a Deck user reported a fairly steady 30 fps. A later test build dropped to about 25 fps and was fixed. While diagnosing, the developer noted that SteamOS lacked C headers the game-code compiler needed, and a later build fixed that. (S107, issue #181, 2026-10-18/19)
- **DC-021** [DECK] Beta 4: the intro video could freeze the whole Deck, needing a forced shutdown. The reporter confirmed Beta 5 fixed it. (S107, issue #348, 2026-10-24/26)
- **DC-022** [DECK] Black lines when moving, plus some shadow flicker on the Deck. A test build improved it, and the issue was closed 2026-10-29 (Beta 5.4). (S107, issue #413)
- **DC-023** [DECK] Test build (pre-Beta 6): "runs great" in Game Mode. In Desktop Mode, Steam's desktop controller layout made B also send Escape. Launching through Steam avoids that, and Beta 6 (v0.6.0) has the fix. The AppImage needed `APPIMAGE_EXTRACT_AND_RUN=1` because SteamOS lacked `fusermount`. (S107, issue #346, 2026-10-23, closed 2026-11-15)
- **DC-024** [DECK] v0.6.x, Game Mode, full playthrough in progress: the developer read the log as a **steady 60 fps**. Two crashes happened while entering houses. The cause was a Linux memory-write-tracking race, fixed in PR #885, which merged into release/0.6 on 2026-11-25 and therefore shipped in v0.6.2 or later. (S107, issue #883, 2026-11-24)
- **DC-025** [DECK] A Deck OLED user reported a crash when quitting from gameplay to the launcher. It was closed for lack of a log. Separately, a SteamOS crash on reboot/return to start screen while audio played was fixed in #1000, shipped in v0.6.3 via #1005. (S107, issues #825, #1000, #1005)
- **DC-026** [PC] An ROG Ally under Bazzite went from 30 to 60 fps after PR #392 (AMD Linux GPU memory path). The README credits it with full speed on AMD Linux handhelds "like the Steam Deck". The PR notes the Deck reports a slightly smaller GPU heap than the Ally (3072 vs 3305 MB). (S107, PR #392; S102, Credits)
- **DC-027** [PC] Issue #1014, open: random "device lost" crashes on a **Windows** AMD desktop GPU, at 60 fps outdoors. This is not a Deck report and the cause is still being investigated. Watch it, since the Deck is also AMD, but on a different driver (RADV). (S107, issue #1014)

### Saves

- **DC-030** [DOC] On Linux, everything (extracted game files, saves, settings `larecomp.ini`, shader caches, logs) lives in `~/.local/share/lasrecomp/`. It can be moved in Settings > System > Data folder or with `LARECOMP_DATA_ROOT`. (S102, "Where files live"; S105, "Running the AppImage")
- **DC-031** [DOC] Saves are the game's own save data: `savedataN.bin`, 0x5EE0 bytes, with the game's own header and body CRCs. Test runs put a slot at `save_0/savedata0.bin`. A `.flagsx` sidecar holds LAS Recomp's extra flags. (S108, docs/save-format.md "Layout", "Checksums"; S106, test-run example; S109, `fs.c` around line 777)
- **DC-032** [DOC] Writes are only committed when the game itself commits a save, using a pending copy, then fsync, then an atomic rename. A crash or power loss mid-save leaves the last committed save intact. A failed write shows one warning and keeps the old save. (S109, `runtime/services/fs.c` comment block lines 579-586, `commit_slot`, `commit`)
- **DC-033** [DOC] Settings > System on the start screen has Export saves / Import saves. Import validates every save and zips the replaced saves into `backups/` first. (S107, PR #895)

### Save states, rewind, cheats and other bypasses (lock-down list)

- **DC-040** [DOC] No save-state or rewind feature was found. A code search for "savestate" returned nothing, and "save state" hits were unrelated code. (S103 code search, 2026-12-22.) Absence in search is not proof, so confirm on device that the menu has no such entry.
- **DC-041** [DOC] The overlay menu has tabs Video, Audio, **Save Editor**, Randomizer, **Warp**, **Cheats**, Gameplay, Cosmetics, Controls, Quit, General. (S103, `runtime/ui/menu.mm` lines 1479-1482)
- **DC-042** [DOC] The Cheats tab has Infinite hearts, Infinite ammo and max rupees. They are off by default, apply every frame while on, and are saved in `larecomp.ini`. The Save Editor edits the live save, and Warp teleports to rooms. (S103, `runtime/ui/cheats.mm` lines 1-80; file list `runtime/ui/warp_tab.mm`, `save_editor.mm`)
- **DC-043** [DOC] The Gameplay tab has Walk speed (up to 2.5x), Mirror mode, Hookshot anything, and Disable Guardian Acorns / Pieces of Power. Under Difficulty it has **Damage taken** (Half to 8x, default "Default") and **One-hit KO** (off). Hero Mode is the game's own per-file flag, read from the save, and the recomp no longer forces it. (S103, `runtime/ui/difficulty.mm` lines 1-60, 136-198)
- **DC-044** [DOC] Options "re-implemented from community mods" include blur removal (Settings > Display "Remove blur"), 360-degree movement, faster/instant text, 8-way hookshot and button-prompt styles. All are optional, and default to vanilla per the code's own defaults. (S102, "Features", "Community mods"; S103, `difficulty.mm` line ~85 blur toggle)
- **DC-045** [INF] For a vanilla, in-game-saves-only run: keep Cheats, Save Editor, Warp, Walk speed, Hookshot anything, Damage taken, OHKO and Remove blur at their defaults, and never open those tabs. The guide's setup phase should list them. Damage taken 2x-8x and OHKO are recomp-only levers above Hero Mode. Owner decision: they are not part of the vanilla game, so the recommendation is to leave them at Default.

### Reset, quit and the in-game menu

- **DC-050** [DOC] The overlay menu opens with F1, the Home button, or Minus+Plus (Back+Start, which is View+Menu on the Deck). Both controller shortcuts can be rebound or cleared under Controls > Configure inputs > Open menu. (S102, Features; S107, PR #604)
- **DC-051** [DOC] The menu has **Reset Game**: the game boots again and progress since the last save is lost (the menu text says so). It works like a soft reset to the title, from which the last in-game save can be loaded. Quit offers **Return to Launcher** and **Quit** (to desktop). Both save LAS Recomp's settings first, but they do not save the game. (S103, `menu.mm` lines 1020-1075)
- **DC-052** [INF] Clean exit: save in-game first (pause menu > System > Save, see DC-080), then use LAS menu > Quit > Quit. Saves are already committed to disk at the in-game save (DC-032), so a crash on quit (DC-025) should not cost saved progress.

### Focus loss, suspend and freezing (guide toggle)

- **DC-060** [DOC] General tab, desktop only: **Pause on focus lost** (off by default) stops the game's vsync while the window isn't in front. **Allow background inputs** (off by default) lets controllers work while another window is in front. (S103, `difficulty.mm` lines 88-96; `runtime/settings.h` lines 68-73; `runtime/hle/vi.c` lines 37-42)
- **DC-061** [DOC] The vsync thread does not burst-signal frames to catch up after a long stall: it resets its clock. After a process freeze, the game should resume at normal speed rather than fast-forwarding. (S103, `vi.c` lines 25-35)
- **DC-062** [INF] No source tests SIGSTOP/SIGCONT or Deck sleep. One Deck crash was blamed on the display connection being lost when Steam's layer restarts, which a sleep or Steam crash can cause (S107, #883, developer's first reading). That reading was later superseded by a memory bug, but it shows the risk exists. **Verify on device:** freeze and resume via the guide toggle 20+ times, plus one Deck sleep/wake, in the overworld and during a cutscene.
- **DC-063** [INF] With Steam Input on, the game sees Steam's virtual Xbox controller (S105, controllers paragraph). The Deck back buttons (L4/R4/L5/R5) are not part of that controller unless a Steam Input layout binds them, and LAS Recomp's defaults use none of them (DC-050). So R4 should be free. Verify in Steam's controller layout for the shortcut.

- **DC-094 First-launch screens (Stage 5).** From LAS Recomp runtime/ui/launcher.mm (S164, fetched via gh api 2026-12-22): start screen menu PLAY, SETTINGS, SET UP GAME FILES, QUIT; the game-files page has a "Game files folder" row (Choose..., then Selected) and a "Set up game files" row; progress titles "Copying the game files...", "Recompiling the game", "Preparing shaders" with a percentage and "This only needs to be done once and may take a while"; on success "Game files ready." with "Nintendo Switch · v<version>". The first PLAY asks "How would you like to play?" (Original 16:9 or Unlocked, fill the screen), then shows a note about the LAS menu.
- **DC-095 Ocarina on D-pad items (Stage 5).** v0.6.4 release notes (S165): D-pad items had a bug where the Ocarina didn't ask for its song; fixed in v0.6.4. The Ocarina asks for a song when used; the exact Switch input to pick one isn't documented in any source found.

## 3. Eden (Switch emulator)

- **DC-070** [DOC] Latest stable: **Eden v0.2.1**, 2026-06-01, a hotfix of v0.2.0 (2026-05-13). It ships dedicated Steam Deck (Zen 2) AppImages: `Eden-Linux-v0.2.1-steamdeck-clang-pgo.AppImage` (PGO, recommended by the project) and a `gcc-standard` build. Nightlies exist but are not recommended for average users. (S110, release v0.2.1 body "Packages > Linux" table; S111, docs/user/Basics.md "Releases and versions")
- **DC-071** [DOC] The owner must supply console-dumped **prod.keys and firmware** as well as the game dump. Separate update files are installed via File > Install Files to NAND. This means more setup than LAS Recomp. (S111, docs/user/QuickStart.md "Steamdeck"; docs/user/InstallingUpdatesDLC.md)
- **DC-072** [DOC] Default hotkeys (v0.2.1, `src/qt_common/config/uisettings.cpp` `default_hotkeys`):
  - Continue/Pause: F4 or Home+Plus
  - Restart Emulation: F6 or R+Plus+Minus
  - Stop Emulation: F5 or L+Plus+Minus
  - Exit Eden: Ctrl+Q or Home+Minus
  - Toggle Framerate Limit: Ctrl+U or Home+Y
  - Toggle Turbo Speed: Ctrl+Z
  - Toggle Slow Speed: Ctrl+X
  - Docked mode: F10 or Home+X
  - Fullscreen: F11 or Home+B
  - Amiibo: F2 or Home+A
  - Also TAS record/start/reset (Ctrl+F5-F7)

  There is **no save-state or rewind hotkey** in the table. Turbo, slow speed and frame-limit toggles change emulation speed. They are not save states, but should be unbound for a clean run. Hotkeys are removed by right-clicking them. (S112; S111, docs/user/Settings.md)
- **DC-073** [DOC] `pauseWhenInBackground` exists, default off, and "confirm before stopping" defaults to Ask always. (S112, `src/qt_common/config/uisettings.h` lines 104-118)
- **DC-074** [DOC] Saves are opened via right-click on the game > Open Save Data Location. Linux config and data use the XDG directories. Eden supports cheats via `cheat_*.txt` files in the mod folder (none by default). (S111, docs/user/Storage.md, ImportingSaves.md, Basics.md)
- **DC-075** [INF] The likely save path is `~/.local/share/eden/nand/user/save/0000000000000000/<profile id>/01006BB00C6F0000/`, following the yuzu layout. Unverified; use the menu path in DC-074.
- **DC-076** [PC/INF] No measured report of Eden running LA on a Steam Deck was found. Older coverage says yuzu (Eden's ancestor) ran LA at a locked 60 fps on PC in Oct 2019 (S113). Eden v0.1.0's LA fix was for Qualcomm GPUs only (S110, v0.1.0 notes). Eden does not maintain a compatibility list (S111, Basics.md). Eden's issue search was blocked (see Blocked).
- **DC-077** [DOC] Eden's GitHub releases mirror (`github.com/eden-emulator/Releases`) returns HTTP 451, blocked by a Nintendo DMCA notice dated 2026-02-12. The official Forgejo (git.eden-emu.dev) works. This is a legal and availability risk for future access. (S114)
- **DC-078** [DOC, comparison only] Ryubing: one 2026 article puts the latest stable at 1.3.3 as of Sept 2026 (weak source). RetroDECK announced in Feb 2026 that it was removing Switch emulation, citing legal risk. Citron: no confirmed 2026 official Linux release was found, and unofficial AppImages exist. Neither offers anything over Eden for this owner. (S115, S116, S117)

## 4. The game: saving and death

- **DC-080** [PC, secondary sources] Save any time: Plus opens the pause menu, R moves to the **System** page, which has **Save** and **Load**. Guides also report autosaves at milestones such as finishing a dungeon. (S118, search-result summaries of twinfinite/gamepur, whose pages were blocked, so the exact wording is unverified.) LAS Recomp's code independently confirms that the pause menu's System page has a Load option and that a game over has a "Retry" path. (S103, `runtime/hle/run_timer.c` lines 4-7)
- **DC-081** [INF] Zero-loss reset path, no soft-reset combo needed: pause > System > **Load** reloads the last in-game save without leaving the game. LAS Recomp's Reset Game (DC-051) and Eden's Restart Emulation (DC-072) are the fallback. Neither runtime has a Switch-style soft-reset button combo.
- **DC-082** [UNRESOLVED; partly answered] Zelda Wiki Game Over page (S120, read in the built-in browser 2026-12-22, section "Link's Awakening"): the Game Over menu offers save and continue, continue without saving, or save and quit to the title screen, and a Game Over at any point rules out the secret ending. The page does not separate the Switch remake menu from the Game Boy one. Relay R01 Q1 asks for the remake-specific labels and whether an unsaved death counts. Original note: The exact Game Over menu labels and respawn point in the 2019 remake were not confirmed. Retry is implied by DC-080. A wiki summary describes save-and-continue, continue-without-saving and save-and-quit, but it may refer to the Game Boy original. To be confirmed while playing, or via the relay below.
- **DC-083** [PC, secondary] Hero Mode is chosen when creating a file and cannot be changed later. (S118 search summaries; S119 Shacknews)

## 4b. Controls (Stage 4 pass, 2026-12-22)

- **DC-084** [DOC] Switch buttons in the remake: **B** sword, **A** confirm / talk / lift (lift needs the Power Bracelet), **R** shield, **L** dash with the Pegasus Boots, **X** and **Y** the two assignable item buttons, **Minus** map, **Plus** subscreen (pause menu), left stick move. Sword, shield, Boots and Power Bracelet have fixed buttons; Roc's Feather, bombs, Bow, Hookshot, Shovel, Ocarina, Magic Powder, Magic Rod and bottles go on X or Y. (S123 official legend and "Always Equipped / Equip to X or Y" lists; S124 control table, A/B/L/R/Minus/Plus; S002 GG walkthrough for R shield, L Boots and X/Y items; S125 Zelda Dungeon wiki remake page for the four fixed items)
- **DC-085** [DOC/secondary] Spin attack: hold the sword button, release to spin (S126 Zelda Wiki Spin Attack, quoting the DX hint "hold down the Sword Button"; Game8 search summary S127). In the remake the sword button is B (DC-084). One library source (S002, Bottle Grotto) says "hold A"; it conflicts with S123/S124 and is treated as an error.
- **DC-086** [secondary] Swimming with the Flippers is automatic on entering deep water; **B** while swimming dives (S128 Zelda Wiki Diving; Game8 search summary S127; S001 ZD items page, Game Boy wording "A to swim, B to dive"). Remake-specific wording was not found in an official source; B matches every source.
- **DC-087** [UNRESOLVED, low impact] How the Ocarina picks a song in the remake (a list on use, or a choice in the pause menu) is not stated in any source reached: Nintendo's page only lists the Ocarina as an X/Y item, the Zelda Wiki Ocarina page (S126) has no control detail, and the web search was cut off. Steps say "use it and choose the song"; the game's own screen shows the choice.
- **DC-088** [DOC] LAS Recomp default controller mapping is **by position** (Nintendo layout): Switch A = east, B = south, X = north, Y = west; L/R = shoulders, ZL/ZR = triggers, Plus = Start, Minus = Back. On the Deck (Steam Input's virtual Xbox pad) that is **Switch A = Deck B, Switch B = Deck A, Switch X = Deck Y, Switch Y = Deck X, L = L1, R = R1, ZL/ZR = L2/R2, Plus = Menu (☰), Minus = View (⧉)**. The optional **Confirm button: Bottom** setting swaps A and B (off by default: "Right (Switch)"). (S129 `runtime/hle/bindings.c` DEF_PAD and comment, `runtime/input_bind.h`, `runtime/settings.h` `face_by_label`, `runtime/ui/controls_ui.mm` "Confirm button")
- **DC-089** [DOC] **Button icons** (Settings > Controls), default **Auto**: with an Xbox-style pad LAS Recomp repaints the game's prompt glyphs to the Xbox button now driving each input (Switch A shows "B", B shows "A", X shows "Y", Y shows "X", L/R show LB/RB, Plus/Minus show Menu/View). Setting it to **Nintendo** keeps the game's own Switch letters. Cosmetic only. (S129 `runtime/nvn/texpatch.c` header; `controls_ui.mm` "Button icons")
- **DC-090** [DOC] The in-game LAS menu is a bar: Settings, Cosmetics, Randomizer, Warp, Save Editor, Cheats, **Reset**, **Quit**. Reset asks Cancel / Reset ("Progress since your last save is lost."); Quit asks Cancel / Return to Launcher / Quit. Settings holds the tabs General, Controls, Video, Audio, Gameplay. (S129 `runtime/ui/menu.mm` lines ~121, 188, 1019-1060, 1474-1486, 1740-1748). Refines DC-041/DC-051.
- **DC-091** [DOC] Opening the LAS menu: keyboard **F1** toggles it (open and close) and **Esc** opens it; neither can be changed. Controller shortcuts live in **Settings > Controls > Configure inputs > LAS Menu**: Shortcut 1 = Home (guide), Shortcut 2 = Back + Start (View + Menu). A shortcut is cleared by highlighting it and pressing the menu's Option button (the top face button: Deck **Y**) or Delete; the last remaining controller shortcut can't be cleared, so clearing Shortcut 2 leaves Home. A new shortcut must be two buttons together or one button the game doesn't use. (S129 `runtime/input_bind.h` header, `bindings.c` `bind_menu_clear`, `controls_ui.mm` lines 1-9, 75-76, 311-332, `menu.mm` lines 279-282). Corrects the DC-050 path.
- **DC-092** [INF] For the save-discipline rule (no menu combo on Start + Select): clear Shortcut 2, and bind the Deck's **L4** to keyboard **F1** in the shortcut's Steam Input layout. Back buttons are not part of the virtual Xbox pad (DC-063), so L4 reaches LAS Recomp only as a key. F1 needs no LAS setting. Verify on device that the F1 key from Steam Input reaches the game in Gaming Mode.
- **DC-093** [secondary, two sources + data] Like Likes can swallow Link and eat his basic **Shield**; beating that Like Like returns it, otherwise a new one is sold at the Town Tool Shop (one source also names the Trendy Game). They can't eat the **Mirror Shield**. They appear near Goponga Swamp and in Eagle's Tower (and on Tal Tal, ST/coverage). (S130 Zelda Wiki Like Like, read in the built-in browser; S131 Zelda Dungeon wiki Like Like). The remake data backs a losable shield: the shop's Shield slot unlocks once the shield was ever obtained (`ShopShieldCondition` = `ShieldGet`), and the crane game has a Shield prize (D02 ShopItem, Conditions, CranePrize). Neither wiki separates the remake from the Game Boy game; price of the shop shield not in D02.

## 5. Recommendation

**Recommend LAS Recomp v0.6.4** (pinned AppImage, Steam non-Steam shortcut, `APPIMAGE_EXTRACT_AND_RUN=1 %command%`), with Eden v0.2.1 Steam Deck PGO as the fallback.

Why, against the owner's priorities:

- Full speed: there is a measured Deck report of steady 60 fps (DC-024). Eden has none for this game on the Deck (DC-076), and the Switch original is known for frame drops.
- Simple setup: no keys or firmware (DC-014 vs DC-071).
- Saves: the game's own atomic saves (DC-032), and no save states or rewind found (DC-040).
- Lock-down: the risky features (Cheats, Save Editor, Warp, damage levers) are opt-in menus, off by default, and the guide can tell the player to leave them alone (DC-045).

Trade-offs:

- Beta software with frequent releases. Deck crash fixes landed as recently as v0.6.2/v0.6.3 (DC-024, DC-025), and an AMD crash is still open on Windows (DC-027).
- First launch recompiles locally and needs about 12 GB (DC-015).
- The update check should be ignored or turned off to stay pinned (DC-013).
- The Cheats, Warp and Save Editor tabs sit one menu press away (DC-041).
- It is a reimplementation, so rare behaviour differences from the original are possible.

Verify on device:

1. v0.6.4 starts from the Steam shortcut in Gaming Mode, and setup accepts the owner's 1.1.0 files, with the start screen naming 1.1.0.
2. Frame rate in Mabe Village, Ukuku Prairie and Mysterious Forest.
3. The guide toggle freezes and resumes cleanly 20+ times, plus one sleep/wake (DC-062).
4. R4 is unbound in the Steam layout and in-game (DC-063).
5. Pause > System > Save/Load works, and the saves appear in `~/.local/share/lasrecomp/` after Quit.
6. The Game Over menu labels (DC-082).
7. No save-state entry exists anywhere in the overlay menu (DC-040).

## Blocked sources (not worked around)

- https://zeldawiki.wiki/wiki/Saving and https://zeldawiki.wiki/wiki/Game_Over: HTTP 403
- https://twinfinite.net/guides/zelda-links-awakening-how-to-save/: 403
- https://www.gamepur.com/guides/legend-zelda-links-awakening-switch-save-game: 403
- https://attackofthefanboy.com/guides/the-legend-of-zelda-links-awakening-how-to-save/: 403
- https://game8.co/games/LoZ_Links_Awakening/archives/271657: 403
- https://zelda-archive.fandom.com/wiki/Game_Over: 402
- https://git.eden-emu.dev/api/v1/repos/eden-emu/eden/issues?q=... (issue search): Cloudflare challenge
- https://github.com/eden-emulator/Releases: HTTP 451 (DMCA), a legal block, not a technical one

### Draft relay question (ChatGPT)

> For The Legend of Zelda: Link's Awakening on Nintendo Switch (2019 remake, version 1.0.1 or 1.1.0), describe exactly what happens when Link dies: what options does the Game Over screen show (exact labels, in order)? Where does Link respawn for each option (dungeon entrance, last door used, house)? With how many hearts, both normally and in Hero Mode? Also, does the pause menu's System page have Save and Load, and when does the game autosave? Please cite a source URL for each point (Zelda Wiki "Game Over" and "Saving" pages, a remake-specific guide, or a video timestamp).

A second relay question, optional:

> Has anyone measured The Legend of Zelda: Link's Awakening (Switch 2019) running in the Eden emulator (v0.2.x) on a Steam Deck? Give the frame rate, the settings used, and any known issues, with source URLs (Reddit r/SteamDeck or r/EmulationOnAndroid, EmuReady, YouTube).

## Sources

| ID | URL | Title | Accessed | What was read |
|---|---|---|---|---|
| S100 | https://en-americas-support.nintendo.com/app/answers/detail/a_id/47920 | How to Update The Legend of Zelda: Link's Awakening (Nintendo Support) | 2026-12-22 | Version list, Ver. 1.1.0 and 1.0.1 change notes |
| S101 | https://github.com/peiikai/LASRecomp/releases | LAS Recomp releases | 2026-12-22 | Release list via `gh api`; v0.6.4 body, assets, sha256 |
| S102 | https://github.com/peiikai/LASRecomp/blob/main/README.md | LAS Recomp README | 2026-12-22 | Whole file: requirements, game-file note, Steam Deck, Features, file locations, Credits |
| S103 | https://github.com/peiikai/LASRecomp (source tree, main) | LAS Recomp source | 2026-12-22 | `runtime/game_addresses/versions.h`; `runtime/kernel.c` l.846; `runtime/ui/menu.mm` (tabs l.1479-1482, reset/quit l.1020-1075); `runtime/ui/cheats.mm`; `runtime/ui/difficulty.mm`; `runtime/settings.h`/`.c`; `runtime/hle/vi.c`; `runtime/hle/run_timer.c` l.1-10; code search "savestate", "save state", "cheat" |
| S104 | https://github.com/peiikai/LASRecomp/pull/323 | Support game versions 1.0.1 and 1.1.0 | 2026-12-22 | PR body |
| S105 | https://github.com/peiikai/LASRecomp/blob/main/docs/linux.md | LAS Recomp on Linux | 2026-12-22 | Whole file |
| S106 | https://github.com/peiikai/LASRecomp/blob/main/docs/debug-hooks.md | Debug and test hooks | 2026-12-22 | Intro and "Running and test runs" table |
| S107 | https://github.com/peiikai/LASRecomp/issues | LAS Recomp issues/PRs | 2026-12-22 | #181, #346, #348, #392, #413, #825, #854, #883, #885, #895, #915, #1000, #1005, #1014, #604, with comments |
| S108 | https://github.com/peiikai/LASRecomp/blob/main/docs/save-format.md | Save file format | 2026-12-22 | Intro, Layout, Checksums |
| S109 | https://github.com/peiikai/LASRecomp/blob/main/runtime/services/fs.c | fs.c | 2026-12-22 | Save commit comments and functions, l.579-800 |
| S110 | https://git.eden-emu.dev/eden-emu/eden/releases | Eden releases (Forgejo API) | 2026-12-22 | v0.2.1 body and assets; tags list; v0.1.0 body (LA mention) |
| S111 | https://git.eden-emu.dev/eden-emu/eden/src/tag/v0.2.1/docs/user | Eden user handbook (v0.2.1) | 2026-12-22 | Basics.md, QuickStart.md "Steamdeck", Storage.md, ImportingSaves.md, InstallingUpdatesDLC.md, Settings.md |
| S112 | https://git.eden-emu.dev/eden-emu/eden/src/tag/v0.2.1/src/qt_common/config/uisettings.cpp (and uisettings.h) | Eden UI settings source | 2026-12-22 | `default_hotkeys` table; `pause_when_in_background`, `confirm_before_stopping` |
| S113 | https://wccftech.com/yuzu-october-update-lets-you-play-the-legend-of-zelda-links-awakening-at-locked-60-fps-on-pc/ | Yuzu October update: LA at locked 60 FPS on PC | 2026-12-22 | Search-result summary only (2019, yuzu, PC) |
| S114 | https://github.com/github/dmca/blob/master/2026/02/2026-02-12-nintendo.md | GitHub API 451 response for eden-emulator/Releases | 2026-12-22 | Block reason and date only |
| S115 | https://tech-insider.org/ryubing-emulator-pokemon-switch-setup-2026/ | Ryubing setup 2026 | 2026-12-22 | Search-result summary only |
| S116 | https://retrodeck.readthedocs.io/en/latest/blog/2026/02/19/february-2026---extra-switch-emulation-support---will-be-removed/ | RetroDECK: Switch emulation support will be removed | 2026-12-22 | Search-result summary only |
| S117 | https://awesome.ecosyste.ms/projects/github.com%2Fpkgforge-dev%2Fcitron-appimage | pkgforge-dev citron AppImage | 2026-12-22 | Search-result summary only |
| S118 | https://twinfinite.net/guides/zelda-links-awakening-how-to-save/ ; https://www.gamepur.com/guides/legend-zelda-links-awakening-switch-save-game | LA how-to-save guides | 2026-12-22 | Search-engine summaries only (pages blocked) |
| S120 | https://zeldawiki.wiki/wiki/Game_Over | Zelda Wiki, Game Over | 2026-12-22 | Link's Awakening section (built-in browser; plain fetch 403) |
| S123 | https://zelda.nintendo.com/links-awakening/gameplay/ | Nintendo, Link's Awakening gameplay page | 2026-12-22 | "Seize Control" numbered legend (button icons are CSS classes btn a/b/x/y/l/r/plus/minus), "Always Equipped" and "Equip to X or Y" lists |
| S124 | https://www.gamepressure.com/the-legend-of-zelda-links-awakening/controls/zacc3a | gamepressure, LA controls | 2026-12-22 | Control table (icons viewed: A confirm, B sword, L dash, R shield, Minus map, Plus subscreen) |
| S125 | https://www.zeldadungeon.net/wiki/The_Legend_of_Zelda:_Link%27s_Awakening_(Nintendo_Switch) | Zelda Dungeon wiki, LA (Switch) | 2026-12-22 | Changes: dedicated buttons for Sword, Shield, Boots, Power Bracelet |
| S126 | https://zelda.fandom.com/wiki/Spin_Attack ; https://zeldawiki.wiki/wiki/Ocarina | Zelda Wiki (Fandom) Spin Attack; Zelda Wiki Ocarina | 2026-12-22 | Spin attack charge; Ocarina LA section (no control detail; built-in browser) |
| S127 | Game8 LA pages (search-result summaries only) | Game8 via web search | 2026-12-22 | Hold B for spin attack; B to dive |
| S128 | https://zelda.fandom.com/wiki/Diving | Zelda Wiki (Fandom), Diving | 2026-12-22 | LA section: B while swimming dives |
| S129 | https://github.com/peiikai/LASRecomp (main at fe43794) | LAS Recomp input source | 2026-12-22 | `runtime/hle/bindings.c`, `runtime/hle/input.c`, `runtime/input_bind.h`, `runtime/ui/controls_ui.mm`, `runtime/ui/menu.mm`, `runtime/settings.h`/`.c`, `runtime/nvn/texpatch.c` via `gh api` |
| S130 | https://zeldawiki.wiki/wiki/Like_Like | Zelda Wiki, Like Like | 2026-12-22 | LA section (built-in browser; plain fetch 403) |
| S131 | https://www.zeldadungeon.net/wiki/Like_Like | Zelda Dungeon wiki, Like Like | 2026-12-22 | LA section |
| S119 | https://shacknews.com/article/114183/what-is-hero-mode-in-links-awakening-on-nintendo-switch | What is Hero Mode in Link's Awakening | 2026-12-22 | Search-result summary only |
