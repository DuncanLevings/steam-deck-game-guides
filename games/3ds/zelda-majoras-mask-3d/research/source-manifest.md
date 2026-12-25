# Source manifest — The Legend of Zelda: Majora's Mask 3D (3DS, USA)

Stage 2, 2026-12-24. Source IDs are permanent. Ranges: S001–S049 walkthroughs and collectible lists, S050–S099 systems, S100–S149 Project Restoration, S200–S249 device and emulator, S300–S349 coverage reconciliation, D01–D19 game data and community tools.

## Private library

- Location: `research/source-notes/` (git-ignored): `cap/<site>/` web captures (text, URL on line 1 where saved), `romfs/` and `exefs/` extracted from the owner's v1.0 cartridge image, `decoded/` generated tables (incl. `messages-us.txt`, the game's own US text: never copied into committed files), `tools/` the Python decoders, `manifest-*.md` the agents' raw manifest entries merged below.
- Backup/restore: not configured. To rebuild the game data: `py -3 -I source-notes/tools/extract_3ds.py` on the owner's zip (`D:\Steam Deck Game Files\3DS\`), then `lzs.py`, `decode_scenes.py`, `validate_locations.py`, `summarise.py`, `decode_shop_prices.py` and `sys_gmsg.py` (data.md DATA-002 table). Web captures: re-fetch with curl (Gamer Guides, Link's Hideaway, IGN, Thonky, Zelda Xtreme, Prima, Zelda Central read with plain curl); Zelda Dungeon and GBAtemp need the built-in browser.
- Availability: present on this PC, 2026-12-24.

## Independence

