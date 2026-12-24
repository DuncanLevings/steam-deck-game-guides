# Mods: Project Restoration (MM3D)

Stage 2, 2026-12-24. Original summary; sources in `source-notes/manifest-device.md` (S100-S149). Claims describe version 1.5.9 unless said. Nothing is verified on a Deck. Evidence: **[DOC]** project site, release notes or source; **[REPORT]** user report; **[DATA]** the owner's image (`data.md`); **[INF]** our inference.

## Version, builds and the owner's copy

- **MOD-001** [DOC] Current release **1.5.9** (2022-01-02); no later release, repository last pushed 2023-01. Two release files: the base patch `mm3d_project_restoration_v1.5.9-0-ge099fcc.7z` (678,240 bytes) and a "+ HD HUD" build `..._plus_hd_hud_v1.5.9-5-g8bb2a7b.7z` (687,172 bytes). The release API publishes no hash. (S102)
- **MOD-002** [DOC] Supports every region except Korea. Folders: `v100` for MM3D 1.0 (not updated), and also for an updated 1.1 (try `v101` if it fails); `v110` for a card with 1.1 preinstalled. (S100, "Setup")
- **MOD-003** [DATA/INF] **The owner's image is supported: use `v100`.** It is USA `CTR-P-AJRE`, remaster version 0 (DATA-001), which is the launch 1.0 build; no update is installed. (S100; `data.md`)
- **MOD-004** [DOC] Azahar checks the BPS source CRC32 against the game's code and refuses to load on a mismatch, so a wrong folder fails visibly rather than half-patching. (S201, `patch.cpp` ApplyBpsPatch; `ncch.cpp` loader)
- **MOD-005** **Do not install the 1.1 update.** [INF] PR does not need it, and the v101/v110 patches rebuild the v1.0-based patched code anyway (S103, `make_release.sh`). [REPORT] Users saw patches ignored or crashes with an update installed in Citra or on console. (S104, issues 107, 166, 272)
- **MOD-006** [DOC] Vanilla with the toggle off is therefore the 1.0 build. Nintendo's 1.1 (2015-02-27) fixed an "ERROR!****" message, a lost sword after Honey and Darling's shop, and unnamed adjustments (S108). A speedrun page adds a European bank softlock and an item/mask bottle dupe (single source, S109). The guide should avoid Honey and Darling's sword glitch in both modes (PR keeps it: S104, issue 164).

## Install on Azahar

- **MOD-010** [DOC] Game closed. In Azahar, right-click the game > Open Mods Location (`load/mods/0004000000125500/`). Copy from the archive's `v100/citra` folder **`code.bps` and `exheader.bin` only**. (S100, "Setup"; S201, `ncch_container.cpp`)
- **MOD-011** [DOC] Don't also copy `code.ips`: Azahar tries `code.ips` before `code.bps` (S201). The archive build script puts both in the folder (S103), and one user got a lockup using the `.ips` (S104, issue 262).
- **MOD-012** [DOC] Confirmation it loaded: a sound effect before the title screen mask; START opens the Bombers' Notebook (once owned) and SELECT opens Items. (S100)
- **MOD-013** [DOC] In the game's Options, set **Circle Pad Pro to Use**, or ZL/ZR do nothing, even as a New 3DS. (S100) Azahar New 3DS mode on.
- **MOD-014** [INF] In-app toggle: move the title folder out of `load/mods` to turn it off. The site says existing saves are compatible (S100). Going back to vanilla with a save made under PR is untested.
- **MOD-015** [DOC] Optional variants: `code_faster_aim.bps` renamed to `code.bps` (1.5x aiming speed); HD HUD build (MOD-060). No per-feature switches exist. (S100; S103; S104, issues 128, 182)

## Compatibility risk

