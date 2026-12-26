# Phase notes — 13-lake-and-waterway-heart-pieces

Research pass 2026-12-25, library only.

- Route: S001 4.2, S002 collectibles-before-the-temple (trim), S002 heart-piece list, Thonky pieces-of-heart. Peril Beam needs max health ≥ 80 (10 hearts), decomp `bladeBrothers.c`; at this point the route gives 11.
- **Lake pieces by position** (decomp transitions: cabin door 672,888; Stockwell house 288,56): f9 (232,40) = pond left of Stockwell's house; f10 (424,788) = ledge just west of the cabin (S001, Thonky). So **f8 (528,236) is the Cape "central platform" piece**: route plan had f8 here and f10 in 20; this phase maps f10, and phase 20 should map f8.
- Minish Woods three caves (f122): entrances at x 72/104/136 land at 88/312/536; PoH at x 584 and two chests in the right section by tile positions (64-tile rows), against S001's "left cave". The step tells the player to check all three.
- Castor cave block moves: S001 only (in a plan tier); S002 agrees the blocks are pushed aside.
- Lily pads: Zill, Village Minish and Town Minish share one list (75, 87, 62).
- Wind Ruins block moved here from 12 (see 12 notes).
- Est 70m → 75m (step sum 74m).

## Coverage mapping
poh-lake-hylia-main-f9 -> 13-lake-and-waterway-heart-pieces-lake-pond
poh-lake-hylia-main-f10 -> 13-lake-and-waterway-heart-pieces-cabin-ledge
poh-dojos-waveblade-f130 -> 13-lake-and-waterway-heart-pieces-waveblade
skill-peril-beam -> 13-lake-and-waterway-heart-pieces-waveblade
fusion-075 -> 13-lake-and-waterway-heart-pieces-lily-pad-fusions
fusion-087 -> 13-lake-and-waterway-heart-pieces-lily-pad-fusions
fusion-062 -> 13-lake-and-waterway-heart-pieces-lily-pad-fusions
poh-minish-caves-minish-woods-southwest-f122 -> 13-lake-and-waterway-heart-pieces-woods-caves
poh-minish-caves-outside-links-house-f129 -> 13-lake-and-waterway-heart-pieces-links-house-cave
poh-castor-caves-heart-piece-f56 -> 13-lake-and-waterway-heart-pieces-castor-cave
poh-minish-caves-southeast-water2-f132 -> 13-lake-and-waterway-heart-pieces-southeast-cave
fusion-023 -> 13-lake-and-waterway-heart-pieces-ruins-beanstalk
cap-quiver-ruins-beanstalk -> 13-lake-and-waterway-heart-pieces-ruins-beanstalk
golden-a -> 13-lake-and-waterway-heart-pieces-ruins-sweep

## To confirm
- Question: Is Lake Hylia flag 10 the Flippers piece west of the cabin and flag 8 the Cape piece (coverage-id mapping, not player-facing)?
  Tried: decoded positions against transition coordinates; three written sources' descriptions.
  Untried: the room's collision/elevation for the f8 platform; play test.
  Blocked: none.
