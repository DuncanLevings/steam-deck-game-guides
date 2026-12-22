# Source manifest — The Legend of Zelda: A Link to the Past (SNES, USA 1.0)

Merged 2026-12-21 from the Stage 2 research batches. Source IDs are permanent.

## Private library

- Location: `research/source-notes/` (git-ignored): `cap/` captures (walkthroughs, coverage, systems, steamdeck, redux; code clones zelda3, jpdasm, usdasm, redux), `decoded/` game-data JSON, `tools/` decoders, `raw/` owner pastes.
- Backup/restore: not configured. To rebuild the code sources: `git clone` snesrev/zelda3, spannerisms/jpdasm, spannerisms/usdasm and ShadowOne333/A-Link-to-the-Past-Redux into `cap/` at the commits named in data.md and mods.md, then `node tools/decode.cjs`. Web captures need re-reading in the built-in browser (StrategyWiki, Zelda Dungeon, Zelda Wiki and GameFAQs return 403 to plain fetches).
- Availability: present on this PC, 2026-12-21.

## Game data sources

D01 (owner ROM, pending), D02 zelda3, D03 jpdasm, D04 usdasm are described in data.md → Files. Overlapping web IDs: S051 and S107 are D02; S124 is D03; S092 cites usdasm/jpdasm banks (see its entry).

## Batches

| Batch | IDs | Research files |
|---|---|---|
| Walkthroughs | S001–S003 | stages.md |
| Coverage and missables | S040–S051 | coverage.md, missables.md, ../coverage.json |
| Systems, difficulty, endgame, rates | S070–S099 | systems.md, difficulty.md, endgame.md, rates.md |
| Device | S100–S109 | device-compat.md |
| Redux | S120–S124 | mods.md |

Independence: S002 and S003 are one publisher (Zelda Dungeon); S001 (StrategyWiki) is independent of both. S041 (RA guides wiki) is derived from the RA set S040.

## Batch: walkthroughs
Captured 2026-12-21 through the Claude desktop built-in browser pane (normal page reading). Plain HTTP fetches (curl and the WebFetch tool) returned 403 for StrategyWiki, Zelda Dungeon and Zelda Wiki and were not retried by other means. All captures are text extractions of the page body (headings, paragraphs, list and table cells), so images, maps and layout are missing.

### S001 — The Legend of Zelda: A Link to the Past, StrategyWiki walkthrough

- URL: https://strategywiki.org/wiki/The_Legend_of_Zelda:_A_Link_to_the_Past/Walkthrough (chapter pages under the same prefix)
- Author / underlying source: StrategyWiki contributors. Descriptive text reads as adapted from the official player's guide (unverified).
- Game edition, platform and patch: SNES original, with GBA notes marked; no ROM revision named.
- Accessed: 2026-12-21
- Capture status: extraction (partial: text only)
- Capture path: source-notes/cap/walkthroughs/S001-sw-*.txt (Hyrule_Castle, The_Lost_Woods, Kakariko_Village, Eastern_Palace, The_Great_Swamp, Desert_Palace, Lake_Hylia, Death_Mountain, Agahnims_Tower, Pyramid_of_Power, Dark_Palace, Swamp_Palace, village-of-outcasts, skull-woods, ice-lake, misery-mire, turtle-rock, ganons-tower, heart-pieces, Bosses, Versions, Items, Light_World, Dark_World)
- Capture completeness / missing material: images and dungeon maps missing; the Walkthrough hub page was read but not saved (it is only a table of contents).
- Reviewed sections: all 19 chapter pages and Heart Pieces read in full. Bosses: each paragraph read to about 500 characters. Versions: skimmed. Not reviewed: Items, Light World, Dark World overview.
- Shared origins / independence: independent of S002 and S003 in text. Both cover the same game, so facts about the game are not independent of the game itself.
- Original research files and claim IDs: research/stages.md (ST-001 to ST-136)
- Evidence locators: chapter page title plus section heading plus room tag (e.g. Eastern Palace > Floor 1 > 1M)
- Next action: none for stages; reread only for a named gap.

### S002 — A Link to the Past Walkthrough, Zelda Dungeon

- URL: https://www.zeldadungeon.net/a-link-to-the-past-walkthrough/ (chapters 1 to 13 under the same path: zeldas-rescue, eastern-palace, desert-palace, tower-of-hera, hyrule-castle-tower, dark-palace, swamp-palace, skull-woods, gargoyles-domain, ice-palace, misery-mire, turtle-rock, ganons-tower)
- Author / underlying source: Zelda Dungeon staff, original text.
- Game edition, platform and patch: SNES and later releases; notes where the GBA or Switch differs.
- Accessed: 2026-12-21
- Capture status: extraction
- Capture path: source-notes/cap/walkthroughs/S002-zd-*.txt (13 chapter files)
- Capture completeness / missing material: images missing; the extraction keeps headings, paragraphs and list items from the walkthrough block only (navigation and comments stripped).
- Reviewed sections: all 13 chapters read in full.
- Shared origins / independence: same publisher as S003. Independent of S001.
- Original research files and claim IDs: research/stages.md (ST-001 to ST-136)
- Evidence locators: chapter number and section (e.g. ch.2 > 2.2)
- Next action: none for stages.

### S003 — A Link to the Past reference pages, Zelda Dungeon wiki

- URL: https://www.zeldadungeon.net/wiki/A_Link_to_the_Past_Heart_Pieces, _Bottles, _Upgrades, _Bosses, _Warps, _Items
- Author / underlying source: Zelda Dungeon wiki editors.
- Game edition, platform and patch: mixed across releases; Switch notes appear on Upgrades.
- Accessed: 2026-12-21
- Capture status: extraction
- Capture path: source-notes/cap/walkthroughs/S002-zdwiki-*.txt (file prefix S002 because they were saved with the walkthrough; they are source S003)
- Capture completeness / missing material: images missing.
- Reviewed sections: Heart Pieces, Bottles, Upgrades and Bosses read in full. Warps and Items captured, not reviewed.
- Shared origins / independence: same publisher as S002. Agrees with S002 and S001 on locations; heart-piece numbering differs from S002's walkthrough.
- Original research files and claim IDs: research/stages.md (heart-piece table, ST-046 to ST-048, ST-103 to ST-104, ST-118)
- Evidence locators: page title plus section heading or Heart Piece number
- Next action: review Warps (duck landing points) when `systems.md` or the route needs travel steps.

