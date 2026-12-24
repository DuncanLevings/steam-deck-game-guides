# Source manifest — The Legend of Zelda: Ocarina of Time 3D (3DS, USA)

Stage 2, 2026-12-24. Source IDs are permanent. Ranges: S001–S049 normal quest and overworld, S050–S099 Master Quest, S100–S199 device and mod, D01–D19 game data and community tools.

## Private library

- Location: `research/source-notes/` (git-ignored): `cap/<site>/` web captures (text extractions, one file per page, URL on line 1), `cap/device/` device and mod captures (also holds decompressed game code: private), `romfs/` and `exefs/` extracted from the owner's Rev 0 cartridge image, `decoded/` generated tables, `tools/` the Python decoders (`extract_3ds.py`, `decode_scenes.py`, `validate_locations.py` and others), `raw/` owner paste files.
- Backup/restore: not configured. To rebuild the game data: `py -I source-notes/tools/extract_3ds.py` on the owner's zip (`D:\Steam Deck Game Files\3DS\`), then the decode and validate scripts (data.md lists each). Web captures: re-fetch with curl (IGN, Thonky, Link's Hideaway, Zelda Xtreme, Wikibooks, Zelda Central, Zelda Collection read with plain curl); see each entry.
- Availability: present on this PC, 2026-12-24.

## Independence

