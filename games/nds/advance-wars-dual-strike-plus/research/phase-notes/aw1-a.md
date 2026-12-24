# Phase notes: aw1-a (a01 to a17)

All plans are new, from the Hard boards A0 to A16. Day 1 moves, reach and first attacks were checked with `tools/tmp-aw1-a/day1.mjs`. Later days are by target. Nothing was played.

- **Waiting units:** the forces file gives each unit an order byte (`e[2]`) and a target. 255,255 as the target is read as "holds until you come close". It's an inference, mostly on Rockets, Missiles and a tank on the HQ. The steps say "probably".
- **Rough playouts:** `beam.mjs` plays a greedy enemy without CO powers, with 15 attack added for the player's skills. It's a planning aid, not evidence. It never ran the exact openings in the files.
- **It reached 280 or more on:** a02, a07 (Drake), a08, a09 (Kanbei), a11, a13 (Kanbei), a16. a08's result attacked with a surfaced Submarine; the file dives first.
- **It never reached 280 on:** a01, a03, a04, a05, a06, a10, a12, a14, a15, a17. Their S steps say the S may be out of reach. On all of these except a12 and a14 it found no win at all.
- **Last day:** `maps-data.md` gives one on two maps, a13 (day 15) and a17 (day 16). Both files say so.
- **Unknown:** whether funds are 1,000 a property on day 1, how the computer uses its bases, whether attacking into a forest right after moving next to it works in fog (a16).