### Sources considered but not used

- Zelda Wiki (zeldawiki.wiki), IGN, Gamer Guides: not opened. GameFAQs: not attempted (403 expected). No paste files or relay requests created.

## Batch: coverage
Merge into `../source-manifest.md` when convenient. Private captures live in `cap/coverage/` (git-ignored).

### S040 — RetroAchievements set page, A Link to the Past (SNES)

- URL: https://retroachievements.org/game/355
- Author / underlying source: RetroAchievements set, dude1286, HenrySwanson, AntTanGames; revised by suspect15, TheMysticalOne, JAM (credited in S041)
- Game edition, platform and patch: SNES base set. The set hash is irrelevant to this pack (AGENTS: achievement sets are checklist content only)
- Accessed: 2026-12-21, blocked (retroachievements.org returns 403)
- Capture status: raw (owner paste 2026-12-21, full set page)
- Capture path: raw/S040-ra-alttp-p01.md (placeholder only)
- Capture completeness / missing material: all. Purpose is to confirm the 109-achievement count and titles against S041, which is a guide written from this set
- Reviewed sections: none
- Shared origins / independence: S041 is derived from this set
- Original research files and claim IDs: coverage.md CV-001
- Evidence locators: n/a
- Next action: owner pastes the page, then `npm run raw-map -- games/snes/zelda-a-link-to-the-past`. Low priority: S041 already lists all 109

### S041 — RetroAchievements guides wiki, "Legend of Zelda, The: A Link to the Past (SNES)"

- URL: https://github.com/RetroAchievements/guides/wiki (file `Legend-of-Zelda,-The:-A-Link-to-the-Past-(SNES).md`, read by `git clone --depth 1 --no-checkout` of guides.wiki.git, then `git show HEAD:<file>`)
- Author / underlying source: set authors as above, guide text by RA community
- Game edition, platform and patch: SNES; says 109 achievements, 788 points
- Accessed: 2026-12-21
- Capture status: captured (full text, 90 KB)
- Capture path: cap/coverage/S041-ra-guides-wiki-alttp.md
- Capture completeness / missing material: whole file. Images dropped. Dungeon chest lists are per chest; overworld chests only by region count; heart pieces are delegated to a link
- Reviewed sections: Synopsis, Introduction, Walkthrough list, Tips, Steps 1 to 4 (all 109 entries read)
- Shared origins / independence: derived from S040. The tips and missable flags are the guide author's, not independent of the set
- Original research files and claim IDs: coverage.md CV-001 to CV-040; missables.md MI-001 onward
- Evidence locators: `## Step 1` to `## Step 4` headings, achievement titles
- Next action: none

### S042 — Zelda Wiki, "Piece of Heart", A Link to the Past section

- URL: https://zeldawiki.wiki/wiki/Piece_of_Heart
- Author / underlying source: wiki editors; numbering from the Nintendo Power player's guide (per its footnote)
- Game edition, platform and patch: ALttP (SNES), also mentions later ports
- Accessed: 2026-12-21 (built-in browser; fetch tool got 403)
- Capture status: not captured (read in browser, extracted)
- Capture path: none
- Capture completeness / missing material: the 24-entry ALttP list read in full; other games' sections skipped
- Reviewed sections: "A Link to the Past" description and List of Pieces of Heart
- Shared origins / independence: independent of S043 and S041
- Original research files and claim IDs: coverage.md CV-002 to CV-004
- Evidence locators: list numbers 1 to 24

### S043 — StrategyWiki, A Link to the Past / Heart Pieces

- URL: https://strategywiki.org/wiki/The_Legend_of_Zelda:_A_Link_to_the_Past/Heart_Pieces
- Accessed: 2026-12-21 (built-in browser; curl and fetch are 403 per the registry)
- Capture status: not captured (read in browser, extracted)
- Capture completeness / missing material: all 24 entries read, in the page's order (not numbered)
- Reviewed sections: whole page
- Shared origins / independence: independent of S042
- Original research files and claim IDs: CV-002 to CV-004
- Evidence locators: entry headings (location names) and "Items needed" lines

### S044 — StrategyWiki, A Link to the Past / Items

- URL: https://strategywiki.org/wiki/The_Legend_of_Zelda:_A_Link_to_the_Past/Items
- Accessed: 2026-12-21; capture status: not captured (extracted); whole page read
- Original research files and claim IDs: CV-005 to CV-012
- Evidence locators: tables Swords, Shields, Mails, Hearts, Selectable items, Continuous items

### S045 — StrategyWiki, A Link to the Past / Fairy Springs

- URL: https://strategywiki.org/wiki/The_Legend_of_Zelda:_A_Link_to_the_Past/Fairy_Springs
- Accessed: 2026-12-21; capture status: not captured (extracted); read to the Faerie Queens section, the last paragraph (Fountain of Happiness) was cut at about 9000 characters
- Original research files and claim IDs: CV-013, CV-014

### S046 — Zelda Wiki, "Permanently Missable Items"

- URL: https://zeldawiki.wiki/wiki/Permanently_Missable_Items
- Accessed: 2026-12-21 (built-in browser); capture status: not captured (extracted); the A Link to the Past section read in full (Hyrule Castle map and lamp chests, boomerang chest)
- Original research files and claim IDs: MI-001 to MI-003

### S047 — Zelda Wiki, "Unrevisitable Area"