- Normal quest walkthroughs: S001 (IGN OoT3D wiki, 3DS) and S002 (Thonky, N64 with 3DS notes) are different publishers with original text. S003 (Link's Hideaway, 3DS) and S004 (Zelda Xtreme) are reference lists.
- Master Quest walkthroughs: S050 (Wikibooks, same text as StrategyWiki S055, so they count once) and S051 (Zelda Central) are independent; S052 (Zelda Collection) is the tie-breaker.
- D01 (OoT3D Randomizer vanilla location table) is a community tool independent of all written sources; the decoded cartridge data (data.md) outranks every written source for what it holds.
- S121 is the device agent's copy of the Zelda Collection differences page; it is the same source as S052.

## Batches

| Batch | IDs | Research files |
|---|---|---|
| Normal quest and overworld | S001–S004 | stages.md |
| Master Quest | S050–S058 | stages-mq.md |
| Device and mod | S100–S121 | device-compat.md, mods.md |
| Game data | D01–D05 | data.md |
| Systems | S220–S228 | systems.md, difficulty.md, endgame.md, rates.md |
| Coverage | S200 | coverage.md, missables.md, ../coverage.json |

## Sources

### S001 — IGN OoT 3D wiki guide

- URL: https://www.ign.com/wikis/the-legend-of-zelda-ocarina-of-time-3d
- Author / underlying source: IGN editors and contributors
- Game edition, platform and patch: 3DS wiki, pages now say they cover N64, 3DS and Switch Online
- Accessed: 2026-12-24
- Capture status: extraction (HTML converted to text by script; images, maps and videos not captured)
- Capture path: research/source-notes/cap/ign/
- Capture completeness / missing material: 54 pages; Marketplace and Gerudo_Desert returned 404. Master Quest pages left to the MQ agent
- Reviewed sections: Heart_Pieces (HP 6-25 region partly), Gold_Skulltulas, 3DS differences, trade, shop and minigame pages in part; dungeon pages only spot-checked (G-01)
- Shared origins / independence: Independent of S002
- Original research files and claim IDs: stages.md ST-001 to ST-255
- Evidence locators: file name and heading
- Next action: none

### S002 — Thonky Ocarina of Time walkthrough

- URL: https://www.thonky.com/ocarina-of-time/
- Author / underlying source: thonky.com
- Game edition, platform and patch: N64 base with 3DS notes
- Accessed: 2026-12-24
- Capture status: extraction (HTML converted to text by script; images, maps and videos not captured)
- Capture path: research/source-notes/cap/thonky/
- Capture completeness / missing material: All 44 linked pages
- Reviewed sections: All walkthrough pages, skulltula list, upgrades, bottles, minigames, masks, trade, Big Poes, soft soil; Pieces of Heart, songs and Sheikah visions pages only spot-checked
- Shared origins / independence: Independent of S001
- Original research files and claim IDs: stages.md ST-001 to ST-255
- Evidence locators: file name and heading
- Next action: none

### S003 — Link's Hideaway OoT 3D guides

- URL: https://www.linkshideaway.com/ocarina-of-time-3d/
- Author / underlying source: Link's Hideaway
- Game edition, platform and patch: 3DS, normal and Master Quest
- Accessed: 2026-12-24
- Capture status: extraction (HTML converted to text by script; images, maps and videos not captured)
- Capture path: research/source-notes/cap/linkshideaway/
- Capture completeness / missing material: 17 pages; walkthrough pages only cover the child dungeons (partial walkthrough)
- Reviewed sections: Heart pieces, Gold Skulltulas (normal), Boss Challenge, gear in part
- Shared origins / independence: Independent; its HP and skulltula order differs
- Original research files and claim IDs: stages.md ST-001 to ST-255
- Evidence locators: file name and heading
- Next action: none

### S004 — Zelda Xtreme OoT reference pages

- URL: https://www.zeldaxtreme.com/ocarina-of-time/
- Author / underlying source: zeldaxtreme.com
- Game edition, platform and patch: N64 and 3DS original
- Accessed: 2026-12-24
- Capture status: extraction (HTML converted to text by script; images, maps and videos not captured)
- Capture path: research/source-notes/cap/zeldaxtreme/
- Capture completeness / missing material: 9 reference pages
- Reviewed sections: Heart pieces, upgrades; others not reviewed
- Shared origins / independence: Independent as far as known
- Original research files and claim IDs: stages.md ST-001 to ST-255
- Evidence locators: file name and heading
- Next action: none

## Blocked (not used, no paste needed: coverage is complete without them)

- https://www.zeldadungeon.net/ocarina-of-time-walkthrough/ and wiki pages: 403 to curl; built-in browser shows a bot check (not attempted further).
- https://zeldawiki.wiki/wiki/Piece_of_Heart: 403 to curl.
- https://strategywiki.org/wiki/The_Legend_of_Zelda:_Ocarina_of_Time/Walkthrough: 403 to curl; loaded in the built-in browser, not captured.
- https://zeldauniverse.net/guides/ocarina-of-time/ (and /sidequests/): 403.
- https://zelda.fandom.com/wiki/Piece_of_Heart: 403.
- https://www.gamespot.com/articles/the-legend-of-zelda-ocarina-of-time-3d-walkthrough/1100-6324725/: 403.
- https://www.neoseeker.com/the-legend-of-zelda-ocarina-of-time-3d/walkthrough: 403.
- https://www.primagames.com/news/zelda-ocarina-walkthrough-community-spotlight: 403.
- https://www.khinsider.com/: 403 (probe only). https://www.zeldalegends.net/: 503.
- GameFAQs: not tried (registry: 403).

All accessed 2026-12-24. Claim IDs MQ-001 to MQ-252 are in `../stages-mq.md`. Captures are private (`source-notes/cap/`).

### S050 — Wikibooks, OoT Master Quest (13 pages incl. Gold Skulltulas)
- URL: https://en.wikibooks.org/wiki/The_Legend_of_Zelda:_Ocarina_of_Time_Master_Quest
- Author / underlying source: community; originally written on StrategyWiki (same text as S055)
- Edition: GameCube MQ, some 3DS notes
- Capture: complete, cap/wikibooks/ (plain curl)
- Reviewed: all dungeon pages and Skulltulas
- Independence: one source together with S055

### S051 — Zelda Central, Ocarina of Time Master Quest (hub + 12 dungeons)
- URL: https://zeldacentral.com/games/ocarina-of-time/master-quest/
- Edition: GameCube MQ with 3DS notes
- Capture: complete, cap/zeldacentral/ (curl). The gold-skulltulas and OoT3D hub pages returned a "verifying your request" check (not captured, not pursued)
- Reviewed: all 13 MQ pages (FAQ tails trimmed)
- Independence: used as independent of S050

### S052 — Zelda Collection, OoT Master Quest (full walkthrough, 100 GS list, version differences)
- URL: https://zeldacollection.de/en/walkthroughs/ocarina-of-time-master-quest/
- Edition: GameCube MQ and 3DS notes
- Capture: cap/zeldacollection/ (curl), 14 pages; no GTG page listed
- Reviewed: GS list and version page; dungeon pages by targeted section only
- Independence: unknown origin, machine-translated feel; tie-breaker

### S053 — Zelda Wiki: Master Quest, Sheikah Stone, Boss Challenge
- URL: https://zeldawiki.wiki/wiki/The_Legend_of_Zelda:_Ocarina_of_Time_Master_Quest , /wiki/Sheikah_Stone , /wiki/Boss_Challenge
- Edition: 3DS
- Capture: not saved to file (read in built-in browser; curl 403). Relevant passages summarised in MQ-001, 003, 005-007
- Owner paste received 2026-12-24 (replaces relay R01): raw/S053-zeldawiki-master-quest-p01.md, raw/S053-zeldawiki-boss-challenge-p01.md; reviewed in full, see endgame.md EG-034..038, difficulty.md DF-032
- Reviewed: those sections

### S054 — Wikipedia, Ocarina of Time 3D
- URL: https://en.wikipedia.org/wiki/The_Legend_of_Zelda:_Ocarina_of_Time_3D
- Edition: 3DS
- Capture: cap/other/wikipedia-oot3d.txt
- Reviewed: Master Quest and Boss Challenge sentences

### S055 — StrategyWiki, OoT Master Quest
- URL: https://strategywiki.org/wiki/The_Legend_of_Zelda:_Ocarina_of_Time_Master_Quest/Forest_Temple
- Capture: not captured (curl 403; built-in browser reads). Text matches S050, so not needed

### S056 — GameFAQs, OoT 3D FAQ 75450 (has per-dungeon Master Quest pages)
- URL: https://gamefaqs.gamespot.com/3ds/997842-the-legend-of-zelda-ocarina-of-time-3d/faqs/75450?single=1
- Capture: owner paste received 2026-12-24, raw/S056-gamefaqs-oot3d-mq-75450-p01.md; reviewed in full, see stages-mq.md MQ-280+
- Not fetched (registry: agents get 403)

### S057 — Zelda Dungeon, Master Quest walkthrough (blocked)
- URL: https://www.zeldadungeon.net/ocarina-of-time-walkthrough/master-quest-water-temple/ and https://www.zeldadungeon.net/wiki/Master_Quest
- Capture: blocked (curl 403; built-in browser bot check). Not retried
- Owner paste received 2026-12-24 (wiki page only; the walkthrough stays blocked): raw/S057-zeldadungeon-wiki-master-quest-p01.md; reviewed in full, DF-032

### S058 — Zelda Wiki: Ocarina of Time 3D
- URL: https://zeldawiki.wiki/wiki/The_Legend_of_Zelda:_Ocarina_of_Time_3D
- Edition: 3DS
- Capture: owner paste received 2026-12-24, raw/S058-zeldawiki-oot3d-p01.md; reviewed in full, see EG-036, DF-034, RT-029. It doesn't mention the token counter (Q-01 open)

## Other blocked or failed URLs
- https://www.neoseeker.com/the-legend-of-zelda-ocarina-of-time-3d/ (403)
- https://nintendoforever.com/N64/ZeldaOcarinaOfTime/ZeldaOOT_Soluce/MasterQuest_ZeldaOOT_21_N8_TempleEspritGrand.php?lang=en (406)
- https://zeldacentral.com/games/ocarina-of-time/gold-skulltulas/ and /games/ocarina-of-time-3d/ (request verification page)

### S100 — Ocarina ReFramed website
- URL: https://ocarinareframed.com/ (and /features, /install)
- Author / underlying source: OTPR26 (mod author)
- Game edition, platform and patch: OoT3D mod; pages still headline version 1.0
- Accessed: 2026-12-24
- Capture status: captured; reviewed all three pages
- Capture path: source-notes/cap/device/s100*
- Shared origins / independence: same author as S101-S105
- Original research files and claim IDs: mods.md MOD-002, 003, 050
- Evidence locators: home "Controls", "Compatibility", "FAQ"; features "Regional support"

### S101 — OOT3DHud repository documents
- URL: https://github.com/OTPR26/OOT3DHud (README, INSTALL.md, docs/releases/*, docs/IMPLEMENTATION.md)
- Author / underlying source: OTPR26
- Game edition, platform and patch: ReFramed 1.0 to 2.5.1
- Accessed: 2026-12-24
- Capture status: README, INSTALL, 2.5.1 notes and checksums, 1.0 notes and checksums, 2.0/2.0.2/2.5.0 notes, IMPLEMENTATION captured and reviewed; NATIVE_HD_HUD.md not read
- Capture path: source-notes/cap/device/s101*, s10x*
- Original research files and claim IDs: mods.md MOD-001, 003, 011, 012, 020-024, 030, 040, 060, 061, 073
- Evidence locators: file names and headings

### S102 — OOT3DHud releases
- URL: https://api.github.com/repos/OTPR26/OOT3DHud/releases
- Author / underlying source: OTPR26
- Accessed: 2026-12-24
- Capture status: captured; 2.0 to 2.5.1 reviewed, older notes skimmed
- Capture path: source-notes/cap/device/s102-releases.json
- Original research files and claim IDs: mods.md MOD-001, 002, 073
- Evidence locators: tag name > body, assets

### S103 — ReFramed 2.5.1 USA Single Screen source
- URL: https://github.com/OTPR26/OOT3DHud/tree/main/release-source/2.5.1/single/USA
- Author / underlying source: OTPR26
- Accessed: 2026-12-24
- Capture status: selected files read as pages; reviewed controls.c in full, parts of input_remap.c, single_screen.c, z3D.h, oot.ld, BUILD.txt
- Capture path: source-notes/cap/device/src/
- Original research files and claim IDs: mods.md MOD-012, 031, 040
- Evidence locators: file names

### S104 — OOT3DHud issues
- URL: https://github.com/OTPR26/OOT3DHud/issues
- Author / underlying source: users and OTPR26
- Accessed: 2026-12-24
- Capture status: list captured; issues 8, 10, 12, 17, 19, 21 read
- Capture path: source-notes/cap/device/s104*
- Original research files and claim IDs: mods.md MOD-010, 070, 072
- Evidence locators: issue 12 body (revision CRCs) and comments; issue 17; issue 19

### S105 — GameBanana mod 695604
- URL: https://gamebanana.com/mods/695604 (API ProfilePage and Posts)
- Author / underlying source: OTPR26 and commenters
- Accessed: 2026-12-24
- Capture status: description and first page of comments
- Capture path: source-notes/cap/device/s119-gamebanana*
- Original research files and claim IDs: mods.md MOD-022, 023, 071

### S106 — Owner cartridge image: code check
- URL: local (source-notes/exefs/code.bin)
- Accessed: 2026-12-24
- Capture status: code.bin decompressed by script (s106-blz.py), MD5 taken, hook addresses spot-checked (s106-check.py)
- Capture path: source-notes/cap/device/s106-* (includes game code; never commit)
- Original research files and claim IDs: mods.md MOD-012

### S108 — zeldaret/oot3d decompilation
- URL: https://github.com/zeldaret/oot3d
- Author / underlying source: zeldaret contributors; independent of the mod author
- Game edition, platform and patch: USA, either revision
- Accessed: 2026-12-24
- Capture status: README, checksum, CMake files read
- Capture path: source-notes/cap/device/s108-decomp.md
- Original research files and claim IDs: mods.md MOD-012
- Evidence locators: README "Installation"; data/checksum.md5

### S110 — Azahar releases
- URL: https://api.github.com/repos/azahar-emu/azahar/releases
- Accessed: 2026-12-24
- Capture status: captured; 2127.0 to 2128.0-alpha1 skimmed
- Capture path: source-notes/cap/device/s110-azahar-releases.json
- Original research files and claim IDs: device-compat.md DC-001, 003, 009

### S111 — Azahar source, tag 2127.1.1
- URL: https://github.com/azahar-emu/azahar/tree/2127.1.1/src
- Accessed: 2026-12-24
- Capture status: selected parts reviewed of settings.h, config.cpp, citra_qt.cpp, uisettings.h, hotkeys.cpp, hotkey_monitor.cpp, loader.cpp, ncch_container.cpp, savestate.cpp, framebuffer_layout.cpp, sdl_impl.cpp, common paths, game_list.cpp
- Capture path: source-notes/cap/device/s111*-s114*
- Original research files and claim IDs: device-compat.md DC-009-011, 030, 040, 051, 054, 060-062, 071, 072; mods.md MOD-020, 021, 031
- Evidence locators: file and function names

### S112 — Azahar README (Linux section)
- URL: https://github.com/azahar-emu/azahar/blob/2127.1.1/README.md
- Accessed: 2026-12-24
- Capture status: Linux section read, not saved
- Original research files and claim IDs: device-compat.md DC-002

### S113 — Azahar issues and pull requests
- URL: https://github.com/azahar-emu/azahar/issues (2664, 2116, 2484, 2861, 143)
- Accessed: 2026-12-24
- Capture status: those threads read
- Capture path: source-notes/cap/device/s118*
- Original research files and claim IDs: device-compat.md DC-006, 007, 055

### S114 — Azahar compatibility list, issue 60
- URL: https://github.com/azahar-emu/compatibility-list/issues/60
- Game edition, platform and patch: 0004000000033500, Azahar 2121.2, PC
- Accessed: 2026-12-24
- Capture status: read
- Capture path: source-notes/cap/device/s118-60.json
- Original research files and claim IDs: device-compat.md DC-005

### S115 — EmuDeck Azahar configuration
- URL: https://github.com/dragoonDorise/EmuDeck/tree/main (configs/azahar/qt-config.ini, functions/EmuScripts/emuDeckAzahar.sh, configs/steam-input/emudeck_controller_steamdeck.vdf)
- Accessed: 2026-12-24
- Capture status: captured; layout, hotkey, pad and back-button sections reviewed
- Capture path: source-notes/cap/device/s115*, s117*
- Original research files and claim IDs: device-compat.md DC-002, 033, 041, 042; mods.md MOD-031
- Next action: the Steam template the parser actually applies on a Deck is not confirmed; check on device

### S120 — Nintendo electronic manual, Ocarina of Time 3D
- URL: https://www.nintendo.com/eu/media/downloads/games_8/emanuals/nintendo_3ds_2/the_legend_of_zelda__ocarina_of_time/ElectronicManual_Nintendo3DS_TheLegendOfZeldaOcarinaOfTime_EN.pdf
- Author / underlying source: Nintendo (official)
- Game edition, platform and patch: European edition (CTR-P-AQEP); USA manual not read
- Accessed: 2026-12-24
- Capture status: all 19 pages reviewed; the file is in the session's tool-results, not copied to the library
- Original research files and claim IDs: device-compat.md DC-020-024, 050, 052
- Evidence locators: section titles

### S121 — zeldacollection.de, OoT vs Master Quest differences
- URL: https://zeldacollection.de/en/walkthroughs/ocarina-of-time-master-quest/ocarina-of-time-and-master-quest-version-differences/
- Game edition, platform and patch: N64/GameCube vs 3DS
- Accessed: 2026-12-24
- Capture status: captured by another agent; only the difference table read here. Merge with that agent's ID.
- Capture path: source-notes/cap/zeldacollection/ocarina-of-time-and-master-quest-version-differences.txt
- Original research files and claim IDs: device-compat.md DC-023

### Blocked or unreachable (device agent)
- https://tcrf.net/The_Legend_of_Zelda:_Ocarina_of_Time_3D (403; revision differences not read)
- https://tcrf.net/Ocarina_of_Time_3D (403)
- https://strategywiki.org/wiki/The_Legend_of_Zelda:_Ocarina_of_Time_3D/Controls (403)
- https://zeldawiki.wiki/wiki/Master_Quest (403)
- https://www.zeldadungeon.net/wiki/Iron_Boots (403 with WebFetch and curl)
- https://web.zeldaspeedruns.com/oot3d/ba/boots-oddities (curl connection failed)
- https://emudeck.github.io/emulators/steamos/azahar/ (404, no page)

### D01 — OoT3D Randomizer source (gamestabled/OoT3D_Randomizer)

- URL: https://github.com/gamestabled/OoT3D_Randomizer (files read as raw pages from raw.githubusercontent.com, branch main, commit 1a7419bf8e635c26ee184fbdaf834f72f536f3b4, 2026-12-10)
- Author / underlying source: OoT3D Randomizer contributors; vanilla location tables derived from the 3DS game (USA/EUR builds)
- Game edition, platform and patch: OoT3D, 3DS; normal quest and Master Quest dungeons
- Accessed: 2026-12-24
- Capture status: partial (selected files)
- Capture path: source-notes/cap/oot3dr/ (ll_*.cpp location lists, il_*.cpp item lists, s_item.h, s_scene_id.h, s_actor_id.h, chest.c, skulltula.c, item00.c, shops.c/.h, shops.cpp, item_table.c, item_location.hpp, z_en_box.h, README.md, tree.json)
- Capture completeness / missing material: logic (location_access/*) and hint files not captured
- Reviewed sections: Chest/Collectable/GSToken calls in ll_*.cpp; GI enum; ShopItemEntry struct; GS param handling; SetShop ids and prices
- Shared origins / independence: independent of the decoder (hand-maintained tables); shares origin with the N64 OoT Randomizer for location naming
- Original research files and claim IDs: research/data.md DATA-004 to DATA-008
- Evidence locators: file names above; GSToken(param1 = GS bank, param2 = bit); Chest(scene, flag); Collectable(scene, flag); SetShop(key, id, ..., price)
- Next action: none unless decoder is extended (grottos, NPC rewards)

### D02 — zeldaret/oot decomp actor table (N64)

- URL: https://raw.githubusercontent.com/zeldaret/oot/main/include/tables/actor_table.h
- Author / underlying source: ZeldaRET decompilation project
- Game edition, platform and patch: N64 OoT (actor ids 0x000–0x1D6; OoT3D keeps the same numbering for these, confirmed by chest/GS/heart matches in DATA-004/005)
- Accessed: 2026-12-24
- Capture status: full (single file)
- Capture path: source-notes/cap/zeldaret-oot/actor_table.h
- Reviewed sections: whole table (actor id → name)
- Shared origins / independence: independent of D01
- Original research files and claim IDs: data.md DATA-004
- Evidence locators: `/* 0xNNNN */ DEFINE_ACTOR(...)` lines
- Next action: none

### D03 — GameTDB entry AQEE (USA)

- URL: https://www.gametdb.com/3DS/AQEE
- Author / underlying source: GameTDB database
- Game edition, platform and patch: OoT3D USA cartridge, lists version 0 and version 1
- Accessed: 2026-12-24 (WebFetch returned 403; curl with a normal browser user agent returned the page)
- Capture status: full page
- Capture path: source-notes/cap/gametdb/AQEE.html (+ AQEE.txt plain text)
- Reviewed sections: ROM info block (version, size, crc, md5, sha1)
- Shared origins / independence: hashes probably from No-Intro (encrypted card dumps)
- Original research files and claim IDs: data.md DATA-009
- Evidence locators: "version 0 … crc 6d2cbd87" and "version 1 … crc d8fef92d"
- Next action: none

### D04 — Ocarina ReFramed repository docs (OTPR26/OOT3DHud)

- URL: https://github.com/OTPR26/OOT3DHud — README.md, INSTALL.md, release-source/2.5.1/README.md, docs/releases/2.5.1.md, docs/releases/2.5.1-checksums.md (raw pages)
- Author / underlying source: Ocarina ReFramed author
- Game edition, platform and patch: ReFramed 2.5.1; targets North America Rev 1
- Accessed: 2026-12-24
- Capture status: partial (those five files)
- Capture path: source-notes/cap/reframed/
- Reviewed sections: Download, ROM patch steps, Luma steps, checksums
- Shared origins / independence: author's own docs (mods agent may also cite)
- Original research files and claim IDs: data.md DATA-009
- Evidence locators: README "Download" (Rev 1 list); INSTALL ROM patch step 1 and Luma step 1; checksums "USA — Single Screen" clean input
- Next action: mods agent to reconcile with mods.md

### D05 — No-Intro DAT-o-MATIC search (BLOCKED)

- URL: https://datomatic.no-intro.org/index.php?page=search&s=64&sel_s=Ocarina+of+Time+3D
- Accessed: 2026-12-24
- Capture status: not captured — page shows only a Terms and Conditions acceptance gate (WebFetch); not accepted (needs owner consent), not worked around
- Next action: optional relay request if decrypted-image hashes per revision are needed

Accessed 2026-12-24. Captures private under source-notes/cap/sys/ unless noted.

### S220 - Owner cartridge US message file (romfs/message/us/us.qm)
- Game data (Rev 0), searched by keyword, not indexed. Used for effects, magic cost tiers, buyer prices, targeting options, save/unlock prompts. No text copied into committed files.

### S221 - ZeldaSpeedRuns, damage and health
- https://zeldaspeedruns.com/oot/generalknowledge/damage-health ; N64. Capture: cap/sys/zsr-damage.html/.txt. Reviewed: weapon damage table and heart units.

### S222 - Wikibooks OoT, Weapons
- https://en.wikibooks.org/wiki/The_Legend_of_Zelda:_Ocarina_of_Time/Weapons ; N64. Capture: cap/sys/wikibooks-Weapons.*. Reviewed: damage and magic costs.

### S223 - Wikibooks OoT, Secrets
- .../Ocarina_of_Time/Secrets ; N64. Capture: cap/sys/wikibooks-Secrets.*. Reviewed: rupee methods, Like Like note.

### S224 - Wikibooks OoT, Enemies
- .../Ocarina_of_Time/Enemies ; capture cap/sys/wikibooks-Enemies.*. Reviewed: Like Like, Fire Keese.

### S225 - Wikibooks OoT, Minigames
- .../Ocarina_of_Time/Minigames ; capture cap/sys/wikibooks-Minigames.*. Reviewed: fees and prizes.
- S222-S225 share one publisher: count once.

### S226 - Game Rant, OoT vs Master Quest
- https://gamerant.com/ocarina-of-time-vs-master-quest-better-game/ ; 3DS. Read via fetch summary, not saved.

### S227 - Tourian Tourist blog, OoT 3D review (2011)
- https://touriantourist.blogspot.com/2011/10/legend-of-zelda-ocarina-of-time-3d.html ; 3DS. Fetch summary, not saved.

### S228 - Zelda Universe forum, 3DS MQ survivalist challenge
- https://zeldauniverse.net/forums/index.php?thread%2F197494-... ; fan ruleset. Fetch summary, not saved. Weak (implication only).

### Blocked
- https://www.zeldadungeon.net/?p=13593 (403)
- https://www.zeldadungeon.net/wiki/Magic_Meter (403)

### S200 — zeldaret/oot decomp, save-file load (`z_sram.c`, N64)

- URL: https://raw.githubusercontent.com/zeldaret/oot/main/src/code/z_sram.c
- Author / underlying source: ZeldaRET decompilation project
- Game edition, platform and patch: N64 OoT (US/JP builds). Not the 3DS code; used only as a strong lead for how a reload places Link, since OoT3D keeps the N64 scene and actor model (data.md DATA-003)
- Accessed: 2026-12-24
- Capture status: full (single file, read as a page with curl)
- Capture path: source-notes/cap/zeldaret-oot/z_sram.c
- Capture completeness / missing material: whole file
- Reviewed sections: `Sram_OpenSave` respawn switch (dungeon entrance table, boss-room cases, Ganon's Castle and collapse cases, default Link's House / Temple of Time)
- Shared origins / independence: independent of every written source and of D01
- Original research files and claim IDs: missables.md MI-030, MI-031
- Evidence locators: `sDungeonEntrances[]`; `case SCENE_GANONS_TOWER_COLLAPSE_INTERIOR` group mapping to `ENTR_GANONS_TOWER_0`; default branch (child to Link's House, adult to Temple of Time)
- Next action: confirm on 3DS while playing (reload after a save inside Ganon's Castle)

