# Core Keeper on the Steam Deck, with mods

Researched 2026-12-21 for Steam 1.3.1.3 and the 26 mods in `game.json`. Nothing here has been tested on the Deck.

**Labels:** Confirmed = an official source. Reported = community or third-party, or relayed by search summaries. Unknown = not settled.

## Recommendation

Force **Proton** (latest Proton 10 release; Proton Experimental as the fallback) rather than the native Linux build. This is a judgement from reports, not a confirmed requirement.

- It is the reported fix for mod.io failing on the native build [K02, K03, K05, K06], and two chosen mods come from mod.io (Cake's prehistoric mod pack, Expanded Chest UI).
- It installs the Windows depot, the same kind of files as the owner's probed install (`data.md`).
- Cost: some players report lower performance under Proton [K05]. One reports a steady 60 FPS on Proton Experimental [K12].

## Runtime

| Point | Status | Evidence |
|---|---|---|
| A native Linux / SteamOS build exists (minimum Ubuntu 20.04) | Confirmed | K07 |
| Deck Verified (category 3): default controls, glyphs, text size and default performance all pass | Confirmed | K08 |
| ProtonDB: Platinum, 115 reports, strong confidence (all devices, not only Deck) | Reported | K09 |
| Which build the Deck installs when nothing is forced | Unknown. One thread says it starts native [K12]; a search summary of ProtonDB says Proton is the default [K15] | conflict |
| Proton versions people used: Experimental, Hotfix, 10.0 beta, 10.0-3, 10.0-4 | Reported, old or undated | K05, K06, K12 |

## Mods on each build

| | Native Linux | Proton |
|---|---|---|
| Steam Workshop mods | Unknown. No report either way for script mods | Unknown per mod; no general fault found |
| mod.io sign-in and download | Reported broken ("unable to fetch mods"), on the Deck too [K01, K02, K03] | Reported working [K02, K05, K06] |
| Elevated-access script mods | Unknown | Unknown |

- mod.io requires mods that reach outside the game to carry a "Script (Elevated Access)" tag [K10]. Which of the 26 carry it was not checked.
- 1.3.1.3 added mod-load checks that block behaviour such as downloading files or launching programs [K16]. Whether any chosen mod is blocked is unknown.
- Loading of Cake's pack and Expanded Chest UI under either build is unknown; their mod.io pages could not be read.
- Other mod.io failure reports: a VPN caused it for one player; subscribing on the mod.io website before starting the game helped another somewhat [K02].

### mod.io fix for native Linux (only if staying native)

A community mod, "Linux mod.io fix" (by Gin; dated February 2026 in a search summary, tagged game 1.2.0.3 in another) [K01, K02, K10].

- Stated cause: the Linux install lacks the Mono web-request configuration, so mod.io calls fail.
- Fix: three terminal commands copy config files the game ships in its `Patcher` folder to where Mono looks. Exact commands: **unknown** (page body unreadable).
- Reported working on the Deck and some desktop distributions; at least one failure.
- It cannot be installed through the broken mod.io menu. A game update or file verification may undo it (inference).

## Saves

| Build | Folder (under it: `Steam/<SteamID>/`) | Status |
|---|---|---|
| Native | `~/.config/unity3d/Pugstorm/Core Keeper/` | Confirmed (developer FAQ) [K11]; a Deck user found worlds there [K13] |
| Proton | `~/.local/share/Steam/steamapps/compatdata/1621690/pfx/drive_c/users/steamuser/AppData/LocalLow/Pugstorm/Core Keeper/` | Inferred from the Windows path [K11] and the standard Proton layout |
| SD card install | The `compatdata` folder may sit in the card's Steam library | Unknown |

- Contents: `saves` (characters), `worlds`, `worldinfos`, `maps` (explored map per character), `prefs.json` [K14].
- Steam Cloud is supported [K07]. It is reported to sync at game start and close [K14].
- **Switching builds:** the two builds use different folders, so local saves do not move by themselves. Whether Steam Cloud carries them across is **unknown**. Choose the build before making the guide world. If switching later, quit, back up, switch, and check characters and worlds appear before playing; copy the folders by hand if not. The old files should remain in the old folder (inference).

### Back up

1. Reported: Ctrl+Alt+B on the main menu writes `CoreKeeperSaves.zip` to the desktop [K14]. Needs a keyboard binding on the Deck; under Proton "desktop" may be the one inside the prefix (unknown).
2. Otherwise, in Desktop Mode with the game closed, copy the whole `Core Keeper` folder above (show hidden files) [K11, K13].
3. The game also keeps `.pugbackup` copies and a backups folder [K11, K14].
4. To restore, quit and copy files back to the same folders [K14]. Data safety only, never to undo an outcome (`intake.md`).

## Game updates and outdated mods

- Since 1.3.1.2, loading a world warns when it holds objects from mods that are not installed, because loading removes them for good; it also warns when a mod cannot read its saved data, which is lost if you then save [K17, K18]. **Back out, back up, and fix the mod first.** This matters for content mods (Apostles of Ambition, Scenes+, Cake's pack, Pet Tree, Complete Tools, StoragePlus, Auto Farmer NPC).
- Since 1.3.1.1, mods can be toggled in the in-game list (restart to apply); one that another enabled mod needs cannot be disabled [K18].
- Reported: a "Launch Core Keeper (No Mods)" launch option exists and has cured startup failures [K19]. Do not load the guide world this way.
- 1.3.0.7 (2026-11-02) temporarily disabled mods' save-file sharing on PC over a compression-library flaw [K18, K20]. Current state unknown.
- What an outdated script mod does after an update (skipped, error, or crash) is unknown.

## Graphics, frame rate, battery

All reported, mostly 2023–2024, unmodded.

- Resolution 1280×800, 60 FPS cap, V-Sync off, Bloom reduced, mostly Low with Reflections on: steady 60 on Proton Experimental for one player [K12]; 40–45 FPS early game for another on the same settings [K12].
- All Low: 60 FPS in about 90% of cases [K12, K21].
- For steadiness or battery, cap at 50 or 40 FPS [K15].
- Battery: one player reports 4–5 hours with a 7 W limit [K21].
- Effect of 26 mods, large bases and automation: unknown. Suggested start: Low, 40 FPS / 40 Hz, raise if it holds.

## Controls and R4

- The default controller setup is fully supported [K08].
- A default game or Steam layout use of **R4**: **unknown**; no source found. Before play, open the controller layout and confirm R4 is unbound. Community layouts may bind back buttons [K15].
- Expanded Chest UI adds controller shortcuts (`mods.md`); which buttons is unknown.
- Some mod hotkeys may need keyboard bindings on a back button or trackpad (unknown; check each mod's settings).

## Suspend, focus loss, pausing

- **Sleep/wake:** no current report. One old thread describes a freeze with audio, then a black screen needing a reboot, on the Deck; not tied to sleep [K22].
- **Frozen by the R4 plugin, or focus loss in Desktop Mode:** unknown. The plugin's freeze was checked only with another Proton game (`guide-authoring.md`). Online sessions and freezing are untested.
- **Single-player pause:** unknown. One 2024 player reports Esc did not pause a solo world [K23]. Until checked, stand somewhere safe before opening menus or using Desktop Mode. Test: open the pause menu, then the inventory, near a moving creature or a growing timer.

## Check on the Deck

1. Force Proton, start with no mods, confirm the version is 1.3.1.3 and R4 is unbound.
2. Subscribe to the mods; confirm all 26 show as loaded, including the two mod.io ones.
3. Test R4 switching, sleep/wake, and pausing in menus on a throwaway world.
4. Locate the save folder and back it up; then create the guide world.

## Blocked or unread pages

| Page | Result |
|---|---|
| pcgamingwiki.com/wiki/Core_Keeper | 403 |
| corekeeper.atma.gg/en/Version_1.3.1.0 | 403 |
| core-keeper.fandom.com/wiki/Controls | 402 |
| mod.io `linux-modio-fix`, `expanded-chest-ui` | Title only, body not returned |
| Cake's pack mod.io page | Not fetched |
| protondb.com/app/1621690 | Only the summary JSON read; individual reports unread |
| store.steampowered.com/news/app/1621690 | No patch-note text returned |

None were retried another way. Useful owner pastes: the Linux fix description (only if staying native), the Expanded Chest UI and Cake's pages, and the PCGamingWiki page.

## Sources

All read 2026-12-21. "Search" = seen only as a search-result summary.

- K01 https://mod.io/g/corekeeper/m/linux-modio-fix (search)
- K02 https://steamcommunity.com/app/1621690/discussions/0/4764333047768164827/ (posts 2024-08 to 2025-12, later undated-year replies)
- K03 https://steamcommunity.com/app/1621690/discussions/0/6857382246109972621/
- K05 https://steamcommunity.com/app/1621690/discussions/0/4845400828046290743/ (search)
- K06 Search summaries of K02, K03 and K05 on Proton versions
- K07 https://store.steampowered.com/app/1621690/Core_Keeper/
- K08 https://store.steampowered.com/saleaction/ajaxgetdeckappcompatibilityreport?nAppID=1621690
- K09 https://www.protondb.com/api/v1/reports/summaries/1621690.json
- K10 mod.io listing and fix pages on elevated access (search)
- K11 https://steamcommunity.com/app/1621690/discussions/0/758430465206037848/ (developer FAQ, last edited June 22, year not shown)
- K12 https://steamcommunity.com/app/1621690/discussions/0/4428814589385522555/ (2024-08)
- K13 https://steamcommunity.com/app/1621690/discussions/0/3809530841654863389/ (2023-06 to 2025-11)
- K14 https://core-keeper.run-digital.com/en/guide/save-data/ (third-party, undated)
- K15 https://www.protondb.com/app/1621690 (search)
- K16 https://consolepcgaming.com/core-keeper-1-3-1-3-adds-checks-against-harmful-mod-behavior/ (1.3.1.3)
- K17 https://consolepcgaming.com/core-keeper-1-3-1-2-adds-mod-save-warnings-and-targets-stutters/ (1.3.1.2)
- K18 https://patchbot.io/games/core-keeper (search; 1.3.0.7 to 1.3.1.2)
- K19 https://core-keeper.run-digital.com/en/guide/not-starting/ and Steam threads (search)
- K20 https://steamdb.info/patchnotes/26332184/ (search; 1.3.0.7, 2026-11-02)
- K21 https://steamcommunity.com/app/1621690/discussions/0/3394049806870607906/ (search)
- K22 https://steamcommunity.com/app/1621690/discussions/0/6413763717219016860/ (search)
- K23 Steam discussion thread on solo pausing under app 1621690 (search; exact thread not isolated)

## Second pass (2026-12-21)

Detail and sources: gap-research.md.

- An unforced install on the Deck should be the **native Linux** build, so Proton must be chosen by hand.
- **The game keeps running without focus** (its startup code turns on background running). Opening the guide does not pause it. Until tested, open the guide only from a walled-in, safe spot.
- The native build's mod.io failure has a two-file fix; Proton avoids it. One player reports poor Proton speed on a Deck, so test both.
- Still unknown: Workshop script mods on the native build, sleep and resume, solo pause, the default R4 binding.
- **Proton is needed for the prehistoric pack:** it ships only a Windows bundle, and the loader skips bundles for another platform (read from the Windows build; about 90% sure for the Linux one). The mod also disables fast compiled code for about a dozen systems, so watch the frame rate. Detail: prehistoric-pack.md, section 7.
