# Palworld on Steam Deck (1.1.1)

Checked 2026-12-31. Nothing here has been tested on the owner's Deck: treat all of it as "verify".

## Rating and runtime
- **Valve: Deck Verified** (Steam `ajaxgetdeckappcompatibilityreport`, category 3: controls, Deck glyphs, legible text, default performance all pass). The report is undated and may predate 1.1.
- **ProtonDB** (https://www.protondb.com/app/1623730, read 2026-12-31): Platinum, 598 reports; 48 tagged Steam Deck, many older than 1.0.
- Proton: recent reports work on Proton 10.0-3, Experimental and GE-Proton 11. Start with Steam's default.
- D3D11 by default, `-dx12` optional (PCGamingWiki).

## Performance
- Plan for **30 FPS capped**, Low preset (reported to look better than the default Very Low). Expect dips and fan noise at large bases.
- Deck reports (ages relative to 2026-12-31): 4 months, "not recommended, poor with lag spikes"; 5 months, stable 30 at defaults; 5 months, Low + 30 cap holds across the world; 5 months, heavy stutter every few seconds (with frame-gen tools, 10 W limit).
- Web-guide settings (search summary only): Low/Medium, view distance Low, VSync off, motion blur off, cap 30 (40 on OLED in light play). 1.1 added FSR and FSR frame generation (official notes): untested on Deck.
- Leave HDR off: corrupted UI (PCGamingWiki).
- Older reports: slowdown after 1 to 2 hours, fixed by restarting the game.
- One report (3 months, desktop Arch): autosave stutter fixed by turning Steam Cloud off. Keep a backup plan if trying that.

## Saves
- Deck path: `<SteamLibrary>/steamapps/compatdata/1623730/pfx/drive_c/users/steamuser/AppData/Local/Pal/Saved/SaveGames/<steam id>/<world id>/` (PCGamingWiki gives the compatdata root; the rest mirrors Windows).
- Files: `Level.sav`, `LevelMeta.sav`, `LocalData.sav`, `WorldOption.sav`, `Players/`, `backup/`. Settings: `.../Pal/Saved/Config/Windows/`.
- Steam Cloud supported (PCGamingWiki; `steam_autocloud.vdf` present on the PC).
- No manual save; autosave plus a save on returning to title. Interval is a world setting, reported default 1 minute, range 1 to 30 (search summary only; read the in-game value).
- The game keeps rolling backups (`backup/local/<timestamp>/`, seen on the PC); restore from world select, which overwrites the current world.
- A modded world needs the same content mods on every machine that loads it (official mod warning).

## Pause, focus, sleep, R4
- **Solo pause: unconfirmed.** Older pre-1.0 sources (Prima, Dot Esports) and Nexus pause mods say menus do not pause. One weak site says solo offline menus do (search summary only). Until tested, assume the world keeps running: be somewhere safe before bringing up the guide.
- The Gaming Mode R4 plugin freezes the process, which would stand in for a pause. Freeze/resume and online-session behaviour are untested.
- **Desktop Mode focus loss:** no reports found. Check the in-game option for muting on focus loss.
- **Sleep/resume:** no Palworld reports for the 1.0 era. Test once from a safe spot, after an autosave.
- **R4:** check the controller layout leaves it unbound. Community layouts may use back buttons (one report put jump and sprint on grips).

## Controller
Full controller support with Deck glyphs (Valve). 1.0.4 and 1.1 fixed Xbox icons showing for PS5 pads, controller text entry and several cursor problems.

## Workshop mods (UE4SS, PalSchema) under Proton
Owner's PC setup (read from the install): 12 Workshop items, enabled by the game's own mod loader (`Mods/PalModSettings.ini`, `bGlobalEnableMod=True`). UE4SS 4.0.0 (item 3625223587) deploys to `Mods/NativeMods/UE4SS/` with PalSchema 0.6.73 under it; there is no `dwmapi.dll` in `Pal/Binaries/Win64`. `UE4SS.log` in that folder shows whether it started.

Reports conflict; none tests the Workshop loader on a Deck with 1.0 or later:
- ProtonDB, about 2026-12-28, desktop Debian, GE-Proton11-1: for UE4SS mods set launch option `WINEDLLOVERRIDES="dwmapi=n,b" %command%`.
- Steam discussion https://steamcommunity.com/app/1623730/discussions/0/680734801618110165/ (post 2025-11-23, comments January, year not shown; pre-1.0): Workshop UE4SS did not work on Linux; manual UE4SS plus the same override, or symlinks into `Win64`.
- RE-UE4SS GitHub issue 1189 (search summary only): under Wine, `dwmapi.dll` and `UE4SS.dll` may need to share a folder.
- VGTimes 1.0 mod page (search summary only): same override on Deck; remove pre-1.0 UE4SS first.

Suggested test order: back up the world; subscribe and enable in Mod Management on the Deck (it keeps its own `PalModSettings.ini`); launch; check `UE4SS.log` exists and lists the mods; if not, add the override and retry; only then try a manual install. Never run a manual UE4SS alongside the Workshop one. Game updates can break UE4SS mods.

## Blocked
- https://steamdb.info/patchnotes/27405241/ (403 bot check; the page text also told agents to stop requesting the site)
- https://www.trueachievements.com/game/Palworld/achievements (403)
- https://steamcommunity.com/sharedfiles/filedetails/?id=3277054444 (429 to the fetch tool; read normally in the browser)
- https://steampeaks.com/app/1623730/palworld/achievements (host did not resolve)
