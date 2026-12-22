# Phase notes: 05-feltzin-notak

Research pass 2026-12-22.

## Evidence used
- Feltzin: S004 L2048-2090 (two waves of 25, wasps, aces, race: ahead at ring 50, at most 12 missed; boost in the station); F03 #2 (boost low in the cargo bay); data.md P2-2 (Feltzin bolt flag set by a challenge, which one not traced; guides say the 50-ring race).
- Notak: S004 L2093-2220; stages.md §7; bolts F02 #10-12 and S004 L3997-4016 (ids follow stages.md: notak-1 Promenade sign, notak-2 wharf gap, notak-3 Dynamo door). Sign colour: S004 yellow, F02 blue (step says "big Megacorp sign"). Planet Buster: S004 L4313-4318.
- Synthenoids 65,000, transmission 6,000 (data.md T1, T5 note).
- Ship Shack prices: data.md P2-4 (all upgrades 290; S004 L2230-2245 matches).

## Decisions
- The race win + boost and the no-miss bolt run are separate steps (two checkboxes, often two runs).
- Notak's coordinates mapped on the first Feltzin fight with a verify on timing.
- Ship Shack buy order is route reasoning (shields and lasers first for Hrugis), not from a source.
- Synthenoids recommended, not required here: later vendors list it (F04 "first sold" Notak).
- est 90m (steps sum 94m).

## verify
- `05-feltzin-notak-thug-ships`: which Feltzin fight gives Notak's coordinates.

## Settled from the game's code (2026-12-22, data pass 3; details in data.md §5 P2-5)
- `05-feltzin-notak-thug-ships` (still open): the Feltzin main mission's first win pays 0 bolts (table 0x1B1398 row 0), which fits it giving something else, but the code that unlocks Notak's coordinates wasn't found (searched L05 sources for planet/unlock calls). Not settled.
