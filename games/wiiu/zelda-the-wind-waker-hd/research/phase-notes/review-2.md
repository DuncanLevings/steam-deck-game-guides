# Stage 5 review, batch 2 (phases 12–22, handbook 07, 08, 10, 11, 12, data/*.json)

2026-12-25. Library and decoded game text only; no web lookups.

## Fixed
- Saves/retries: every fight or cave with a death risk now says quit Cemu (L5 long press), relaunch, load, and where loading puts Link (12 Jabun/Orca, 13 Star/Horseshoe/Headstone sub/Bomb Island, 15 Darknut/boss, 16 castle fight/Cyclos photo, 17 Seven-Star/sub, 18 courtyard/boss, 19 reefs, 20 Fire Mountain, 21 auction, 22 Stalfos/Darknut/boss).
- Facts: Fishman target practice costs one bait scoop per game (US message 13026); handbook 07 and 10 said "free". Headstone Piece of Heart is on the island's highest spire, not the stone head (Prima). Bomb Island direction (south-east). Needle Rock warships north-west (Prima). Rock Spire Piece of Heart from the south-eastern warship (randomizer label), corner claim removed. Phase 15 intro still called the boss photo a single chance (resolved: not missable). Magtail method in 20 matched to 13. Removed unsourced "heart-shaped" island descriptions (12, 19). Auction budget raised to ~700 to match handbook 10 bids. Handbook 12 upgrade order matched the route (quiver before Fire and Ice Arrows).
- Spoilers: Helmaroc King in the 18 boss title; "the King" title in 18 reworded; 22 post-boss sage scene wrapped.
- Data: generator (tools/gen_databases.py) now has plain labels for all 72 dungeon chests and the chart sources, reef wording and "sunken treasure of" PoH names; regenerated. Ids unchanged.

## Not fixed / open
- Wind Temple JP chest labels (hub top, behind stone head, left alcove) stay generic: room data and walkthroughs don't map them to the phase's three JP chests with certainty.
- Five-Eye Reef: randomizer label says cannons only; step no longer claims gunboats, but doesn't assert their absence.