- **MOD-020** [REPORT] **Open risk: PR crashing on Azahar.** Three open or duplicate-closed reports: patch won't boot or locks up (2025-07, issue 262); crash when gameplay starts, "Azahar 1.26.1", possibly 2126.1 [INF] (2026-09, issue 277; maintainer says it is not only that user and has not investigated); crash after the intro through Artic Base on an updated eShop copy (2026-06, issue 272). None names a cause or fix. (S104)
- **MOD-021** [REPORT] Counter-evidence: two single-screen projects built on PR's patch run it in Azahar or a fork of it (S110, S111). PR's site supports Citra, Azahar's ancestor (S100). No report of 1.5.9 working on stock Azahar 2127.x was found.
- **MOD-022** [DOC] Azahar 2127.1.1 does not implement `ControlProcessMemory`, which PR's loader calls; it logs an error and continues, and the loader only stops on a negative result (S201, `svc.cpp`; S103, `loader.c`). [INF] Probably harmless, as Citra was alike; not a confirmed cause.
- **MOD-023** **First on-device check:** new file through the intro to playable Deku Link, then a statue save and reload.

## Changes against vanilla

[DOC] unless said. Sources: S100 (site), S101 (readme), S102 (release notes), S103 (source).

| ID | System | Change | Effect on route or 100% |
|---|---|---|---|
| MOD-030 | Zora swim | Fast swim is the default and costs no magic. D-pad Up/Down or ZL toggles fast/slow; hold ZR for slow; R forces fast (S103 `link.cpp`) | Great Bay travel; no Chateau Romani or magic budgeting for swimming |
| MOD-031 | Deku | Walk acceleration restored (200), fixing water hopping and hop speed (S103) | Water crossings, Deku minigames |
| MOD-032 | Giant | Faster walk and acceleration (S103 `link.cpp` Init) | Twinmold |
| MOD-033 | Goron | N64 roll control added (hold A, release to stop); the 3DS scheme still works | Goron races |
| MOD-034 | Transform | D-pad Left Zora, Up Goron, Down Deku, ZR+Up Fierce Deity; only Zora works in water; not while wearing the Giant's Mask (S103) | Frees item slots |
| MOD-035 | Ocarina | D-pad Right (unless Tatl is prompting) or ZR+A; START/SELECT switch instrument and song list | Songs |
| MOD-036 | Buttons | SELECT Items, START Notebook, ZR+START Gear, ZR+SELECT Map, ZL Pictograph Box/View, ZR+X item I, ZR+Y item II; X/Y or ZR+X/Y assign (S100; S103 `main.cpp`, `input.cpp`) | Little touch needed |
| MOD-037 | Arrows | ZL cycles normal/fire/ice/light while drawn; the choice is kept (S103) | Combat, puzzles |
| MOD-038 | Ice arrows | Work all over Great Bay Temple and several places outside it; sparkle markers removed | Puzzle freedom; don't rely on sparkles in PR text |
| MOD-039 | Inverted Song of Time | Time runs at 1/3 speed (vanilla 3DS 1/2). Exceptions: old lady in North Clock Town, the night alien defence, while Kafei is visible (S103 `time.cpp`) | **Time budgets differ by mode** |
| MOD-040 | Saving | Optional prompt to save after Song of Time (defaults to No), then the Dawn of the First Day card (S103 `state_sot_save.cpp`) | A cycle-reset save exists in PR only |
| MOD-041 | Owl statues | A sword strike activates them | Faster Soaring unlocks |
| MOD-042 | Song replays | Song of Soaring replays once per session; Elegy once, then instant, with shorter statue spawn and no dark effect | Stone Tower |
| MOD-043 | Stone Tower | Blocks move faster than vanilla (slower than in pre-1.5.9 builds), with changed start timing | Stone Tower |
| MOD-044 | Notebook | Popups near instant; Y swaps schedule/events, X sets alarm, SELECT map (S102, 1.5.6) | Same entries |
| MOD-045 | Captain Keeta | Original speed (faster) | **Harder chase** |
| MOD-046 | Platforms | Deku Palace and Woodfall Temple platforms move without being stood on | Timing differs |
| MOD-047 | Other | Leave the Swordsman's School mid-course; Bombers no longer interrupt one cutscene; Sheikah hint stone doesn't glow before the Deku Mask; free camera in more states; console sound setting honoured; fourth heart piece jingle fixed | Minor |

