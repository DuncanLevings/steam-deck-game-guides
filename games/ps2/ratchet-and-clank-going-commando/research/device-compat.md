# Device compatibility: Going Commando on the Steam Deck

Runtime (intake): **OpenRAC native Linux port**, owner's disc NTSC-U v2.00 (SCUS-97268, OpenRAC `rac2/ntsc2`). PCSX2 is the fallback. Researched 2026-12-22. Everything here is `verified: false` until the owner runs it on the Deck. One web search found no Steam Deck report of Going Commando on OpenRAC (Reddit, YouTube and OpenRAC's Discord not read).

Sources: "tag" means `github.com/OpenRAC/OpenRAC` at `launcher-v1.2.0` (the released launcher); "develop" means the same repo's development branch.

## OpenRAC (primary)

| Topic | Finding | Source |
|---|---|---|
| Release | Launcher 1.2.0 (2026-12-06): Linux x86-64 AppImage, lists SteamOS. Mod interface 1.42. | openrac.dev/install; tag `sdk/include/openrac/openrac_mod.h` |
| Disc | All three Going Commando discs are playable, v2.00 included. The owner's image matches `rac2/ntsc2` (see `state.md`). The programs ship ready built: pick the disc, get the levels ready, Play. | tag `launcher/README.md` |
| Developer tools | The same README says, about Enhanced graphics, that NTSC-U Going Commando has it "with developer tools on, as its Play is". This contradicts "playable" above. If Play is missing on the Deck, turn on Settings → Launcher → developer tools. To confirm on device. | tag `launcher/README.md` |
| Disc image | ISO as on openrac.dev; the launcher source also reads CHD. The owner has a CHD. | openrac.dev/install; `launcher/core/src/chd.rs` |
| Steam shortcut | The game's page has its own **Add to Steam** entry, which starts the launcher with `--play rac2-ntsc2` without showing the launcher window. No controller layout is written. Flatpak Steam is not supported (SteamOS Steam is not Flatpak). Keep the AppImage at a permanent path. Proton off. | tag `launcher/core/src/steam.rs`, `shortcut.rs`, `launcher/src/components/GameShortcuts.svelte` |
| Mods switch | Play loads mods only with the **Mods** switch under Play on (off by default). Check that the Steam entry honours it (for example, the ammo Buy All prompt shows at a vendor). | tag `launcher/README.md`, `launcher/core/src/config.rs` |
| Mod updates | The launcher checks daily and can auto-update small versions. `--update-mods` does it before a shortcut start. | tag `launcher/README.md`, `shortcut.rs` |
| Picture | A first start is borderless. Set picture shape 16:10, render scale and frame rate in the game's Options → Video page or the overlay menu; defaults are draw distance 400% and MSAA 4x (lower on a weak GPU). Start at 100% render scale, 60 FPS, Original graphics. | develop `docs/port/SETTINGS.md` |
| Cutscenes | Start alone skips scenes and flights (the port's "Skip cutscenes", on by default). "Cutscenes in 16:9" is off by default. | tag `port/game/rac2/differences.json`; SETTINGS.md |
| Quit | The port adds an **Exit** row to the game's main menu; closing the window also quits. Save first. | tag `port/game/common/exit_menu.cpp`, `exit_words.h` |

## Steam Deck Pack on Going Commando

The mod (0.3.1) lists Going Commando on all three discs, but **its setup script does not work for this game**.

| Part | Going Commando | Source |
|---|---|---|
| Mod itself (white Deck button prompts, Pause → Options → Steam Deck page, mouse/trackpad camera) | Supported; needs interface 1.9 | `openrac-mod.json`, `src/steam_deck.cpp` in github.com/momo1212221/steam-deck-pack |
| `extras/tools/setup_deck.py` (the `start.sh`, balanced and battery profiles, `.desktop`) | **RAC1 only**: it requires `iso_data/rac1/disc.iso`, checks the manifest's `rac1` list and offers only `--version pal` or `ntsc`. Do not run it for this game. | same repo, `extras/tools/setup_deck.py` |
| Consequence | No `OPENRAC_DECK_PRESET`. Use the launcher's Add to Steam and set display options by hand. | |
| README | Still titled 0.3.0 and describes RAC1 only; no Deck hardware test is claimed for either game. | repo README |
| Reference Steam Input layout | Gyro and right trackpad to mouse; left trackpad as D-pad; L4 = Cross, **R4 = Square**, L5 = Triangle, R5 = R1. It is a reference file, not importable. | README, `extras/profiles/steam-input.json` |

**Possible double camera input.** Since 1.2.0 the port itself turns the camera from mouse movement on Going Commando (built in, always on, "Mouse with a gamepad" on by default) and has its own gyro aiming (off by default). The pack was written to turn the same mouse movement into right-stick input. Whether both act at once is not documented. Plan: in the pack's settings turn "Gyro / trackpad mouse camera" off and let the port's mouse handling do the work; set *Button icons* to *Always gamepad* so mouse movement does not swap the prompts to keys. Then the pack adds only the button prompts and its page. Test on device. Source: tag `docs/port/KEYBOARD_MOUSE.md`; release notes of `launcher-v1.2.0`.

The pack conflicts with the `xbox-icons` and `keyboard-mouse` mods: keep both off.

## Controls and R4

- The default pad mapping is the DualShock 2 layout (develop `docs/port/CONTROLS.md` §3). Going Commando strafes natively; no Lock-strafe.
- **R4 stays empty** in our Steam Input layout (guide toggle). Do not copy the pack's R4 = Square. Square stays on the face button (also the key for ammo Buy All).
- The overlay menu button is `menu_button`, default **Start + Select together**. Never set it to `paddle1`, which is R4 (SETTINGS.md).
- Rumble works natively (`pad_rumble`).

## Saves

- Card folder: `~/.local/share/openrac/memcard/SCUS_972.68/BASCUS-97268RATCHET/` (or under `$XDG_DATA_HOME/openrac`). Same serial folder for v1.01 and v2.00. **4 slots** (`save0.bin` to `save3.bin`). The game also autosaves. Source: tag `launcher/core/src/saves.rs`.
- **The first game's saves matter.** Going Commando reads the first game's card folders (`memcard/SCUS_971.99/BASCUS-97199RATCHET` for the owner's NTSC-U RAC1) read-only, and the Barlow Gadgetron vendor then gives free the RAC1 weapons that save owned (Bomb Glove, Visibomb Gun, Walloper, Tesla Claw, Decoy Glove). This is the console's own behaviour. The route must say what happens with and without that save. Source: develop `docs/port/RAC2_NOTES.md`.
- Remembered by the port, not the save: sound settings and language.

## Lockdown

| Item | Rule |
|---|---|
| Save states | Only exist through the separate Project Save Clank mod (Shift + Numpad keys). **Never install it.** (`docs/port/speedrun/SAVESTATES.md`) |
| Developer shortcuts | `<data home>/openrac/controls/global.ini` is **every game's** controls file, so it covers Going Commando. Empty: `shortcut_pause =`, `shortcut_step_tick =`, `shortcut_slower =`, `shortcut_faster =`, `shortcut_level_select =` (F5 to F8, F1). (`docs/port/CONTROLS.md` §1, §8) |
| Launcher save editor | Edits planet, bolts, health, weapons, weapon in hand, NG++ weapon, armour and **ship tiers** and weapon XP. Off limits, as is restoring a backup to undo an outcome. Backups and export for safety are fine. (tag `launcher/README.md`; NG++ `docs/details.md`) |
| Save import | "Import saves from PCSX2" and "Copy from" another disc are for moving your own progress only. |
| Mods to keep off | Restored Debug Menu, Save Manager and any savestate or practice mod; Travel anywhere and Fast Travel; Item randomizer; Early Bolt Multiplier, Challenge Bolt Streak, Challenge Environment Bolts (change the economy); Challenge Minigame Skip (skips content the 100% needs); Difficulty (not chosen; multiplies with NG++). (openrac.dev/llms-full.txt) |

## Known issues

- `docs/port/KNOWN_ISSUES.md` (develop) has **no Going Commando entry**; both entries are RAC1. The first describes the object pool filling and crashing a scene, a mechanism that NG++'s extra enemies lean on (see `mods.md`).
- `differences.json` (tag) lists guards so the game carries on where a console would (asserts, divide by zero) and game fixes. On v2.00 the Greatest Hits behaviour is already on the disc for the planet platinum bolt count and mining-vehicle reverse; v2.00 also marks Tabora crystals and Grelbin moonstones on the Mapper.
- Going Commando's port is newer than RAC1's and release 1.2.0 notes "many fixes". Save often.
- GitHub issues are disabled on the OpenRAC repos; crash reports go through the launcher's Copy report / Discord.
- Suspend, resume and behaviour under the Game Guides Switcher's pause are **not documented**. The port keeps running in the background when another window has focus (`mute_unfocused` silences it, off by default).

## Soft reset

No soft-reset combo is known. A retry = leave to the title or close and relaunch, then load the last in-game save (mind autosave: it may already have written the new state). Confirm on device where autosave fires.

## PCSX2 (fallback)

- GameIndex `SCUS-97268` ("Ratchet & Clank 2 - Going Commando", NTSC-U): compat 5; `EETimingHack` (SPR errors going in-game); `autoFlush: 2`; `halfPixelOffset: 4` (post bloom); `nativeScaling: 1` (light blooms); `memcardFilters` `SCUS-97268` and `SCUS-97199` (so a RAC1 save on the same card is seen). Source: github.com/PCSX2/pcsx2 `bin/resources/GameIndex.yaml`, master, read 2026-12-22.
- Save-state lockdown for PCSX2 is not researched; do it only if the owner falls back. The four OpenRAC mods do not exist there.

## 00-setup plan

1. OpenRAC launcher AppImage in a permanent folder; set up from the v2.00 disc; get the levels ready.
2. Mods: Steam Deck Pack, Boldan Nanotech at any hour, Ammo at the most. **NG++ not yet** (see `mods.md`). Mods switch on. `xbox-icons`, `keyboard-mouse` and the list above off.
3. Game page → Add to Steam; Proton off; per-game resolution 1280×800. Do not run `setup_deck.py`.
4. Steam Input: gamepad layout, gyro/right trackpad to mouse if wanted, **R4 empty**. Pack setting "mouse camera" off; button icons "Always gamepad".
5. Display: 16:10, 100% render scale, 60 FPS.
6. Lockdown: empty the five developer shortcuts; menu button stays Start + Select; never use the save editor.
7. "Bring this guide up with R4" (`00-setup-app-switching`).
8. Saves and exits: save in game (4 slots), quit with the main menu's Exit, check the slot in the launcher.

## Open (confirm on device)

- Play available without developer tools; the Steam entry loads mods.
- Gyro/trackpad camera: one input or two; pack's Options page present and readable.
- Performance in busy levels; suspend, resume and R4 pause; quit path; where autosave fires.
- Whether the owner's RAC1 save shows the Barlow free weapons.