- URL: https://zeldawiki.wiki/wiki/Unrevisitable_Area
- Accessed: 2026-12-21; capture status: not captured (extracted); A Link to the Past paragraph read
- Original research files and claim IDs: MI-001

### S048 — Zelda Wiki, "Kakariko Village"

- URL: https://zeldawiki.wiki/wiki/Kakariko_Village
- Accessed: 2026-12-21; capture status: not captured (extracted); only the A Link to the Past history paragraph read (soldiers after the Master Sword)
- Original research files and claim IDs: MI-004

### S049 — StrategyWiki, A Link to the Past / Hyrule Castle, Kakariko Village, and other walkthrough pages

- URL: https://strategywiki.org/wiki/The_Legend_of_Zelda:_A_Link_to_the_Past/Hyrule_Castle (and sibling pages)
- Accessed: 2026-12-21; capture status: not captured. Twenty walkthrough pages were fetched in the browser and searched for lock-out wording; only keyword matches were read. This is not a map-by-map review (the walkthrough sources belong to stages.md)
- Original research files and claim IDs: MI-002, MI-005

### S050 — Zelda Wiki location pages (Waterfall of Wishing, Pond of Happiness, Tempered Sword, Magic Cape, Bottle)

- URLs: https://zeldawiki.wiki/wiki/Waterfall_of_Wishing and sibling pages
- Accessed: 2026-12-21; capture status: loaded in the browser, only infobox and first paragraphs read (items given: Magical Boomerang, Medicine of Magic, Red Shield; Pond raises bomb and arrow capacity)
- Original research files and claim IDs: CV-013

### S051 — zelda3 native port source (snes-lttp decomp), `src/ending.c`

- Path: cap/zelda3/src/ending.c (existing capture, MIT-licensed project; data source)
- Evidence locators: lines 2430 to 2554 (the ending screen sums per-dungeon death counters and caps the display at 999)
- Original research files and claim IDs: CV-040

Not yet read (candidates for later stages): the jpdasm item and chest tables (heart piece sprite placements, chest contents). They would give a game-data check of the 24 pieces and chest counts.

## Batch: systems
Merge into `../source-manifest.md` when convenient. Private extracts live in `cap/systems/extracts.md` (git-ignored; reader notes, not verbatim captures). Dated 2026-12-21.

Access notes: WebFetch got HTTP 403 from zeldadungeon.net, zeldawiki.wiki, gamefaqs.gamespot.com, strategywiki.org, neogaf.com and zeldadungeon's rupee page; the in-app browser (the one allowed alternate normal tool) opened zeldadungeon.net, zeldawiki.wiki and gamefaqs.gamespot.com pages normally, so no paste file or relay prompt was needed. NeoGAF stayed unread (not retried). zelda.mtwildwood.net and tasvideos.org and wikipedia.org opened by WebFetch. Unread search leads (no ID): almarsguides.com Pond of Happiness, thonky.com, gamertagmythras.com blog pages, legendsofz.com (404 on direct fetch), zeldaxtreme.com, NeoGAF minimalist challenge thread.

All pages are described as "partial extract" because they were read as live text and summarised; the pages themselves are not stored. Shared origins: S085 to S091 (one wiki) paraphrase the original instruction manual and Nintendo Power-style guides; S070 to S074 (Zelda Dungeon) are independent of Zelda Wiki (S075 to S084).

### S070 — Zelda Dungeon Wiki, "A Link to the Past Upgrades"
- URL: https://www.zeldadungeon.net/wiki/A_Link_to_the_Past_Upgrades
- Author / underlying source: Zelda Dungeon editors
- Game edition, platform and patch: ALttP SNES (wording also mentions the Switch rerelease)
- Accessed: 2026-12-21 (in-app browser)
- Capture status: not captured (extract only)
- Capture path: cap/systems/extracts.md § S070
- Capture completeness / missing material: whole article read
- Reviewed sections: Arrows, Bombs, Magic Meter, Boomerangs, Swords, Shields, Mails, Gloves
- Shared origins / independence: independent of Zelda Wiki; some capacity wording is loose ("throw the biggest amount")
- Original research files and claim IDs: systems.md SY-001, SY-022, SY-030, SY-043; endgame.md EN-001 to EN-005
- Evidence locators: section headings above
- Next action: none

### S071 — Zelda Dungeon Wiki, "A Link to the Past Items"
- URL: https://www.zeldadungeon.net/wiki/A_Link_to_the_Past_Items
- Author / underlying source: Zelda Dungeon editors
- Game edition, platform and patch: ALttP SNES
- Accessed: 2026-12-21 (in-app browser)
- Capture status: not captured (extract only)
- Capture path: cap/systems/extracts.md § S071
- Capture completeness / missing material: whole article read. One conflict: fairy revives "to a maximum of 8 hearts" against 7 in the code (systems.md SY-012; the code heals up to 7 hearts, 0x38 units)
- Reviewed sections: Equipment, Inventory, Bottle Items, Misc, Dungeon Items, Quest Items
- Shared origins / independence: independent of S075 to S084
- Original research files and claim IDs: systems.md SY-001, SY-014, SY-030 to SY-046; endgame.md EN-001 to EN-012
- Evidence locators: each item heading
- Next action: none

### S072 — Zelda Dungeon Wiki, "A Link to the Past Bottles"
- URL: https://www.zeldadungeon.net/wiki/A_Link_to_the_Past_Bottles
- Author / underlying source: Zelda Dungeon editors
- Game edition, platform and patch: ALttP SNES
- Accessed: 2026-12-21 (in-app browser)
- Capture status: not captured (extract only)
- Capture path: cap/systems/extracts.md § S072
- Capture completeness / missing material: whole article read; the fourth-bottle section is loose in its directions
- Reviewed sections: all four bottle entries
- Shared origins / independence: agrees with coverage.md CV-006 (S041)
- Original research files and claim IDs: systems.md SY-050; endgame.md EN-011
- Evidence locators: the four "Location / Conditions" blocks
- Next action: none

