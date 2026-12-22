# Phase notes: 15-veldin-final

Research pass 2026-12-21. Sources: stages.md §23; data.md T4 (Going Commando idx 29: wrench-only per commando, cumulative counter, no reset); difficulty.md C-CM-1, C-CM-6, C-CM-7; decomp `src/game/ui/pause.c:4726-4770` (post-win buttons: Circle saves and goes to the restart-confirm page = Challenge Mode; Cross restores the kept save, keeps the final level's gold bolts, skill point 29, cheats and Goodies, sets challenge_mode = 1, autosaves); S002 raw L3226-3445 (level route, Drek forms, PDA, grind rails in form 3, separate save file advice), L3743-3768 (gold bolts 1-3); S003 extract L135-145, L2184-2194; S004 extract L83-90, raw L1112-1119; S001 L1289-1296 (Going Commando: re-enter the planet to re-kill the first guard), extract GB-VEL-1..3; R-A01 L1663 (Tighten Titan), L1689 (S.M.D.).

## Decisions
- **Tighten Titan**: ship to Giant Clank duel win without dying; reset on load or leaving Veldin. S001 shows you can leave and re-enter final Veldin (Going Commando tip), so a death is recovered by flying away and back for a fresh attempt. Commando kills persist across deaths and visits (T4 + S001), so nothing else is lost. The gold bolts sit on the same route, so they're taken during the attempt.
- **Going Commando**: elite guards all over the plateau; S002 kills the first ones with the wrench. Any non-wrench hit permanently disqualifies that guard (T4), so use only the wrench on the ones you count. Two jump attacks kill one (S002 Kalebo L2856).
- GB-VEL-1 S002 L3743-3748 / S001 (Taunter the hopper onto its switch); GB-VEL-2 S002 L3755-3760 = S001 (turn round before the two yellow hooks, platforms on the left; low ceiling); GB-VEL-3 S002 L3762-3768 = S001 (past the hooks and the lock, at the green hook glide to the lower right platform, rail, wall jumps). S007 says "right" for VEL-2; S001 reconciles it as the same spot.
- Giant Clank duel: S002 says one Triangle press ends it; S003/S004 call it the Giant Clank melee phase. Kept short.
- **Drek**: help ladder from S002 (forms 1-3, PDA, grind rails, Slam the lock near 10 s), S003 (Tesla during mines, Devastator during missiles), S004 (a missed countdown resets the on-foot part: single source, stated as "one guide").
- **S.M.D.**: 30 Suck Cannon hits in a row, no damage (R-A01 L1689). What the Suck Cannon can swallow in this fight is not stated anywhere; the mines (form 2) and drones (form 3) are the only small objects described → `verify`. Separate step with ifSkipped → Challenge Mode or the post-win "go back".
- **After the credits**: Circle = save and restart in Challenge Mode (pause.c, C-CM-1); Cross = go back (walkthroughs: to before Drek; decomp comment: start of the last level, marked assumed). The route takes Circle; phase 16 continues. Cross is offered only as a retry for S.M.D. The launcher backup is mentioned for data safety only (S002 also advises a separate save file).

## Gaps / verify
- 15-veldin-final-smd: what to suck.
- Truly Skilled / Epilogue / Sketchbook: the Goodies menu opens with Challenge Mode (C-CM-5), so those coverage items belong to phase 16.
