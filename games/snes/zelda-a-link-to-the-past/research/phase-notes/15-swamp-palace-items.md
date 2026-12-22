# Phase notes — 15-swamp-palace-items

Research pass 2026-12-21, from the library.

- Route: S002 ch.7.2–7.3 and S001 Swamp Palace (rooms 1A to 2D), which agree on the order. ST-086 to ST-089.
- Chests (DA-012, decoded chests.json), 9 real ones:
  - 0x28: small key
  - 0x37: Map
  - 0x46: Compass
  - 0x34: 20 rupees (the left hole of the upper room, S001 only)
  - 0x35: Big Key
  - 0x36: Hookshot
  - 0x76 ×2: 20 rupees each (the south room after draining)
  - 0x66: 20 rupees (behind the six-block row)
  - The two unused entries in room 0x16 are excluded.
- Keys (DA-040): 6 small keys (chest 0x28, pots 0x16, 0x35, 0x36, 0x37, 0x38) against 6 doors on the route, of which 5 are used here. The 2H key and the last door before the boss are left for phase 27.
- Watergate: zelda3 dungeon.c RoomTag_WaterGate sets the overworld flags on 0x3B and 0x7B. overworld.c Module09_LoadAuxGFX and messaging.c FluteMenu_LoadSelectedScreen clear them, together with room 0x28's water bit. So the flood resets on some area changes and on any Flute trip, hence "go straight back; redo it if the canal is dry". The screens are from entrances.json: Swamp Palace 0x7B, Dam 0x3B.
- Approach: S002's Digging-game route (Flute point #4 at Link's House, down one screen and left one, stake and rock, warp). The step from the warp south to the palace is read from the screen layout and marked verify.
- Conflicts settled:
  - Map wall: S002 says "left side", S001 says the end of the top alcove. I used S001's wording.
  - Basement lever: the two sources give opposite push directions, so the step just says "push it".
  - Pegs or moles in the first lever room: the step says "pegs (and any moles)".
- Split from the skeleton: the stub's hookshot step held the chest achievement, but the ninth chest is opened in the basement. New steps are `15-swamp-palace-items-compass-and-west`, `15-swamp-palace-items-big-key` and `15-swamp-palace-items-basement`. drained-the-swamp and chests-swamp-palace moved to basement; item-hookshot stays on hookshot.
- Verify items:
  - `15-swamp-palace-items-enter`: the walk south from the warp tile to the palace.
  - `15-swamp-palace-items-big-key`: which block covers which hole in the upper room (from text only).
- For phase 27: the levers and crystal switch are saved per room (dungeon state bits), so the water stays as left. Only the entrance canal needs the watergate reopened (data above).
