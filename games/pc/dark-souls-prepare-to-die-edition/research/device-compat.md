# Device compatibility: Dark Souls: Prepare to Die Edition (app 211420), Steam Deck

Researched 2026-12-25 (all access dates are this day unless a source date is given). Nothing here is tested on the owner's Deck, so every setup step stays `verify` until it is.

## Recommendation

- Start **unmodded** with Proton 9.0-4 at 30 fps, then add DSfix for resolution only (frame rate unlock off).
- Treat 60 fps as an owner choice with known traversal risks, not a default.
- Play it as a single-player game: online is gone.

## 1. Running it unmodded

**Ratings**
- Valve: **Unsupported**, result "SteamOS does not support", with no further detail. https://store.steampowered.com/saleaction/ajaxgetdeckappcompatibilityreport?nAppID=211420
- ProtonDB: **Gold**, trending Platinum, 186 reports. This rates Linux in general, not the Deck alone. https://www.protondb.com/api/v1/reports/summaries/211420.json

**Deck and Proton reports**
- One ProtonDB user reported on both LCD and OLED, Proton 9.0-4: no changes needed, console-style controls, good battery, 30 fps. This is one person, not two sources (first look, 2026-12-25). https://www.protondb.com/app/211420
- A second player says it runs "perfect" on Deck without DSfix (13 Dec 2022 and 1 Jan 2023). https://steamcommunity.com/app/211420/discussions/0/3711559949632944850/
- A third plays it unmodded on Deck (12 Dec 2025). https://steamcommunity.com/app/211420/discussions/0/705506282737585090/
- Conflict: older Linux reports mention texture faults on Proton 6.3, and a black screen on new game with Proton 7.0-5, Experimental and GE-Proton7.41. These are desktop Linux, seen only as search excerpts of https://www.protondb.com/app/211420 (the page itself returns no readable reports). If Proton 9.0-4 fails, try another version.

**Resolution**
- The PC release renders internally at a fixed **1024x720**; a higher output setting only upscales it. https://www.engadget.com/2012-08-24-dark-souls-pcs-resolution-issues-fixed-by-modder-in-23-minutes.html (2012-08-24), https://www.pcgamer.com/dark-souls-mod-fixes-prepare-to-die-edition-resolution-problems
- What the unmodded game shows on the 1280x800 panel (bars or stretch, and which in-game resolution to pick): **unknown**. Expectation only: a 16:9 picture at 1280x720 with thin bars top and bottom.

**Games for Windows Live to Steamworks**
- Since 15 December 2014 the Steam version uses Steamworks in place of GFWL. No GFWL account or client is needed for new players. The old-save transfer closed on 16 February 2015. https://impulsegamer.com/dark-souls-prepare-die-edition-steam-updates (2014-12-18)
- A GFWL-era save sat in a subfolder named after the GFWL account; the Steamworks build reads only `DRAKS0005.sl2` directly in `DarkSouls`. One forum poster, 2015, no confirming replies. https://steamcommunity.com/app/211420/discussions/0/618453594760470675

**First launch and controller prompts**
- No first-launch prompt, launcher or redistributable problem found in the Deck reports above. **Unknown** beyond that.
- Valve's category list on the store says "Partial Controller Support". https://store.steampowered.com/api/appdetails?appids=211420 . Which button glyphs appear on the Deck, and whether any screen needs the touchscreen or keyboard (name entry is the likely one): **unknown**.

## 2. DSfix on Deck and Linux

Durante's `dinput8.dll` wrapper (GPL-3.0, no releases on the repository; last Nexus update January 2015). It raises the internal resolution and improves effects. Sources: https://github.com/PeterTh/dsfix , https://nexusmods.com/darksouls/mods/19

**Install**
- Copy the zip's contents into the game's `DATA` folder, next to `DARKSOULS.exe`, from Desktop Mode. https://steamcommunity.com/app/211420/discussions/0/3711559949632944850/ (4 Jan 2023), https://steamcommunity.com/app/211420/discussions/0/705506282737585090/ (18 Dec 2025). The `DATA` folder holding the exe was also confirmed on the owner's PC install.
- Deck path (default library): `/home/deck/.steam/steam/steamapps/common/Dark Souls Prepare to Die Edition/DATA/`. A microSD library differs.
- Launch option, so Wine loads the DLL from the folder (override): `WINEDLLOVERRIDES="dinput8=n,b" %command%`. Same 2023 thread, and ProtonDB reports.
- In the game's PC options turn **anti-aliasing off** (it conflicts with DSfix's own). https://steamcommunity.com/app/211420/discussions/0/705506282737585090/ ; search excerpts of other Steam threads agree.

