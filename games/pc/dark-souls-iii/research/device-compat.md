# Device compatibility: Dark Souls III (app 374320), Steam Deck

Researched 2026-12-31. Nothing is tested on the owner's Deck, so each setup step stays `verify` until it is. Claims: DATA (owner's PC files), WEB, INFERRED.

## Recommendation

- Install from Steam on the Deck, unmodded, default Proton, no launch options. It is Deck Verified. Keep 60 Hz and the in-game 60 fps.
- Lower graphics (start Medium, 1280x800) if frames drop; or cap 40/45 in SteamOS.
- Black bars stay unless the owner picks the screen-fill mod (mods.md).

## 1. Ratings

| Source | Result |
|---|---|
| Valve, https://store.steampowered.com/saleaction/ajaxgetdeckappcompatibilityreport?nAppID=374320 | **Verified**: default controller config works, glyphs match the Deck, text legible, default config performs well. Not supported: external controller as primary player. SteamOS: "playable" tier, startup works |
| ProtonDB summary, https://www.protondb.com/api/v1/reports/summaries/374320.json | **Platinum**, 738 reports, strong confidence |
| ProtonDB Deck filter, https://www.protondb.com/app/374320?device=steamDeck | 26 reports, newest about 6 months old; most say works out of the box |
| Store categories (appdetails API) | Full controller support; **Steam Cloud not listed**; achievements yes |

## 2. Proton

| Report (age at 2026-12-31) | Proton |
|---|---|
| Deck, ~6-9 months | default, no tinkering |
| Deck, ~10 months | switched to 9.0-4 (reason not given; black-bar tinkering) |
| Deck, ~1 year | Experimental (bleeding-edge) to get online working; irrelevant offline |
| Deck, ~3 years | GE-Proton9-7 (performance tweak, TDP 10 W, 45 fps) |

Start with Steam's default. Try 9.0-4 only if it fails (WEB, ProtonDB).

## 3. Graphics and frame rate

