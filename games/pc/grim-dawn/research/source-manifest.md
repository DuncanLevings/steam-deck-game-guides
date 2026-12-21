# Source manifest

## Private library

- Location: source-notes/ (git-ignored). `source-notes/data/` holds the game-data extraction (rebuild steps in data.md §2); `source-notes/tools/` holds the decoding and checking scripts (gd.py, arc.py, tables.py, buildcheck.py, checkbuild.py, vendors.py, skilltree.py, brackets.py, devotions.py, devorder.py and others); `source-notes/raw/` holds page captures (W001, S001); `source-notes/builds/` holds build sheets and drafts.
- Backup/restore: not configured. The data folder can be rebuilt from the owner's install; the tools have no other copy yet.
- Availability: present on the owner's PC (2026-12-20)

Keep credentials and private access links out of this file. If captures are unavailable, record the limit and use existing original research summaries before re-fetching.

## Sources

Add one entry per stable source ID:

### D001 — Grim Dawn 1.3.1.2 game data (owner's Steam install)

- URL: n/a (local install, Steam build 26655545)
- Author / underlying source: Crate Entertainment, game files
- Game edition, platform and patch: Steam, base + all three expansions + Crucible, v1.3.1.2
- Accessed: 2026-12-20
- Capture status: extraction (databases, English text, scripts, quests; world map level list only)
- Capture path: source-notes/data/{db-*,text-*,scripts-*,quests-*,tables/vanilla}
- Capture completeness / missing material: map contents beyond level names, binary quest logic, faction vendor stock
- Reviewed sections: see data.md §3-5
- Shared origins / independence: primary evidence; independent of every written source
- Original research files and claim IDs: data.md
- Evidence locators: record paths in data.md
- Next action: decode vendor stock, devotion cap, monster resist validation

### D002 — Grimarillion v98 mod files