**`DSfix.ini` for the Deck** (key names: https://raw.githubusercontent.com/PeterTh/dsfix/master/DATA/DSfix.ini)

| Key | Start value | Note |
|---|---|---|
| `renderWidth` / `renderHeight` | 1280 / 720 | 16:9, matches the game's shape. Default is 1920x1080 |
| `presentWidth` / `presentHeight` | 0 / 0 | 0 means same as render; these lock the output size (https://steamcommunity.com/app/211420/discussions/0/4301571777487204286 , 5 Mar 2024) |
| `aaQuality` | 0 | Required on some Linux setups, see below |
| `ssaoStrength` | 0 | Same |
| `unlockFPS` | 0 | See section 3 |

- 1280x**800** render: **unknown** whether DSfix shows it correctly (it may stretch or misplace the HUD). Try only after 1280x720 works.

**Crashes (conflicting reports)**
- Some Linux users say the game will not start unless `aaQuality 0` and `ssaoStrength 0`. https://www.protondb.com/app/211420 (search excerpts)
- One fixed it, keeping both effects on, by installing `d3dx9` and `d3dcompiler_42` with Protontricks, which implies Wine's built-in DirectX 9 helpers and shader compiler are the cause. One report, not proven. Same source.
- Some never got DSfix to start; others run it on Proton Experimental with no issue. Same source.
- Windows-side reports: a stale `DINPUT8.dll` caused a launch crash, fixed by a clean reinstall. https://steamcommunity.com/app/211420/discussions/0/458606248627889118/
- DSfix works on Deck according to one user (4 Jan 2023, thread above); none gives Proton version or ini. `ssaoStrength` on a real Deck: **unknown**.

**Alternatives and newer forks**
- No maintained DSfix fork was found (limited search).
- `zofrea1/DS1-FPS-Unlock-PTDE-Remastered` (v3.8.0, tests dated late 2026): a separate frame rate unlock that corrects frame-dependent physics. For this edition it installs `xinput1_3.dll`, its ini and a DXVK DLL next to `DARKSOULS.exe`; on Deck it needs `WINEDLLOVERRIDES="xinput1_3=n,b" %command%`. Works beside DSfix with `unlockFPS 0` and present size 0. It sets the 4 GB flag in `DARKSOULS.exe` (backup kept), changes game code in memory, and is new and single-author. No independent Deck report. With both mods the override would likely be `dinput8=n,b;xinput1_3=n,b` (my inference, untested). https://github.com/zofrea1/DS1-FPS-Unlock-PTDE-Remastered

## 3. Unlocking 60 fps (DSfix)

The game is built for 30 fps. DSfix's own ini warns that unlocking patches game code, has gameplay side effects, can break collision, needs a strong CPU and could once get a GFWL ban. https://raw.githubusercontent.com/PeterTh/dsfix/master/DATA/DSfix.ini

Known effects:
- **Ladders:** sliding down can drop you through the floor (the ladder below the drake bridge in Undead Burg is named, also a tower before the first armoured boar). https://steamcommunity.com/app/211420/discussions/0/626329187124330011/ (December 2014). The DSfix ini says to avoid sliding.
- **Jumps:** jump distance is shorter; players report failing the jump to the second Undead Asylum visit and one from an elevator near Firelink, and name two spots where a jump or roll is required. Same thread.
- **Invisible walls on jumps and trouble leaving bonfires:** one user each. Same thread.
- **Frame-dependent physics in general** (slopes, airborne momentum, ledges, ladder slides, stamina and input timing): the zofrea1 README above lists these as what it corrects. It is one mod author's analysis.
- Durability claims (faster weapon wear at 60 fps): no source found for DSfix. **Unknown**.
- Mitigation: DSfix has a key to toggle 30/60 while playing (Backspace by default, needs a Deck button binding). Same thread.
- Deck performance: one user says 60 does not hold and caps at 45 (18 Dec 2025, thread above). Effects at 45 fps: **unknown**.
- Conflict: players in the 2014 thread disagree on whether 60 is worth it.

## 4. Online

**Gone, permanently.** On 25 October 2022 FromSoftware and Bandai Namco announced that online service for the PC Prepare to Die Edition would not return, citing an ageing system. https://www.rpgsite.net/news/13400-dark-souls-prepare-to-die-edition-servers-will-not-be-brought-back-online-for-pc (2022-10-25, quotes the official post), https://videogameschronicle.com/news/dark-souls-prepare-to-die-edition-pc-servers-wont-be-brought-back-online . Saves and sales were unaffected.

A solo player loses:
- Summoning other players and being summoned, invasions, player messages, bloodstains and ghosts. NPC summons and NPC invaders are offline content and remain (general game knowledge, confirm in Stage 2).
- Anything earned only through other players (covenant ranks and their rewards, PvP and co-op item drops). Offline alternatives and achievement impact must be worked out covenant by covenant in Stage 2.
- Private-server or replacement-network mods exist in forum talk but were not researched.

## 5. Focus, quitting, save loss, sleep

- **Pause:** the game has no pause (project brief). Opening the in-game menu does not stop the world.
- **Gaming Mode with R4:** the Game Guides Switcher plugin freezes the game. Tested by the owner with another Proton game, **untested** with this one.
- **Desktop Mode, losing focus:** whether the game keeps running, mutes, drops the controller or minimises is **unknown**. Assume it keeps running and enemies can kill you: switch only at a cleared bonfire or after quitting.
- **Quit:** use the in-game menu's Quit Game. Guides describe it as save and quit, resuming where you left off; force-closing may roll back a little. Weak sources, seen as search excerpts only: https://cyberpost.co/?p=288685 and others. **verify**: quitting mid-boss-fight behaviour (sources conflict: progress lost and back at the fog gate, or boss damage kept).
- **Save loss:** one autosave per character. Antivirus corruption reports concern Remastered on Windows (https://www.pcgamer.com/popular-antivirus-software-may-corrupt-dark-souls-remastered-save-files), not this setup. No PTDE Deck save-loss case found.
- **Sleep and wake:** no report for this game. Lost input or a black screen after resume is reported for Deck games generally. **Unknown** here: quit to the title or desktop before sleeping.
- DSfix has an optional timed save backup (`enableBackups`, off by default, interval 600 s minimum, 10 kept). Backups are fine for data safety; restoring to undo an outcome is off-limits (owner).

## 6. Save file and Steam Cloud

- Windows file: `Documents\NBGI\DarkSouls\DRAKS0005.sl2`.
- Proton: `~/.local/share/Steam/steamapps/compatdata/211420/pfx/drive_c/users/steamuser/Documents/NBGI/DarkSouls/`; settings in `.../AppData/Local/NBGI/DarkSouls/DarkSouls.ini`. https://protagonistlabs.app/guides/dark-souls-prepare-to-die-edition-save-location/ (2026-10-31, names no source for the Deck path). For a microSD install the `compatdata` folder follows that library.
- **Steam Cloud syncs it.** Primary evidence, owner's PC: Steam's `userdata/<id>/211420/remotecache.vdf` tracks `NBGI/DarkSouls/DRAKS0005.sl2` as synced and the save folder holds `steam_autocloud.vdf` (checked 2026-12-25).
  - Conflict: the store's feature list does not show Steam Cloud (https://store.steampowered.com/api/appdetails?appids=211420); PCGamingWiki reportedly does (via protagonistlabs).
  - Deck download of the file into the prefix: **untested**.
- **Owner's existing save:** that record shows an old save in the cloud dated December 2017, plus an older 2013 GFWL-era one. The Deck may download them, so a character list may not be empty. Create a new character and do not delete the old ones without asking the owner.

## Not reachable

- https://www.pcgamingwiki.com/wiki/Dark_Souls:_Prepare_to_Die_Edition (HTTP 403, also the `index.php` form)
- http://blog.metaclassofnil.com/?p=251 (certificate error; DSfix author's blog)
- https://www.protondb.com/app/211420 report list (page renders empty to the fetcher; only the summary API and search excerpts used)

## Open

DSfix start-up and `ssaoStrength` on a real Deck; 1280x800 render; unmodded picture shape on the panel; button glyphs and any keyboard need; R4 freeze, Desktop focus loss, sleep and wake; quit behaviour mid-fight; Cloud download on Deck.

## Planned `00-setup` steps

1. Install and force Proton 9.0-4 in Properties → Compatibility (fallback: another version).
2. First launch unmodded: check the game reaches the title, the controller works and the picture fits.
3. Check the save list; Steam Cloud on; leave old characters alone.
4. In-game options: anti-aliasing off if DSfix will be used; confirm offline play is expected.
5. DSfix (`when` the mod is on): copy into `DATA` in Desktop Mode, set the launch option, set the ini values above, check it loaded; fallback ladder: both effects 0, Protontricks `d3dx9 d3dcompiler_42`, remove the DLL.
6. Frame rate: stay at 30. If the owner chooses 60, a warning step: no ladder sliding, toggle 30 for required jumps.
7. Back up the save folder before the first session and after installing any mod.
8. Quitting and sleep: menu Quit Game, wait for the title, then sleep.
9. `00-setup-app-switching`: "Bring this guide up with R4" per the guide-authoring wording; unbind R4 in the Steam Input layout; in Desktop Mode switch only when safe; restart the game if it returns frozen or without input.
