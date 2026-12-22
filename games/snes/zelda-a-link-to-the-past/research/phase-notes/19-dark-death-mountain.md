# Phase notes — 19-dark-death-mountain

Research pass 2026-12-21, from the library.

- Byrna: S002 7.1 (flute 1, warp tile at the top, walk south off the ledge, hammer the moles, Cape over the spikes, lift the rock, chest, Save and Quit), S001 Turtle Rock (Western Mountain), S041 (Cape plus a magic potion recommended). Chest in room 0x117 (spike cave). Dark World restart is the Pyramid top (SY-091).
- East crossing: S002 12.1 (from flute point 1, one screen east to the broken bridge, Hookshot). Flute point coordinates from zelda3 messaging.c.
- Light World east caves: data only (decoded chests.json): room 0xEF 5 × 20 rupees, room 0xFF 3 bombs + 10 arrows, room 0xFE 50 rupees (spiral cave); entrances on screen 0x05 (entrances.json). S041 counts 9 chests on the Light World east side (these 8 plus the later Turtle Rock ledge cave). Neither walkthrough describes the insides; zeldawiki.wiki and zeldadungeon.net wiki pages returned 403. Step is `verify` and `recommended` (phase 29 catches up).
- Redux: the "west" cave swap of MD-054 is actually entrances 0x1E/0x1F and rooms 0xEF/0xFF, the **eastern** Paradox-type cave on screen 0x05 (redux `layouts/mountain_caves_fix.asm` against entrances.json). Variant written here; phase 07's stub note about it looks misplaced. Flute point 1 moves to x 0x770, y 0x15B, below the Tower of Hera (redux `ocarina_warp.asm`); verifyWhen on the crossing.
- Dark World east: S002 12.1 route through the left summit-side cave (bombs + red rupee, rooms 0xF8/0xE8) put in `:::plan`; hookshot cave under the large rock west-then-south of Turtle Rock (S003 #23, S002), four 50-rupee chests in room 0x3C (RT-002, chests.json). Heart route: invisible bridge (Ether optional), bomb ahead, three cracked walls, west wall, bottom door, mirror (S001 heart pieces, S002, S003). Heart sprite on Light World screen 0x05 (DA-014).
- Coverage: sorcerers-protection + item-cane-of-byrna (`-byrna`), poh-05-dm-east-peak.
- Skeleton changes: added `19-dark-death-mountain-to-dark-side` and `19-dark-death-mountain-climb-cave`.
- Verify: `19-dark-death-mountain-light-caves` (inside layout); `19-dark-death-mountain-east-crossing` under the mod only (walk from the moved warp point).
