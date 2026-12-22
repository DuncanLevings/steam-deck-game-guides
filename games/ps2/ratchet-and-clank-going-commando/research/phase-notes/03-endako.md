# Phase notes: 03-endako

Research pass 2026-12-22.

## Evidence used
- Route: S004 L1700-1897; stages.md §4. Miniturret 25,000 and Pulse Rifle 20,000 (data.md T1; S004's 20,000 for the Miniturret overruled).
- Crane skill point: F01 (two crane rooms, dying resets the room); S004 L4303-4307 (crate kills Sweeper Bots, Laser Bots die when lifted and set down).
- Bolts: endako-1 high door with indestructible + TNT crate (S004 L3965-3972; F02 #5); endako-2 balcony below the cliff past the Swingshot target (S004 L1824-1826, L3974-3979; F02 #6).
- Electrolyzer solutions 1-3: S004 L4620-4638.
- Mod Shop: S004 L1879-1893, L3768-3771; mod costs and Endako slots data.md T3, P2-1 (Gravity Bomb mods 2+1, sold only at Endako in the story; all mods total 40).
- 1,000-bolt bag: S004 L1861.
- Sheep Blasters: R-A01 L1421-1438. Game code: `sheep_board_create_objects` (24 sheep in rows of 8, two Synthenoids, bombs; class 4917), spawned from the extras menu entry 1 (`src/game/002D16C8-g32.c:68`).

## Decisions
- Miniturret bought on arrival (recommended) for the helicopter; Pulse Rifle at the end when affordable.
- Mod purchases left to the player (optional advice: Gravity Bomb mods here); phase 18 buys every mod in Challenge Mode anyway.
- Nanotech Boost and breakables left to phase 10.
- est 85m (steps sum 86m).

## verify
- `03-endako-sheep-blasters`: what starts it in the apartment and its controls. Tried S004, S007, R-A01, R-A02 p1-6, text bank, decomp (spawn path only).

## Settled from the game's code (2026-12-22, data pass 3; details in data.md §5 P2-5)
- `03-endako-sheep-blasters`: same menu as Space-ish Wars, Challenge Mode only; Sheep Blasters is enabled once every active weapon except the Clank Zapper and the wrench is owned (v2.00 boot 0x2D02A0 loop, flag 0x1AA450 → entry 1 at 0x2D2C90). So it opens after the Zodiac (phase 22) and RYNO II. Step rewritten as a "later" step; relocation is an owner decision. Narrowed `verify`: controls and the RA location check.
