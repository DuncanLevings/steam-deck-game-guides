# Phase notes — 20-misery-mire-items

Research pass 2026-12-21, from the library.

- Route: S001 StrategyWiki Misery Mire (room-by-room, every chest) is the backbone; S002 Zelda Dungeon ch. 11 (shortest route) and S041's chest list cross-check it. stages.md ST-112 to ST-116.
- Entry: flute point 6, rock to the right of it (S001 "right stone", S002 "large rock"; Mitt per ST-107), Ether on the glyph (both). Fairy fountain east of the entrance (S001).
- Chests (DA-012, decoded/chests.json): 7 real: small keys in 0xB3 (spike-switch chest), 0xC2 (central room, skull switch), 0xA2 (bridge end); Compass 0xC1; Map and Cane of Somaria 0xC3; Big Key 0xD1. The second 0xB3 entry is unused. S041's list of 7 matches room for room.
- Keys (DA-040): 6 = 3 chests + pots in 0xA1 (seven-shaped room) and 0xB3 (spike room) + the blue Bari in 0xC1. Route spends 5 (spike-room north door, seven-shaped room bottom door, central room bottom-left door, Bari room left door, central room right-wall door to the map) and leaves 1 for phase 25. Door types read from the ROM door lists (pointer table $1F83C0; zelda3 dungeon.c door handling: 0x1C small key, 0x1E big key, 0x20–0x26 locked stairs) agree with the walkthrough's locked doors.
- Torches: S001 Fire Rod, S002 Lamp; both work, step names both. Block pattern (top and bottom toward the torch, middle up or down) agreed by both.
- Crumbling bridge to the big chest: Hookshot then run (both).
- Warp from the big-key room, then right, down, right back to the central room: S002 directions; S001 names the same rooms (2S → 2R → 2C → 2B).
- Coverage: mined-the-mire, item-cane-of-somaria, chests-misery-mire on `20-misery-mire-items-somaria` (the Cane is the 7th chest opened).
- Skeleton changes: the planned keys step is split by stretch of play into `-keys`, `-bridge-key` (new) and `-big-key` (new). Boss left alive (MI-010) carried as `missable=` on `-leave-boss`.
- Redux: Flute named Ocarina (MD-060) as a variant. No Mire room, key or chest changes (MD-071, MD-072).
- Conflicts: S001 visits the block room first and pushes the block on the second visit; S002 pushes it first. Followed S001 (it collects every chest in one loop).
- Verify: none.
