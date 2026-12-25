# Source manifest

## Private library

- Location: `research/source-notes/` (git-ignored): `cap/<site>/` captures, `decoded/` dump tables, `tools/` decoders, extraction notes.
- Backup/restore: not configured. The dump stays on the owner's D: drive; the decoders rebuild `decoded/` from it in under a minute (`node tools/validate_rando.mjs`, `validate_rpx.mjs`, `scan_stages.mjs`, `salvage.mjs`, `figures.mjs`, run from `source-notes/` with `MSYS_NO_PATHCONV=1` in Git Bash).
- Availability: present 2026-12-24.

Keep credentials and private access links out of this file.

## Game data (D01–D05)

### D01–D04 — TWWHD Randomizer (SuperDude88)
- URL: https://github.com/SuperDude88/TWWHD-Randomizer (main branch, pushed 2026-12-19): `logic/data/location_data.yaml` (D01), `logic/data/item_data.yaml` (D02), `command/WriteLocations.cpp` (D03), `README.md` (D04)
- Game edition, platform and patch: Wii U, USA base game (the owner's build)
- Accessed: 2026-12-24
- Capture status: captured as pages (raw.githubusercontent.com), `cap/twwhd-rando/`
- Reviewed sections: whole files; every location checked against the dump (data.md DATA-004)
- Shared origins / independence: independent of the walkthroughs; its offsets are checked against the owner's dump, so file-backed entries count as game data
- Original research files and claim IDs: data.md DATA-003 to DATA-009
- Next action: none

### D05 — zeldaret/tww, decompilation of the GameCube original
- URL: https://github.com/zeldaret/tww (main branch), read 2026-12-25 through the GitHub API: `src/d/actor/d_a_bst.cpp`, `d_a_npc_md.cpp`, `d_a_npc_cb1.cpp`, `d_a_npc_photo.cpp`, `d_a_npc_bs1.cpp`, `d_a_obj_toripost.cpp`, `d_a_fganon.cpp`, `d_a_hmlif.cpp`, `d_a_player_sword.inc`; `src/d/d_snap.cpp`, `d_kankyo.cpp`, `d_kankyo_dayproc.inc`, `d_com_inf_game.cpp`, `d_item.cpp`; `src/JAZelAudio/JAIZelInst.cpp`
- Game edition, platform and patch: GameCube (all versions); HD shares most logic. HD-specific checks were made against the dump where possible (data.md DATA-011 to DATA-013)
- Accessed: 2026-12-25
- Capture status: not captured (public source code; re-read on demand); working copies were kept in a scratch folder only
- Reviewed sections: photo registration (Gohdan, Medli, Makar), their creation conditions, Lenzo's schedule, the Rock Spire shop countdown, the postbox letters, Phantom Ganon's sword, lift paths, Hurricane Spin cost, song patterns
- Shared origins / independence: independent of the walkthroughs; game logic, not a guide
- Original research files and claim IDs: data.md DATA-011 to DATA-013; to-confirm.md Resolved
- Next action: none

## Walkthroughs and collectible lists (S001–S049)

Written 2026-12-24 for merge into `research/source-manifest.md`. Captures under `research/source-notes/cap/<site>/` (raw HTML) and `cap/<site>/txt/` (text, navigation trimmed). Extraction notes: `source-notes/extract-prima.md`, `extract-zc.md`. Converter: `source-notes/tools/h2t.py`.

#### S001 Prima Games, The Legend of Zelda: The Wind Waker HD eGuide
- URL: https://primagames.com/eguides/the-legend-of-zelda-the-wind-waker-eguide (sections: how-to-play, walkthrough, islands-of-the-great-sea, legendary-checklist, equipment-and-items, characters-and-enemies)
- Author / underlying source: Prima Games official guide (title page says The Wind Waker; text names Hero Mode, GamePad, Swift Sail, 3 Triforce Charts)
- Game edition, platform and patch: Wii U HD; patch not stated
- Accessed: 2026-12-24
- Capture status: captured, 150 pages (curl; page text returns despite the sign-in prompt)
- Capture path: cap/prima/ (txt/ has the text)
- Capture completeness / missing material: all linked pages; images and dungeon maps not captured (Tingle Statue positions referred to maps)
- Reviewed sections: Legendary Checklist (all 18 pages) read in full; walkthrough and island pages reviewed end to end through a sonnet extraction (extract-prima.md) and spot-checked
- Shared origins / independence: independent of S002 (different numbering and wording)
- Original research files and claim IDs: stages.md ST-001 to ST-152; missables.md; coverage.md
- Evidence locators: [S001 page-stem > heading]
- Next action: none; internal inconsistencies listed in extract-prima.md (GC leftovers: PoH 44 in the labyrinth, Hero's Charm "Windfall", 50-Rupee pictographs)

#### S002 Zelda Central, The Wind Waker walkthrough and reference pages
- URL: https://zeldacentral.com/games/the-wind-waker/walkthrough/ and https://zeldacentral.com/games/the-wind-waker/ (100-completion-checklist, heart-piece-locations, treasure-maps, figurine-collection, special-charts, submarines, tingleceiver-statues, bottles, songs, big-octos, blue-chuchus, deluxe-picto-box, battleship-game, boating-course-challenge, world-map, items-equipment, boss-strategies)
- Author / underlying source: Zelda Central site, published 2025-04
- Game edition, platform and patch: GameCube, Wii U HD (marked) and Switch 2 GameCube Classics
- Accessed: 2026-12-24
- Capture status: captured, 37 pages (curl)
- Capture path: cap/zc/
- Capture completeness / missing material: complete walkthrough (19 pages) and reference pages; images not captured
- Reviewed sections: checklist, heart pieces, figurines read directly; walkthrough and lists reviewed end to end through extraction (extract-zc.md)
- Shared origins / independence: second complete walkthrough; many internal slips (doubtful-statement list in extract-zc.md)
- Original research files and claim IDs: stages.md, missables.md, coverage.md
- Evidence locators: [S002 page-stem]
- Next action: none

#### S003 Gamer Guides, The Legend of Zelda: The Wind Waker HD guide
- URL: https://www.gamerguides.com/the-legend-of-zelda-the-wind-waker/guide
- Author / underlying source: Daniel Chaviers; released 2014-06-30, updated 2020-12-07
- Game edition, platform and patch: written for GameCube, HD screenshots, an HD differences page and an HD shard table
- Accessed: 2026-12-24
- Capture status: captured, 74 pages (curl)
- Capture path: cap/gg/
- Capture completeness / missing material: story walkthrough only; no side-quest or collectible chapters
- Reviewed sections: differences page, HD shard table; story pages used as a cross-check
- Shared origins / independence: independent
- Original research files and claim IDs: stages.md ST-001, ST-004, ST-140; coverage.md CV-025
- Evidence locators: [S003 page-stem]
- Next action: none

#### S004 Zelda Xtreme, The Wind Waker HD section
- URL: https://www.zeldaxtreme.com/wind-waker-hd/ (whats-new, heart-pieces, triforce-shards, bottles, items, big-octos, bosses)
- Author / underlying source: Zelda Xtreme
- Game edition, platform and patch: Wii U HD
- Accessed: 2026-12-24
- Capture status: captured (curl)
- Capture path: cap/zx/
- Capture completeness / missing material: HD reference pages; no walkthrough
- Reviewed sections: all captured HD pages
- Shared origins / independence: independent
- Original research files and claim IDs: stages.md ST-004 and conflicts; coverage.md CV-0xx (HD differences, TC 42-46, bottles)
- Evidence locators: [S004 page]
- Next action: none

### Blocked or unavailable (2026-12-24)
- Zelda Dungeon (https://www.zeldadungeon.net/wind-waker-walkthrough/, /wind-waker-hd-walkthrough/): 403 to curl; Cloudflare "security verification" page in the built-in browser. Not worked around; not needed.
- GameSpot WW walkthrough (gamespot.com/articles/...1100-6085423/): 403 / bot check.
- IGN wiki (ign.com/wikis/the-legend-of-zelda-the-wind-waker and ...-hd), Link's Hideaway WW pages, Thonky WW: 404.
- StrategyWiki, Zelda Universe, Game8: 403 to curl (not tried further).

## Systems, Hero Mode and rates (S050–S099)

Merge into `../source-manifest.md`. Accessed 2026-12-24. Captures under `cap/` (private). Files using these: systems.md (SY-), difficulty.md (DF-), endgame.md (EG-), rates.md (RT-).

Cross-agent sources cited (not mine to register): S205 Nintendo e-manual, EU (device agent, `cap/cemu/manual.txt`); Gamer Guides HD-differences page and Zelda Central HD guide (stages agent, `cap/gg/`, `cap/zc/`), each cited once by name in systems.md (SY-022, SY-061) and should be given the stages agent's IDs at merge.

#### S050 — Zelda Wiki (zeldawiki.wiki), TWW/TWWHD pages

- URL: https://zeldawiki.wiki/wiki/ (pages listed in the capture notes)
- Author / underlying source: community wiki; HD change statements partly cite the Zelda Universe 2013 change list (S056)
- Game edition, platform and patch: mixed TWW (GC) and TWWHD (Wii U); per-claim edition marked in the pages and in systems.md
- Accessed: 2026-12-24
- Capture status: extraction (raw wikitext read in the built-in browser; curl and the fetch tool get 403)
- Capture path: cap/zeldawiki/S050-extraction-notes.md (page list and flags; text not saved)
- Capture completeness / missing material: TWW/TWWHD sections of ~110 pages; long location tables (Treasure Chart list, Savage Labyrinth floors, Figurines list) read only in part (stages agent's domain)
- Reviewed sections: see capture notes
- Shared origins / independence: shares origin with S053 for HD change claims (S056)
- Original research files and claim IDs: systems.md SY-001..130; difficulty.md DF-001..037; endgame.md; rates.md
- Evidence locators: page title (and TWW/TWWHD section) as cited
- Next action: none; data checks listed in systems.md Open

#### S051 — Zelda Xtreme, The Wind Waker HD section

- URL: https://www.zeldaxtreme.com/wind-waker-hd/ (whats-new, items, bottles, bosses, big-octos)
- Author / underlying source: Zelda Xtreme staff, HD-specific pages
- Game edition, platform and patch: Wii U HD
- Accessed: 2026-12-24
- Capture status: raw (curl, text-converted)
- Capture path: cap/zeldaxtreme/*.txt (another agent holds HTML copies in cap/zx/)
- Capture completeness / missing material: heart-pieces and triforce-shards pages not used by systems (stages agent)
- Reviewed sections: all of the five pages
- Shared origins / independence: independent of S050/S052 as far as visible
- Original research files and claim IDs: SY-001..120, DF-001..035, EG, RT
- Evidence locators: page > heading
- Next action: none

#### S052 — Prima Games, The Legend of Zelda: The Wind Waker HD eGuide

- URL: https://primagames.com/eguides/the-legend-of-zelda-the-wind-waker-eguide
- Author / underlying source: Prima official guide (HD edition; some GC-era figures remain, e.g. Legendary Pictographs 50, first wallet upgrade 2,000, Squid-Hunt TC17)
- Game edition, platform and patch: Wii U HD
- Accessed: 2026-12-24
- Capture status: partial (pages read with curl; Quest Items page truncates after Hero's Sword; button glyphs lost)
- Capture path: cap/prima/*.txt (how-to-play, equipment-and-items, legendary-checklist subsets, Ganon's Tower, enemies, translating charts); the stages agent holds HTML of the whole guide in the same folder
- Reviewed sections: How to Play (4 pages), Equipment and Items (4), Legendary Checklist: shops, minigames, Great Fairies, songs, quest items, Beedle, Blue ChuChus; Characters and Enemies > Enemies
- Shared origins / independence: independent
- Original research files and claim IDs: SY-, DF-, EG-, RT- throughout
- Evidence locators: chapter > page > heading
- Next action: none

#### S053 — Nintendo Everything, "Zelda: Wind Waker HD changes list" (2013-10-03)

- URL: https://nintendoeverything.com/zelda-wind-waker-hd-changes-list/
- Author / underlying source: compiled list, links an outside source (likely the Zelda Universe/Neowin list, S056)
- Game edition, platform and patch: Wii U HD launch
- Accessed: 2026-12-24
- Capture status: raw
- Capture path: cap/nintendoeverything/changes.txt
- Shared origins / independence: shares origin with S050's HD summary
- Original research files and claim IDs: SY-002, 003, 005, 012, 016, 021-023, 030, 040, 043; DF-002
- Evidence locators: section headings (Sailing, Pictographs, Quest, Actions, UI)
- Next action: none

#### S054 — Wikipedia, The Legend of Zelda: The Wind Waker HD

- URL: https://en.wikipedia.org/wiki/The_Legend_of_Zelda:_The_Wind_Waker_HD
- Capture status: raw; path cap/wikipedia/wwhd.txt
- Use: background only (Off-TV, Pro Controller, Miiverse end date); no claim depends on it alone

#### S055 — Zelda Dungeon wiki (blocked)

- URL: https://www.zeldadungeon.net/wiki/Hero_Mode (and WWHD, Nintendo Gallery pages)
- Capture status: blocked (curl 403; built-in browser shows a bot-verification page). Not worked around.
- Use: one search-snippet lead only (gallery completion reward), marked unverified in SY-044

#### S056 — Zelda Universe, "The Wind Waker HD changes list" (2013-10-06) (blocked)

- URL: https://zeldauniverse.net/2013/10/06/the-wind-waker-hd-changes-list/
- Capture status: blocked (403 to curl). Underlying source of parts of S050 and possibly S053.
- Next action: none needed; S051 and S052 cover the same changes independently

#### S057 — ZeldaSpeedRuns, TWW Crescent Moon Island (E1) tricks

- URL: https://www.zeldaspeedruns.com/tww/area-tricks-strats/crescent-moon-island-e1
- Game edition: TWW (version not stated)
- Capture status: raw (cap/zeldaspeedruns/tww-crescent-moon.txt); HD pages at web.zeldaspeedruns.com/twwhd failed DNS (curl and fetch tool)
- Use: RT-034 (superswim barrel farm = glitch, excluded; Ghost Ship farming named, not described)

#### S058 — Screen Rant, Wind Waker new game plus reward

- URL: https://screenrant.com/legend-zelda-wind-waker-new-game-plus-reward/
- Game edition: GameCube only (no HD statement)
- Capture status: extraction via fetch tool (not saved)
- Use: EG-031 GC background only

### Blocked or failed

- zeldadungeon.net (403 + bot check in browser) — S055
- zeldauniverse.net (403) — S056
- neowin.net changes thread (403), game8.co (403), neoseeker.com WWHD walkthrough (403), strategywiki.org (403 to curl; browser not tried, not needed)
- web.zeldaspeedruns.com (DNS failure)
- gamerguides.com/...-wind-waker-hd/guide and ign.com WWHD wiki URLs: 404 (wrong addresses; another agent captured Gamer Guides)

## Minimap HD, Cemu, the native port and the Steam Deck (S100–S249)

Private captures: cap/github/, cap/mm/, cap/cemu/. All read as pages or API text; no release files downloaded (the Nintendo manual PDF was saved as a document and text-extracted; button pictures did not extract). Accessed 2026-12-24.

| ID | Source | URL | Capture / reviewed | Claims |
|---|---|---|---|---|
| S100 | Minimap HD README (Chironeyes) | github.com/Chironeyes/The.Wind.Waker.HD-Minimap.HD | full | MOD-001..005, 030..047 |
| S101 | Minimap HD CHANGELOG | same, CHANGELOG.md | full | MOD-004, 046 |
| S102 | Minimap HD releases API | api.github.com/repos/Chironeyes/.../releases | full (1.4 body trivial) | MOD-001 |
| S103 | patch_map_us.asm, rules.txt | same, graphicPacks/ | rules full; asm head only | MOD-002 |
| S104 | rules.txt and README compatibility table | same | full | MOD-003 |
| S105 | docs/validation-1.3.md | same | first 40 lines | MOD-004, 005 |
| S106 | Issues 1-3 and replies | same, issues | titles; #3 full | MOD-005, 042 |
| S107 | docs/installation.md | same | full | MOD-020, 021 |
| S108 | docs/configuration.md | same | full | MOD-023 |
| S110 | hd-minimap README | github.com/ZeldaWWHDRecomp/ZeldaWWHDMods/tree/main/hd-minimap | full (S100 upstream, not independent) | MOD-040, 041 |
| S111 | hd-minimap manifest.json | same | full | MOD-040 |
| S112 | ZeldaWWHDMods releases API, README | github.com/ZeldaWWHDRecomp/ZeldaWWHDMods | tags, README mods tables | MOD-040 |
| S113 | hd-minimap PARITY.md | same | full | MOD-041 |
| S200 | Cemu releases API | github.com/cemu-project/Cemu/releases | newest 8 | DC-010 |
| S201 | Flathub manifest | github.com/flathub/info.cemu.Cemu | tag lines | DC-010 |
| S202 | EmuDeck Cemu native page | emudeck.github.io/emulators/steamos/cemu/cemu-native/ | full; page is partly old | DC-011..015, 051, 065 |
| S203 | EmuDeck cemu.sh, emuDeckCemu.sh | github.com/dragoonDorise/EmuDeck | launcher full; script greps | DC-011 |
| S204 | Cemu issue 1911 | github.com/cemu-project/Cemu/issues/1911 | body, early comments | DC-012 |
| S205 | Nintendo electronic manual (EU) | nintendo.com/eu/media/downloads/games_8/emanuals/wii_u_6/thelegendofzelda_windwaker_hd/ElectronicManual_WiiU_TLOZWWHD_EN.pdf | text of pp. 3-13; glyphs missing; EU edition | DC-015, 040, 044, 056, 057 |
| S206 | Cemu wiki WWHD page | wiki.cemu.info/wiki/The_Legend_of_Zelda%3A_The_Wind_Waker_HD | WebFetch summary; mostly Cemu 1.x | DC-020, 025, 027 |
| S207 | Cemu issues 1991, 1412, 1709, 1687, 484 | github.com/cemu-project/Cemu/issues | bodies and comments | DC-021..024, 072 |
| S208 | Community graphic packs, WWHD folders | github.com/cemu-project/cemu_graphic_packs | every WWHD rules.txt name/description, two patches | DC-023, 030, table |
| S209 | Cemu 2.6 GeneralSettings2.cpp, GraphicPacksWindow2.cpp | github.com/cemu-project/Cemu/tree/v2.6/src/gui | labels | DC-027, 063 |
| S210 | Cemu 2.6 LatteRenderTarget.cpp, VPADController.cpp, VPADInputPanel.cpp | github.com/cemu-project/Cemu/tree/v2.6/src | screen and touch functions | DC-042, 043 |
| S211 | Recomp README GameCube-to-HD button table | (part of S212) | full | DC-044, MOD-047 |
| S212 | Recomp README, CHANGELOG, docs (gyro, gamepad-display, portable-save-states, overlay-controls), save_convenience.h, issues 859/868 titles | github.com/ZeldaWWHDRecomp/ZeldaWWHDRecomp | README full; others in part | DC-026, 051, 052, 065, 100..108 |
| S213 | EmuDeck Deck-Gamepad-Gyro.xml | github.com/dragoonDorise/EmuDeck/.../controllerProfiles | full | DC-050 |
| S214 | SteamDeckGyroDSU README, latest release | github.com/kmicki/SteamDeckGyroDSU | README top | DC-051 |
| S215 | Cemu 2.6 MainWindow.cpp, LaunchSettings.cpp, source tree | github.com/cemu-project/Cemu/tree/v2.6 | menus, keys, close; tree searched for state files | DC-053, 059, 060, 064 |
| S216 | EmuDeck emudeck_controller_steamdeck.vdf | github.com/dragoonDorise/EmuDeck/configs/steam-input | back-button and key bindings | DC-054 |
| S217 | EmuDeck cemu-hotkeys.csv | github.com/EmuDeck/emudeck.github.io/docs/tables | full; disagrees slightly with S216 on L4/R4 vs L5/R5 naming | DC-054 |
| S218 | Cemu 2.6 SDLControllerProvider.cpp | github.com/cemu-project/Cemu/tree/v2.6/src/input | hints | DC-071 |
| S219 | Recomp issues 148, 178, 214, 231, 757, 836, 1127 and open list; releases | github.com/ZeldaWWHDRecomp/ZeldaWWHDRecomp/issues | bodies, last comments | DC-101..107 |

Not independent: S110/S113 derive from S100. S205 is the EU manual, not US.

Blocked: none. Not reached: no Reddit or ProtonDB search was possible to useful effect; PDF page rendering (no pdftoppm).

A full capture is not proof of full review. Different URLs that repeat the same underlying evidence do not count as independent sources.
