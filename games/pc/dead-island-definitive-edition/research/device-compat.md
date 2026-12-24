# Dead Island Definitive Edition: Steam Deck compatibility (Steam 383150)

Researched 2026-12-23. **Everything here is unverified until tested on the owner's Deck.**
All sources were accessed 2026-12-23. ProtonDB ages are relative to that date.
[PDB] = https://www.protondb.com/app/383150 ; [PDB-Deck] = https://www.protondb.com/app/383150?device=steamDeck

## Read first: native Linux build
The game also has a **native Linux build**, so the Deck may launch that unless a Proton tool is forced (Properties > Compatibility). The guide assumes Proton: check which build runs. Many desktop reports say native shows a black screen, crashes on map load or runs worse, and Proton fixes it; others say native works, some with `__GL_IGNORE_GLSL_EXT_REQS=1 %command%`. [PDB, reports 3 months to 2+ years old]

## Ratings
- Valve: **Playable**. Only flag: sometimes shows mouse, keyboard or non-Deck controller icons. Passes: default controller config reaches everything, text legible, default graphics perform well. [PDB, "Show Details"]
- ProtonDB: platinum, 66 reports (API figure supplied with the task); 9 are filed under Steam Deck. [PDB-Deck]

## Proton version
- Deck reports: Proton Experimental (10 months ago); GE-Proton7-35 (about 4 years ago); one "works well out of the box" (4 years ago). Other Deck reports show no version in the list view. [PDB-Deck]
- Desktop Linux (not Deck): Experimental most often; also 9.0, 10.0, Hotfix, GE-Proton10/11. One user needed to leave the default (window problems); one bottom-right-quarter "big pixel" lock-up was fixed by Hotfix. [PDB]
- Suggested test order (inference): Proton Experimental first.

## Performance and battery
- **Deck:** "Stable 60 FPS at Quality preset, but only 2.5 hours of battery life" (about 4 years ago, LCD era by date). [PDB-Deck]
- **Deck:** another report says frame rate is sometimes slightly unstable (about 4 years ago). [PDB-Deck]
- No report found: OLED, a tested frame cap, TDP limit, or per-setting recommendations.
- Desktop only: one Proton 11 user says the main menu is capped at 30 FPS; one saw FPS drops for a few seconds on each Steam achievement pop-up (Proton 9.0-3, 2 years ago). [PDB]
- Desktop Windows, Nvidia only: stutter fixed by VSync plus a frame cap (1 Jul 2024). https://steamcommunity.com/app/383150/discussions/0/4417550491786165547/

## Controller, resolution, text
- **Deck:** set the right resolution and pick the Xbox controller option in the game's settings so the gamepad layout works (about 4 years ago). [PDB-Deck]
- **Deck:** text a bit small (10 months ago); loading-screen tips hard to read (about 4 years ago). [PDB-Deck]
- **Deck:** one reporter never saw wrong controller icons (about 4 years ago). [PDB-Deck]
- Desktop: default settings can give resolution problems (GE/CachyOS builds behave); low or uneven menu mouse sensitivity. [PDB]

## Crashes
- **Deck:** no crash report seen in the 9 listed.
- Desktop, Proton: crash when alt-tabbing in cutscenes, occasional (9 months ago); freeze on every load (Experimental, AMD, about 1 year ago); fails to open (7.0 to 9.0, 2 to 3 years ago). [PDB]
- Proton issue 6390 (opened 2022-12-15, open, not Deck): choosing any multiplayer game type instead of Single Player crashes on save load. https://github.com/ValveSoftware/Proton/issues/6390
- Arena co-op crash around waves 30 to 50 (forum, date not captured, platform not stated; search summary only). https://steamcommunity.com/app/383150/discussions/0/3824163953457838217/

## Launch options
- No Deck report gives a required launch option for Proton.
- `__GL_IGNORE_GLSL_EXT_REQS=1 %command%` is for the **native** build only. [PDB]
- Others seen (`gamemoderun`, Wayland/HDR/FSR4 variables) are desktop-specific and not needed for the guide. [PDB]

## R4 guide toggle: freeze, focus, sleep
- **No report** of sleep/resume or of freezing the process, on Deck or elsewhere.
- **No report** of Deck focus loss. Desktop alt-tab: cutscene crash (above); an old Windows thread says alt-tab drops to a window (2016, search summary). https://steamcommunity.com/app/383150/discussions/0/364043054118534910/?ctp=4
- Test on device: R4 in combat, in a cutscene, during a load, then sleep/resume. Check audio and controller afterwards. Unbind R4 from the game layout.
- Inference: freezing during online co-op will probably disconnect or stall the session, and the world likely does not pause in co-op. Until tested, `00-setup` should say not to bring the guide up mid-fight online or during cutscenes and loads.

## Online co-op
- **Deck:** one report rates online multiplayer Excellent (2 years ago). [PDB-Deck]
- Desktop Proton: mostly Good to Excellent; one reports lag and a lobby disconnect (Proton 11, 5 months ago). [PDB]
- No report found on Deck-to-Windows crossplay, or between native and Proton builds.

## Saves and Steam Cloud
- Windows path: `<Steam>\userdata\<user-id>\383150\remote\out\`; Steam Cloud covers saves and key bindings. Source is PCGamingWiki **as seen through a search summary only**: https://www.pcgamingwiki.com/wiki/Dead_Island:_Definitive_Edition
- One save file per character (Nexus comment via search summary). https://www.nexusmods.com/deadisland/mods/44?tab=posts
- Deck (inference): `~/.local/share/Steam/userdata/<user-id>/383150/remote/out/`, in Steam's own folder, not the Proton prefix. Confirm on device, and whether native and Proton builds share it (no report).

## Data0/Data2/Data3.pak mods under Proton
- **No Deck report.**
- Mods go in the game's `DI` folder; Data3.pak overrides Data0.pak and removing it reverts (mod pages, search summary, Windows-oriented). https://www.nexusmods.com/deadisland/mods/57
- A Linux/Proton install script exists for a **Riptide** god mode mod that copies Data3.pak into the game folder (search summary; wrong game, shows the method only). https://www.nexusmods.com/deadislandriptide/mods/29
- No report on replacing Data2.pak under Proton, on file-name case sensitivity, or on mods and co-op on Deck. Back up originals; "Verify integrity" or an update may undo changes (inference).

## Blocked or not read (not worked around)
- PCGamingWiki: HTTP 403. SteamDB cloud page: 403. Nexus mod 44: 403. Owner relay wanted for PCGamingWiki (save path, cloud, video settings, FOV).
- Steam guide 3479649672 (modding): HTTP 429, unread. https://steamcommunity.com/sharedfiles/filedetails/?id=3479649672
- sharedeck.games: connection failed. Reddit: not accessible to search. ProtonDB "all" view: only the first 40 of 66 reports read.

## PCGamingWiki (read in the built-in browser, 2026-12-23)

https://www.pcgamingwiki.com/wiki/Dead_Island:_Definitive_Edition

- Saves: `<Steam folder>/userdata/<user id>/383150/remote/out/`. Steam Cloud covers saves and key bindings
- Settings on Windows, and so inside Proton's prefix: `Documents/DeadIslandDE/out/settings/`
- Main menu is locked to 30 FPS. High frame rates may break animations, so cap at 60
- Launch option `-nologos` skips the intro videos
- Field of view above 85 breaks gun recoil. Essential Fix uses 75
- Controller layouts are presets only, so unbinding R4 is done in Steam Input
