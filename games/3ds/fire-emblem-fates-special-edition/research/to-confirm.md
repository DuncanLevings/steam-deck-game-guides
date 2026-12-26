# To confirm

Written 2026-12-25, extended while the guide is written. IDs are permanent.

| ID | Question | Tried | Left to try |
|---|---|---|---|
| F-01 | Does the game hold full speed in Azahar 2126.1 on the Deck? | Compatibility list, web search: no measured report | Owner test in Setup |
| F-02 | Do the mod's files load in Azahar 2126.1 on Linux? | Bug report: 2127.1.1 stalls with a mod folder on Windows, 2126.1 loads it there | Owner test in Setup |
| F-03 | Do the extra maps load, with and without the mod? | File passes the format checks; both ID paths read in the code; the mod keeps the extra classes and items | Owner test after Chapter 6 |
| F-04 | Do the back buttons reach Azahar as keyboard keys, and is the lower screen readable at a proportion of 2? | Azahar's source | Owner test in Setup |
| F-10 | Museum Melee's odds, and what Ballistician Blitz's village gives | Item pools read, odds not decoded | Not needed: both repeat |

## Resolved

| ID | Answer | Evidence |
|---|---|---|
| F-05 | Path bonuses: castle menu → Assistant → Connect → Inbox → Rewards → Path Bonus | Menu names in the game text (Butler, MyCastle) |
| F-08 | Yes: a captured enemy still gives its marked drop, and its defeat event runs | Program code: ItemDrop (0x35c540) runs before Capture (0x35bce8) in the same battle sequence and never tests the capture flag. Not seen in play |
| F-06 | One attempt after every won battle (or six real hours), for one prisoner; attempts never add up | Program code: used up at 0x4eea50, refilled at 0x49b7e8, battle counted at 0x1b734c |
| F-07 | Yes: extra maps give 1 Dragon Vein Point and support points like story maps | Program code 0x527f98 and 0x527ec8. The chapter type was read for one extra map and assumed for the others |
| F-09 | Xander's trio moves at once towards the nearest enemy; arrives turn 1, with the mod turn 3 | Orders in the map data, handler 0x4d0f18 |
| F-11 | A diamond of three steps | Map script X019_Terrain |
| F-12 | Asleep; each trio wakes together. With the mod the centre group is awake | Order without commands in AIData, group wake-up 0x419b1c |
| F-13 | Gunter can be picked again from Chapter 27 | The block is lifted at the end of a map (0x419bc4). Medium-high confidence: not seen in play |
| F-14 | No campaign save after the credits. Before the last map: no save in the original, a save and the castle with the mod | Main sequence 0x7319a8; map scripts of the three last maps |
| F-15 | Yes, tonics can be used on the preparation screen | Use entry 0x4b6754. Medium-high confidence: turn 1 works in any case |
