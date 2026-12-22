# Research state

- Scope / edition / patch / active mods: see ../intake.md (NTSC-U v1.00 in OpenRAC; Lock-strafe + Steam Deck Pack; story then Challenge Mode; 100% includes the 178 RetroAchievements).
- Current stage: **Stage 5 review done 2026-12-21; status `in-progress`, writtenThrough 26-challenge-dreks-fleet.** 27 phases (00-26), 221 steps, 7 handbook topics, weapons database; coverage 299/299 mapped; validator clean for this pack; deck-browser preview at the largest font shows no horizontal overflow on any phase, handbook topic or database page.
- Last updated: 2026-12-21
- Not `complete` because:
  1. Relay R01 (research/relay/R01-ra-challenges.prompt.md) is open; many verify flags in 01, 02, 04, 05, 11, 14 depend on it.
  2. Device checks on the Deck (to-confirm.md, 00-setup verify items).
- Owner decisions 2026-12-21: stay on OpenRAC and track the RetroAchievements by hand (no unlocks); Challenge Mode's Alien Queen fight goes to Damn Morpheus, a missed Girl Trouble is retried only after the ending.
- Records: review.md (Stage 5 checklist and fixes), audit.md (data audit), phase-notes/ (one per phase; 16-challenge-start.md covers 16-26), to-confirm.md.
- Tools (git-ignored, source-notes/tools/dec/): iso.cjs, exe.cjs, dump.cjs, mips.cjs, xrefmap.cjs, gen_dbs.cjs (data/weapons.json), sync_coverage.cjs (coverage.json steps from step attributes; re-run after any step change).
- Next: fold in R01's response when the owner returns it; then set `complete` after the remaining Stage 5 items.
