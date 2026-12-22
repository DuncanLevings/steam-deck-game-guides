# Phase notes — 01-escape-to-sanctuary

Research pass 2026-12-21, from the library.

- Route and rooms: two walkthroughs agree (S001 StrategyWiki Hyrule Castle, S002 Zelda Dungeon ch. 1, captured in source-notes/cap/walkthroughs); stages.md ST-005 to ST-013.
- Keys: 4 small keys (DA-040): blue guards in rooms 0x71 and 0x72 (map room, boomerang room), sewer chest 0x32, rat in 0x21. The Big Key is carried by the Ball and Chain trooper (0x80). Both walkthroughs match.
- Lamp: house chest; the passage and cell chests give the Lamp if it's still missing, otherwise a blue rupee (5) (ST-007, MI-003). Written for a player who takes it in the house.
- Secret passage bush: hole table in usdasm bank_1B `$1BB818` (position `$0170`, area 0x1B, entrance 0x32 region): map16 row 2, x ≈ 896 of 1024 px, so the north-east corner of the castle area. S001: stones lead to the bush across the moat.
- Ball and Chain trooper: both walkthroughs say thrown pots work best and the Boomerang barely stuns. No HP or damage numbers written in the step.
- Sanctuary switches: right lever opens the door, left drops snakes (S001, S002 agree).
- Respawn choice after the rescue: Link's House or Sanctuary (SY-091).
- Redux: Sanctuary gains a doorway (MD-051, MD-074, room 0x12); castle bush item moved one tile (MD-076), not mentioned (no permanent item). L/R item switching (MD-010) used as the patch check at the save step.
- Coverage: illuminating + item-lamp (lamp), fighter + eq-fighters-sword + eq-fighters-shield (uncle), item-boomerang (castle-dungeon), sanctuary + hc-sanctuary (heart-container).
- Skeleton changes: added `01-escape-to-sanctuary-throne-room` (the escort to the shelf was its own stretch of play). Nothing marked verify.
