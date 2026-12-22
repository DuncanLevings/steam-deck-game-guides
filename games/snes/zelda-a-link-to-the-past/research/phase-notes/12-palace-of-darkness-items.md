# Phase notes — 12-palace-of-darkness-items

Research pass 2026-12-21, from the library.

- Chests: 13 from the decoded chest table (`decoded/chests.json`): 0x09 key, 0x0A key, 0x19 bombs + key, 0x1A Hammer (big) + Compass + 5 rupees, 0x2A key ×2, 0x2B Map, 0x3A Big Key, 0x6A arrows + key. Matches S041's 13-chest list item for item.
- Keys: 6 small keys, all from chests (DA-040, `keys.json`). Route tally: shooter room +1, arena ledge +1, middle door −1, big-key door −1, stalfos basement +1, arena bridge +1, arena NW door −1, dark-maze door −1, maze +1, dark basement +1, spike-room door −1 → one key left for the boss route in phase 26 (S001 uses it on the basement door before the boss). S002 warns that the locked south door of the dark basement wastes a key; kept as a caution.
- Route: S001 Dark Palace room by room (1A–3E) is the spine, since it takes every chest; S002 ch.6.2 and S041 cross-check each chest. Room ids matched to S001's tags by chest contents: 2A = 0x09, 1J = 0x2B, 1C = 0x3A, 2C = 0x0A, 1D = 0x2A, 1E/1G/1H = 0x1A, 1F = 0x19, 3E = 0x6A.
- Small differences settled: S001 2E says bombing the north wall may hole the floor and dashing is safe → dash written, bomb as alternative. S001 and S002 differ on which block to push in the bridge room for different drops; S001's version (lower block, walk to the north door) used. The spike-room statue push (S001 1H) is left out: the route mirrors out instead of crossing the room.
- Map chest: optional for the story (S002) but needed for `plundered-the-palace`, so taken first, with the arena-ledge key behind the left wall (S001 1J, S041 #3).
- Blue rupees in the dark basement: RT-019 (unquantified), mentioned without a number.
- Boss left alive: MI-010 (`i-shoulda-saved...` needs Trinexx first) and the Silver-Arrow challenge (gate.md); missable text on the leave step. No Redux room changes here (MD-074).
- Coverage: item-magic-hammer (hammer); plundered-the-palace + chests-palace-of-darkness (chests, the 13th chest is opened in that step).
- Skeleton changes: step titles reworded; `first-floor` now covers the left and right wings (map + 2 keys); ids unchanged.
- Verify: none.
