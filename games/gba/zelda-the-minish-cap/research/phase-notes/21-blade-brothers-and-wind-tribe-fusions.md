# Phase notes — 21-blade-brothers-and-wind-tribe-fusions

Research pass 2026-12-25 (batch 21–27), library and decomp only. No web lookups.

## Assumed state at the start (route-plan.md)

Roc's Cape, Down Thrust (phase 20, so seven scrolls held), Goron quest finished (20), oracles 027 done and two oracles housed (12/17), Royal Crypt done (16), Wind Tribe reached (18), Power Bracelets, Mole Mitts, Flippers, Lantern, Cane. The Wind Tribe fusions are deliberately left for this phase (route plan lists only 001–005 and 009 for 18).

## Evidence per step

- Pieces: shapes from `decoded/fusions.json` (`piece` red-W/V/E, green-C/G/P) matched to S003 kinstone-fusion names: W = jagged, V = triangle, E = long; G = square, P = slant, C = triangle (every pair agrees: Farore 016 W/jagged, Nayru 025 V/triangle, Din 032 E/long, Siroc 092 C/triangle, Tina 094 P/slant). Shape names used: red jagged/long/triangle, green square/slant/triangle, blue S-curve/square (handbook 10 should match). Goron merchant prices DATA-009; White Picolyte 200 (DATA-009, SY-100; S002's 100 rejected).
- Oracles: lists `[27, own]` (`fusers.json` fid 66–68); decomp `src/npc/din.c` blocks the second offer while global progress < 7 (Royal Crypt), so they open after phase 16; route plan keeps them here. Housing per S002 royal-valley chapter (two housed, one at the inn).
- Tina: fid 11, stability 30% (R09b); school right of the town Wind Crest (S001 6.3).
- Blade Brothers: fusions 012/021/029 → Scarblade (Castor Wilds NE, world event x920 y56), Greatblade (North Field waterfall), Splitblade (Veil Falls) (DATA-006, R12; S003 completing-the-sword). Great Spin needs the seven scrolls, Greatblade needs Great Spin (DATA-008). Dojo locations: S001 6.1, S002 completing-the-four-sword, S003.
- Wind Tribe floors from room data (`rooms-raw.json`, `src/roomInit.c` WindTribeTower): Entrance list has Gale (NPC 0x49 type 1); Floor2 Caprice (type 2); Floor3 Flurris (type 5, after `WARP_EVENT_END`); Floor4 Siroc (type 4) and Hailey (type 3, both conditional lists). S002 veil-falls chapter agrees for Caprice, Flurris, Siroc. Rewards per `coverage.json` names and S003.
- Veil Falls plateau: Hailey's Tektite and Caprice's chest near the Wind Crest (S002 veil-falls; world events x344 y232 and x360 y184). Golden enemy health 64, prize 100/200, Gust Jar kill doesn't count (DATA-010, CV-346).
- Gale's piece: VeilFallsCaves_HeartPiece f92 (DATA-004); approach from S003 completing-the-sword, S002 heart list #40; 50-shell chest nearby (S002; ROM chests in VeilFallsCaves).
- Splitblade via the Lon Lon Ranch Cane hole: S003 and S002 veil-falls chapter.
- Butterflies: positions from world events (Castor Wilds x424 y520, Royal Valley x56 y216, Ruins entrance x40 y136); S002 royal-valley chapter and S003 for the spots.
- Royal Valley Lost Woods route referred back to phase 16 rather than restated (S003 gives one path; single source).
- Flurris dig tree: S002 completing-the-four-sword (pond at the west edge of Western Wood).

## Decisions

- The shared-fusion sweep step collects nothing (ticking it doesn't mean all 18 are done); the 18 shared ids are collected on the Tingle Trophy step in 22.
- Butterfly catch steps are `when="!mod:reborn"` (Reborn catches them in 17); the Castor Wilds step stays shared with a Reborn variant.
- Order: town → Castle Garden → Crenel → Lake → Cloud Tops → Veil Falls → Lon Lon/Splitblade → Royal Valley → Castor Wilds/Ruins → North Field → Trilby/Western Wood, so Great Spin comes before Greatblade. Step sum 102m listed, but several are short walk-ups; est kept at 75m as a budget.

## Coverage mapping

fusion-016 -> 21-blade-brothers-and-wind-tribe-fusions-oracles
fusion-025 -> 21-blade-brothers-and-wind-tribe-fusions-oracles
fusion-032 -> 21-blade-brothers-and-wind-tribe-fusions-oracles
fusion-094 -> 21-blade-brothers-and-wind-tribe-fusions-tina
fusion-029 -> 21-blade-brothers-and-wind-tribe-fusions-grimblade
fusion-012 -> 21-blade-brothers-and-wind-tribe-fusions-grayblade-waveblade
fusion-021 -> 21-blade-brothers-and-wind-tribe-fusions-grayblade-waveblade
fusion-019 -> 21-blade-brothers-and-wind-tribe-fusions-wind-tribe
fusion-097 -> 21-blade-brothers-and-wind-tribe-fusions-wind-tribe
fusion-073 -> 21-blade-brothers-and-wind-tribe-fusions-wind-tribe
fusion-072 -> 21-blade-brothers-and-wind-tribe-fusions-wind-tribe
fusion-092 -> 21-blade-brothers-and-wind-tribe-fusions-wind-tribe
fusion-093 -> 21-blade-brothers-and-wind-tribe-fusions-wind-tribe
fusion-074 -> 21-blade-brothers-and-wind-tribe-fusions-wind-tribe
golden-f -> 21-blade-brothers-and-wind-tribe-fusions-veil-falls-plateau
poh-veil-falls-caves-heart-piece-f92 -> 21-blade-brothers-and-wind-tribe-fusions-gale-heart-piece
skill-fast-split -> 21-blade-brothers-and-wind-tribe-fusions-splitblade
butterfly-swim -> 21-blade-brothers-and-wind-tribe-fusions-butterfly-swim
butterfly-dig -> 21-blade-brothers-and-wind-tribe-fusions-butterfly-dig
golden-c -> 21-blade-brothers-and-wind-tribe-fusions-castor-wilds
skill-fast-spin -> 21-blade-brothers-and-wind-tribe-fusions-castor-wilds
skill-great-spin -> 21-blade-brothers-and-wind-tribe-fusions-great-spin
butterfly-arrow -> 21-blade-brothers-and-wind-tribe-fusions-butterfly-arrows
skill-long-spin -> 21-blade-brothers-and-wind-tribe-fusions-greatblade

## To confirm

None.