### S073 — Zelda Dungeon Wiki, "A Link to the Past Fairy Fountains"
- URL: https://www.zeldadungeon.net/wiki/A_Link_to_the_Past_Fairy_Fountains
- Author / underlying source: Zelda Dungeon editors
- Game edition, platform and patch: ALttP SNES (15 fountains, 9 Light and 6 Dark)
- Accessed: 2026-12-21 (in-app browser)
- Capture status: not captured (extract only)
- Capture path: cap/systems/extracts.md § S073
- Capture completeness / missing material: whole article read
- Reviewed sections: Light World, Dark World lists
- Shared origins / independence: independent
- Original research files and claim IDs: systems.md SY-013; rates.md RT-020
- Evidence locators: intro count and the two lists
- Next action: stages.md agent may reuse the location lists

### S074 — Zelda Dungeon Wiki, "A Link to the Past Warps"
- URL: https://www.zeldadungeon.net/wiki/A_Link_to_the_Past_Warps
- Author / underlying source: Zelda Dungeon editors
- Game edition, platform and patch: ALttP SNES
- Accessed: 2026-12-21 (in-app browser)
- Capture status: not captured (extract only)
- Capture path: cap/systems/extracts.md § S074
- Capture completeness / missing material: whole article read; wording is loose (it counts items that are not warp tiles); locations only, no route detail
- Reviewed sections: nine warp entries
- Shared origins / independence: independent
- Original research files and claim IDs: systems.md SY-061
- Evidence locators: nine "Location" blocks
- Next action: stages.md agent to cross-check against a walkthrough

### S075 — Zelda Wiki, "Game Over"
- URL: https://zeldawiki.wiki/wiki/Game_Over
- Author / underlying source: Zelda Wiki editors
- Game edition, platform and patch: ALttP section read; other games ignored
- Accessed: 2026-12-21 (in-app browser)
- Capture status: not captured (extract only)
- Capture path: cap/systems/extracts.md (inline in systems.md)
- Capture completeness / missing material: A Link to the Past subsection only
- Reviewed sections: Overview → A Link to the Past
- Shared origins / independence: independent of the manual
- Original research files and claim IDs: systems.md SY-012, SY-091, SY-092; endgame.md EN-040
- Evidence locators: "A Link to the Past" paragraph
- Next action: none

### S076 — Zelda Wiki, "Rupee"
- URL: https://zeldawiki.wiki/wiki/Rupee
- Author / underlying source: Zelda Wiki editors
- Game edition, platform and patch: ALttP section read
- Accessed: 2026-12-21 (in-app browser)
- Capture status: not captured (extract only)
- Capture path: cap/systems/extracts.md
- Capture completeness / missing material: ALttP section only
- Reviewed sections: A Link to the Past, Types of Rupee
- Shared origins / independence: independent; says Good Bees and fish sell to the "Street Merchant" and fish for 21 rupees, which conflicts with S091
- Original research files and claim IDs: systems.md SY-055, SY-058; rates.md RT-019, RT-001
- Evidence locators: "A Link to the Past" subsection
- Next action: none

### S077 — Zelda Wiki, "Spin Attack"
- URL: https://zeldawiki.wiki/wiki/Spin_Attack
- Author / underlying source: Zelda Wiki editors
- Game edition, platform and patch: ALttP section only
- Accessed: 2026-12-21 (in-app browser)
- Capture status: not captured (extract only)
- Capture path: n/a
- Capture completeness / missing material: one paragraph
- Reviewed sections: A Link to the Past
- Shared origins / independence: independent
- Original research files and claim IDs: systems.md SY-002
- Evidence locators: ALttP paragraph
- Next action: none

### S078 — Zelda Wiki, "Sword Beam"
- URL: https://zeldawiki.wiki/wiki/Sword_Beam
- Author / underlying source: Zelda Wiki editors
- Game edition, platform and patch: ALttP section only
- Accessed: 2026-12-21 (in-app browser)
- Capture status: not captured (extract only)
- Capture path: n/a
- Capture completeness / missing material: one paragraph
- Reviewed sections: A Link to the Past
- Shared origins / independence: independent
- Original research files and claim IDs: systems.md SY-004
- Evidence locators: ALttP paragraph
- Next action: none

### S079 — Zelda Wiki, "Shock Switch" (Crystal Switch)
- URL: https://zeldawiki.wiki/wiki/Shock_Switch
- Author / underlying source: Zelda Wiki editors (quotes the instruction booklet)
- Game edition, platform and patch: ALttP section only
- Accessed: 2026-12-21 (in-app browser)
- Capture status: not captured (extract only)
- Capture path: n/a
- Capture completeness / missing material: ALttP subsection only
- Reviewed sections: A Link to the Past
- Shared origins / independence: quotes the manual
- Original research files and claim IDs: systems.md SY-066
- Evidence locators: ALttP subsection
- Next action: none

### S080 — Zelda Wiki, "Moon Pearl"
- URL: https://zeldawiki.wiki/wiki/Moon_Pearl
- Author / underlying source: Zelda Wiki editors
- Game edition, platform and patch: ALttP section only
- Accessed: 2026-12-21 (in-app browser)
- Capture status: not captured (extract only)
- Capture path: n/a
- Capture completeness / missing material: ALttP description only
- Reviewed sections: A Link to the Past
- Shared origins / independence: independent
- Original research files and claim IDs: systems.md SY-046, SY-060
- Evidence locators: ALttP description
- Next action: none

### S081 — Zelda Wiki, "Magic Cape"
- URL: https://zeldawiki.wiki/wiki/Magic_Cape
- Author / underlying source: Zelda Wiki editors
- Game edition, platform and patch: ALttP section only
- Accessed: 2026-12-21 (in-app browser)
- Capture status: not captured (extract only)
- Capture path: n/a
- Capture completeness / missing material: ALttP description only
- Reviewed sections: A Link to the Past
- Shared origins / independence: independent
- Original research files and claim IDs: systems.md SY-008, SY-041
- Evidence locators: ALttP description
- Next action: none

