# Phase notes — 09-master-sword-and-castle-sweep

Research pass 2026-12-21, from the library.

- Deadline check (MI-004 to MI-006): data says the running man, sweeping woman and Toppo vanish at the first Agahnim fight (overworld sprite lists keyed only on the phase byte; zelda3 overworld.c:301–304 re-checked this pass). S041 says the Master Sword for the two Kakariko ones. The step is placed before the sword, which satisfies both; the text only says doing them before the sword is safe. Methods from S041 (running man from the right then dash; powder on the sweeping woman, net with an empty bottle; Toppo cut the grass he jumped from). Toppo screens 0x34 (south of Link's house) and 0x3B (Great Swamp) from MI-006. No step links to phases 02 and 04: those steps didn't exist when this was written; add links once they do.
- Restart choices (SY-091): Sanctuary used for the start of the phase and after Ether.
- Master Sword route: S002 ch. 5.1 (cave at the foot of the mountain, north one screen, west into the Lost Woods, four logs, the north-west log to the clearing). S001 confirms only the north-west clearing (ST-061). One-source route; the destination is two-source.
- Ether: S001 and S002 agree (warp tile, mirror onto Spectacle Rock, bridge west of the tower, Book of Mudora at the tablet with the Master Sword; ST-062, ST-063). Death Mountain caves are written as "the way you climbed" so the Redux cave swap (MD-054) needs no variant.
- Sewer chests (DA-012, decoded/chests.json): room 0x11 holds 3 bombs, 300 rupees, 10 arrows. The castle's ten for Castle Caper: castle 0x71, 0x72, 0x80; sewers and Sanctuary 0x32, 0x12 and the three in 0x11; tower 0xD0, 0xE0. All but 0x11 and the tower were opened in phase 01. Cracked, circled walls in the west alcoves of the last sewer room open with a bomb or a Boots dash (S001); the same room is reached from the graveyard grave (S002, S041). The step uses the Sanctuary route (no Glove needed); the grave is an alternative not written.
- Skeleton changes: `09-master-sword-and-castle-sweep-grave-room` dropped and merged into `09-master-sword-and-castle-sweep-castle-chests` (only one chest room is left, data). Deadline check moved to the start of the phase (before the sword). est 55m to 45m.
- Coverage: the-sword-of-masters + eq-master-sword (master-sword); thunderstruck + item-ether-medallion (ether).
- Nothing marked verify.