### Bosses

| ID | Boss | Change |
|---|---|---|
| MOD-050 | Odolwa | No giant eye. New attack timing and frequency, second phase at 10 HP or on a timer, HP patched to 20, Deku Nut extra weakness removed, arrow damage set to 0, block/invulnerability bug fixed, Tatl's eye hint replaced with a dance warning (S101; S103 `boss.cpp`, `rst_boss_odolwa.hks`, `message.cpp`) |
| MOD-051 | Goht | No eye and no eye cutscene (S103) |
| MOD-052 | Gyorg | No eye; stun/collision handling changed; several softlocks fixed (S102; S103) |
| MOD-053 | Twinmold | Red always takes 2 cycles; its hit counter no longer resets on burrowing; intro softlock fixed (S101; S102, 1.5.6; S103) |

Boss steps need a vanilla and a Restoration variant for all four. No change to Majora, fishing, the Great Fairies, the bank or minigame prizes appears in the site, release notes or hook list (S100, S102, S103); a source-wide audit was not done.

## Exploits it restores

- **MOD-055** [DOC] PR re-adds Infinite Sword Glitch, Mask Storage (also via the D-pad) and Ocarina Dive (S102, 1.5.6 and 1.5.9). These are glitches: the route never uses them.

## HD HUD build

- **MOD-060** [DOC] Same author. Redraws the HUD for high resolution and puts hearts and D-pad on the top screen. Needs the HD HUD `code.bps`/`exheader.bin`, a `romfs` layout archive, one custom texture, and custom textures enabled. (S105) Optional HD texture pack is not needed. Keep texture preload off (S205). **Owner choice at the gate**; default plan is the base patch.

## Known issues (open, user reports, S104)

| ID | Issue | Guide handling |
|---|---|---|
| MOD-070 | Leaving the swamp fishing hole with the rod after a failed Song of Soaring can crash (271; reporter couldn't repeat it) | Save first; return the rod |
| MOD-071 | After a minigame that changes B, human B may play the ocarina (268) | Watch for it |
| MOD-072 | Softlock talking to the yellow Bomber as Fierce Deity (228) | Don't |
| MOD-073 | Hookshot can't be recoiled from slot I/II (181; reporter says also vanilla) | Minor |
| MOD-074 | Song list flashes if START/SELECT pressed while learning a song (263); Notebook map shortcut sometimes fails (143) | Minor |
| MOD-075 | "START does nothing" on Azahar (267). [INF] START opens only the Notebook, so nothing happens before you have it (S103 `main.cpp`) | Verify |
| MOD-076 | Patch drops after sleep on a real 3DS (265) | Check after Deck sleep |

## Other mods searched (one-screen)

- **MOD-080** GBAtemp "Single Screen Mod" (2026-12-17): built on PR, installs through `load/mods`, everything on the top screen, but **EUR v1.0 only**. Not usable on this USA image. (S110)
- **MOD-081** DekUI and Majora ReMasked: one-screen standalone builds on forked emulators; DekUI needs a Rev 1 dump (USA with 1.1 preinstalled). Not stock Azahar, not the owner's revision. Not recommended. (S111, S112)

## Owner tasks

1. Download the base 1.5.9 archive (MOD-001) from the release page. Not downloaded during research.
2. Install `v100/citra/code.bps` and `exheader.bin` (MOD-010), turn Circle Pad Pro on, run MOD-023.
3. If it crashes, keep the Azahar log and report it before trying anything else.
4. Decide whether you want the HD HUD build (MOD-060).