- URL: Nexus mod 79 (download in the owner's Downloads folder)
- Author / underlying source: Grimarillion team
- Game edition, platform and patch: v98, file uploaded 2026-11-17, for 1.3.1.2 + Fangs of Asterkarn
- Accessed: 2026-12-20
- Capture status: extraction (database, text, scripts, quests; world map level list)
- Capture path: source-notes/data/{db-grimarillion,text-grimarillion*,scripts-grim,quests-grim,tables/grim,grim-real-diff.json,map-level-diff.json}
- Capture completeness / missing material: mod changelog (in-game patch notes are a placeholder); 11 overridden scripts not yet diffed
- Reviewed sections: data.md §4
- Shared origins / independence: primary evidence for the mod
- Original research files and claim IDs: data.md §4
- Evidence locators: record paths in data.md
- Next action: read the v98 changelog on Nexus or the Crate thread

### B001 — Return of the Ritualist, King Ghol (Duskdeep86)

- URL: https://forums.crateentertainment.com/t/1-3-1-1-hc-pet-the-return-of-the-ritualist-king-ghol-all-game-content/161136
- Author / underlying source: Duskdeep86
- Game edition, platform and patch: 1.3.1.1 (posted 2026-10-17); 1.3.1.2 pet-set buffs noted in reply #16
- Accessed: 2026-12-20
- Capture status: extraction. Thread pages 1-2 via fetch (names, links, claims); both GrimTools sheets read in full in the built-in browser (final https://www.grimtools.com/calc/VLJzWyMN, levelling https://www.grimtools.com/calc/V9nQo1WZ; both saved for 1.3.1.0)
- Capture path: source-notes/builds/B001-final-VLJzWyMN.json, B001-levelling-V9nQo1WZ.json
- Capture completeness / missing material: thread screenshots not read; levelling sheet has no saved stages
- Reviewed sections: first post text, replies to #41 (2026-11-25), both sheets (skills, devotions, celestial bindings, gear, components, augments, potions)
- Shared origins / independence: single author
- Original research files and claim IDs: data.md §4; build-notes/ghol-acid-ritualist.md
- Evidence locators: post #3 (Rylok), #16 (1.3.1.2 changes), #32-33 (vitality variants)
- Next action: drop/vendor sources for each piece under Grimarillion; staged levelling source

### B002 — Levelling sources for the Ritualist (forum survey, 2026-12-20)

- URLs: Maya "Nurgle Bath Bombs" https://forums.crateentertainment.com/t/nurgle-bath-bombs-ghols-pet-cabalist/83567 ; Maya "boO - GD League Pet Ritualist" https://forums.crateentertainment.com/t/boo-gd-league-pet-ritualist/122057 ; Duskdeep86 1.3.0 Ritualist https://forums.crateentertainment.com/t/1-3-0-1-1-3-0-8-hc-new-ghol-acid-pet-ritualist/153370 ; Paikis Fire Pet Cabalist https://forums.crateentertainment.com/t/1-2-1-0-beginners-fire-pet-cabalist/127901 ; S.E.P_Ralf Vitality Ritualist https://forums.crateentertainment.com/t/1-2-1-5-caster-hc-ssf-beginner-vitality-ritualist-leveling-guide-some-endgame-ideas-suitable-for-first-char/145965
- Capture status: extraction by a subagent (summaries only; not saved)
- Reviewed sections: first posts; per-bracket GrimTools codes listed but not opened
- Original research files: build-notes/ghol-acid-ritualist.md → Levelling sources
- Paikis's 11 per-level sheets read 2026-12-20 (GrimTools codes JVlDepMV, RVvjr4WV, vNQgl5YV, eZPkkegV, M2gbbRWN, 0V0kk1r2, 0V0koX12, eVLrKo6N, 1NX81R3N, qNYwzoXV, M2gK1kY2); private copy source-notes/builds/B002-paikis-sheets.json. Used for the Necromancer opening in build-notes → Draft levelling brackets.
- Next action: none (devotion order drafted from game data, build-notes → Draft devotion order).

### W001 — Grim Dawn 日本語wiki (wikiwiki.jp/gdcrate), quest pages: first complete walkthrough

- URL: https://wikiwiki.jp/gdcrate/Quests (Act1-Act8 subpages, secret quests, Journals, Achievements)
- Author / underlying source: community wiki (Japanese, English names shown alongside); independent of the Fandom wiki
- Game edition, platform and patch: updated for 1.3 and all three expansions (pages last modified 2026-08 to 2026-12). Its act numbers differ from GrimTools: its Act 7 is Forgotten Gods, Act 8 is Fangs of Asterkarn.
- Accessed: 2026-12-21
- Capture status: raw (body text of each page, tables as pipe rows, via urllib; the site rate-limits, so pages were fetched 10 s apart)
- Capture path: source-notes/raw/W001-wikiwikijp-*.md
- Capture completeness / missing material: per-quest tables (giver/turn-in, objective, location, notes), rift lists, main/side/faction/secret quests per act. Images and the comment sections aren't kept. Factions, Shattered Realm and Crucible pages not captured yet.
- Reviewed sections: Act 7 opening (FG main quest start) spot-read for format only; full map-by-map review not started
- Shared origins / independence: independent community text; checks itself against the game's Japanese localisation
- Original research files and claim IDs: none yet (stages.md to come)
- Evidence locators: page file + heading (## per section)
- Next action: full act-by-act review into stages.md

### W002 — Official Grim Dawn Wiki (Fandom): second complete walkthrough

- URL: https://grimdawn.fandom.com/wiki/Quests and one page per quest
- Author / underlying source: Fandom community wiki, marked as the official wiki; independent of W001
- Game edition, platform and patch: not stated per page; check each quest page's revision date when read
- Accessed: 2026-12-21
- Capture status: partial (the Quests index read in the built-in browser; quest pages not captured)
- Capture path: none yet
- Capture completeness / missing material: every individual quest page
- Reviewed sections: Quests index table of contents (Acts 1-6 visible; expansions further down)
- Shared origins / independence: independent of W001
- Original research files and claim IDs: none yet
- Evidence locators: quest page title + section
- Access note: the web reader got HTTP 402 on this site earlier; the built-in browser reads it. A direct API request was blocked by auto mode (2026-12-21), so read it only page by page in the built-in browser.
- Next action: read the quest pages act by act in the built-in browser during the stages.md pass; save each act's notes to source-notes/raw/W002-fandom-act<N>.md

### S001 — GrimTools checklist (game-data derived)

- URL: https://www.grimtools.com/checklist/ (shrines, one-shot chests, important quests, lore notes, blueprints)
- Author / underlying source: GrimTools, generated from the game's own files
- Game edition, platform and patch: 1.3.1.2 (shown on the page), base game plus all three expansions; Grimarillion not covered
- Accessed: 2026-12-21
- Capture status: raw for shrines (all three difficulties), one-shot chests (Normal), important quests (all three difficulties); not captured: lore notes (313), blueprints (677), Elite/Ultimate chest pages
- Capture path: source-notes/raw/S001-grimtools-*.md
- Capture completeness / missing material: see capture status. Map positions are on GrimTools' world map, not captured.
- Reviewed sections: shrines (all), important quests (all)
- Shared origins / independence: derived from the same game files as D001, so it doesn't count as independent of the game data; it adds the decoded map positions D001 lacks
- Original research files and claim IDs: data.md §7 (quest points), build-notes/ghol-acid-ritualist.md (quest points, devotion timing)
- Evidence locators: checklist page + act heading
- Next action: capture lore notes if an achievement or the route needs them

### S002 — Grim Dawn official game guide

- URL: https://www.grimdawn.com/guide/
- Author / underlying source: Crate Entertainment
- Game edition, platform and patch: mixed; some pages are pre-release or outdated (registry note)
- Accessed: not yet in this pack
- Capture status: not captured
- Next action: read the difficulty, faction, devotion and expansion pages in the systems.md sweep

### S003 — Crate forum: New Player Knowledge Compendium

- URL: https://forums.crateentertainment.com/t/new-player-knowledge-compendium/40322
- Author / underlying source: ceruleansong (Crate forum), 2017 with later edits
- Game edition, platform and patch: written for 1.0 and Ashes of Malmouth; supplementary only
- Accessed: 2026-12-21
- Capture status: not captured (link list checked: build compendiums, ForgottenKane's survival guides, Dalia's and AoM secret-quest threads)
- Next action: use the two secret-quest threads as cross-checks when stages.md reaches those quests

### Rejected as core sources (2026-12-21)

- ludo.guide Grim Dawn walkthrough: base-game Acts I-IV only, about 10 minutes of reading per act, pages filed under unrelated headings.
- Gamepressure Grim Dawn guide: last updated May 2016, base game only.
- Whisper of the House and allthings.how: Fangs of Asterkarn main quests only; possible spot cross-checks for Act 8 (W001 numbering).

A full capture is not proof of full review. Different URLs that repeat the same underlying evidence do not count as independent sources.
