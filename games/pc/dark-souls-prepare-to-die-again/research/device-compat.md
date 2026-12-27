# Device compatibility: Prepare to Die Again 9.4 + 9.4.2 on PTDE, Steam Deck

Researched 2026-12-26 (access date for every URL unless a source date is given). Nothing is tested on the owner's Deck: every setup step stays `verify`. Base-game facts: `../../dark-souls-prepare-to-die-edition/research/device-compat.md`. Unpacker on Deck: `../../dark-souls-daughters-of-ash/research/device-compat.md`. Not repeated.

## Summary

- No report found of PTDA on a Deck, Linux or Proton (web search; Nexus 1372 description, bugs page 1, posts page 1 of 59).
- Recommended (inference, untested): build the modded copy on the Windows PC in a second folder, copy it to the Deck, add it as a non-Steam game. Vanilla stays untouched and the save should be separate.
- Main risks: the bundled `d3d9.dll` wrapper under Proton, and a non-Steam copy starting Steamworks.

## Files (DATA, archive listings, 7-Zip list only)

- Main archive: `Prepare to die again_v9\DATA\` with `d3d9.dll`, `DS_Overhaul.dll`, `d3d9_Mod.ini`, `chr`, `event`, `map`, `menu`, `movWW\frpg_title.wmv`, `msg` (ENGLISH, GERMAN), `param`, `script`, `sfx`, `sound`.
- Hotfix: `Update_9_4_2\DATA\` with 7 event files, 2 map files, `GameParam.parambnd`.
- No exe, `dinput8.dll`, DSfix file or `font` folder. No exe patcher.

## Install

Author's steps (Nexus 1372 description, mod ReadMe): unpack with UDSFM, back up `DATA`, copy the mod's `DATA` contents over it, launch, new character. https://www.nexusmods.com/darksouls/mods/1372?tab=description

Recommended for the Deck (inference):
1. On the PC, copy the whole `Dark Souls Prepare to Die Edition` folder elsewhere (vanilla, not yet unpacked).
2. Add DSfix first if wanted (unpacker README: DLL mods before unpacking). https://github.com/HotPocketRemix/UnpackDarkSoulsForModding
3. Run `UnpackDarkSoulsForModding.exe` in the copy's `DATA` (10 GB free). It may prompt about a non-standard location.
4. Copy the main `DATA` over it, then the 9.4.2 `DATA`.
5. Copy the finished folder to the Deck (for example `~/Games/PTDA/`), add `DATA/DARKSOULS.exe` as a non-Steam game, force Proton.
6. Put a `steam_appid.txt` containing `211420` in `DATA` if it will not start.
7. Set the game language to English (Nexus bug list and posts: other languages give unnamed items; German files are also shipped).

- Windows-to-Deck copy of an unpacked folder: **no report found**. The unpacker is Windows only; running it on the Deck has single reports (DoA file).
- `steam_appid.txt` for a second copy: forum reports about Windows, seen only as search summaries. https://steamcommunity.com/app/211420/discussions/0/622954302100055783/ . Behaviour for a Deck non-Steam shortcut: **untested**.
- Fallback: a separate copy made and unpacked on the Deck; or swap folders inside the Steam library (keeps the real app ID, but shares the prefix and save).
- Daughters of Ash: give each mod its own copy folder and its own shortcut. Never install one over the other (PTDA author: no other gameplay mod, Nexus sticky, 2020-11-28).

## d3d9.dll under Proton

| Fact | Source |
|---|---|
| `d3d9.dll` is the Overhaul wrapper; `DS_Overhaul.dll` is its plugin; `d3d9Chain=` loads another wrapper | DATA ini; https://www.nexusmods.com/darksouls/mods/1474?tab=docs (version 2019.01.06; PTDA ships older 2018 builds by file date) |
| With DXVK, Proton copies DXVK's `d3d9.dll` into the prefix and sets `d3d9` to native | https://raw.githubusercontent.com/ValveSoftware/Proton/proton_9.0/proton |

- So the wrapper beside the exe should load without an override, then load the system `d3d9.dll`, which is DXVK (inference, untested).
- Set it anyway: `WINEDLLOVERRIDES="d3d9=n,b" %command%`; with DSfix `WINEDLLOVERRIDES="dinput8=n,b;d3d9=n,b" %command%`.
- With `PROTON_USE_WINED3D=1` Proton does not set the native override, so `d3d9=n,b` is required.
- Check it loaded: set `EnableOverlay=1` once in `d3d9_Mod.ini` (clock and FPS should show), then set it back.
- **Reported on Linux** (one ProtonDB user, about 4 years old, search summary only): `WINEDLLOVERRIDES="dinput8,d3d9,DS_Overhaul=n,b"`. https://www.protondb.com/app/211420
- No Deck or Wine report specific to this wrapper was found. If it fails: the game is probably playable with `d3d9.dll` removed, but that drops the wrapper's fixes and is untested.
- **Windows only** (Nexus 1474 posts): fog and bloom glitches with DSfix, one fixed by DSfix SMAA to FXAA (2023-11-18); another user reports compatibility, best at 30 fps and 720p (2024-02-03). https://www.nexusmods.com/darksouls/mods/1474?tab=posts . With `aaQuality 0` (base file) the SMAA/FXAA choice should not matter.

## Saves

- The shipped ini has `LegacyMode=1` and `CustomSaveFile=` empty (DATA).
- Overhaul PtDE source (later than the shipped DLL): empty means the game's own `DRAKS0005.sl2`; legacy mode applies fixes without gameplay changes. https://github.com/metal-crow/Dark-Souls-1-Overhaul/tree/PtDE
- So **installed over the Steam copy, PTDA shares the vanilla save and its Steam Cloud sync.** Back it up first.
- Separate by, in order of preference:
  1. Non-Steam shortcut: its own Proton prefix, so its own `Documents/NBGI/DarkSouls` (inference from how Proton works). Not Steam Cloud synced; back up by hand.
  2. `CustomSaveFile=` with a full path, e.g. `C:\users\steamuser\Documents\NBGI\DarkSouls\PTDA.sl2`. The source warns that a missing file lists no characters; whether the game then creates it is **untested**.
- The wrapper adds extra save files (`DRAKS0005.sl2_01` and up) when slots are full (same source).

## Known problems of 9.4.2

Nexus bug page 1 (https://www.nexusmods.com/darksouls/mods/1372?tab=bugs), no Linux or Deck reports, edition of play not stated:

| Problem | Workaround |
|---|---|
| Summoning Solaire near the Gargoyles crashes (one report, 2023, unanswered) | Do not summon him there |
| Starting gift differs from its name (9.4) | None posted |
| Some starting weapons exceed starting stats | Level up or use another weapon |
| Items shown as `?GoodsName?` | Game language English |
| Title changes but no new content (needs more info) | Check unpack and copy |

Fixed in 9.4.2 (changelog): Kirk NG+ invasion, Manus already dead, DLC bonfire appearing wrongly. So apply the hotfix.

- **Linux, base game, not PTDA:** one 2026 ProtonDB report needed `PROTON_USE_WINED3D=1`, GE-Proton and deleting the cutscene folder to start. PTDA replaces a title video, so test the title screen. https://www.protondb.com/app/211420
- Online: PTDA uses its own version number (description). Online is gone anyway.

## Open

Wrapper under Proton; non-Steam copy and Steamworks; Windows-to-Deck copy; separate save; Solaire crash; R4 freeze and sleep with the wrapper.
