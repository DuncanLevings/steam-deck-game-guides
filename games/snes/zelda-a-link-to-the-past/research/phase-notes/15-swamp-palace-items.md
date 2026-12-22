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
- **Settled (Stage 5): the walk from the warp (`-enter`).** Hidden-items table (bank_1B `OverworldData_HiddenItems_Screen_33`): a warp (0x82) at (0x140, 0x040) near the top of Light World screen 0x33, which is one screen down and one left of Link's House (0x2C). Its Dark World twin is 0x73; the Swamp Palace entrance is on 0x7B (entrances.json), the next screen down in the same column (row 15 under row 14; both single screens in the area table). S002 ch. 7 (the Bombos trip) walks this same leg: through the stake-and-rock portal, then "down a screen" from 0x73 to 0x7B before turning west. Neither walkthrough walks this exact leg (S002 7.2 reaches the palace from the Pyramid side), so the walk was checked from the ROM: scratchpad `ow2.cjs` decodes each screen's map32 data ($02:F94D hi / $02:FB2D lo pointers, zelda3 `Overworld_ParseMap32Definition` with the four map32→map16 tables at $03:8000, $03:B400, $04:8000, $04:B400) and the map16 tile attributes (`kSomeTileAttr`, $1B:F110), then flood-fills walkable tiles. Light and Dark World screens 0x33/0x73 and 0x3B/0x7B share the same layout pointers, which is why the palace stands where the watergate is. The warp tile sits inside a small walled ruin near the top of 0x73; with the corner diagonal tiles counted as passable it connects to the screen's bottom edge, on foot down the left side and very widely once swimming is allowed. On 0x7B the palace block (16-px tiles x22–25, y11–19) has water on both sides and a south-facing alcove reached by two stair tiles (attr 0x22) from open ground below. Not modelled: Dark-World-only map overlays and exact ledge directions, so the step tells the player to swim where water blocks the way (the Flippers are required by this point anyway). Verify removed; step 3 now says how to leave the ruin and where the door is.
- **Settled (Stage 5): the upper room's holes (`-big-key`).** ROM room data (scratchpad `room.cjs`, port of zelda3 `extract_resources.py print_room`; `blocks.cjs` reads the pushable-block table at $04:F1DE). Room 0x34 (the shallow-pool room: pushable blocks at (17,46), (21,46), (19,48), (19,50); stairs → 0x54). Room 0x54 upstairs: water channel x22–37 down the middle; two 4×4 holes (object 0xA4, `Object_Hole`) at (15,15) and (41,15), one each side of the channel at the same height; hole destination 0x34. Pushable blocks at (21,16), (37,16), (21,40) (beside the holes, not on them; the walkthroughs' "blocks over the holes" isn't what the data shows, so the step just says push aside any block in the way). Landing: left hole → 0x34 upper-left (chest 0x36 = 20 rupees at (23,16)); right hole → 0x34 upper-right (pots with blue rupees at (39,16), (46,16); orange peg column (48,14); east door pos 6 at y15) → 0x35 west door pos 0 → Big Key chest (0x32) at (23,16). Verify removed; steps 3–5 rewritten from this.
- For phase 27: the levers and crystal switch are saved per room (dungeon state bits), so the water stays as left. Only the entrance canal needs the watergate reopened (data above).