### S082 — Zelda Wiki, "Magic Meter"
- URL: https://zeldawiki.wiki/wiki/Magic_Meter
- Author / underlying source: Zelda Wiki editors
- Game edition, platform and patch: ALttP section only (marked incomplete on the wiki)
- Accessed: 2026-12-21 (in-app browser)
- Capture status: not captured (extract only)
- Capture path: n/a
- Capture completeness / missing material: short stub; the meter's numbers come from S092 and data.md DA-015
- Reviewed sections: A Link to the Past
- Shared origins / independence: independent
- Original research files and claim IDs: systems.md SY-020, SY-022
- Evidence locators: ALttP paragraph
- Next action: none

### S083 — Zelda Wiki, "Flute"
- URL: https://zeldawiki.wiki/wiki/Flute
- Author / underlying source: Zelda Wiki editors
- Game edition, platform and patch: ALttP section only
- Accessed: 2026-12-21 (in-app browser)
- Capture status: not captured (extract only)
- Capture path: n/a
- Capture completeness / missing material: one paragraph; the eight landing points are not listed
- Reviewed sections: A Link to the Past
- Shared origins / independence: independent
- Original research files and claim IDs: systems.md SY-042, SY-062
- Evidence locators: ALttP paragraph
- Next action: stages.md agent for the eight points

### S084 — Zelda Wiki, "Three Heart Challenge"
- URL: https://zeldawiki.wiki/wiki/Three_Heart_Challenge
- Author / underlying source: Zelda Wiki editors
- Game edition, platform and patch: series-wide; ALttP exception read
- Accessed: 2026-12-21 (in-app browser; WebFetch 403)
- Capture status: not captured (extract only)
- Capture path: n/a
- Capture completeness / missing material: whole article (short)
- Reviewed sections: Restrictions and Variations
- Shared origins / independence: independent
- Original research files and claim IDs: difficulty.md DF-005
- Evidence locators: Restrictions and Variations, ALttP bullet
- Next action: none

### S085 — ALttP SNES wiki (zelda.mtwildwood.net), "Pond of Happiness"
- URL: https://zelda.mtwildwood.net/a-link-to-the-past/quests/pond-of-happiness/
- Author / underlying source: site author; text paraphrases the manual and player guide
- Game edition, platform and patch: ALttP SNES
- Accessed: 2026-12-21 (WebFetch; page summary)
- Capture status: not captured (extract only)
- Capture path: n/a
- Capture completeness / missing material: whole page
- Reviewed sections: costs, upgrades, wish table
- Shared origins / independence: same site as S086 to S091
- Original research files and claim IDs: systems.md SY-080, SY-081
- Evidence locators: wish table, throw sizes
- Next action: none

### S086 — zelda.mtwildwood.net, "Shops"
- URL: https://zelda.mtwildwood.net/a-link-to-the-past/shops/
- Author / underlying source: site author
- Game edition, platform and patch: ALttP SNES
- Accessed: 2026-12-21 (WebFetch)
- Capture status: not captured (extract only)
- Capture path: n/a
- Capture completeness / missing material: lists wares only, no prices
- Reviewed sections: Light World and Dark World tables
- Shared origins / independence: same site as S085
- Original research files and claim IDs: systems.md SY-057
- Evidence locators: tables
- Next action: none

### S087 — zelda.mtwildwood.net, "Calculator"
- URL: https://zelda.mtwildwood.net/a-link-to-the-past/calculator/
- Author / underlying source: site author
- Game edition, platform and patch: ALttP SNES
- Accessed: 2026-12-21 (WebFetch)
- Capture status: not captured (extract only)
- Capture path: n/a
- Capture completeness / missing material: page explanation only; the interactive tables were not read
- Reviewed sections: introductory rules
- Shared origins / independence: same site as S085
- Original research files and claim IDs: systems.md SY-001, SY-005, SY-030
- Evidence locators: intro text
- Next action: none

### S088 — zelda.mtwildwood.net, "Manual"
- URL: https://zelda.mtwildwood.net/a-link-to-the-past/manual/
- Author / underlying source: transcription of the instruction booklet
- Game edition, platform and patch: ALttP SNES (US booklet)
- Accessed: 2026-12-21 (WebFetch; page summary)
- Capture status: not captured (extract only)
- Capture path: n/a
- Capture completeness / missing material: whole page via summary
- Reviewed sections: saving, death, hearts, fairies, magic, keys, Moon Pearl, mirror
- Shared origins / independence: the booklet itself; closest to a primary source for system rules
- Original research files and claim IDs: systems.md SY-010, SY-012, SY-020, SY-037, SY-065, SY-090, SY-091; difficulty.md DF-001
- Evidence locators: topic headings
- Next action: none

### S089 — zelda.mtwildwood.net, minigame pages
- URL: https://zelda.mtwildwood.net/a-link-to-the-past/quests/shooting-gallery/ , /digging-game/ , /chest-game-outcasts/ , /chest-game-lost-woods/ , /chest-game-kakariko/ , /race-game/
- Author / underlying source: site author
- Game edition, platform and patch: ALttP SNES
- Accessed: 2026-12-21 (WebFetch)
- Capture status: not captured (extract only)
- Capture path: n/a
- Capture completeness / missing material: each page whole; one page error ("Green Rupee (5 Rupees)" in the Kakariko page conflicts with 1 rupee in S076 and S092)
- Reviewed sections: costs, prizes, odds
- Shared origins / independence: same site; each prize table independently matched in S092
- Original research files and claim IDs: rates.md RT-013 to RT-017
- Evidence locators: prize lists
- Next action: none

