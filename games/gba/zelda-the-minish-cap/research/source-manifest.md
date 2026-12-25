# Source manifest — The Minish Cap (GBA, USA)

Merged 2026-12-25 from the four Stage 2 fragments in source-notes/ (manifest-data.md, manifest-stages.md, manifest-systems.md, manifest-device.md). ID ranges: D00–D19 game data, S001–S049 walkthroughs, S050–S099 collectibles and systems, S100–S199 device, S200–S299 patches.

## Private library

- Location: research/source-notes/ (git-ignored): cap/ (page captures), decomp/tmc (zeldaret/tmc clone), mods/ (patch readmes and repo text), tools/ (decoders), decoded/ (tables from the ROM).
- Backup/restore: not configured. Restore: re-clone zeldaret/tmc (git clone --depth 1), re-run the decoders in tools/ against the owner's dump in D:\Steam Deck Game Files\GBA\Games\, re-capture pages from the URLs below.
- Availability: present on this machine (2026-12-25).

A full capture is not proof of full review. Different URLs that repeat the same underlying evidence do not count as independent sources.

## Game data

### D00 — Owner's ROM dump (not a downloadable source)

- URL: none (owner-supplied file)
- Author / underlying source: owner's No-Intro dump, `Legend of Zelda, The - The Minish Cap (USA).zip`
- Game edition, platform and patch: GBA USA, `BZME` rev 0, SHA-1 `b4bd50e4131b027c334547b4524e2dbbd4227130`
- Accessed: 2026-12-25
- Capture status: raw (working copy outside the repo: `D:\Steam Deck Game Files\GBA\Games\Zelda - The Minish Cap\`)
- Capture path: as above; never copied into the repo
- Capture completeness / missing material: complete
- Reviewed sections: tables listed in `research/data.md` DATA-002 to DATA-011
- Shared origins / independence: primary evidence
- Original research files and claim IDs: `data.md` DATA-001–DATA-011
- Evidence locators: ROM offsets given per claim
- Next action: none; re-run the decoders in `source-notes/tools/` after any patch toggle research (Reborn / Definitive Edition change these tables)

### D01 — zeldaret/tmc (matching decompilation)

- URL: https://github.com/zeldaret/tmc
- Author / underlying source: zeldaret community
- Game edition, platform and patch: builds USA, EU, JP and demos; `tmc.sha1` = the owner's dump exactly
- Accessed: 2026-12-25 (shallow clone, commit `beaf1ade00984b666fd625ba0c76686eae75cc69`, 2026-11-22)
- Capture status: raw
- Capture path: `research/source-notes/decomp/tmc/` (git-ignored). Restore: `git clone --depth 1 https://github.com/zeldaret/tmc` into that folder
- Capture completeness / missing material: complete source tree; binary assets are extracted from the ROM at build time and were not built (the ROM is read directly instead)
- Reviewed sections: `include/` (item, kinstone, room, object, npc, enemy, droptables, figurineMenu, definitions), `data/map/entity_headers.s`, `data/const/game_2.s`, `asm/src/code_08001A7C.s` (fuser lists, `GetFuserId`), `asm/src/intr.s` (collision lookup), `src/` files: common.c, kinstone.c, gameData.c, itemUtils.c, itemMetaData.c, droptables.c, enemy.c, collision.c, fileselect.c, object/figurineDevice.c, object/graveyardKey.c, object/heartContainer.c, npc/bladeBrothers.c, npc/goronMerchant.c, enemy/businessScrub.c, playerItem/playerItemSword.c, roomInit.c; `translations/USA.json` (only for fuser names and item ids; no text copied); `assets/assets.json` (region offsets)
- Shared origins / independence: derived from the same ROM; used for structure and names, with values read from the ROM and checked against the decomp's own text (3,198/3,198 room records, 211/211 enemy health values, all five drop tables byte-exact)
- Original research files and claim IDs: `data.md` DATA-001–DATA-011
- Evidence locators: file and symbol names in each claim
- Next action: none

### D02 — Minish Cap Randomizer (minishmaker/randomizer), `default.logic`

- URL: https://github.com/minishmaker/randomizer (file `RandomizerCore/Resources/default.logic`, `RandomizerCore/Core/Constants.cs`, `Randomizer/Parser/Parser.cs`)
- Author / underlying source: minishmaker team
- Game edition, platform and patch: **EU** ROM (`BZMP`); logic version "1.0.0 RC 2.1"
- Accessed: 2026-12-25 (shallow clone, commit `ac14b4e86c69cde58f8f324ccf0dc90fc7321f6a`, 2025-03-22); source text only, no binaries
- Capture status: raw
- Capture path: `research/source-notes/decomp/randomizer/` (git-ignored). Restore: `git clone --depth 1 https://github.com/minishmaker/randomizer`
- Capture completeness / missing material: complete
- Reviewed sections: location list after "End of the mess" (533 item locations + 33 helpers), kinstone shape totals (`REDWTOTAL` etc.), item and kinstone enums, address parser
- Shared origins / independence: independent of the decomp (hand-built location list for the EU ROM); used as the validation key for item contents
- Original research files and claim IDs: `data.md` DATA-003, DATA-004, DATA-005, DATA-006, DATA-009
- Evidence locators: location names (e.g. `Town_Bell_HP`, `Hills_Fusion_Chest`), define names
- Next action: none. Known label errors found: map/compass swapped in three dungeons; two Crenel water-cave chests in EU order

## Walkthroughs

### S001 - Zelda Dungeon, The Minish Cap Walkthrough
- URL: https://www.zeldadungeon.net/the-minish-cap-walkthrough/ (deepwood-shrine, cave-of-flames, fortress-of-winds, temple-of-droplets, palace-of-winds, dark-hyrule-castle)
- Author / underlying source: Zelda Dungeon; page published 2014-12, modified 2023-08
- Game edition, platform and patch: GBA; region not stated
- Accessed: 2026-12-25
- Capture status: raw
- Capture path: cap/zd/ (txt/), cap/trim/zd-*.txt
- Capture completeness / missing material: all 6 chapter pages and index; images and maps not captured; separate figurine, bosses and Goron pages not captured
- Reviewed sections: all 6 chapters, end to end
- Shared origins / independence: independent of S002 (different piece numbering, order and wording)
- Original research files and claim IDs: stages.md, missables.md
- Evidence locators: [S001 page > section number]
- Next action: none

### S002 - Zelda Central, The Minish Cap walkthrough and reference pages
- URL: https://zeldacentral.com/games/the-minish-cap/walkthrough/ (19 chapters); reference pages heart-piece-locations, kinstone-fusions, figurines, checklist, items-equipment, collectibles/goron-quest, bottle-locations, golden-enemies
- Author / underlying source: Zelda Central; published 2025-07, modified 2026-12
- Game edition, platform and patch: GBA; notes European differences
- Accessed: 2026-12-25
- Capture status: raw
- Capture path: cap/zc/ (txt/, w-* walkthrough, r-* reference), cap/trim/zc-*.txt
- Capture completeness / missing material: full walkthrough and the reference pages above; images not captured; other collectible pages not captured
- Reviewed sections: all 19 chapters end to end; reference pages searched for missables and placement only
- Shared origins / independence: second complete walkthrough. Recent site; spot-check single claims against data
- Original research files and claim IDs: stages.md, missables.md
- Evidence locators: [S002 chapter-stem or r-page]
- Next action: none (collectibles batch may review the reference pages in full)

### S003 - Thonky, The Legend of Zelda: The Minish Cap walkthrough
- URL: https://www.thonky.com/zelda-minish-cap/
- Author / underlying source: Thonky.com
- Game edition, platform and patch: GBA
- Accessed: 2026-12-25
- Capture status: raw (31 subpages)
- Capture path: cap/thonky/ (txt/)
- Capture completeness / missing material: all linked subpages; images not captured
- Reviewed sections: completing-the-sword, goron-sidequest, source-of-the-flow, royal-crypt (Hyrule Town), dark-hyrule-castle (start), vaati-final-boss (end), carlov-figurines (rules), gear-upgrades (Light Arrows), kinstone-fusion (searched). Other pages NOT reviewed
- Shared origins / independence: independent wording; usable as a third walkthrough
- Original research files and claim IDs: stages.md ST-160 to ST-203, missables.md MI-001 to MI-006
- Evidence locators: [S003 page]
- Next action: review fully if a phase needs a third opinion (for example C-05)

### S004 - Zelda Xtreme, Minish Cap walkthrough
- URL: https://www.zeldaxtreme.com/minish-cap/walkthrough/
- Game edition, platform and patch: GBA
- Accessed: 2026-12-25
- Capture status: raw (one condensed page)
- Capture path: cap/zx/
- Reviewed sections: searched for gates and missables only
- Original research files and claim IDs: stages.md C-08
- Next action: none

### S005 - Zelda Dungeon Wiki, Gregal
- URL: https://www.zeldadungeon.net/wiki/Gregal
- Accessed: 2026-12-25
- Capture status: raw
- Capture path: cap/misc/zdw-gregal.html
- Reviewed sections: article body
- Shared origins / independence: same site as S001; do not count the pair as two sources
- Original research files and claim IDs: missables.md MI-001
- Next action: none

### S006 - Zelda Dungeon forums, "Guide: Missable Items for 100% Completion" (illmatic, 2011)
- URL: https://www.zeldadungeon.net/forum/threads/guide-missable-items-for-100-completion.19975/
- Accessed: 2026-12-25
- Capture status: raw (first page)
- Capture path: cap/misc/zdforum.html
- Reviewed sections: Minish Cap entry of the first post
- Original research files and claim IDs: missables.md MI-001
- Next action: none

### S007 - Search-result summaries (pages not read)
- URL: zeldawiki.wiki Permanently_Missable_Items (403), zeldauniverse.net thread 91860 (403), tcrf.net regional differences
- Accessed: 2026-12-25
- Capture status: blocked / not captured
- Reviewed sections: search-tool summaries only
- Original research files and claim IDs: missables.md MI-003, MI-004, MI-007 (all leads)
- Next action: owner paste of the Zelda Wiki missables page if MI-003 or MI-004 matters

## Collectibles and systems

### S050 — Thonky, The Minish Cap guide
- URL: https://www.thonky.com/zelda-minish-cap/ (kinstone-fusion, carlov-figurines, pieces-of-heart, swiftblade-tiger-scrolls, gear-upgrades, great-fairies, wind-crests, goron-sidequest, items-equipment, magic-boomerang, phonograph-sound-test, find-a-ghost, completing-the-sword)
- Author / underlying source: Thonky.com
- Game edition: GBA (US terms)
- Accessed: 2026-12-25
- Capture status: raw
- Capture path: source-notes/cap/thonky/ (html + txt)
- Capture completeness: listed pages whole; not every walkthrough page reviewed
- Reviewed sections: kinstone, figurines, hearts, scrolls, gear, fairies, crests, Goron, items, boomerang
- Original research files: coverage.md, systems.md, rates.md

### S051 — Zelda Wiki, Kinstone Fusion
- URL: https://zeldawiki.wiki/wiki/Kinstone_Fusion
- Accessed: 2026-12-25 (built-in browser; curl 403)
- Capture status: extraction
- Capture path: source-notes/cap/zeldawiki/extraction-notes.md
- Reviewed sections: whole article on screen; stone shapes are images and were not read
- Independence: cites the Nintendo Power guide; independent of S050
- Original research files: coverage.md (CV-100..), systems.md (SY-010..)

### S052 — Zelda Wiki, system articles
- URL: https://zeldawiki.wiki/wiki/ + Figurine_Gallery, Secret_Seashell, Picolyte, Kinstone_Piece, Tiger_Scroll, Tingle_Trophy, Joy_Butterfly, Charm_(The_Minish_Cap), Mirror_Shield, Minish_Portal
- Accessed: 2026-12-25 (built-in browser)
- Capture status: extraction
- Capture path: source-notes/cap/zeldawiki/extraction-notes.md
- Original research files: all five

### S053 — Zelda Central, The Minish Cap checklist/heart/figurine/bottle/fusion pages
- URL: https://zeldacentral.com/games/the-minish-cap/
- Accessed: 2026-12-25 (captured by the walkthrough agent; may carry another ID in its manifest: same source, count once)
- Capture status: raw
- Capture path: source-notes/cap/zc/
- Reviewed sections: parts of r-checklist, r-figurines, r-heart-piece-locations, r-kinstone-fusions, r-bottle-locations (partial)

### S054 — Zelda's Palace, The Minish Cap tips
- URL: https://www.zeldaspalace.com/theminishcap/pieces_of_heart.php and bottles.php
- Accessed: 2026-12-25
- Capture status: raw
- Capture path: source-notes/cap/other/ (zeldaspalace-hp, zp-bottles)
- Shared origins: translated from a French site; independent wording
- Original research files: coverage.md, rates.md

### S055 — ZeldaSpeedRuns, TMC 100% route
- URL: https://zeldaspeedruns.com/tmc/routes/100
- Version: route written for the Japanese release; page marked under construction
- Accessed: 2026-12-25
- Capture status: raw
- Capture path: source-notes/cap/other/zsr-100.*
- Use: stone totals, fickle/shared fusers, farming

### S056 — ZeldaSpeedRuns, Cucco Minigame glitches
- URL: https://www.zeldaspeedruns.com/tmc/misc/cucco-minigame
- Accessed: 2026-12-25 (WebFetch summary)
- Capture status: partial
- Use: exclusion list only

### S057 — zeldaret/tmc decompilation
- URL: https://github.com/zeldaret/tmc (commit beaf1ad, local copy made by the data agent)
- Capture path: source-notes/decomp/tmc/
- Reviewed: figurineDevice.c, cuccoMinigame.c, droptables.c, itemUtils.c, common.c (fuser offers), collision.c, playerItemBottle.c, player.c, game.c, gameUtils.c, main.c, pauseMenu.c, gameData.c
- Note: not validated here against the owner's ROM; the data agent does that. A wikibooks Kinstone stub was also read (cap/other) and adds nothing.

## Device and patches

### S100 — EmuDeck hotkey docs (reused, FE8 S021)

- URL: https://emudeck.github.io/controls-and-hotkeys/steamos/hotkeys
- Author / underlying source: EmuDeck
- Game edition, platform and patch: RetroArch Flatpak
- Accessed: 2026-12-13
- Capture status: reused summary
- Capture path: games/gba/fire-emblem-sacred-stones/research/source-notes/cap/steamdeck/
- Capture completeness / missing material: summary only
- Reviewed sections: hotkey list
- Shared origins / independence: independent
- Original research files and claim IDs: device-compat DC-002
- Evidence locators: hotkey table
- Next action: none

### S101 — RetroArch releases and Steam news

- URL: https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=1118310 ; https://github.com/libretro/RetroArch/releases
- Author / underlying source: libretro
- Game edition, platform and patch: RetroArch
- Accessed: 2026-12-25
- Capture status: not captured
- Capture path: -
- Capture completeness / missing material: -
- Reviewed sections: latest tag, newest announcements
- Shared origins / independence: same publisher
- Original research files and claim IDs: DC-003
- Evidence locators: tag v1.22.2; news item 1.21.0
- Next action: check version on device

### S102 — Libretro mGBA core docs

- URL: https://docs.libretro.com/library/mgba/
- Author / underlying source: libretro
- Game edition, platform and patch: mGBA core
- Accessed: 2026-12-25
- Capture status: not captured
- Capture path: -
- Capture completeness / missing material: -
- Reviewed sections: core options, saves, BIOS, patching
- Shared origins / independence: independent
- Original research files and claim IDs: DC-010, DC-030
- Evidence locators: Core options; Saves
- Next action: none

### S103 — mGBA issue tracker

- URL: https://github.com/mgba-emu/mgba/issues (#2593, #1935, #1888, #1585, #1556, #3003)
- Author / underlying source: mGBA users and maintainers
- Game edition, platform and patch: various builds
- Accessed: 2026-12-25
- Capture status: not captured
- Capture path: -
- Capture completeness / missing material: title search for Minish Cap only
- Reviewed sections: bodies and last comments
- Shared origins / independence: independent reports
- Original research files and claim IDs: DC-020 to DC-022
- Evidence locators: issue numbers
- Next action: none

### S104 — zeldaret/tmc decompilation

- URL: https://github.com/zeldaret/tmc (local clone beaf1ade)
- Author / underlying source: zeldaret
- Game edition, platform and patch: USA
- Accessed: 2026-12-25
- Capture status: local clone (game-data batch)
- Capture path: source-notes/decomp/tmc/
- Capture completeness / missing material: read only the files cited
- Reviewed sections: src/main.c, src/save.c, BigGoron3 script
- Shared origins / independence: base of S200
- Original research files and claim IDs: DC-030, DC-050
- Evidence locators: SOFT_RESET_KEYS; EEPROMConfigure(0x40)
- Next action: none

### S105 — RetroArch source defaults (reused, FE8 S022)

- URL: https://github.com/libretro/RetroArch (config.def.h, config.def.keybinds.h, platform_unix.c)
- Author / underlying source: libretro
- Game edition, platform and patch: RetroArch master
- Accessed: 2026-12-13
- Capture status: reused capture
- Capture path: games/gba/fire-emblem-sacred-stones/research/source-notes/cap/steamdeck/
- Capture completeness / missing material: raw files
- Reviewed sections: rewind, auto state, pause_nonactive, autosave
- Shared origins / independence: independent
- Original research files and claim IDs: DC-031, DC-041, DC-072
- Evidence locators: DEFAULT_* constants
- Next action: none

### S106 — Repo deck kit README

- URL: deck/README.md
- Author / underlying source: this repo
- Game edition, platform and patch: Steam Deck
- Accessed: 2026-12-25
- Capture status: in repo
- Capture path: deck/README.md
- Capture completeness / missing material: -
- Reviewed sections: Gaming Mode, Desktop Mode
- Shared origins / independence: own project
- Original research files and claim IDs: DC-070, DC-071
- Evidence locators: Gaming Mode section
- Next action: device trial

### S200 — The Minish Cap Reborn repository

- URL: https://github.com/Admentus64/The-Minish-Cap-Reborn
- Author / underlying source: Admentus
- Game edition, platform and patch: 1.1 source
- Accessed: 2026-12-25
- Capture status: depth-4 clone
- Capture path: source-notes/mods/reborn/ (diff: source-notes/mods/reborn.diff)
- Capture completeness / missing material: binary assets not reviewed; no releases
- Reviewed sections: README, code and map diff vs cd2b8d4b
- Shared origins / independence: same author as S204
- Original research files and claim IDs: mods MOD-001, MOD-010 to MOD-026
- Evidence locators: src/, data/
- Next action: spot-check in play

### S201 — GitHub API metadata and compare for S200

- URL: https://api.github.com/repos/Admentus64/The-Minish-Cap-Reborn/compare/zeldaret:master...reborn
- Author / underlying source: GitHub
- Game edition, platform and patch: 1.1
- Accessed: 2026-12-25
- Capture status: not captured
- Capture path: -
- Capture completeness / missing material: -
- Reviewed sections: commits, fork parent
- Shared origins / independence: same as S200
- Original research files and claim IDs: MOD-001
- Evidence locators: 3 commits ahead
- Next action: none

### S202 — Reborn English text vs US script

- URL: translations/ in S200
- Author / underlying source: Admentus
- Game edition, platform and patch: 1.1
- Accessed: 2026-12-25
- Capture status: generated diff (in-game text, never commit)
- Capture path: source-notes/mods/trdiffus.txt
- Capture completeness / missing material: English only
- Reviewed sections: all differing keys
- Shared origins / independence: part of S200
- Original research files and claim IDs: MOD-021, MOD-023, MOD-024
- Evidence locators: keys /4/10, /79/95
- Next action: none

### S203 — Patcher64+ Tool releases and ReadMe

- URL: https://github.com/Admentus64/Patcher64Plus-Tool
- Author / underlying source: Admentus
- Game edition, platform and patch: tool v25.3.7
- Accessed: 2026-12-25
- Capture status: not captured
- Capture path: -
- Capture completeness / missing material: ReadMe skimmed
- Reviewed sections: Minish Cap section, releases
- Shared origins / independence: same author
- Original research files and claim IDs: MOD-002
- Evidence locators: ReadMe: THE MINISH CAP REDUX
- Next action: owner downloads

### S204 — Patcher64+ Minish Cap patch list and options script

- URL: Patcher64Plus-Tool: Files/Games/The Minish Cap/Patches.json, Info.txt; Files/Scripts/Options/The Minish Cap.psm1
- Author / underlying source: Admentus
- Game edition, platform and patch: Reborn 1.1
- Accessed: 2026-12-25
- Capture status: text files
- Capture path: source-notes/mods/reborn-p64/
- Capture completeness / missing material: reborn.bps deliberately not downloaded
- Reviewed sections: whole files
- Shared origins / independence: same author
- Original research files and claim IDs: MOD-002, MOD-003, MOD-025
- Evidence locators: "revision": "Rev 0 (PAL)"
- Next action: none

### S205 — Patcher64+ changelog

- URL: Patcher64Plus-Tool: Info/Changelog.txt
- Author / underlying source: Admentus
- Game edition, platform and patch: tool history
- Accessed: 2026-12-25
- Capture status: text file
- Capture path: source-notes/mods/reborn-p64/Changelog.txt
- Capture completeness / missing material: Minish Cap lines only
- Reviewed sections: rename, 1.1 update
- Shared origins / independence: same author
- Original research files and claim IDs: MOD-001
- Evidence locators: v24.0.2 entry
- Next action: none

### S206 — Patcher64+ game list and patch logic

- URL: Patcher64Plus-Tool: Files/Games/Games.json, Files/Scripts/Patch.psm1, Common.psm1
- Author / underlying source: Admentus
- Game edition, platform and patch: tool
- Accessed: 2026-12-25
- Capture status: not captured
- Capture path: -
- Capture completeness / missing material: relevant lines only
- Reviewed sections: Minish Cap revisions; downgrade step
- Shared origins / independence: same author
- Original research files and claim IDs: MOD-003
- Evidence locators: Games.json revision entries
- Next action: none

### S210 — Definitive Edition author readme (copy)

- URL: https://github.com/mstan/MinishCapRecomp/blob/HEAD/patches/definitive14/AUTHOR_README.txt (and NOTICE.md)
- Author / underlying source: Zeldafangirl; copy redistributed by mstan
- Game edition, platform and patch: 1.4, USA/Europe
- Accessed: 2026-12-25
- Capture status: text files
- Capture path: source-notes/mods/de/
- Capture completeness / missing material: complete readme; patch not downloaded
- Reviewed sections: all
- Shared origins / independence: original is the S211 archive
- Original research files and claim IDs: MOD-030 to MOD-049
- Evidence locators: feature headings, update notes
- Next action: compare with owner's archive readme

### S211 — romhacking.net hack 9976

- URL: https://www.romhacking.net/hacks/9976/
- Author / underlying source: Zeldafangirl
- Game edition, platform and patch: 1.4
- Accessed: 2026-12-25
- Capture status: blocked
- Capture path: -
- Capture completeness / missing material: page unread (HTTP 403; in-app browser denied by permission check)
- Reviewed sections: none
- Shared origins / independence: original release page
- Original research files and claim IDs: MOD-030
- Evidence locators: -
- Next action: relay R01 / owner

### S212 — MinishCapRecomp repository page and search snippet

- URL: https://github.com/mstan/MinishCapRecomp ; web search result for romhacking.net/hacks/9976
- Author / underlying source: mstan; search engine
- Game edition, platform and patch: DE 1.4
- Accessed: 2026-12-25
- Capture status: not captured
- Capture path: -
- Capture completeness / missing material: summaries only
- Reviewed sections: DE section; snippet
- Shared origins / independence: depends on S211
- Original research files and claim IDs: MOD-030, MOD-045
- Evidence locators: release date 2026-09-08 (snippet)
- Next action: confirm date and version

### S213 — MinishCapRecomp description of DE behaviour

- URL: https://github.com/mstan/MinishCapRecomp
- Author / underlying source: mstan
- Game edition, platform and patch: DE 1.4
- Accessed: 2026-12-25
- Capture status: not captured
- Capture path: -
- Capture completeness / missing material: fetch summary
- Reviewed sections: DE section
- Shared origins / independence: same as S212
- Original research files and claim IDs: MOD-045
- Evidence locators: Select/map note
- Next action: check in play

### S220 — Reddit: Definitive Edition release thread

- URL: https://www.reddit.com/r/zelda/comments/1wa7v4s/mc_minish_cap_definitive_edition_rom_hack_quick/
- Author / underlying source: Zeldafangirl (per slate)
- Game edition, platform and patch: DE
- Accessed: 2026-12-25
- Capture status: raw (owner paste, 2026-12-25)
- Capture path: source-notes/raw/S220-de-release-thread-p01.md
- Capture completeness / missing material: unread
- Reviewed sections: post and all comments (mods.md MOD-082 to MOD-084)
- Shared origins / independence: -
- Original research files and claim IDs: MOD-056
- Evidence locators: -
- Next action: none

### S221 — Reddit: Definitive Edition player report

- URL: https://www.reddit.com/r/zelda/comments/1y5dc5u/mc_definitive_edition_rom_hack/
- Author / underlying source: player
- Game edition, platform and patch: DE
- Accessed: 2026-12-25
- Capture status: raw (owner paste, 2026-12-25)
- Capture path: source-notes/raw/S221-de-player-report-p01.md
- Capture completeness / missing material: unread
- Reviewed sections: post and all comments (mods.md MOD-082 to MOD-084)
- Shared origins / independence: -
- Original research files and claim IDs: MOD-056
- Evidence locators: -
- Next action: none
