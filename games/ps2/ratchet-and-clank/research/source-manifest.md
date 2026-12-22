# Source manifest — Ratchet & Clank (2002, PS2)

## Private library

- Location: `source-notes/` (git-ignored).
  - `tools/rac1-decomp/`: shallow clone of the OpenRAC rac1-decomp source (no game assets; tables need the owner's disc).
  - `raw/`: owner paste files (S001-S004 awaiting paste, R-A01 awaiting paste).
  - `S007-*-extraction.md`: own-words extractions of Fandom pages.
  - `device-*.md`, `data-report.md`, `discovery-report.md`: Stage 2 reader reports (partial captures, see each).
- Backup/restore: not configured. The decomp clone is rebuilt with `git clone --depth 1 https://github.com/OpenRAC/rac1-decomp`. Fandom pages are re-read in the in-app browser through the wiki API (`/wiki/<title>?action=raw`, or `api.php?action=query&prop=revisions` for many titles at once); plain fetch tools get 402/403.
- Availability: present on the owner's PC (2026-12-21).

## Sources

### D001 — Owner's NTSC-U disc image (SCUS-97199 v1.00)
- Owner's CHD (`Downloads\ratchetclank.chd`), extracted to `source-notes/data/disc/rac1.iso` with MAME chdman 0.289 (2026-12-21). Executable SHA-1 matches the decomp's v1.00 row. Decoded tables: data.md §3. Rebuild: `chdman extractcd -i <chd> -o rac1.cue -ob rac1.iso`, then `node tools/dec/iso.cjs` and `exe.cjs`.

### D002 — OpenRAC rac1-decomp source
- URL: https://github.com/OpenRAC/rac1-decomp (mirror of git.openrac.dev, which blocks fetchers)
- Edition: version keys `pal` (v2.00, primary), `pal_v1`, `jp`, `us` (NTSC-U v1.00, SCUS_971.99)
- Accessed: 2026-12-21. Capture: shallow clone, `source-notes/tools/rac1-decomp`.
- Reviewed: item ids (include/enums/item_id.h), vendor price struct (include/structs/records.h:52-63), gold bolt / gold weapon logic (src/game/moby/mobyutil.c:1156-1209), Challenge Mode flags and every use of them (claims C-CM-1..3 in difficulty.md), memory card struct.
- Missing: table values (they are `data_inc/*.inc` extracted from the disc at build time); enemy stats; per-level overlays not yet grepped for skill point triggers.
- Independence: primary evidence (the game's own code); independent of every written source.

### D003 — OpenRAC launcher and port (github.com/OpenRAC/OpenRAC, openrac.dev)
- Accessed: 2026-12-21. Read: openrac.dev/install, /llms-full.txt, mod pages (Steam Deck Pack 0.3.1, Lock-strafe 1.2.1, Enhanced Movement 1.0.2, Difficulty 1.5.2), launcher/README.md (saves, PCSX2 import), docs/port/speedrun/SAVESTATES.md, sdk/docs/developer-menus.md.
- Capture: partial (device-*.md reader notes); claims in device-compat.md.
- Missing: docs/port/CONTROLS.md (menu button, F5/F6 keys), launcher release notes, known-issues list. GitHub API rate limit hit 2026-12-21; read next session.

### S001-S004 — GameFAQs PS2 FAQs (gamefaqs.gamespot.com/ps2/561107-ratchet-and-clank/faqs/)
- S001 20120 Heldwin, gold bolts + skill points FAQ. S002 20673 ZoopSoul, full walkthrough. S003 41539 Aklite, walkthrough. S004 20714 MasterVG782, walkthrough (optional).
- Status: **pasted by the owner 2026-12-21** (`source-notes/raw/S00N-*-p01.md`, indexed in raw-map.md). S001 read in full → `extract-S001.md` (vs S007: gold bolts 12 agree / 23 add / 5 conflict; skill points 12 / 14 / 4). S002 (ZoopSoul, full; 4,529 lines) → `extract-S002.md`; S003 (Aklite v2.0, 2013; ~30 of 40 gold bolts) → `extract-S003.md`; S004 (MasterVG782, Dec 2002; its gold bolt, skill point, Goodies and weapon sections are empty) → `extract-S004.md`. None explains saving or states a region. S002 + S003 are the two complete walkthroughs; merge into stages.md in progress.

### S005 — Slutsker FAQ v3.0 (2003)
- Not captured (fetch denied by a permission check; not retried). Superseded by S001-S004 if those arrive.

### S006 — StrategyWiki Ratchet & Clank
- Read 2026-12-21 (in-app browser, API): every subpage is a stub (planet pages 140-260 chars). No walkthrough. Rejected.

### S007 — Ratchet & Clank Wiki (Fandom), 2002-game pages
- Read 2026-12-21 in the in-app browser (wiki API). Complete pages read: skill points (F01), gold bolt locations (F02), trophies (F03), vendors (F04), Goodies menu (F05), game page (F06), missions navbox, items navbox, locations navbox.
- 69 mission pages fetched (148 KB) and their infobox fields extracted (location, requirement, reward, before/after); 48 of 69 have a Walkthrough section. Walkthrough prose not yet reviewed: read per phase.
- Capture: extraction (own words) in `source-notes/S007-*-extraction.md`; stages.md and systems.md cite it.
- Independence: community wiki; some pages note PS3/Vita details. Independent of GameFAQs authors as far as known.

### S008 — RetroAchievements game 3070
- Status: **pasted by the owner 2026-12-21** (`source-notes/raw/R-A01-retroachievements-3070-p01.md`). Structured list `source-notes/data/ra-set.json`: 178 achievements, 667 points (matches the page header); infinite-bolt glitches banned by the set. Summary and extra-challenge list: `extract-RA.md`.

### S009 — speedrun.com guides
- Blocked (403). Not needed unless route efficiency questions remain.

### S010 — Exophase trophy list
- Blocked (403). Covered by S007 F03 (both trophy lists in full).

### S011, S013 — Gamer Guides, Gamepressure
- Rejected: both cover the 2016 remake (holocards, Deplanetizer, different planet set).

### S012 — Almar's Guides hub
- Partial capture (controls and cheats only). Low value.

### S014 — BellaOnline walkthrough (Lisa)
- https://www.bellaonline.com/gaming/w/clank/clankwalk_1.html. Site timed out twice (fetch and in-app browser), 2026-12-21. Retry later as a fallback second walkthrough.

### S015 — LP Archive, berryjon's 100% Let's Play (2022)
- https://lparchive.org/Ratchet-And-Clank/ — index read 2026-12-21: video LP, planet order of a 100% run, collectathon after Kalebo III, then Quartu 2, Drek's fleet, Veldin, Challenge Mode extras. Notes use of the "Hologuise glitch" for RYNO bolts (an exploit, excluded).
- Video only; transcripts not checked.

### S016 — PCSX2 GameIndex entry SCUS-97199
- https://raw.githubusercontent.com/PCSX2/pcsx2/master/bin/resources/GameIndex.yaml — compat 5, EETimingHack, halfPixelOffset 4, nativeScaling 1. Fallback runtime only. PCSX2 wiki pages blocked (403).

A full capture is not proof of full review. Different URLs that repeat the same underlying evidence do not count as independent sources.

### R01 — relay response (RetroAchievements comments, speedrun.com forums/guides)
- Captured: research/relay/R01-ra-challenges.response.md (git-ignored), 2026-12-21, via owner's ChatGPT/Codex relay.
- Coverage: RA game 3070 page (first group only) and Abridged Novalis comments; speedrun.com rac1 forums index and guides index. Findings only for Abridged Novalis (climb the right part of the rock wall, pushing diagonally left into the vine crevice; the achievement counts when the Chairman cutscene plays; freeing him without it did not count for one player).
- Not reached: later RA achievement pages (bot check), speedrun.com resources Google Doc (needs JavaScript).

### S017 — OpenRAC launcher and port, deeper read (supplements D003)
- https://github.com/OpenRAC/OpenRAC at tag `launcher-v1.2.0` (and `develop` for CONTROLS.md, SETTINGS.md), read with `gh api` 2026-12-21: launcher/README.md, core/src/{steam,shortcut,install}.rs, src-tauri/src/lib.rs, actions.json, port/game/common/{program/options.cpp, main.cpp, pause_options.h, exit_menu.*, menu_catalog.cpp, debug/menu_items.cpp}, port/platform/window.cpp, release list and 1.2.0 notes.
- Claims: phase-notes/tc-web.md (00-setup-*). Repo issues and PRs are disabled.

### S018 — Steam Deck Pack repository v0.3.1
- https://github.com/momo1212221/steam-deck-pack (README, extras/tools/setup_deck.py, openrac-mod.json, v0.3.1 release), 2026-12-21. No issues filed. Same author as the openrac.dev mod page: not independent of it.

### S019 — Web search for Deck and PCSX2 reports
- 2026-12-21. No usable Deck report of OpenRAC or of this game in PCSX2. A cited rac1-decomp issue 249 is 404.

### S020 — PCSX2 source (hotkeys and save-state settings)
- https://github.com/PCSX2/pcsx2 master: SIO/Pad/Pad.cpp, Hotkeys.cpp, Pcsx2Config.cpp, AdvancedSettingsWidget.cpp, MainWindow.cpp, FullscreenUI*.cpp; GitHub issues search. 2026-12-21.

### S021 — RetroAchievements pages, search summaries only
- retroachievements.org achievement 273955, 272686, 253857 and forum topic 18041 (site blocks agents; not opened). Search-engine summaries only: weak. Candidate relay. ratchet-galaxy.com/en/forum/20589 opened (Kerwan target seen from the taxi).
- tcrf.net/Ratchet_&_Clank_(PlayStation_2) opened: nothing on the Kerwan target, and the page held text addressed to AI agents (ignored).

### S022 — Owner's disc data, extra decodes
- Level 03 and 05 moby placements (mob.cjs), level 08 bolt thief pvars (gameplay header 0x54 pvar table, 0x58 pvar data; instance +0x58 pvar index). 2026-12-21.

### R-A02 — RetroAchievements comment threads (owner paste)
- Captured: source-notes/raw/R-A02-retroachievements-comments-p01.md (git-ignored), 2026-12-21, pasted by the owner.
- Coverage: comments on Alright Where's My Damn Tang (achievement 273955), Hidden Swing and Kaboomy Vacuumy, including the set author's rulings (gold Suck Cannon counts; Glove of Doom pre-deploy not allowed). Used for steps 02-kerwan-hidden-swing, 11-gemlik-oltanis-tang, 23-challenge-batalia-hoven-tang, 12-quartu-kalebo-kaboomy-vacuumy, 25-challenge-oltanis-to-kalebo-kaboomy.