- Cap is 60 fps; in-game choice is 30 or 60 only (WEB, https://steamfps.com/guides/best-dark-souls-iii-settings-steam-deck; page is mostly unmeasured advice).
- Deck reports conflict:

| Setting reported | Result |
|---|---|
| Low, 1280x800 | 50-60 fps (~10 months) |
| Medium | stable 60 (~9 months) |
| Medium, reduced resolution + FSR, 50 cap | smooth, small dips (~4 years) |
| High, 1280x800, 45 fps, TDP 10 W | best experience (~3 years) |
| High, 40 fps | locked, almost no dips (~4 years) |
| Max-ish default (auto) | ~30 fps on High, ~60 on Low (WEB, Windows Central via a search summary; page not read) |

- A full low-settings list (45 fps target): Texture Low, AA On, SSAO/DoF/Motion blur Off, Shadow Low, Lighting/Effects/Shader Medium, Reflection/Water Low (WEB, ProtonDB, ~5 years).
- Older 30 fps method: MangoHud launch option (https://steamcommunity.com/sharedfiles/filedetails/?id=3033813503, 2023, updated Dec 2024; page flagged as removed by Steam, a recent MangoHud update broke it for the author). Use the SteamOS limiter instead (INFERRED).
- Whether caps under 60 change game speed or i-frames: not found. Deck players use 40-50 without reporting it.
- Settings file (DATA): `%APPDATA%\DarkSoulsIII\GraphicsConfig.xml`.

## 4. 1280x800 and black bars

- Game is 16:9. 16:10 resolutions can be selected but the picture stays letterboxed (WEB, ProtonDB Deck ~3 years; Deck forum 2022, https://steamcommunity.com/app/1675200/discussions/0/3478490487797369429/).
- Removing bars needs a mod or an exe edit (mods.md). UI-only fixes do not remove them.

## 5. Controls and text

- Default Steam layout works; Deck glyphs match (Valve).
- One report: the right stick touch sensor enabled gyro by default; several players disable gyro. Check it (WEB, ProtonDB).
- Jump is L3 (running with the stick then clicking it causes mistakes; one player maps L4/R4 to L3/R3). Do not use R4: reserved for the guide (INFERRED).
- An old report said the official layout lacked stick clicks, breaking lock-on (~5 years). Check R3 locks on.
- External pads: the game uses only the first controller in Steam's order (WEB, ProtonDB; Valve).
- Character name entry: if no keyboard appears, Steam+X (WEB, FromSoftware Deck threads). A 2023 SteamOS update broke DS3 name entry and class selection, fixed by the next OS update (https://steamcommunity.com/app/374320/discussions/0/3810660128569963948/).
- Changing Steam Input templates: one poster warned it wiped their save (https://steamcommunity.com/app/374320/discussions/0/3371531430936260269/). Single report; back up first.
- Text: Valve says legible. No current Deck complaint found; no text-size option or mod found.

## 6. Sleep, offline, achievements, app switching

| Topic | Finding |
|---|---|
| Sleep/wake | One DS3 Deck report: audio crackling after wake, fixed by relaunch (ProtonDB ~4 years). General SteamOS bugs: no controller input after wake (https://github.com/ValveSoftware/SteamOS/issues/1895, /1424, "Use as Wake Movie" linked). Advice: quit to title before sleeping (INFERRED) |
| Offline start | Unmodded game plays offline. Set the game's network launch setting to Play Offline (WEB, Cinders wiki uses it) or start with Wi-Fi off. Whether the Deck needs one online launch first (licence/first-run installs): not found; launch once online (INFERRED) |
| Servers | DS2/DS3 servers were taken down 30 Oct 2026 for security. Later coverage conflicts on restoration (one report: 11 Nov 2026). Irrelevant offline |
| Achievements offline | Game-offline with Steam online: unlock. Steam in Offline Mode: reports conflict (some never pop, others sync or show no pop-up) (WEB, https://steamcommunity.com/app/374320/discussions/0/357284131787952131/, undated). No Deck DS3 test found. Guide should not depend on pop-ups |
| Guide switching | R4 freeze untested with this game. No pause (INFERRED, series): switch at a safe spot, never mid-fight |
| Saves | Deck (INFERRED): `.../steamapps/compatdata/374320/pfx/drive_c/users/steamuser/AppData/Roaming/DarkSoulsIII/<id>/DS30000.sl2`. No Steam Cloud: deleting the game's compatdata loses the only copy |
| Crashes | No current vanilla Deck crash pattern found. One report: a single crash in five playthroughs, during a bonfire warp. Proton 8 launch failures in 2023 are old (https://github.com/ValveSoftware/Proton/issues/6309) |

## 7. Starting the unmodded game

**Deck:** install fresh from Steam. Do not copy the PC folder, use local network transfer from it, or move its library (INFERRED: transfer can carry added files). Do not copy the PC save.

**Owner's PC (DATA, read only, `D:\SteamLibrary\steamapps\common\DARK SOULS III\Game`)**
- Mod files: `dinput8.dll` (Mod Engine), `modengine.ini`, `HoodiePatcher.dll`, `HoodiePatcher.ini`, `The Convergence\`, `version.io` (2.21), `modenginecrash.log`.
- `modengine.ini`: `modOverrideDirectory="\The Convergence"`, `blockNetworkAccess=1`, `loadLooseParams=1`, **`useAlternateSaveFile=0`**, chain loads `\HoodiePatcher.dll`.
- So the only save, `%APPDATA%\DarkSoulsIII\<id>\DS30000.sl2` (last written 12 Apr 2024), was written with Convergence. Do not load it unmodded, especially online (ban and corrupt-data risk).
- The exe reports FileVersion **1.15.0.0** (also in the crash log), while the current patch is 1.15.2 / Regulation 1.35 (12 Jan 2023, https://www.bandainamcoent.com/news/dark-souls-3-patch-v1152). Either the exe was swapped for the old one or its version resource is not updated: unresolved.
- To play vanilla: move the `<id>` save folder elsewhere (keeps the Convergence save), rename `dinput8.dll` (e.g. `dinput8.dll.off`), then Steam > Verify integrity to restore a swapped exe (it does not delete added files). For a clean copy: also move out the other mod files, or uninstall, delete the leftover folder, reinstall. Cinders' wiki uses the same disable-dinput8 then verify method.
- Check: no `dinput8.dll` in `Game`; main menu shows the App Ver. 1.15.2.

## 8. Mods under Proton (all offline; all unverified on the owner's Deck)

| Setup | How reported | Source |
|---|---|---|
| Mod Engine 1 (`dinput8.dll`; The Convergence) | Files in `Game`; launch option `WINEDLLOVERRIDES="dinput8=n,b" %command%` (also written `dinput8.dll=n,b`) | Any Aspect Ratio README (same DLL); https://medium.com/how-tos/how-to-mod-dark-souls-3-on-steam-deck-25bbd5918621 (Cinders, ~4 years old). No Convergence-specific Deck report found |
| Mod Engine 3 (me3) | Linux installer, run from Desktop Mode; profile `.me3` with `game = "ds3"`, `start_online = false`; launch `me3 launch -p <profile>` | https://github.com/garyttierney/me3/releases (v0.14.0, 22 Dec 2026, installer `.../releases/download/v0.14.0/installer.sh`); https://jeefy.dev/post/2025-12-18-ds3-mods-flatpak/ (Convergence + Seamless Co-op, desktop Linux Flatpak) |
| me3 as a Steam shortcut | Non-Steam game = `/home/deck/.local/bin/me3`, launch options `launch -p "<profile path>"`, no compatibility tool; Gaming Mode untested by that author | Sekiro community guide, https://github.com/Tihvert/sekiro-coop/blob/main/docs/LINUX.md (seen in a search summary only) |
| Cinders, 1.15.2 setup (ModEngine2 launcher) | Add `launchmod_darksouls3.bat` as non-Steam game, Proton 7.0+; in `config_darksouls3.toml` set `[extension.scylla_hide] enabled = false`; put `steam_appid.txt` containing `374320` in the game folder; launch option `STEAM_COMPAT_LIBRARY_PATHS=$HOME/.local/share/Steam/steamapps/ STEAM_COMPAT_DATA_PATH=$STEAM_COMPAT_LIBRARY_PATHS/compatdata/374320/ %command%` | https://ds3-cinders.wikidot.com/mod-engine-installation-guide (Cinders 2.15) |
| Cinders, 1.15.0 setup | Mod Engine 1 files plus the old exe; first create a vanilla save; game language English | same page |

Notes
- Convergence on current exe: a July 2025 thread had crashes through me3 ("built for 1.15"); fixes varied (delete a stray `dinput8.dll` from the mod folder; use ModEngine2) (https://steamcommunity.com/app/374320/discussions/0/591810592556451111/, Windows).
- Long install path can leave the character unable to move; a shorter Steam library path fixed it (jeefy.dev).
- Archthrones guides recommend Proton 7.0-6 for the 1.15 exe (unofficial site, search summary only; other mod).
- Mod saves: keep separate from vanilla and never go online with them.

## 9. Planned `00-setup` steps

1. Install from Steam on the Deck; no launch options.
2. 60 Hz; launch once online, then set Play Offline.
3. Gyro off; check L3 jump and R3 lock-on; Steam+X for the name.
4. Graphics Medium at 1280x800; adjust.
5. Quit to title before sleep; back up the save folder after the first session.
6. Guide switching per guide-authoring wording (R4 freeze untested).

## Open / blocked

- Untested or not found: suspend/resume on current SteamOS, R4 freeze, OLED figures, current Deck performance measurements, any Convergence 2.2.1 Deck report, whether caps below 60 affect timing, Deck achievement behaviour in Steam Offline Mode, first-launch-offline, the exe version conflict.
- WebFetch 403: nexusmods.com, pcgamingwiki.com, me3.help (not worked around). ProtonDB Deck reports read in the built-in browser (JavaScript page).
