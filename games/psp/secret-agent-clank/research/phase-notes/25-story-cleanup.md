# Phase note: 25-story-cleanup (2026-12-24)

Evidence: endgame.md §2 (563,000 list); data.md §4 (V4 XP and names), §5 (vendor stock cumulative by level: a Lv22 vendor lists all but the Lv25 mods), §9 (cheat thresholds, skin costs, listing conditions, Zoni code); S003 K160-168 (Stainless Steel); S005 L322-335 (lab spawner), L1242-1257 and L1862-1865 (Pumping Iron, Cells pillars), L1832 (Ratchet's PDA sells mods); W02 L180 (code on the Special menu); R-A01 comment (20% XP on won challenges).

## Decisions
- Menu steps first (no area), then Cells (Stainless Steel, optional pillar grind), purchases at the Spaceship Graveyard vendor (Flame Trails/Taser via Ratchet's PDA at the Breakout), V4 grind.
- Added optional `25-story-cleanup-pillar-bolts` (skeleton fallback; skip only delays buys).
- Ratchet V4 warned that won challenges pay a quarter of the XP (D01 code, `confirm-code.md` §3; the RA comment said 20%); leftovers go to Challenge Mode, which clears arena wins.
- Skins (D01 code, `confirm-code.md` §2): Towel = first Showers challenge won; Clank Cowboy = clip 05D (High Stakes Room); Qwark Cowboy = clip 09E (Qwark Dam chapter). All listed before the credits, so the step's `verify` is removed. Kept a short fallback for a skipped clip (untested whether a skip records it). The 4 kept bolts are for Robo-Ratchet and Klunk, which the code lists only in Challenge Mode (replay count ≥ 1), not on the post-credits Warp file.
