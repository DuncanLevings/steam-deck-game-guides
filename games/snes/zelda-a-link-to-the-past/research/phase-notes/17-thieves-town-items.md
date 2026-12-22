# Phase notes — 17-thieves-town-items

Research pass 2026-12-21, from the library.

- Route and rooms: S001 Village of Outcasts (Gargoyle's Domain, rooms 1A–1L, Floor 1, 2A–2F) and S002 ch. 9.2 agree on the order: map, compass, big key, 1E skull key, 1J skull key, floor 1, cells, Mitt. stages.md ST-099, ST-100, ST-102.
- Chests (DA-012, decoded chests.json): 7 real chests. Map and Big Key in 0xDB (entrance room), Compass 0xDC, 20 rupees 0xCB, **3 bombs** in 0x65 (the floor-1 light room; S041 says "rupees", data wins), small key in 0x45 (cell), Mitts big chest 0x44.
- Keys (DA-040): chest 0x45 (cell) and pots 0xAB and 0xBC (the two skull keys). Three locked doors on the route, so the cell key is needed to reach the Mitt: all 7 chests open in this phase.
- **Open check settled (cell escort):** the maiden (sprite 0xB7, room 0x45 at 0x190,0x060) becomes a follower on body contact, no button needed (zelda3 `Sprite_B7_BlindMaiden` → `Sprite_ShowMessageOnContact`). Her following is harmless: she is dropped on reaching floor 1 by the stairs in room 0x64 (`Dungeon_SyncBackgroundsFromSpiralStairs`), on going outdoors (overworld.c), and on death (messaging.c). She respawns in the cell while the boss lives (`SpritePrep_BlindMaiden`). The boss only spawns when she is led into room 0xAC after the floor-1 hole in room 0x65 is bombed (tagalong.c, `save_dung_info[101] & 0x100`). Her refusal messages (0x124) fire in rooms 0xDB and 0xAB (the two `its-a-trap` spots).
- Big chest room (0x44): falling squares (overlord 0x0A) plus the optional bumper/Bari trap area; no mole sprites, so S001's "pegs" is followed over S002's "moles".
- Conflict: S002 lifts "the large block" in the first lower-basement room; S001 says that block needs the Mitt and leads to the optional trap room. Written per S001 with the room-sprite layout (0x45 quadrants: arrival top-left, red soldier bottom-left, cells right half); flagged `verify` on the Mitt step.
- Redux: no Thieves' Town room changes (MD-074). Nothing written.
- Coverage: eq-titans-mitt, chests-thieves-town and robbed-em-blind on `17-thieves-town-items-mitt` (the Mitt is the seventh chest). The skeleton had the last two on `28-blind-and-the-captive-cell`; that mapping should move here.
- Skeleton changes: added `17-thieves-town-items-attic` (key 1E, key 1J, floor-1 bombs chest) and `17-thieves-town-items-cells` (cell key). `-keys` now holds the four first-floor chests.
- Verify: `17-thieves-town-items-mitt` (block in the lower-basement arrival room).
