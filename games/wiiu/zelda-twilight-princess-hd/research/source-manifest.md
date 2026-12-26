# Source manifest — Twilight Princess HD (Wii U, USA)

Merged 2026-12-26 from the four Stage 2 fragments in source-notes/ (manifest-data.md, manifest-stages.md, manifest-systems.md, manifest-device.md). ID ranges: D00–D19 game data, S001–S049 walkthroughs, S050–S099 collectibles and systems, S100–S199 device, S200–S249 mods. Each group keeps its own Blocked list; gate.md and relay/requests.md summarise them.

## Private library

- Location: research/source-notes/ (git-ignored): cap/ (page captures: zc, zx, zco, thonky, ign, …), decomp/ (zeldaret/tp, TPR Randomizer-Web-Generator), tools/ (decoders), decoded/ (tables from the owner's dump).
- Backup/restore: not configured. Restore: re-clone the decomp sources (D01, D02), re-run the decoders in tools/ against the owner's dump in D:\Steam Deck Game Files\WiiU\ (restore line under Game data), re-capture pages from the URLs below.
- Availability: present on this machine (2026-12-26).

A full capture is not proof of full review. Different URLs that repeat the same underlying evidence do not count as independent sources.

## Game data


Written by the Stage 2 data agent, 2026-12-26. The main session merges this into `research/source-manifest.md`.

### Private library (game data part)

- Location: `research/source-notes/` (git-ignored): `tools/` decoders, `decoded/` tables, `decomp/` clones (zeldaret/tp, Randomizer-Web-Generator).
- Restore: the dump stays on the owner's D: drive; from `source-notes/tools/` in Git Bash with `MSYS_NO_PATHCONV=1`, run `node scan_stages.mjs && node extract_items.mjs && node validate_tpr.mjs && node validate_pass2.mjs && node build_collectibles.mjs && node bmg.mjs` (about a minute). The decomp clones are re-cloned with `git clone --depth 1` (the randomizer needs `git -c core.longpaths=true restore --source=HEAD :/` on Windows).
- Availability: present 2026-12-26.

### Sources

#### D00 — Owner dump: Twilight Princess HD (USA) v81, `.wua`
- URL: none (owner-supplied file, `D:\Steam Deck Game Files\WiiU\`)
- Author / underlying source: Nintendo; owner's dump
- Game edition, platform and patch: Wii U, USA, `WUP-P-AZAE`, title version 81 (latest update)
- Accessed: 2026-12-26
- Capture status: raw (read in place; never extracted or committed)
- Capture path: `decoded/` tables: `all-actors.json`, `item-locations.json`, `collectibles.json`, `validation-tpr.json`, `messages-us.txt` (private text), `objname-decomp.json`, `item-ids-decomp.json`, `tpr-gc-checks.json`, `tpr-item-ids.json`, `filelist.txt`, `wua.sha256`
- Capture completeness / missing material: every stage and room archive scanned; RPX searched for wallet, quiver, bomb and Poe constants; shops, Hero Mode code, event data and object-content params not decoded (data.md → Not decoded)
- Reviewed sections: identity, all placement records, US English message bank (names only), wallet code
- Shared origins / independence: primary evidence
- Original research files and claim IDs: data.md DATA-001 to DATA-007, C-01
- Evidence locators: stage/room file + byte offset per record in `item-locations.json`; RPX addresses in DATA-006
- Next action: Hero Mode multiplier code, shop prices, grotto layer selection (data.md → Not decoded)

#### D01 — zeldaret/tp decompilation (GameCube/Wii)
- URL: https://github.com/zeldaret/tp (commit `36575911f47b9f837de679def00659ee2a03f6f2`, 2026-12-20)
- Author / underlying source: zeldaret contributors
- Game edition, platform and patch: GameCube and Wii versions; HD shares the actor and stage formats (validated in data.md DATA-002/DATA-004)
- Accessed: 2026-12-26
- Capture status: raw (shallow clone)
- Capture path: `source-notes/decomp/tp/`
- Capture completeness / missing material: complete repository at that commit
- Reviewed sections: `include/d/d_item_data.h` (item enum), `src/d/d_stage.cpp` (OBJNAME table, chunk loaders), `include/d/actor/d_a_tbox.h`, `d_a_obj_item.h`, `d_a_obj_life_container.h`, `src/d/actor/d_a_e_hp.cpp`, `d_a_e_po.cpp`, `d_a_obj_ari.cpp`, `d_a_obj_kabuto.cpp`, `d_a_npc_pouya.cpp`, `src/d/d_save.cpp`, `include/d/d_save.h`, `src/d/d_menu_collect.cpp`, `src/d/d_s_room.cpp`
- Shared origins / independence: independent of walkthroughs; GameCube logic, used as a key to read HD files
- Original research files and claim IDs: data.md DATA-002, DATA-003, DATA-006
- Evidence locators: file paths above
- Next action: none

#### D02 — Twilight Princess Randomizer web generator (vanilla location table)
- URL: https://github.com/zsrtp/Randomizer-Web-Generator (commit `2025e1ff8cc628588ebc58b284c25ee571a31df7`, 2026-04-24)
- Author / underlying source: zsrtp (TPR team)
- Game edition, platform and patch: GameCube USA offsets (`CheckMetadata/Gamecube`), Wii 1.0 metadata also present; no HD data
- Accessed: 2026-12-26
- Capture status: raw (shallow clone)
- Capture path: `source-notes/decomp/tpr-web/`
- Capture completeness / missing material: complete; 598 checks merged into `decoded/tpr-gc-checks.json`
- Reviewed sections: `Generator/Assets/CheckMetadata/Gamecube/**`, `Generator/World/Checks/**`, `Generator/Assets/Items.cs`, `Rooms.cs`, `Checks.cs`, `SeedData.cs` (ARC replacement format)
- Shared origins / independence: independent of walkthroughs; its offsets were checked against the HD dump, so file-backed matches count as game data
- Original research files and claim IDs: data.md DATA-004 to DATA-007, C-01
- Evidence locators: check names (file names) in `validation-tpr.json`
- Next action: none

### Searched, not found

- An HD-specific Twilight Princess randomizer or HD location table: none in the TPR web generator (GameCube and Wii only). Not searched further; the GameCube table validated well enough (DATA-004).

### Blocked

- None.

## Walkthroughs


Written 2026-12-26 for merge into `research/source-manifest.md`. Captures are under `research/source-notes/cap/<site>/` (git-ignored). `cap/zc/` and `cap/zx/` are shared with the systems agent, which captured further reference pages there.

#### S001 - Zelda Central, Twilight Princess HD walkthrough

- URL: https://zeldacentral.com/games/twilight-princess/walkthrough/ (23 chapter pages, plus collectible and version pages)
- Author / underlying source: Zelda Central (site staff, unnamed)
- Game edition, platform and patch: Twilight Princess HD (Wii U), with GC/Wii differences noted; directions in HD Normal (GameCube) layout, Hero Mode mirrored; patch not stated
- Accessed: 2026-12-26
- Capture status: raw
- Capture path: `source-notes/cap/zc/walkthrough*.html|txt`, `collectibles_*`, `guides_*`
- Capture completeness / missing material: all 23 chapters; images and maps not captured
- Reviewed sections: all 23 chapters; versions, howling stones, Malo Mart, bottles, fishing, stamps, Cave of Ordeals pages in part
- Shared origins / independence: recent site with some slips; independent of S002. Independence from S003 not established
- Original research files and claim IDs: `stages.md` ST-001..ST-260, C-01..C-02; `missables.md` MI-001..MI-066, C-03
- Evidence locators: chapter slug
- Next action: none

#### S002 - Thonky, The Legend of Zelda: Twilight Princess walkthrough

- URL: https://www.thonky.com/zelda-twilight-princess/ (19 pages)
- Author / underlying source: Thonky
- Game edition, platform and patch: covers Wii U / Wii; no HD-only features mentioned, so likely written on an original release (inference). Map layout not established: do not use its directions
- Accessed: 2026-12-26
- Capture status: raw
- Capture path: `source-notes/cap/thonky/` (html, `txt/`)
- Capture completeness / missing material: 19 walkthrough pages; no Cave of Ordeals, Golden Bug, Poe or stamp coverage
- Reviewed sections: main-path text of the pages; images not captured
- Shared origins / independence: appears independent
- Original research files and claim IDs: `stages.md`; `missables.md` MI-011, MI-020, MI-040, MI-041, C-01, C-02, C-03
- Evidence locators: page slug
- Next action: none

#### S003 - Zelda Xtreme, Twilight Princess HD walkthrough

- URL: https://www.zeldaxtreme.com/twilight-princess-hd/walkthrough/ (and /cave-of-ordeals/, /hidden-skills/, /whats-new/)
- Author / underlying source: Zelda Xtreme (fan site)
- Game edition, platform and patch: Twilight Princess HD (Wii U); states HD uses the GameCube layout and Hero Mode mirrors
- Accessed: 2026-12-26
- Capture status: raw
- Capture path: `source-notes/cap/zx/`
- Capture completeness / missing material: single-page walkthrough, 26 sections, main path with some side items
- Reviewed sections: walkthrough sections 1-26; Cave of Ordeals and Hidden Skills pages in part
- Shared origins / independence: independence from S001 not established
- Original research files and claim IDs: `stages.md`; `missables.md` MI-001, MI-023, MI-030, MI-045, MI-050..MI-052
- Evidence locators: `s<n>` = walkthrough section number
- Next action: its collectible pages can cross-check the collectible lists

#### S004 - Zelda Collection, Twilight Princess walkthrough (English)

- URL: https://zeldacollection.de/en/walkthroughs/twilight-princess/ (index plus 34 linked pages)
- Author / underlying source: Zelda Collection (German fan site; English pages read as machine translation, possibly AI-assisted: inference)
- Game edition, platform and patch: covers GameCube, Wii and Wii U HD; HD additions marked. Route directions are GameCube = HD Normal layout (stated on the pages), so **swap left/right and east/west for Hero Mode**. Patch not stated
- Accessed: 2026-12-26
- Capture status: raw
- Capture path: `source-notes/cap/zco/<page-slug>.html`, text in `cap/zco/txt/`
- Capture completeness / missing material: all linked English pages; images and interactive map not captured
- Reviewed sections: end to end, the 16 route chapters and the side-quest, equipment, stamps, Golden Bug and Hidden Skill pages; letters page in full; Cave of Ordeals page in part (start, items, floors 1-22); hearts, Poe, bottle, fishing and shop pages keyword-searched only; bosses, fairies, warp portals, Cave of Shadows, amiibo and map pages not read
- Shared origins / independence: no shared origin visible; not provable. Quality: vague "corresponding side" lines and contradictory bomb bag numbering
- Original research files and claim IDs: `stages.md` (S004 cites, ST-045, ST-135, ST-244, ST-255, C-04..C-07); `missables.md` (S004 cites, MI-002, MI-012, MI-067)
- Evidence locators: `S004 <key>` = page: ordon=ordon-village, forest=forest-temple, kakariko=kakariko-village-and-eldin-province, dmgm=death-mountain-and-goron-mines, zora-domain=zoras-domain-and-lanayru-province, lanayru=lanayru-province-and-the-zora-armor, lakebed=lakebed-temple, master-sword=the-master-sword-and-sacred-grove, gerudo=gerudo-desert, arbiters=arbiters-grounds, snowpeak=snowpeak, ruins=snowpeak-ruins, tot=temple-of-time, city=city-in-the-sky, palace=palace-of-twilight, castle=hyrule-castle, side=side-quests-and-minigames, equip=equipment-upgrades, stamps=all-50-stamps, bugs=all-24-golden-bugs, skills=all-seven-hidden-skills, hearts=all-45-pieces-of-heart, poes=all-60-poe-souls, cave=cave-of-ordeals, letters=all-16-letters
- Next action: collectibles pass can use its hearts, Poe, bugs and stamps pages as a cross-check

Also blocked on 2026-12-26 during the S004 search (not worked around): GameFAQs TPHD FAQ list (403), StrategyWiki walkthrough (403), Neoseeker TPHD walkthrough (403), GameRevolution FAQ (403). Zelda Universe's guide URL redirected to its game page.

### Blocked

| Source | URL | Result |
|---|---|---|
| Zelda Dungeon TPHD / TP walkthrough | https://www.zeldadungeon.net/twilight-princess-hd-walkthrough/ , https://www.zeldadungeon.net/twilight-princess-walkthrough/ | 403 (Cloudflare) |
| Prima TPHD eGuide | https://primagames.com/eguides/the-legend-of-zelda-twilight-princess-hd-eguide | 403 (curl and WebFetch) |
| Zelda Wiki: Permanently Missable Items, Unrevisitable Area, Glitches | https://zeldawiki.wiki/wiki/Permanently_Missable_Items etc. | 403. Would help MI-040 and the summary; relay optional |

Not available: Gamer Guides has no TP guide (404); IGN's TPHD wiki URL tried returned 404. IGN's Wii walkthrough index was captured (`cap/ign/`) and not used.

## Collectibles and systems


#### S050 — Zelda Central, Twilight Princess guide pages
- URL: https://zeldacentral.com/games/twilight-princess/ (collectibles, guides, walkthrough, boss-guide pages)
- Author / underlying source: Zelda Central site; underlying sources not stated
- Game edition, platform and patch: GameCube, Wii and Wii U HD; directions for HD Normal unless stated
- Accessed: 2026-12-26
- Capture status: raw + text extraction
- Capture path: source-notes/cap/zc/ (the directory also holds another agent's w-*.txt copies)
- Capture completeness / missing material: all pages fetched returned 200; interactive trackers not captured
- Reviewed sections: heart-pieces, poe-souls, golden-bugs, howling-stones, miiverse-stamps, bottles, equipment-upgrades, fishing, cave-of-ordeals, cave-of-shadows, malo-mart, mini-games, shops, versions, dungeon-items, items-equipment, boss-guide
- Shared origins / independence: possibly aggregated from older guides; treat as one source
- Original research files and claim IDs: systems.md, difficulty.md, endgame.md, rates.md, coverage.md, coverage.json
- Evidence locators: page file names in cap/zc/
- Next action: cross-check counts with dump

#### S051 — Zelda Xtreme, Twilight Princess HD guide
- URL: https://www.zeldaxtreme.com/twilight-princess-hd/
- Author / underlying source: Zelda Xtreme
- Game edition, platform and patch: Wii U HD
- Accessed: 2026-12-26
- Capture status: raw + text extraction
- Capture path: source-notes/cap/zx/
- Capture completeness / missing material: all pages 200
- Reviewed sections: heart-pieces, poe-souls, golden-bugs, hidden-skills, bottles, items, cave-of-ordeals, cave-of-shadows, bosses, whats-new, walkthrough
- Shared origins / independence: independent wording and numbering from S050
- Original research files and claim IDs: as S050
- Evidence locators: page file names in cap/zx/
- Next action: none

#### S052 — Zelda's Palace, Twilight Princess HD stamps
- URL: https://www.zeldaspalace.com/twilightprincess/stamps.php
- Author / underlying source: Zelda's Palace and credited readers
- Game edition, platform and patch: Wii U HD (normal mode directions)
- Accessed: 2026-12-26
- Capture status: raw + text extraction
- Capture path: source-notes/cap/zp/
- Capture completeness / missing material: maps and images not captured
- Reviewed sections: stamp table
- Shared origins / independence: independent of S050
- Original research files and claim IDs: SY-072, SY-090, CV-005, CV-040..057
- Evidence locators: stamps.txt
- Next action: stages agent may use for stamp directions

#### S053 — Nintendo official electronic manual (EU, WUP-P-AZAP)
- URL: https://www.nintendo.com/eu/media/downloads/games_8/emanuals/wii_u_6/the_legend_of_zelda__twilight_princess_hd/ElectronicManual_WiiU_TheLegendOfZeldaTwilightPrincessHD_EN.pdf
- Author / underlying source: Nintendo (official)
- Game edition, platform and patch: Wii U HD, EU (USA behaviour assumed identical)
- Accessed: 2026-12-26
- Capture status: read in full through WebFetch; not saved under cap/
- Capture path: none
- Capture completeness / missing material: images of button diagrams not transcribed
- Reviewed sections: all
- Shared origins / independence: primary
- Original research files and claim IDs: SY-001..005, SY-010, SY-020, SY-030, SY-100, SY-170, DF-001, DF-005
- Evidence locators: section numbers
- Next action: none

#### S054 — Nintendo UK news, HD gameplay updates
- URL: https://www.nintendo.com/en-gb/News/2016/February/New-gameplay-updates-enhance-The-Legend-of-Zelda-Twilight-Princess-HD-on-Wii-U-1083440.html
- Author / underlying source: Nintendo (official, pre-release)
- Game edition, platform and patch: Wii U HD
- Accessed: 2026-12-26
- Capture status: read through WebFetch; not saved
- Capture path: none
- Capture completeness / missing material: n/a
- Reviewed sections: all
- Shared origins / independence: primary
- Original research files and claim IDs: SY-050, SY-071, SY-180, DF-001..003, DF-006
- Evidence locators: article
- Next action: none

#### S055 — Link's Hideaway, Twilight Princess pages
- URL: https://www.linkshideaway.com/twilight-princess/
- Author / underlying source: Link's Hideaway
- Game edition, platform and patch: GameCube / Wii (not HD)
- Accessed: 2026-12-26
- Capture status: raw + text extraction
- Capture path: source-notes/cap/lh/
- Capture completeness / missing material: maps not captured
- Reviewed sections: bottles, fishing, golden-bugs, howling-stones, poes, boss-guide
- Shared origins / independence: independent
- Original research files and claim IDs: SY-011, SY-021, SY-055, SY-080, SY-111..113, CV table
- Evidence locators: page file names
- Next action: use only where HD did not change

#### S056 — ZeldaSpeedRuns, TPHD 100% (no Grove 2 skip) route
- URL: https://www.zeldaspeedruns.com/tphd/route/100-no-grove-2-skip
- Author / underlying source: speedrun community
- Game edition, platform and patch: Wii U HD
- Accessed: 2026-12-26
- Capture status: raw + text extraction
- Capture path: source-notes/cap/zsr/
- Capture completeness / missing material: videos not reviewed; skips and exploits in it are excluded from our route
- Reviewed sections: rupee lines, amiibo section, Cave of Ordeals, stamps
- Shared origins / independence: independent
- Original research files and claim IDs: SY-013, SY-023, SY-091, SY-150, RT-021, RT-024
- Evidence locators: route lines
- Next action: stages agent for ordering only; exploit steps are not to be used

#### S057 — Shacknews, HD differences article
- URL: http://www.shacknews.com/article/93508/the-legend-of-zelda-twilight-princess-hd-whats-new-for-the-remake
- Author / underlying source: Shacknews
- Game edition, platform and patch: Wii U HD
- Accessed: 2026-12-26
- Capture status: raw + text extraction
- Capture path: source-notes/cap/misc/
- Capture completeness / missing material: n/a
- Reviewed sections: HD changes
- Shared origins / independence: press, likely from Nintendo material
- Original research files and claim IDs: SY-004, SY-050, SY-181, DF-004
- Evidence locators: article
- Next action: none

#### S058 — Game Informer, HD differences article
- URL: https://gameinformer.com/games/the_legend_of_zelda_twilight_princess_hd/b/wii_u/archive/2016/02/04/nintendo-outlines-twilight-princess-hd-tweaks-for-new-and-returning-players
- Author / underlying source: Game Informer
- Game edition, platform and patch: Wii U HD
- Accessed: 2026-12-26
- Capture status: raw + text extraction
- Capture path: source-notes/cap/misc/
- Capture completeness / missing material: n/a
- Reviewed sections: HD changes
- Shared origins / independence: press
- Original research files and claim IDs: SY-180, SY-181, DF-001
- Evidence locators: article
- Next action: none

### Blocked

- zeldawiki.wiki (curl 403; letter list, Magic Armor drain are the wanted pages). Not worked around.
- zeldadungeon.net (curl 403).
- zelda.fandom.com (403 on the page; its API was not used).
- Prima Games TP HD eGuide (Cloudflare 403).
- siliconera.com (403).
- Not tried, blocked for earlier Zelda packs: StrategyWiki, Zelda Universe, Game8, GameSpot, Neoseeker, GameFAQs.
- Not found (404): IGN TP wiki, gamerguides, thonky.

## Device and mods


WWHD claims reused by reference are sourced in `games/wiiu/zelda-the-wind-waker-hd/research/source-notes/manifest-device.md` (its own S-numbers).

#### S100 — Cemu compatibility list, TPHD row

- URL: https://compat.cemu.info/
- Author / underlying source: Cemu community
- Game edition, platform and patch: Wii U, last tested 1.26.2f
- Accessed: 2026-12-26
- Capture status: not captured
- Capture path: -
- Capture completeness / missing material: read live, not preserved
- Reviewed sections: game row
- Shared origins / independence: Cemu community
- Original research files and claim IDs: device-compat DC-010
- Evidence locators: title row
- Next action: None

#### S101 — Cemu Wiki: Twilight Princess HD

- URL: https://wiki.cemu.info/wiki/The_Legend_of_Zelda:_Twilight_Princess_HD
- Author / underlying source: Cemu wiki editors
- Game edition, platform and patch: Wii U, Cemu 1.4-1.26
- Accessed: 2026-12-26
- Capture status: not captured
- Capture path: -
- Capture completeness / missing material: read live, not preserved
- Reviewed sections: Configuration, Known Issues, Testing (raw wikitext)
- Shared origins / independence: Cemu wiki editors
- Original research files and claim IDs: device-compat DC-010, DC-015, DC-016, DC-042
- Evidence locators: infobox and sections
- Next action: None

#### S102 — Cemu issue 212: missing textures on Deck

- URL: https://github.com/cemu-project/Cemu/issues/212
- Author / underlying source: GitHub users
- Game edition, platform and patch: Cemu 1.27-2.0, Steam Deck
- Accessed: 2026-12-26
- Capture status: not captured
- Capture path: -
- Capture completeness / missing material: read live, not preserved
- Reviewed sections: all comments
- Shared origins / independence: GitHub users
- Original research files and claim IDs: DC-012
- Evidence locators: comments 2022-09 to 2023-02
- Next action: None

#### S103 — Cemu issues 1382, 1192, 569: minimap cut on macOS

- URL: https://github.com/cemu-project/Cemu/issues/1382
- Author / underlying source: GitHub users and maintainers
- Game edition, platform and patch: macOS
- Accessed: 2026-12-26
- Capture status: not captured
- Capture path: -
- Capture completeness / missing material: read live, not preserved
- Reviewed sections: bodies, comments
- Shared origins / independence: GitHub users and maintainers
- Original research files and claim IDs: DC-013
- Evidence locators: comment 2026-09-20
- Next action: None

#### S104 — Cemu issue 1703: texture glitches

- URL: https://github.com/cemu-project/Cemu/issues/1703
- Author / underlying source: GitHub users
- Game edition, platform and patch: Cemu 2.6
- Accessed: 2026-12-26
- Capture status: not captured
- Capture path: -
- Capture completeness / missing material: read live, not preserved
- Reviewed sections: all
- Shared origins / independence: GitHub users
- Original research files and claim IDs: DC-014
- Evidence locators: comments
- Next action: None

#### S105 — Cemu graphic packs for TPHD (Enhancements, Graphics, Mods, Cheats)

- URL: https://github.com/cemu-project/cemu_graphic_packs
- Author / underlying source: pack authors
- Game edition, platform and patch: commit 496df203
- Accessed: 2026-12-26
- Capture status: not captured
- Capture path: -
- Capture completeness / missing material: read live, not preserved
- Reviewed sections: every TPHD rules.txt and patch file; Resolution readme
- Shared origins / independence: pack authors
- Original research files and claim IDs: device-compat graphic packs, DC-030
- Evidence locators: repository tree
- Next action: None

#### S106 — Official electronic manual, TPHD (EN, EU)

- URL: https://www.nintendo.com/eu/media/downloads/games_8/emanuals/wii_u_6/the_legend_of_zelda__twilight_princess_hd/ElectronicManual_WiiU_TheLegendOfZeldaTwilightPrincessHD_EN.pdf
- Author / underlying source: Nintendo
- Game edition, platform and patch: Wii U, EU English (USA manual not read)
- Accessed: 2026-12-26
- Capture status: not captured
- Capture path: - (session temp copy only)
- Capture completeness / missing material: read live, not preserved
- Reviewed sections: pages for starting, saving, main screen, items, map, collection, controls, amiibo; button symbols lost in extraction
- Shared origins / independence: Nintendo
- Original research files and claim IDs: DC-040 to DC-047, DC-050, DC-051, DC-060 to DC-063
- Evidence locators: section headings 6-18
- Next action: Read button symbols for the controls topic

#### S107 — Gematsu: HD GamePad features and Hero Mode

- URL: https://www.gematsu.com/2016/02/legend-zelda-twilight-princess-hd-details-gamepad-features-ghost-lantern-item-hero-mode
- Author / underlying source: Gematsu, from Nintendo announcement
- Game edition, platform and patch: Wii U
- Accessed: 2026-12-26
- Capture status: not captured
- Capture path: -
- Capture completeness / missing material: read live, not preserved
- Reviewed sections: article
- Shared origins / independence: Gematsu, from Nintendo announcement
- Original research files and claim IDs: DC-041, DC-042, DC-048, DC-061
- Evidence locators: article body
- Next action: None

#### S108 — SteamDeckHQ: Twilight Princess PC port (Dusk)

- URL: https://steamdeckhq.com/tips-and-guides/how-to-install-the-legend-of-zelda-twilight-princess-pc-port-on-steam-deck/
- Author / underlying source: SteamDeckHQ
- Game edition, platform and patch: GameCube port
- Accessed: 2026-12-26
- Capture status: not captured
- Capture path: -
- Capture completeness / missing material: read live, not preserved
- Reviewed sections: search summary only
- Shared origins / independence: SteamDeckHQ
- Original research files and claim IDs: DC-002
- Evidence locators: -
- Next action: None

#### S109 — Shacknews: what is new in TPHD

- URL: https://www.shacknews.com/article/93508/the-legend-of-zelda-twilight-princess-hd-whats-new-for-the-remake
- Author / underlying source: Shacknews
- Game edition, platform and patch: Wii U
- Accessed: 2026-12-26
- Capture status: not captured
- Capture path: -
- Capture completeness / missing material: read live, not preserved
- Reviewed sections: search summary only
- Shared origins / independence: Shacknews
- Original research files and claim IDs: DC-047
- Evidence locators: -
- Next action: None

#### S110 — EmuDeck: Cemu native

- URL: https://emudeck.github.io/emulators/steamos/cemu/cemu-native/
- Author / underlying source: EmuDeck
- Game edition, platform and patch: current
- Accessed: 2026-12-26
- Capture status: not captured
- Capture path: -
- Capture completeness / missing material: read live, not preserved
- Reviewed sections: hotkeys, gyro, profiles
- Shared origins / independence: EmuDeck
- Original research files and claim IDs: DC-050, DC-051, DC-054
- Evidence locators: headings
- Next action: None

#### S111 — Cemu issue 379: L and ZL on Deck

- URL: https://github.com/cemu-project/Cemu/issues/379
- Author / underlying source: GitHub user
- Game edition, platform and patch: Cemu 1.26/1.27
- Accessed: 2026-12-26
- Capture status: not captured
- Capture path: -
- Capture completeness / missing material: read live, not preserved
- Reviewed sections: all
- Shared origins / independence: GitHub user
- Original research files and claim IDs: DC-053
- Evidence locators: comments
- Next action: None

#### S112 — Cemu issue 259: right stick after wake

- URL: https://github.com/cemu-project/Cemu/issues/259
- Author / underlying source: GitHub user
- Game edition, platform and patch: Cemu 2022
- Accessed: 2026-12-26
- Capture status: not captured
- Capture path: -
- Capture completeness / missing material: read live, not preserved
- Reviewed sections: all
- Shared origins / independence: GitHub user
- Original research files and claim IDs: DC-081
- Evidence locators: title, closed 2022
- Next action: None

#### S200 — Screen Mirroring pack files

- URL: https://github.com/cemu-project/cemu_graphic_packs/tree/master/src/TwilightPrincessHD/Mods/ScreenMirroring
- Author / underlying source: n0ted
- Game edition, platform and patch: pack v7, commit 496df203
- Accessed: 2026-12-26
- Capture status: not captured
- Capture path: - (session temp copy; public and re-readable)
- Capture completeness / missing material: read live, not preserved
- Reviewed sections: rules.txt, patch_mirror.asm
- Shared origins / independence: n0ted
- Original research files and claim IDs: mods MOD-001, 003, 005, 006, 012
- Evidence locators: whole files
- Next action: None

#### S201 — Graphic packs PR 721

- URL: https://github.com/cemu-project/cemu_graphic_packs/pull/721
- Author / underlying source: Ori-Jakob and maintainer
- Game edition, platform and patch: 2025-09-11
- Accessed: 2026-12-26
- Capture status: not captured
- Capture path: -
- Capture completeness / missing material: read live, not preserved
- Reviewed sections: body, comments
- Shared origins / independence: Ori-Jakob and maintainer
- Original research files and claim IDs: MOD-001, MOD-007
- Evidence locators: PR body and reply
- Next action: None

#### S202 — Graphic packs build workflow and release

- URL: https://github.com/cemu-project/cemu_graphic_packs/blob/master/.github/workflows/build.yml
- Author / underlying source: cemu-project
- Game edition, platform and patch: release Github991
- Accessed: 2026-12-26
- Capture status: not captured
- Capture path: -
- Capture completeness / missing material: read live, not preserved
- Reviewed sections: zip step
- Shared origins / independence: cemu-project
- Original research files and claim IDs: MOD-002
- Evidence locators: Zip all packs
- Next action: None

#### S203 — Owner dump, v81 Zelda.rpx code

- URL: (owner file)
- Author / underlying source: Nintendo
- Game edition, platform and patch: USA v81
- Accessed: 2026-12-26
- Capture status: not captured
- Capture path: RPX not kept; read from the .wua
- Capture completeness / missing material: read live, not preserved
- Reviewed sections: module checksum; writers and readers of the mirror byte at 0x1012667D
- Shared origins / independence: Nintendo
- Original research files and claim IDs: MOD-004, 006, 011
- Evidence locators: addresses 0x02941064, 0x029481AC, 0x028BDAD4, 0x02ABC85C
- Next action: None

#### S204 — Cemu rpl.cpp (module checksum)

- URL: https://github.com/cemu-project/Cemu/blob/main/src/Cafe/OS/RPL/rpl.cpp
- Author / underlying source: Cemu
- Game edition, platform and patch: main
- Accessed: 2026-12-26
- Capture status: not captured
- Capture path: -
- Capture completeness / missing material: read live, not preserved
- Reviewed sections: patch CRC function
- Shared origins / independence: Cemu
- Original research files and claim IDs: MOD-004
- Evidence locators: RPLLoader patchCRC
- Next action: None

#### S205 — Disable Mirroring pack

- URL: https://github.com/cemu-project/cemu_graphic_packs/tree/master/Mods/TwilightPrincessHD_DisableMirror
- Author / underlying source: EitchKeii
- Game edition, platform and patch: pack v4
- Accessed: 2026-12-26
- Capture status: not captured
- Capture path: -
- Capture completeness / missing material: read live, not preserved
- Reviewed sections: rules.txt, patches.txt; PR 694
- Shared origins / independence: EitchKeii
- Original research files and claim IDs: MOD-012
- Evidence locators: whole files
- Next action: None

#### S206 — Gematsu: Hero Mode mirrors the world

- URL: (same as S107)
- Author / underlying source: Gematsu
- Game edition, platform and patch: Wii U
- Accessed: 2026-12-26
- Capture status: not captured
- Capture path: -
- Capture completeness / missing material: read live, not preserved
- Reviewed sections: Hero Mode
- Shared origins / independence: Gematsu
- Original research files and claim IDs: mods baseline
- Evidence locators: see S107
- Next action: None

#### S207 — Screen Mirroring preset names (Mirrored = Wii, Normal = GameCube)

- URL: (same as S200)
- Author / underlying source: n0ted
- Game edition, platform and patch: pack v7
- Accessed: 2026-12-26
- Capture status: not captured
- Capture path: -
- Capture completeness / missing material: read live, not preserved
- Reviewed sections: presets
- Shared origins / independence: n0ted
- Original research files and claim IDs: mods baseline
- Evidence locators: see S200
- Next action: None

#### S208 — Zelda Central: TP Getting Started

- URL: https://zeldacentral.com/games/twilight-princess/guides/introduction/
- Author / underlying source: Zelda Central
- Game edition, platform and patch: HD, directions assume Normal Mode
- Accessed: 2026-12-26
- Capture status: captured
- Capture path: source-notes/cap/zc/guides_introduction.html (captured by another Stage 2 agent)
- Capture completeness / missing material: complete for what was used
- Reviewed sections: Controls; Normal and Hero Mode
- Shared origins / independence: Zelda Central
- Original research files and claim IDs: mods baseline
- Evidence locators: heading Normal Mode and Hero Mode
- Next action: None

### Blocked

- zeldadungeon.net (403 to curl). Not needed for device or mod facts.
- Manual button symbols: not blocked, but not extractable here (no PDF page renderer).

## Owner pastes

Pages the owner pasted on 2026-12-26 for relay requests R01 to R04. Claims cite them by paste name (R01A and so on).

#### S060 — Zelda Wiki: Magic Armor

- URL: https://zeldawiki.wiki/wiki/Magic_Armor
- Accessed: 2026-12-26
- Capture status: raw
- Capture path: source-notes/raw/R01A-zeldawiki-magic-armor-p01.md
- Reviewed sections: Twilight Princess section
- Original research files and claim IDs: SY-153, DF-014, RT-031
- Notes: no version stated for drain; its west bridge matches Wii / Hero orientation

#### S061 — Zelda Dungeon wiki: Magic Armor

- URL: https://www.zeldadungeon.net/wiki/Magic_Armor
- Accessed: 2026-12-26
- Capture status: raw
- Capture path: source-notes/raw/R01B-zd-wiki-magic-armor-p01.md
- Reviewed sections: Twilight Princess section
- Original research files and claim IDs: SY-153, DF-014, RT-031
- Notes: GameCube / HD Normal orientation, Wii and Hero noted

#### S062 — Zelda Wiki: Permanently Missable Items

- URL: https://zeldawiki.wiki/wiki/Permanently_Missable_Items
- Accessed: 2026-12-26
- Capture status: raw
- Capture path: source-notes/raw/R02A-zeldawiki-permanently-missable-p01.md
- Reviewed sections: Twilight Princess section
- Original research files and claim IDs: MI-002, MI-045, MI-070, MI-072, MI-073
- Notes: no directions, no HD notes

#### S063 — Zelda Wiki: Unrevisitable Area

- URL: https://zeldawiki.wiki/wiki/Unrevisitable_Area
- Accessed: 2026-12-26
- Capture status: raw
- Capture path: source-notes/raw/R02B-zeldawiki-unrevisitable-area-p01.md
- Reviewed sections: Twilight Princess section
- Original research files and claim IDs: MI-071, EG-022
- Notes: no directions, no HD notes

#### S064 — Zelda Wiki: Sky Cannon

- URL: https://zeldawiki.wiki/wiki/Sky_Cannon
- Accessed: 2026-12-26
- Capture status: raw
- Capture path: source-notes/raw/R02C-zeldawiki-sky-cannon-p01.md
- Reviewed sections: whole article
- Original research files and claim IDs: MI-040
- Notes: silent on the softlock

#### S065 — Zelda Wiki: Letter

- URL: https://zeldawiki.wiki/wiki/Letter
- Accessed: 2026-12-26
- Capture status: raw
- Capture path: source-notes/raw/R03A-zeldawiki-letter-p01.md
- Reviewed sections: Twilight Princess section; HD quote on the Collection screen button
- Original research files and claim IDs: CV-014
- Notes: no letter list; linked Renado's Letter page not captured

#### S066 — Zelda Wiki: Ooccoo

- URL: https://zeldawiki.wiki/wiki/Ooccoo
- Accessed: 2026-12-26
- Capture status: raw
- Capture path: source-notes/raw/R03B-zeldawiki-ooccoo-p01.md
- Reviewed sections: Location and Uses
- Original research files and claim IDs: MI-002
- Notes: nothing on letters; leaving a dungeon before the boss without warping leaves Ooccoo's Note

#### S067 — Zelda Dungeon wiki: Golden Bugs

- URL: https://www.zeldadungeon.net/wiki/Golden_Bugs
- Accessed: 2026-12-26
- Capture status: raw
- Capture path: source-notes/raw/R04B-zd-wiki-golden-bugs-p01.md
- Reviewed sections: Locations, Rewards
- Original research files and claim IDs: ST-064, C-04, RT-020
- Notes: GameCube / HD orientation, Wii and Hero in brackets (the page flags itself as not yet consistent)
