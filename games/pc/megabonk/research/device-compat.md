# Steam Deck compatibility — Megabonk

Researched 2026-12-30 for 1.0.69 (Steam build 21750826, the current public build). Nothing here has been tested on the owner's Deck.

Labels: **data**, **code**, **2 sources**, **1 source**. "Code" means Cpp2IL class listings and call lists from the Windows depot; the Linux depot was not decoded. Web sources are keyed `[W#]` at the end.

## Recommendation

- Start on the **native Linux build** (Steam's default). If it hangs on starting a run, chests or shrines, force the newest Proton. **With mods, use Proton.** Decide before building up progress (DEV-31).
- Keep the 2025 save safe by turning **Steam Cloud off for Megabonk on the Deck before the first launch** (DEV-30).
- Bind **Quick Reset** in Settings if wanted: it has no controller button by default (DEV-18).

## Rating and runtime

- DEV-01 (data, appinfo [W1]): Deck category 3 (Verified); recommended runtime `native`; native Linux depot 3405341 and Windows depot 3405342. The tested build was 19709338 (2025-08-26, before release), so the rating does not vouch for 1.0.69.
- DEV-02 (2 sources [W1][W2]): the four Deck checks passed: default controls, Deck glyphs, legible text, default configuration performs well.
- DEV-03 (1 source [W3], developer, 2025-09-20): the developer recommends the native build for performance; some users had lag spikes there that Proton fixed.
- DEV-04 (2 sources [W4][W5], 2025-09-24 to 10-02): after an early patch the native build hung for long stretches when entering a stage, opening chests, using shrines or dying. Forcing Proton Experimental stopped it. No patch note naming a fix was found [W8]; whether 1.0.69 still does it is unconfirmed.
- DEV-05 (1 source [W6]): one player reported "compatibility tool failed" launching the native build (2025-10-02); Proton worked.
- DEV-06 (1 source each): Proton was reported as much slower on the Deck (about 45 fps against 90 native [W4]; "much worse" [W5]). Not measured on the current build.
- DEV-07 (1 source [W7]): ProtonDB summary is Platinum, 172 reports. Individual reports were not read.

## Frame rate and settings

- DEV-08 (2 sources [W9][W10]): ordinary play holds 60 fps or more; reports of 90 on OLED.
- DEV-09 (2 sources [W2][W3]): frames drop in the final swarm and large late waves. No measured late-run Deck benchmark was found. **Budget:** cap at 60, or 40 for long endless runs.
- DEV-10 (data [W8], developer): late-game performance was improved on 2025-09-28, 10-08 and 12-14. Older reports overstate the problem.
- DEV-11 (data [W8] 2025-10-19; code `CFVisualsSettings`): **Visuals > Particles Opacity** (`particle_opacity`), with **Particles Auto Opacity** on by default. The developer says 0 gives the best late-run frame rate. This is the first setting to change.
- DEV-12 (code `CFVisualsSettings`, strings `SettingsVisuals`): other Visuals options: Damage Numbers, Damage Flash, Low HP Effects, XP & Gold increase text, Enemy Attack Indicator Color.
- DEV-13 (code `CFVideoSettings`, strings `SettingsVideo`): Video options: FPS Limit, VSync, Grass Quality, Shadow Quality, Shadow Resolution, Soft Particles, Anti Aliasing, Bloom, Motion Blur, Ambient Occlusion, Camera Distance, FOV. Lower shadows, grass, ambient occlusion and bloom if needed (Budget: individual cost unmeasured). Constructor defaults include VSync on, FPS Limit 144, FOV 85.
- DEV-14 (data, strings `SettingsGame`, `DynamicWindows.CHESTSKIPWARNING`): **Skip Chest Animation** exists, but the game warns that items cannot be banished while it is on. Do not recommend it as a performance setting.
- DEV-15 (2 sources [W1][W2]): the Windows build also offers a DX12 launch option "only if the game crashes". Keep DX11 under Proton.

## Controls

- DEV-16 (data, `InputManager` default joystick maps; element names assume Rewired's gamepad template): left stick move, right stick camera, A jump, RB jump, B slide, LB slide, X interact, LT aim, RT map overlay. Menus: stick or D-pad, A confirm, B back, LB/LT and RB/RT change tabs, Start = `UIAbort` (pause/back). Confirm the letters on device.
- DEV-17 (data): **nothing in the game uses R4.** The default maps have no back-button element, and Steam's plain gamepad layout sends none. The guide plugin keeps R4. One site suggests binding L4/R4 to Tab [W10]; do not use R4 for that.
- DEV-18 (data + code): the `QuickReset` action is bound to keyboard R only; the controller maps have no entry. It can be bound in **Settings > Controls > Quick Reset** (`CFControlSettings.controller_quick_reset`).
- DEV-19 (code `CFGameSettings`, `ResetRunUi.Update`): Quick Reset is on by default, is **held** (`quick_reset_time` default 1.0 s) and restarts the run. A separate **Super Quick Resets** option is off by default; its effect was not read. The pause menu also has Restart and Exit (strings `Game_PauseUi`).
- DEV-20 (1 source [W3]): upgrade stat descriptions could not be hovered with a controller on the level-up screen (2025-09).

## Pause, focus and suspend

- DEV-21 (code `PauseUi.Pause/OnEnable`): the pause menu stops game time (`MyTime.Pause`). `CanPause` is false while a chest or level-up window is open.
- DEV-22 (code `PauseHandler`): the game opens pause when the Steam overlay opens and when a controller disconnects (`pause_on_controller_disconnect`).
- DEV-23 (code `AlwaysUi.OnApplicationFocus/Pause`, both empty; data `ignoreInputWhenAppNotInFocus: true`): no auto-pause on focus loss was found, and controller input is ignored while unfocused. In Desktop Mode, **press Start before showing the guide**. Gaming Mode's plugin freezes the game, so nothing advances there.
- DEV-24: freeze and resume with R4, and sleep and wake, are unconfirmed for this game: no report found for either build. `verify` in 00-setup; pause first, and restart the game if it returns silent or stuck.
- DEV-25 (code `SaveManager::OnApplicationQuit`; data [W8] 2025-10-08): settings, stats and progression are written on a normal quit; the developer "hopefully" fixed save corruption from Alt-F4 or crashes. Quit from the menu, never Exit Game mid-run.

## Saves and Steam Cloud

- DEV-26 (code `SaveManager` path methods): base is Unity `persistentDataPath` + `Saves`. `CloudDir/<SteamID64>/` holds `progression.json`, `stats.json`, `controller_config.json` (each save writes a `.bak`); `LocalDir/` holds `config.json` (settings).
- DEV-27 (data [W1] + the PC install):
  - Windows: `%USERPROFILE%\AppData\LocalLow\Ved\Megabonk\Saves`
  - Linux native: `~/.config/unity3d/Ved/Megabonk/Saves`
  - Proton: `<Steam library>/steamapps/compatdata/3405340/pfx/drive_c/users/steamuser/AppData/LocalLow/Ved/Megabonk/Saves`
- DEV-28 (data [W1]; `remotecache.vdf`): Auto-Cloud syncs `CloudDir/**/*.json` only, with a Linux root override, so native and Proton share one cloud copy. Settings stay per device. The old cloud copy dates from 2025, and some achievements are already earned on the account.
- DEV-29 (code `Settings::TryResetSaveFile/ResetSaveFile`): **there is no in-game progression reset and no profile choice.** The reset button only rebuilds settings (its prompt says "settings"). `SaveManager.ResetAll` has no direct caller.
- DEV-30 (code + data; procedure not tested): **fresh start that leaves the old save untouched.**
  1. On the PC, with the game closed, copy `Saves\CloudDir\<SteamID>` to a folder **outside** `Saves` (backup).
  2. On the Deck, before the first launch, open Megabonk > Properties > General and turn off **Keep game saves in the Steam Cloud**.
  3. Check that the Linux `CloudDir` (or the Proton one) holds no old `progression.json` or `stats.json`. If it does, move them out.
  4. Launch: the game creates new files when none exist (`SaveManager::Load`). The PC and cloud copies stay as they were.
  5. Back up the Deck's `CloudDir` folder by hand from time to time, because cloud backup is now off.
  - Do not turn cloud back on casually: Steam would raise a conflict, and choosing the cloud copy replaces the new progress (2 sources [W11][W12]). One forum report says the toggle is per device [W13]; unconfirmed, so check the PC's setting is unchanged.
  - Alternative that keeps cloud backup: after the backup, move `progression.json` and `stats.json` out, launch once and let the new files upload. This **replaces** the cloud copy, and community reports say old progress can come back unless cloud is off first [W12].
- DEV-31 (follows from DEV-27/28): with cloud off, switching native to Proton does not carry the save. Copy `CloudDir` and `LocalDir` between the two paths by hand.
- DEV-32 (code `Settings::SyncAchievements`; data [W8] 2026-01-25): **Settings > Other > Use Steam Achievements to recover lost progress** would copy the 2025 unlocks into the fresh save. Never press it. It is the only call site found; no automatic sync was seen.
- DEV-33 (follows from DEV-28; Steam behaviour): achievements already earned will not pop again, so the guide's manual ticks and the in-game quest list are the record of progress. Whether Steam's stored stats affect the new save is unconfirmed (`MyStats.SynToSteamStats` is called by the recovery button).

## Mod loaders (IL2CPP)

- DEV-34 (2 sources [W14][W15]): **Proton:** BepInEx 6 IL2CPP win-x64 (bleeding edge) runs, with launch option `WINEDLLOVERRIDES="winhttp=n,b" %command%` (override form also in the BepInEx docs [W16]). The test in [W14] was Proton 9.0 on a Linux PC, not a Deck.
- DEV-35 (1 source [W14], 2026-09-05): **Native:** BepInEx 6.0.0-be.752 linux-x64 initialised and then segfaulted on the native depot. A newer be.794 linux-x64 IL2CPP build exists (2026-12-18 [W17]); untested with Megabonk.
- DEV-36 (1 source [W18]): MelonLoader documents both routes: native with `LD_LIBRARY_PATH` and `LD_PRELOAD="MelonLoader.Bootstrap.so:$LD_PRELOAD"` plus .NET 6 runtime; Proton with `WINEDLLOVERRIDES="version=n,b"` plus the Windows .NET 6 desktop runtime through protontricks. No Megabonk-on-Deck report for either.
- DEV-37 (2 sources [W14][W15]): treat mods as **Proton only**. Do not run both loaders together.

## Open

- Does the native build still hang on 1.0.69? Test: one run with chests, shrines and a death.
- Late-run frame rate on LCD and OLED, and the gain from each setting.
- R4 freeze/resume, sleep/wake, audio after resume (native and Proton).
- Unity "run in background" setting not read; Desktop Mode behaviour on focus loss unconfirmed.
- Button letters and Start = pause, and whether the Deck's Steam layout for this game is the plain gamepad one.
- Fresh-start procedure and per-device cloud toggle untested.
- Native depot version string equals 1.0.69: not checked on device.
- Blocked: PCGamingWiki (403). Valve's Steam Cloud help page returned no article text.

## Sources

- [W1] Steam appinfo via https://api.steamcmd.net/v1/info/3405340 (2026-12-30) and Valve's Deck report https://store.steampowered.com/saleaction/ajaxgetdeckappcompatibilityreport?nAppID=3405340
- [W2] GameBrief, 2026-12-02: https://www.gamebrief.net/blog/megabonk-steam-deck-settings
- [W3] Steam thread with developer replies, 2025-09: https://steamcommunity.com/app/3405340/discussions/0/600789889375896509/
- [W4] komali 2, 2025-10-02: https://steamcommunity.com/app/3405340/discussions/0/600791249529672130/ and https://steamcommunity.com/app/3405340/discussions/0/600790905291760798/
- [W5] 2025-09-24/25: https://steamcommunity.com/app/3405340/discussions/0/600790523214631400/
- [W6] https://steamcommunity.com/app/3405340/discussions/0/600791249529701116/
- [W7] https://www.protondb.com/api/v1/reports/summaries/3405340.json
- [W8] Official announcements (Ved), 2025-09 to 2026-02: https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3405340&feeds=steam_community_announcements
- [W9] Steam Deck HQ, 2025-12-15: https://steamdeckhq.com/news/megabonk-gets-late-halloween-update/ ; DTG, 2025-10-08 (upd. 2026-01): https://www.dtgre.com/2025/10/megabonk-steam-deck-performance-guide.html
- [W10] megabonk.org settings guide, 2026-12-08, v1.0.69: https://megabonk.org/guides/best-settings/
- [W11] https://gameforge.blog/steam-cloud-saves-overwrite-local-saves (generic)
- [W12] Reset threads: https://steamcommunity.com/app/3405340/discussions/0/805720165777043125/ and search extracts of https://steamcommunity.com/app/3405340/discussions/0/600791249529889784/
- [W13] https://steamcommunity.com/app/1675200/discussions/0/3410928883769041069/ (search extract)
- [W14] PapistProtocol and Fcornaire, 2026-09-05/07: https://github.com/Fcornaire/megabonk-together/issues/97
- [W15] https://github.com/pythoninthegrass/megabonk_mods/blob/main/docs/modding-setup.md (undated)
- [W16] https://docs.bepinex.dev/master/articles/advanced/steam_interop.html
- [W17] https://builds.bepinex.dev/projects/bepinex_be
- [W18] LavaGang MelonWiki: https://github.com/LavaGang/MelonWiki/blob/master/docs/gettingstarted.md