### S090 — zelda.mtwildwood.net, item pages
- URL: https://zelda.mtwildwood.net/a-link-to-the-past/items/magic-powder/ , /hook-shot/ , /bug-catching-net/ , /ice-rod/ , /bombos-medallion/ , /magic-mirror/
- Author / underlying source: site author
- Game edition, platform and patch: ALttP SNES; enemy reaction lists may mix JP and US (data.md DA-004)
- Accessed: 2026-12-21 (WebFetch)
- Capture status: not captured (extract only)
- Capture path: n/a
- Capture completeness / missing material: six pages only; Fire Rod, Hammer, Boomerang, medallions Ether and Quake not read
- Reviewed sections: uses, enemy tables
- Shared origins / independence: same site
- Original research files and claim IDs: systems.md SY-031 to SY-037
- Evidence locators: enemy-reaction lists
- Next action: none (enemy tables belong to data.md)

### S091 — zelda.mtwildwood.net, quest pages
- URL: https://zelda.mtwildwood.net/a-link-to-the-past/quests/bottle-merchant/ , /fortune-teller/ , /super-bomb/ , /magic-bat/ , /mushroom/
- Author / underlying source: site author
- Game edition, platform and patch: ALttP SNES
- Accessed: 2026-12-21 (WebFetch)
- Capture status: not captured (extract only)
- Capture path: n/a
- Capture completeness / missing material: five pages; the Magic Bat page contains a source conflict about "halves or doubles" magic (the in-game joke); resolved by the code and Zelda Wiki
- Reviewed sections: steps and prices
- Shared origins / independence: same site
- Original research files and claim IDs: systems.md SY-015, SY-022, SY-031, SY-058, SY-059; rates.md RT-018, RT-024
- Evidence locators: step lists
- Next action: none

### S092 — jpdasm: JP 1.0 disassembly (spannerisms), spot reads
- URL: https://github.com/spannerisms/jpdasm (local capture cap/jpdasm)
- Author / underlying source: spannerisms and contributors
- Game edition, platform and patch: **Japanese 1.0**, not USA; data.md D03. USA numbers confirmed against data.md D04 for the items cited
- Accessed: 2026-12-21 (local files)
- Capture status: captured (full repository without ROM binaries)
- Capture path: cap/jpdasm
- Capture completeness / missing material: no graphics, text or maps; only the files and line ranges named in cap/systems/extracts.md § S092 were read
- Reviewed sections: Pond of Happiness, capacities, prize packs, sword damage classes, contact damage, i-frames, magic costs, bottles, chest games, archery, digging game, rupee pull, shops and prices, Kiki, revival fairy, rupee cap
- Shared origins / independence: same lineage as data.md D04
- Original research files and claim IDs: systems.md (ROM-marked claims), rates.md, difficulty.md DF-002, DF-003
- Evidence locators: `bank_XX.asm:line` as written in each claim
- Next action: none

### S093 — Redux source (ShadowOne333), ReadMe and code/gameplay
- URL: https://github.com/ShadowOne333/A-Link-to-the-Past-Redux (local capture cap/redux)
- Author / underlying source: ShadowOne333 and credited authors
- Game edition, platform and patch: Redux 7.x as in the capture
- Accessed: 2026-12-21 (local files)
- Capture status: captured
- Capture path: cap/redux
- Capture completeness / missing material: only ReadMe.md, code/gameplay/misc.asm and max_consumables.asm read here
- Reviewed sections: changelog, optional patches, max consumables, fairy 8 hearts
- Shared origins / independence: Redux's own page; another agent owns the full Redux research
- Original research files and claim IDs: systems.md SY-100 to SY-106; difficulty.md DF-004
- Evidence locators: ReadMe changelog lines ~48 to 70, optional patch list ~116 to 150
- Next action: none

### S094 — GameFAQs board topic "Rupee Source"
- URL: https://gamefaqs.gamespot.com/boards/588436-the-legend-of-zelda-a-link-to-the-past/46561122
- Author / underlying source: forum posters (2000s)
- Game edition, platform and patch: ALttP SNES
- Accessed: 2026-12-21 (in-app browser; WebFetch 403)
- Capture status: not captured (extract only)
- Capture path: cap/systems/extracts.md § S094
- Capture completeness / missing material: all four posts
- Reviewed sections: posts 1 to 4
- Shared origins / independence: anecdotal
- Original research files and claim IDs: rates.md RT-019, section 5
- Evidence locators: posts #2 to #4
- Next action: none

### S095 — GameFAQs board topic "Easy Money - 80 Rupees when pulling an object"
- URL: https://gamefaqs.gamespot.com/boards/588436-the-legend-of-zelda-a-link-to-the-past/81175515
- Author / underlying source: forum posters (recent)
- Game edition, platform and patch: ALttP SNES (US cheat addresses quoted)
- Accessed: 2026-12-21 (in-app browser)
- Capture status: not captured (extract only)
- Capture path: cap/systems/extracts.md § S095
- Capture completeness / missing material: five posts, whole thread
- Reviewed sections: all posts
- Shared origins / independence: anecdotal; mechanism confirmed in S092
- Original research files and claim IDs: systems.md SY-072; rates.md RT-011, RT-024
- Evidence locators: post #1 table
- Next action: none

### S096 — GameFAQs Q&A "End??" (post-credits file behaviour)
- URL: https://gamefaqs.gamespot.com/snes/588436-the-legend-of-zelda-a-link-to-the-past/answers/68883-end
- Author / underlying source: Q&A answerers (about 17 years old)
- Game edition, platform and patch: ALttP SNES
- Accessed: 2026-12-21 (in-app browser). A related board topic (40530748) opened but no body text was returned
- Capture status: not captured (extract only)
- Capture path: cap/systems/extracts.md § S096
- Capture completeness / missing material: four answers; answers disagree
- Reviewed sections: all answers
- Shared origins / independence: anecdotal
- Original research files and claim IDs: endgame.md EN-040
- Evidence locators: the four answers
- Next action: test on the emulator after the first full run