- Walkthroughs: S001 (Gamer Guides, 3DS) and S002 (Link's Hideaway, 3DS) are the two complete, independent 3DS walkthroughs. S003 (IGN), S004 (Thonky), S005 (Zelda Xtreme) and S006 (Zelda Dungeon) are cross-checks and are largely N64 text with 3DS notes.
- Systems: S051 (Prima eGuide) and S052 (Gamer Guides) are independent publishers. **S052 is the same source as S001** (same guide, captured by two agents), and **S206 is the same source as S052**. **S207 is part of S051** (Prima). **S200 and S050 are the same Nintendo e-manual** (USA and EU PDFs, same content). Each counts once.
- S053/S054 (Zelda Central) are one voice, mostly N64; treat as N64 unless stated.
- Project Restoration: S100–S105 and D02/D03 are one author (leoetlino). S110–S112 are other single-screen mods surveyed for MM3D.
- Game data: D06 (MM3D randomizer vanilla location table) is independent of all written sources; D01 (N64 decomp) supplies formats, checked against the dump. The decoded cartridge data and game text (S060) outrank every written source for what they hold.

## Batches

| Batch | IDs | Research files |
|---|---|---|
| Walkthroughs | S001–S006 | stages.md |
| Systems | S050–S060 | systems.md, difficulty.md, endgame.md, rates.md |
| Project Restoration | S100–S112 | mods.md |
| Device | S200–S207 | device-compat.md |
| Game data | D01–D06 | data.md |
| Coverage | S300 | coverage.md, missables.md |

## Blocked (Stage 2)

- zeldadungeon.net: 403 to curl and WebFetch; readable in the built-in browser (S006).
- zeldawiki.wiki, strategywiki.org: 403. en.wikibooks.org: 429. Not needed.
- gbatemp.net: 403 to WebFetch; thread read in the built-in browser (S110).
- gamebanana.com/tuts/19457: body didn't render. api.github.com: unauthenticated rate limit (pages read as HTML instead).
- 404 (not blocks): IGN's MM3D-specific wiki, thonky.com/majoras-mask.


---

## Walkthroughs (S001–S006)

Captures are under `research/source-notes/cap/`; line 1 of each file is its URL.

### S001 Gamer Guides, Majora's Mask 3D guide
- URL: https://www.gamerguides.com/the-legend-of-zelda-majoras-mask-3d/guide
- Author / underlying source: Greg Boccia; released 2015-02-12, updated 2020-12-07
- Game edition, platform and patch: MM3D (3DS); patch not stated
- Accessed: 2026-12-24
- Capture status: captured (converted to text, ad and navigation lines trimmed)
- Capture path: cap/gamerguides/ (files with `__` in the name; hyphen-named files there were saved by another agent)
- Capture completeness / missing material: walkthrough, collectables, fishing, basics pages; images not captured
- Reviewed sections: all captured walkthrough, collectables, fishing and basics pages
- Shared origins / independence: independent of S002 as far as seen
- Original research files and claim IDs: stages.md (ST, HP, SF, GS)
- Evidence locators: [S001 walkthrough section > page]
- Next action: reward assignment for Woodfall/Snowhead fairies looks N64; check game data

### S002 Link's Hideaway, Majora's Mask 3D walkthrough and reference pages
- URL: https://www.linkshideaway.com/majoras-mask-3d-walkthrough/ and https://www.linkshideaway.com/majoras-mask-3d/
- Author / underlying source: Link's Hideaway site authors
- Game edition, platform and patch: MM3D (3DS)
- Accessed: 2026-12-24
- Capture status: captured
- Capture path: cap/linkshideaway/
- Capture completeness / missing material: ten walkthrough parts and main reference pages
- Reviewed sections: walkthrough (all parts), heart pieces, masks, Anju and Kafei, bottles, bosses, gear, items, songs
- Shared origins / independence: second complete 3DS walkthrough
- Original research files and claim IDs: stages.md
- Evidence locators: [S002 file name > heading]
- Next action: none

### S003 IGN, The Legend of Zelda: Majora's Mask wiki
- URL: https://www.ign.com/wikis/the-legend-of-zelda-majoras-mask
- Author / underlying source: IGN wiki
- Game edition, platform and patch: N64 base with MM3D notes
- Accessed: 2026-12-24
- Capture status: captured
- Capture path: cap/ign/
- Capture completeness / missing material: selected walkthrough and collectible pages
- Reviewed sections: Version_Differences, Stray_Fairy_Locations, both Skulltula house pages, Notebook, Side_Quests, part of Heart_Piece_Locations, text searches elsewhere
- Shared origins / independence: unknown
- Original research files and claim IDs: stages.md (cross-check, conflicts)
- Evidence locators: [S003 page name > heading]
- Next action: verify N64-only statements before use

### S004 Thonky, Majora's Mask guide
- URL: https://www.thonky.com/zelda-majoras-mask/
- Author / underlying source: Thonky
- Game edition, platform and patch: N64 and 3DS mixed; dungeon text largely N64
- Accessed: 2026-12-24
- Capture status: captured
- Capture path: cap/thonky/
- Capture completeness / missing material: 26 pages
- Reviewed sections: dungeon pages, Anju and Kafei, Clock Town, after Goht, Beneath the Well; others only searched
- Shared origins / independence: unknown
- Original research files and claim IDs: stages.md (cross-check, conflicts)
- Evidence locators: [S004 file name > heading]
- Next action: none

### S005 Zelda Xtreme, Majora's Mask and Majora's Mask 3D pages
- URL: https://www.zeldaxtreme.com/majoras-mask-3d/ and https://www.zeldaxtreme.com/majoras-mask/
- Author / underlying source: Zelda Xtreme
- Game edition, platform and patch: separate MM3D and N64 pages
- Accessed: 2026-12-24
- Capture status: captured (N64 gold-skulltula page nearly empty)
- Capture path: cap/zeldaxtreme/
- Capture completeness / missing material: reference pages only
- Reviewed sections: 3DS heart pieces, fishing, bottles, what's new; Bombers' Notebook; version notes on other pages
- Shared origins / independence: unknown
- Original research files and claim IDs: stages.md
- Evidence locators: [S005 file name > heading]
- Next action: none

### S006 Zelda Dungeon, Majora's Mask walkthrough and Heart Pieces wiki
- URL: https://www.zeldadungeon.net/majoras-mask-walkthrough/ and https://www.zeldadungeon.net/wiki/Majora%27s_Mask_Heart_Pieces
- Author / underlying source: Zelda Dungeon
- Game edition, platform and patch: N64 and MM3D, differences marked in text
- Accessed: 2026-12-24
- Capture status: read in the built-in browser (curl got 403); not saved to disk
- Capture path: none
- Capture completeness / missing material: long pages truncated on reading; maps and images not seen
- Reviewed sections: index, woodfall-temple (most), collection (start), snowhead-temple (most), spring-ranch-graveyard (first part), well-and-ikana-castle (start), anju-kafei-quest (all), Heart Pieces wiki (all)
- Shared origins / independence: unknown
- Original research files and claim IDs: stages.md (moved fairies, schedules, HP conditions)
- Evidence locators: [S006 page slug > heading]
- Next action: remaining chapters could be read to close G-02 and G-08

### Blocked or unavailable
- https://strategywiki.org/wiki/The_Legend_of_Zelda:_Majora%27s_Mask - 403 (curl); not retried, not needed
- https://en.wikibooks.org/wiki/The_Legend_of_Zelda:_Majora%27s_Mask - 429 (curl); not retried, not needed
- https://www.zeldadungeon.net/majoras-mask-walkthrough/ - 403 (curl); readable in the built-in browser (see S006)
- 404, not blocks: ign.com/wikis/the-legend-of-zelda-majoras-mask-3d; thonky.com/majoras-mask/; zeldadungeon.net/majoras-mask-heart-pieces/ and .../majoras-mask-walkthrough/majoras-mask-heart-pieces/ (guessed addresses)

---

## Systems (S050–S060)

Captures in source-notes/cap/<site>/; all read 2026-12-24.

| ID | Source | Version | Capture | Reviewed / missing |
| --- | --- | --- | --- | --- |
| S050 | Nintendo e-manual, EN (EU) https://www.nintendo.com/eu/media/downloads/games_8/emanuals/nintendo_3ds_2/the_legend_of_zelda__majora_s_mask_3d/ElectronicManual_Nintendo3DS_TheLegendOfZeldaMajorasMask3D_EN.pdf | 3DS | raw text, cap/nintendo/emanual-en.txt (WebFetch PDF, pdftotext) | pages 4-11 read. Official |
| S051 | Prima Games eGuide https://primagames.com/eguides/the-legend-of-zelda-majoras-mask-3d-eguide | 3DS | cap/prima/ (how-to-play, items-and-gear, legendary-checklists, monsters, bosses, final boss, moon, oceanside, ct6). Pages read with plain curl; site shows an account prompt at the foot ("first 3 sections open") but returned page text; completeness of each page unchecked, no account made | Masks, gear, items, notebook checklist (63 events), fishing, songs, bosses, Majora reviewed. Walkthrough chapters not captured. Publisher strategy guide, independent of S052/S054 |
| S052 | Gamer Guides https://www.gamerguides.com/the-legend-of-zelda-majoras-mask-3d/guide (G. Boccia) | 3DS | cap/gamerguides/ basics, collectables, fishing holes | saving, flow of time, notebook, bottles, fish reviewed. Ad/premium wrapper; walkthrough not captured (stages) |
| S053 | Zelda Central, version differences https://zeldacentral.com/games/majoras-mask/version-differences | 3DS vs N64 | cap/zeldacentral/diff.txt | reviewed |
| S054 | Zelda Central, 100% checklist, items, bosses, mini-games, three-day cycle (same site as S053, one voice) https://zeldacentral.com/games/majoras-mask/ | mostly N64 with 3DS notes | cap/zeldacentral/ | reviewed; treat as N64 unless stated. Errors seen: Great Fairy names/rewards follow N64 on boss page |
| S055 | GameSkinny: 3DS changes to notebook/side quests; wallet and masks https://www.gameskinny.com/tips/majoras-mask-3d-guide-changes-to-the-bombers-notebook-and-other-side-quests/ and https://www.gameskinny.com/pzkv8/majoras-mask-three-masks-and-a-wallet | 3DS | cap/misc/gameskinny-side.txt, gameskinny-wallet.txt | relevant lines |
| S056 | GameSkinny 3DS boss guide https://www.gameskinny.com/tips/majoras-mask-3d-guide-how-to-beat-the-new-temple-bosses/ | 3DS | cap/misc/gameskinny-bosses.txt | relevant paragraphs |
| S058 | DTG Reviews, 5 ways to get rupees https://www.dtgre.com/2015/05/tloz-majoras-mask-3d-3ds-5-ways-to-get.html | 3DS | cap/misc/dtgre.txt | machine-translated, single/weak |
| S059 | Search-result summaries (Zelda Wiki fishing, Fierce Deity in fishing holes) | 3DS | none | leads only, not evidence |
| S060 | Owner cartridge US message file romfs/message/us/use.gmsg (GMSG; 6152 records) | 3DS USA rev 0 | source-notes/decoded/messages-us.txt via source-notes/tools/sys_gmsg.py (never committed) | item, price, reward and notebook strings reviewed. Validation: bank and minigame thresholds, shop prices and masks agree with S051/S054. Control codes stripped (button glyphs lost). Data agent may adopt the decoder |

(S057 unused.)

### Blocked (tried once)

- zeldadungeon.net/wiki (403), zeldawiki.wiki (403), strategywiki.org (403), ign.com MM3D wiki (404), thonky.com/majoras-mask (404). None was retried in the browser; not essential.
- No paste files or relays needed.

---

## Project Restoration and device (S100–S112, S200–S207)

Accessed 2026-12-24 for all. Captures under `source-notes/cap/`. Extraction = read through a fetch/search tool summary; raw = page or file text saved.

### Project Restoration

- **S100** Project Restoration site. https://restoration.zora.re/ . leoetlino. v1.5.9. raw: cap/restoration/site.html, site.txt. All sections. Claims MOD-002, 003, 010-015, 030-047.
- **S101** Repository readme. https://github.com/leoetlino/project-restoration (readme.md, master). raw: cap/restoration/readme.md. Same author as S100 (not independent).
- **S102** Releases 1.0.0-1.5.9 (GitHub releases API) and https://restoration.zora.re/v1.5.9 . raw for v1.5.9 page (v159.html); release notes read from API output, not saved. MOD-001, 038-047, 053, 055.
- **S103** Source files at master: hooks/*.hks, source/rst/*, fixes/boss.cpp, time.cpp, state_sot_save.cpp, loader/source/loader.c, make_release.sh. raw (most) in cap/restoration/. Not every file read.
- **S104** Issues (title list of all; bodies of 107, 164, 181, 228, 262, 263, 265-268, 271-273, 276, 277, 280, 143, 154, 158, 166). https://github.com/leoetlino/project-restoration/issues . raw list iss1-3.json; bodies read, not saved. User reports.
- **S105** https://restoration.zora.re/hd-hud . raw: cap/restoration/hud.html. MOD-060.
- **S108** MyNintendoNews 1.1 patch notes, https://mynintendonews.com/2015/03/02/zelda-majoras-mask-3d-update-now-available-in-all-regions-plus-patch-notes/ . extraction. Quotes Nintendo's notes. MOD-006.
- **S109** https://zeldaspeedruns.com/mm3d/knowledge/versions . extraction. MOD-006.
- **S110** GBAtemp "Single Screen Mod" https://gbatemp.net/threads/majoras-mask-3d-single-screen-mod.687672/ . Gaara4, 2026-12-17. 403 to WebFetch; read in the built-in browser, not saved. Attachment not downloaded. MOD-080.
- **S111** DekUI README https://github.com/tgacquin/mm3d-dekui . extraction. MOD-081.
- **S112** Majora ReMasked releases https://github.com/OTPR26/ReMasked/releases . extraction. MOD-081.

### Azahar, device, game manual

- **S200** Nintendo e-manual, MM3D (CTR-P-AJRE-00), https://csassets.nintendo.com/noaext/image/private/t_KA_PDF/manual-3DS-the-legend-of-zelda-majoras-mask-3d-en?_a=DATAg1AAZAA0 . raw text: cap/nintendo/manual.txt (button pictures lost). Same content as the EUR PDF another agent captured (emanual-en.txt): one source. All sections.
- **S201** Azahar source at tag 2127.1.1: ncch_container.cpp, patch.cpp, ncch.cpp, svc.cpp. https://github.com/azahar-emu/azahar . raw: cap/azahar/ (svc, patch, ncch).
- **S202** Azahar releases 2126.0-2128.0-alpha1 (API and release pages). Read, not saved. DC-001, DC-006.
- **S203** https://github.com/azahar-emu/azahar/issues/791 . extraction. DC-006.
- **S204** https://github.com/azahar-emu/compatibility-list/issues/101 and /114 . read, not saved. DC-002.
- **S205** https://github.com/azahar-emu/azahar/issues/1013 . extraction. DC-004, MOD-060.
- **S206** Gamer Guides, Game Screens and Game Controls (3DS). https://www.gamerguides.com/the-legend-of-zelda-majoras-mask-3d/guide/basics/playing-the-game/game-screens (and game-controls). Captured by another agent: cap/gamerguides/. DC-020, DC-021.
- **S207** Prima eGuide "Saving Your Game" (3DS), https://primagames.com/eguides/the-legend-of-zelda-majoras-mask-3d-eguide/how-to-play/saving-your-game . Captured by another agent: cap/prima/. DC-050. (S206/S207 may duplicate another agent's IDs; merge by URL.)

### Blocked

- gbatemp.net: 403 to WebFetch (thread 687672 read in the built-in browser; post 10918791 on the Azahar fork not read).
- gamebanana.com/tuts/19457: body not rendered by WebFetch (not tried elsewhere).
- api.github.com: unauthenticated rate limit hit mid-session; later pages read as HTML.

---

## Game data (D01–D06)

Accessed 2026-12-24. All captures are private, under `source-notes/cap/`. Files were read as pages (raw.githubusercontent.com, GitHub API trees, curl to file); no repositories cloned, no releases downloaded.

### D01 — zeldaret/mm (Majora's Mask N64 decompilation)

- URL: https://github.com/zeldaret/mm (branch main)
- Author / underlying source: zeldaret community decompilation of N64 MM (US)
- Game edition, platform and patch: N64 MM; used for MM3D because MM3D keeps N64 file names, actor order and actor parameter layouts (each checked against the dump, data.md DATA-003)
- Capture status: partial (needed files only)
- Capture path: cap/zeldaret-mm/ (actor_table.h, scene_table.h, z64item.h, z64actor.h, z_en_item00.h/.c, z_actor.c, z_play.c, and the headers/sources of En_Box, En_Elforg, En_Sw, En_Si, Obj_Tsubo, Obj_Kibako, Obj_Kibako2, Obj_Taru, Obj_Comb, Obj_Flowerpot, En_Kusa, Obj_Makekinsuta, En_Wood02, Obj_Mure3, En_Bubble, Bg_Kin2_Picture, En_GirlA); lottery check read as pages by the main session: z64save.h, z_sram_NES.c, z_en_kujiya.c (coverage.md CV-041)
- Capture completeness / missing material: only the files above; tree listing in tree.json
- Reviewed sections: actor and scene enums, GI enum, half-day bits, actor-entry rotation flags, Play_GetOriginalSceneId, collectible drop table, the param macros of the listed actors, Skulltula/fairy spawn code, shop table
- Shared origins / independence: independent of D05/D06 (randomizer)
- Original research files and claim IDs: data.md DATA-003 to DATA-008
- Evidence locators: file names above; function names cited in data.md
- Next action: none; fetch further actor headers only if a new category is decoded

### D02 — Project Restoration source (leoetlino/project-restoration)

- URL: https://github.com/leoetlino/project-restoration (branch master)
- Author / underlying source: leoetlino
- Game edition, platform and patch: MM3D, all regions except Korea; built on v1.0 code
- Capture status: partial
- Capture path: cap/restoration/ (tree.json, readme.md, Makefile, make_release.sh, source_game_actor.h, items.h, scene.h, common/context.*, hooks_rst_revision_differences.hks, loader.c)
- Reviewed sections: readme build notes (owner-supplied v100/v101/v110 binaries), release script (v100 primary build, BPS for v101/v110), actor id enum
- Shared origins / independence: same author/site as D03
- Original research files and claim IDs: data.md DATA-002, DATA-003
- Next action: device+mods agent owns Project Restoration features (S100+)

### D03 — Project Restoration site

- URL: https://restoration.zora.re/
- Author / underlying source: leoetlino
- Game edition, platform and patch: Project Restoration 1.5.9 (2022-01-02)
- Capture status: full page HTML
- Capture path: cap/restoration/site.html
- Reviewed sections: version compatibility and setup (which patch folder per game version; title IDs)
- Shared origins / independence: same author as D02
- Original research files and claim IDs: data.md DATA-002
- Next action: none for data; device+mods agent covers install steps

### D04 — GameTDB AJRE

- URL: https://www.gametdb.com/3DS/AJRE
- Author / underlying source: GameTDB database
- Game edition, platform and patch: MM3D USA cartridge, versions 0 and 1 (encrypted-dump hashes)
- Capture status: full page HTML
- Capture path: cap/gametdb/AJRE.html
- Reviewed sections: version / size / CRC / MD5 / SHA-1 rows
- Original research files and claim IDs: data.md DATA-002

### D05 — mm3dr (PhlexPlexico/mm3dr), randomizer game-side code

- URL: https://github.com/PhlexPlexico/mm3dr (branch dev)
- Author / underlying source: MM3D randomizer project
- Game edition, platform and patch: MM3D (code patch side)
- Capture status: partial
- Capture path: cap/mm3dr/pp_*.{h,cpp} (actor.h, items.h, scene.h, item_override.*, item_table.cpp)
- Reviewed sections: actor id enum, GetItem table comments
- Shared origins / independence: same project family as D06; independent of D01
- Original research files and claim IDs: data.md DATA-003, DATA-006

### D06 — MM3D-Randomizer-Dev (Tacoman369), vanilla location table

- URL: https://github.com/Tacoman369/MM3D-Randomizer-Dev (branch main), source/item_location.cpp
- Author / underlying source: MM3D randomizer app (dev fork, pushed 2026-03)
- Game edition, platform and patch: MM3D
- Capture status: partial (item_location.cpp/.hpp, item_list.cpp/.hpp, item_pool.cpp)
- Capture path: cap/mm3dr/tr_*
- Capture completeness / missing material: GS token and most Stray Fairy / collectable flags are placeholders (0x00); some scene ids name a neighbouring or variant scene
- Reviewed sections: Chest, Collectable, SGSToken/OGSToken, StrayFairy entries (scene, flag, vanilla item)
- Shared origins / independence: independent of D01 and of the game dump
- Original research files and claim IDs: data.md DATA-004 to DATA-007 (validation)
- Next action: the Base/Delayed/Reward entries (NPC and minigame rewards, 196 rows) are a ready checklist for Stage 3

### Blocked URLs

None.

---

## Coverage (S300)

### S300 Web search summaries: Majora's Mask 3D version 1.1 patch notes
- URL: web search, 2026-12-24 ("Majora's Mask 3D 1.0 Honey and Darling sword disappears bug patch 1.1"); results named nintendolife.com, zeldaspeedruns.com/mm3d/knowledge/versions, purenintendo.com, mynintendonews.com
- Game edition: MM3D 1.0 vs 1.1
- Capture status: none (search summary only; no page fetched)
- Used for: missables.md MI-040, to-confirm.md (Honey & Darling sword bug trigger). Lead-grade.

### Coverage inputs reused (no new IDs)
- S060 (cartridge US message file) by message id: notebook titles 0x4F4C-0x4F8D, results 0x5141-0x51B8, journal 0x5A3C-0x5AB7, signs 0x1809-0x1823, Oceanside lines 0x113B/0x1140, Great Fairy results 0x5161-0x5165.
- D06 Base/Delayed/Reward rows read for the reward checklist (vanilla items per location).

### Blocked (coverage)
None.

## Added 2026-12-24 (final to-confirm pass)
- S310 touriantourist.blogspot.com, MM3D fishing journal entry 1 (first-hand Grand Swordfish catch with Fierce Deity; Goron also works). Used for 40b/43 swordfish. Not preserved (short read).
- S311 gamerguides.com, MM3D guide, Great Bay Coast fishing hole (Goron Mask, draw out with a smaller fish). Independent of S310.
- S312 nintendolife.com, 2015-02 news on the 1.1 patch fixing the Honey & Darling glitch (symptom: B item replaced).
- S313 github.com/leoetlino/project-restoration source (`source/rst/link.cpp`, `hooks/rst_zora_swim.hks`): Zora swim controls; barrier not settled.
- D07 scene data re-read for Stone Tower room 3 chest/switch flags (DATA-010).
