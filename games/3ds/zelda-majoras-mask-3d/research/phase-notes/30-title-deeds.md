# Phase notes — 30-title-deeds

Research pass 2026-12-24 (batch D), from the library. One web lookup (decomp `z_en_scopenuts.c`).

- Deed chain and forms: S060 0x0097-0x009A, 0x5167-0x516B (trade results; 3DS calls the first deed the Town Title Deed), scrub dialogue 0x15E0-0x1627: swamp scrub greets a stranger (Hylian), Goron Village scrub talks deeds to a "fellow Deku" and sells bags to Gorons (0x15F4, 0x15FD), Zora Hall scrub trades with someone "from the mountains" (Goron, 0x1607), Ikana scrub with someone "from the ocean" (Zora, 0x161B); Ikana pays 200 Rupees (0x516B). Cross-checked: S001 trade-the-moons-tear, termina-collections, to-snowhead, to-the-deku-palace; S002 heart-pieces; S005 3ds-heart-pieces; S053 100 (title deed chain). S002's "talk as Goron first" for Goron Village is not needed per the game text.
- Lulu's room access (Zora at the keyhole): S001 termina-collections, S002.
- Telescope scrub (HP-36): S060 0x162F-0x1637 (150, then 100; refusing twice makes him move). Decomp `z_en_scopenuts.c` (D01 family, fetched 2026-12-24): he exists only after you watch him land through the telescope (weekevent 52_40, cleared each cycle); no deed is required. Location: S003 Heart_Piece_Locations ("left of the Clock Tower", hole near the observatory), S051 checklist; S001 rides a bean from the observatory yard. The step tells the player to note the tree beside the hole through the telescope.
- Moon's Tear: S001 prologue, S003 The_First_Three_Days. HP-01 is phase 01's.
- Timing decision: the whole chain on Day 1 because phase 31 (same cycle) needs Anju before 20:00 Day 1. Fallback written into the last step.
- Coverage: hp-telescope-scrub, nb-telescope-scrub, hp-tourist-center-roof, hp-goron-village-ledge, hp-zora-hall-lulu-room, hp-ikana-canyon-ledge, nb-deed-chain.
- Verify: none.