### S097 — GameFAQs "Guide and Walkthrough (SNES)" by TheRewster, appendix pages
- URL: https://gamefaqs.gamespot.com/snes/588436-the-legend-of-zelda-a-link-to-the-past/faqs/77032/dashing-and-pulling-for-treasure and .../high-denomination-rupees
- Author / underlying source: TheRewster, version 1.0, updated 2019-04-12
- Game edition, platform and patch: ALttP SNES
- Accessed: 2026-12-21 (in-app browser)
- Capture status: not captured (extract only; two appendix pages of a long guide)
- Capture path: cap/systems/extracts.md § S097
- Capture completeness / missing material: only these two appendix pages; the guide's Fairy Fountains, Shop Index and walkthrough pages are not read here
- Reviewed sections: Tree Bashing, Rock Piles, Pulling on Objects, High-Denomination Rupees
- Shared origins / independence: independent of the wikis; the stages.md agent may hold the same guide under another ID
- Original research files and claim IDs: systems.md SY-013, SY-063, SY-072 to SY-074; rates.md RT-002, RT-011, RT-012, RT-020, RT-022
- Evidence locators: the section headings named above
- Next action: Shop Index page is the obvious second source for prices (optional)

### S098 — TASVideos submission 6154, "full inventory" run
- URL: https://tasvideos.org/6154S
- Author / underlying source: submission by fmp and Yuzuhara_3; text is the category rules
- Game edition, platform and patch: ALttP (Japan) SNES
- Accessed: 2026-12-21 (WebFetch)
- Capture status: not captured (extract only)
- Capture path: n/a
- Capture completeness / missing material: the rules section only
- Reviewed sections: category definition
- Shared origins / independence: independent
- Original research files and claim IDs: systems.md SY-010; difficulty.md DF-006; endgame.md EN-022
- Evidence locators: "Full inventory (100%) requirements"
- Next action: none

### S099 — Wikipedia, "The Legend of Zelda: A Link to the Past"
- URL: https://en.wikipedia.org/wiki/The_Legend_of_Zelda:_A_Link_to_the_Past
- Author / underlying source: Wikipedia editors
- Game edition, platform and patch: series page; Gameplay section only
- Accessed: 2026-12-21 (WebFetch)
- Capture status: not captured (extract only)
- Capture path: n/a
- Capture completeness / missing material: first 100k of 145k characters, Gameplay only
- Reviewed sections: Gameplay
- Shared origins / independence: secondary
- Original research files and claim IDs: systems.md SY-037, SY-060; difficulty.md DF-001
- Evidence locators: Gameplay paragraph on the two worlds
- Next action: none

## Batch: device
Fields not listed per entry: Accessed 2026-12-21; capture status summary-only unless noted; capture path `source-notes/cap/steamdeck/summaries.md` (S107 also in full at `source-notes/cap/zelda3/`).

### S100 — RetroArch - Snes9x (Steam DLC)
- URL: https://store.steampowered.com/app/1227444
- Author / underlying source: Libretro, Snes9x Team (Steam store page)
- Game edition, platform and patch: Steam RetroArch DLC, Linux/SteamOS
- Capture status: summary only
- Reviewed sections: whole page
- Shared origins / independence: same store family as S101, S020 (FE pack)
- Original research files and claim IDs: device-compat.md SD-ALTTP-01
- Evidence locators: title, price, description, release date
- Next action: none

### S101 — RetroArch (Steam store page, DLC list)
- URL: https://store.steampowered.com/app/1118310/RetroArch/
- Author / underlying source: Libretro
- Capture status: summary only
- Capture completeness / missing material: DLC list shown partly (preview of 65)
- Reviewed sections: DLC list, system requirements
- Original research files and claim IDs: SD-ALTTP-01
- Evidence locators: DLC list (bsnes, Snes9x free)
- Next action: owner confirms the bsnes DLC appears in the Steam library on the Deck

### S102 — libretro docs: Snes9x core
- URL: https://docs.libretro.com/library/snes9x/
- Author / underlying source: libretro docs
- Capture status: summary only
- Reviewed sections: MSU-1, saves, options, extensions
- Original research files and claim IDs: SD-ALTTP-02, 03, 06
- Evidence locators: headings Saves, MSU-1, Core options
- Next action: none

### S103 — libretro docs: bsnes core
- URL: https://docs.libretro.com/library/bsnes/
- Author / underlying source: libretro docs
- Capture status: summary only
- Reviewed sections: saves, performance, run-ahead
- Original research files and claim IDs: SD-ALTTP-02
- Evidence locators: Saves, Performance, Core options
- Next action: none

### S104 — libretro soft patching guide
- URL: https://docs.libretro.com/guides/softpatching/
- Author / underlying source: libretro docs
- Capture status: summary only
- Capture completeness / missing material: setting names and header behaviour not on the page
- Original research files and claim IDs: SD-ALTTP-04
- Evidence locators: naming rule, supported formats, "loading ROMs from memory" caveat
- Next action: owner tests the patched boot on device (open item)

### S105 — A Link to the Past Redux (GitHub README)
- URL: https://github.com/ShadowOne333/A-Link-to-the-Past-Redux
- Author / underlying source: ShadowOne333 (hack author)
- Game edition, platform and patch: USA No-Intro unheadered ROM, Redux (no tagged release; Releases section empty)
- Capture status: summary only
- Capture completeness / missing material: fetched through a summarising reader; version number and optional patch list not read
- Reviewed sections: requirements, patching, known issues
- Shared origins / independence: same repo as S106
- Original research files and claim IDs: SD-ALTTP-04, 05, 07
- Evidence locators: ROM requirements, Snes9x 1.54.1 note, MSU FMV note
- Next action: relay R05 Q1-Q3 (optional folder, version)

