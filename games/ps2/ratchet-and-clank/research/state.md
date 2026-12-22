# Research state

- Scope / edition / patch / active mods: see ../intake.md (NTSC-U v1.00 in OpenRAC; Lock-strafe + Steam Deck Pack; story then Challenge Mode; 100% includes the 178 RetroAchievements).
- Current stage: **Stage 5 review done 2026-12-21, final pass 2026-12-22 (review.md); status `in-progress`, writtenThrough 26-challenge-dreks-fleet.** 27 phases (00-26), 222 steps, 7 handbook topics, weapons database; coverage 299/299 mapped; validator clean for this pack; deck-browser preview at the largest font shows no horizontal overflow on any phase, handbook topic or database page.
- Last updated: 2026-12-22
- Not `complete` because:
  1. 6 to-confirm entries are open, all only answerable on the Deck or in play: four device checks (00-setup install, Steam entry, app switching, PCSX2 black screen) and the exact Abridged Novalis climb spot (01, 16). The rest were settled 2026-12-21 by the decomp and level data (tc-logic, tc-placements), the web batch (tc-web), relay R01 and the owner-pasted RA comments (R-A02).
- Owner decisions 2026-12-21: stay on OpenRAC and track the RetroAchievements by hand (no unlocks); Challenge Mode's Alien Queen fight goes to Damn Morpheus. Superseded the same day by game code: the Queen returns on every Nebula G34 load once the Grind Boots are owned, so Girl Trouble has a story retry (10-revisits-persuader-girl-trouble), Damn Morpheus is done in phase 14, and phase 19 is a backup.
- Records: review.md (Stage 5 checklist and fixes), audit.md (data audit), phase-notes/ (one per phase; 16-challenge-start.md covers 16-26), to-confirm.md.
- Tools (git-ignored, source-notes/tools/dec/): iso.cjs, exe.cjs, dump.cjs, mips.cjs, xrefmap.cjs, gen_dbs.cjs (data/weapons.json), sync_coverage.cjs (coverage.json steps from step attributes; re-run after any step change).
- **Marked `complete` 2026-12-22** after the final review pass (review.md → Final pass). The 6 open to-confirm items are device or play checks; settle them while playing.
