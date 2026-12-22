# Phase notes — 21-turtle-rock-entry

Research pass 2026-12-21, from the library.

- **Stake order (Stage 4 open check, ST-121): settled from code.** zelda3 overworld.c `HandlePegPuzzles`: on screen 0x07 the pegs must be hit at map16 positions 0x826, 0x5A0, 0x81A in that order (row 16 col 19, row 11 col 16, row 16 col 13): bottom right, top, bottom left. A wrong peg plays the error sound and sets the counter to 0xFFFF, which only resets when the area reloads (Module09 load / screen change). S001 ("bottom right, then counter-clockwise") and S002/S041 ("right, up, left") say the same thing; there was no real conflict. Order kept in `:::plan` (puzzle answer).
- Warp tile access: S002 (Hera east to the north-east corner, lift the large rock, climb the steps); Mitt + Hammer per EN-002.
- Turtle hand: S041 (pull the right hand for rupees); SY-072 rupee-pull rules (east foot of Turtle Rock listed; 0 kills = nothing, 1–3 green, 4+ unhurt red, 4+ hurt blue). Step makes sure kills are banked, so the achievement fires whichever trigger RA uses.
- Supplies: 20 rod shots for the boss (Trinexx heads 40 HP, Ice/Fire Rod 4 per hit, decoded/sprites.json) × 8 magic (half) = 160 > 128. Witch prices DA-018.
- Chests this phase: Compass 0xD6, Map + small key 0xB7, small key 0xB6 (chain room), Big Key 0x14. Keys: map-room chest → north-west door; Pokey in 0xB6 → door above; chest 0xB6 → locked stairs (door type 0x22); Pokey in 0x13 → door right (0x13/0x14 small-key doors). Matches DA-040's six.
- Chain room chest: room 0xB6 has room tag PushBlockForChest (zelda3 `RoomTag_PushBlockForChest`) and two pushable blocks (usdasm bank_04 PushableBlocks: tilemap 0x0A96 and 0x0AA6, both low in the top half). Any push spawns the chest, which settles the sources' disagreement on which block (S001 top-left pushed right, S041 south-west pushed right, S002 south-east pushed left).
- Compass room exit: S001 (charge the sword facing south and back out; or Mirror). Door type 0x1A (invisible door) in 0xD6 matches.
- Pokey: Fire Rod "burn" kills it (US damage table), matching S002's one shot. Chain Chomps take no damage from anything (US table).
- Pipe floor: S001 and S002 agree on pipe choices; the eye-room exit to the ledge is door type 0x2A in room 0x23, a bomb-only wall (zelda3 dungeon.c explosion handler), as S002 says.
- Balcony heart: Mimic cave, entrance slot 78, room 0x10C, chest with a Piece of Heart (decoded chests). Four Goriyas (S002, ST-124). Mirror from the right end of the ledge (S001, S002).
- Coverage: shaking-hands-with-dinosaurs on `-hand`; poh-06-dm-turtle-rock-balcony on `-balcony-heart`.
- Skeleton changes: the planned `-first-half` is split by stretch of play: `-compass` (new), `-map` (new), `-first-half` (north-west rooms to the stairs), `-big-key` (new).
- Redux: Ocarina name and moved landing point 1 (MD-055, MD-060) in a variant.
- Verify: none.