### S106 — Redux repository, patches folder
- URL: https://github.com/ShadowOne333/A-Link-to-the-Past-Redux/tree/master/patches
- Author / underlying source: ShadowOne333
- Capture status: summary only
- Capture completeness / missing material: Optional/ contents not listed
- Original research files and claim IDs: SD-ALTTP-04
- Evidence locators: two .bps files at folder root
- Next action: R05 Q1

### S107 — snesrev/zelda3 source (commit 45a149d8)
- URL: https://github.com/snesrev/zelda3
- Author / underlying source: snesrev, MIT licence
- Game edition, platform and patch: USA ROM only (SHA-256 66871d66...009cfb in BUILDING.md)
- Capture status: full clone, private
- Capture path: source-notes/cap/zelda3/
- Reviewed sections: README.md, BUILDING.md, zelda3.ini, src/features.h, src/config.c, src/main.c (input, events, autosave), src/zelda_rtl.c (SRAM, snapshots), src/util.c
- Shared origins / independence: reimplementation of the game; no other source
- Original research files and claim IDs: SD-ALTTP-08 to 14
- Evidence locators: config.c kDefaultKbdControls, HandleIniConfig; main.c HandleCommand_Locked, event loop; zelda_rtl.c ZeldaReadSram/WriteSram
- Next action: none (code is the evidence)

### S108 — Flathub listing, io.github.snesrev.Zelda3
- URL: https://flathub.org/apps/io.github.snesrev.Zelda3
- Author / underlying source: community packager, unverified
- Capture status: summary only
- Capture completeness / missing material: permissions and save paths not shown
- Original research files and claim IDs: SD-ALTTP-13
- Evidence locators: version v0.3, 2023-08-17, Unverified badge
- Next action: none

### S109 — GamingOnLinux zelda3 article and comments
- URL: https://www.gamingonlinux.com/2023/02/zelda-a-link-to-the-past-reverse-engineered-clone/
- Author / underlying source: user comments (anecdotal), Feb 2023
- Capture status: search snippet only; page not opened
- Original research files and claim IDs: SD-ALTTP-13
- Evidence locators: comment ids 239159 to 239257 (snippets)
- Next action: R05 Q4

## Batch: redux
### S120 — A Link to the Past Redux, source repository (asm, patches, ReadMe)
- URL: https://github.com/ShadowOne333/A-Link-to-the-Past-Redux
- Author / underlying source: ShadowOne333; builds on Conn and qwertymodo's A Link to the Past DX, with PowerPanda, Kasuto, PuzzleDude, rainponcho, SCD, Translation Quest patches (per its credits)
- Game edition, platform and patch: ALttP USA 1.0, headerless, CRC32 777AAC2F; repo HEAD 97e1eec (2026-12-17), ahead of release v10.2.4
- Accessed: 2026-12-21
- Capture status: captured (git clone --depth 1; 30-commit history fetched)
- Capture path: source-notes/cap/redux
- Capture completeness / missing material: whole repo. No clean ROM, so no patched-vs-vanilla diff
- Reviewed sections: code/main.asm, optional.asm, optional/*, gameplay/*, fixes/*, loz3-dx/*, layouts/* (asm and IPS record ranges), menus/*, text/items*.asm, make.sh, patches/ file list and BPS footers. Not read line by line: dialogue*.asm, retranslation/*, FastROM-JSL.asm, gfx
- Shared origins / independence: single source; S121 to S123 come from the same repo or author
- Original research files and claim IDs: research/mods.md MD-001 to MD-040
- Evidence locators: file paths and org addresses quoted in mods.md
- Next action: diff against owner-supplied ROM (see mods.md gaps)

### S121 — Redux ReadMe.md (author's changelog, optional patch list, install notes)
- URL: https://github.com/ShadowOne333/A-Link-to-the-Past-Redux/blob/main/ReadMe.md
- Author / underlying source: ShadowOne333
- Accessed: 2026-12-21
- Capture status: captured as part of S120
- Capture path: source-notes/cap/redux/ReadMe.md (plus PENDING)
- Capture completeness / missing material: full. It still describes IPS and Lunar IPS although the repo ships BPS (stale)
- Reviewed sections: Changelog, Optional patches, Instructions, Credits
- Shared origins / independence: same origin as S120
- Evidence locators: headings "Changelog", "Optional patches", "Instructions"
- Next action: none

### S122 — Redux GitHub releases (API)
- URL: https://api.github.com/repos/ShadowOne333/A-Link-to-the-Past-Redux/releases
- Author / underlying source: ShadowOne333
- Accessed: 2026-12-21
- Capture status: captured
- Capture path: source-notes/cap/redux-releases.json
- Capture completeness / missing material: 5 releases (v9.3, v10, v10.2.2, v10.2.3, v10.2.4); the release zip itself was not downloaded
- Reviewed sections: tag, date, asset name and size, body of each release
- Shared origins / independence: same author as S120
- Evidence locators: tag names
- Next action: owner may fetch the v10.2.4 zip to check it matches repo HEAD patches (MD-003)

### S123 — Redux BPS patches, footer CRCs (derived from S120)
- URL: n/a (patches/Link to the Past Redux.bps and patches/Retranslation Redux.bps in S120)
- Capture status: captured with S120
- Capture path: source-notes/cap/redux/patches/
- Reviewed sections: BPS header sizes and the last 12 bytes (source, target and patch CRC32)
- Shared origins / independence: same files as S120
- Next action: none

### S124 — jpdasm vanilla disassembly (existing capture, for vanilla comparison)
- Capture path: source-notes/cap/jpdasm (and zelda3 for kMaxBombsForLevel)
- Used for: vanilla bomb and arrow capacity tables at $0D/DB40
- Next action: none. The ID is local to this note; reconcile with the pack's main manifest

### Blocked — romhacking.net Redux page
- URL: https://www.romhacking.net/hacks/2594/ — HTTP 403 to WebFetch on 2026-12-21; no bypass. Relay prompt: relay/R06-redux.prompt.md
