# Handbook batch B: topics 11–19 (Stage 4)

Written 2026-12-26 from the research files and the private library; no browsing, no new sources.

## Claim IDs and sources used

- 11-golden-bugs: SY-050, SY-080, SY-081, CV-004, CV-061, DATA-006, RC-07, RT-020 (1,650 total, R04B), MI-041, MI-067; locations from S050 golden-bugs (zc capture), flipped east/west for Hero Mode (RC-00); female ant worded "the one boarded house you can enter" (stages C-04 open); Agitha's Castle "southern part of Castle Town" (S050 walkthrough pages, two captures). Phases from route-plan and stub summaries (07, 11, 16, 18, 19, 23, 31, 33).
- 12-stamps: SY-090–SY-092, CV-005, CV-040–CV-057, RC-02, RC-03, DATA-003, DATA-007, EG-022; grotto entrance descriptions from S004 stamps page (zco capture), landmark-only (grotto layer mapping still open, reconcile.md).
- 13-letters-and-ooccoo: SY-100, SY-101, SY-160, RC-04, MI-002, MI-070, DATA-005 (Ooccoo records); R03B (Ooccoo's Note when leaving on foot, rejoin at the entrance); triggers from S004 letters page (single source). Sender-to-trigger mapping is by matching S004's 16 entries to the game's 16 senders.
- 14-fishing: SY-055, SY-110–SY-115, RC-09, CV-009, CV-010, MI-044; S050 fishing guide (zc), S004 fishing page (young Hylian Loach on the bobber near the Zora tomb), S055 (lure catches not logged). Sinking Lure spots flipped for Hero Mode with a screen-mirroring variant.
- 15-rollgoal-and-minigames: SY-052, SY-054, SY-120, SY-140, SY-141, SY-154, RC-08, ST-082, ST-133, ST-220, MI-031–MI-033, MI-042, RT-009, RT-025, RT-026; S050 mini-games page, S004 side-quests page.
- 16-cave-of-ordeals: SY-130–SY-132, ST-250–ST-255, RC-03, RC-06, MI-022, MI-030, MI-043, DF-011, DF-040, DF-041, RT-036; floor contents from S050 cave page.
- 17-dungeons: DATA-005 (keys, big-key exceptions, item chests), CV-040–CV-048, coverage.json PoH/Poe placement, SY-100, SY-101, MI-020, MI-024, MI-070, DF-010.
- 18-bosses: DF-030–DF-038, SY-062, ST-044, ST-233; mechanics from S050 boss guide (zc), kept to core patterns; Hero Mode notes (no heart drops) replace the source's "spikes drop hearts".
- 19-checklist: coverage.json groups (251 tracked + 2 excluded), EG-001–EG-012, CV-060–CV-065, MI-001–MI-073, MI-040, EG-020, EG-022, ST-243, SY-154, DF-006.

## Decisions

- All stub headings kept unchanged; no headings added. 18-bosses has a short intro paragraph before the first heading (preparation), as the model pack's "Preparing for a boss" section could only be added at the end.
- Directions given for Hero Mode; north/south kept, east/west flipped from HD Normal sources. One screen-mirroring variant in 11 (swap east/west), two in 14 (Sinking Lure spots).
- Rollgoal: "later sets reuse the layouts with less time (some mirrored)"; the per-set time cut (20 s) is single-source and left out.
- STAR first-game time limit not given (S001 only); second game's 90 s given as "one walkthrough".
- Magic Armor Hero Mode cost left unstated; topic links 09.

## To confirm

- **Letter triggers and the Kakariko Goods letter.** Question: what triggers each of the 14 non-Ooccoo letters, and is the "Kakariko Goods" letter the shop notice after the first King Bulblin fight? Tried: HD letter table (senders only), S004 letters page (triggers, single source), R03A (no list). Untried: decoding the trigger flags in Zelda.rpx. Blocked: no second written source. Handbook marks triggers as a rough guide. To be confirmed while playing.
- **Young Hylian Loach for the journal.** Question: where does a bobber-rod Hylian Loach bite? Tried: S050 (a few waters, unnamed), S004 (hidden water near the Zora tomb). Untried: rod code spawn tables. Phase 29 should settle it. To be confirmed while playing.
- **Sinking Lure size minimum.** Question: what does the code's "at least 10" record mean for the three lure catches? Tried: GameCube decomp `check_kind`. Untried: HD code. Handbook says "a small minimum size". To be confirmed while playing.
- **Buried hearts in the Cave of Ordeals in Hero Mode** (DF-011): handbook says don't count on them. To be confirmed while playing.

## Coverage mapping

None (handbook topics map no coverage items).
