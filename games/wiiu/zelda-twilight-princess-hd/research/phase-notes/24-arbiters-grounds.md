# Phase notes — 24-arbiters-grounds

Research pass 2026-12-26 (batch 23–30), library and game data only.

- Route and room order: S001 `arbiters-grounds-walkthrough` (primary, full detail), S004 `arbiters` (zco/txt/arbiters-grounds.txt) cross-check (same order, confirms Map/PoH sides, Death Sword, torch-order logic, Stallord, Mirror Chamber Shadow Beasts and Spinner statue). S002 for order only.
- Every east/west, left/right and clockwise cue flipped from S001 (RC-00). S004 independently states the Map is on the east and the first PoH on the west in Hero Mode. Data: PoH 34 = Torch Room East Chest (GC east → Hero west), PoH 35 = Spinner Room Stalfos Alcove Chest, stamp D = Spinner Room Lower North Chest, Surprised Midna = West Chandelier Chest (GC west → Hero east). Poes: Torch Room, East Turning Room, Hidden Wall, West (D_MN10).
- Torch puzzle: S001 front then far left (GC) → far right in Hero; S004 says the outer back torch on the mirrored side. Put in `:::plan` with the variant.
- Shaft lever: S001 clockwise twice (GC) → anticlockwise twice; fallback "turn the other way" kept in the step.
- "A save made in a dungeon reloads at its entrance": general game behaviour, not stated in the library (see To confirm). Handbook 03 owns the rule.
- Hero Mode: corrected at the final pass. The data has a fairy pot here: `carry05` with item 30 (fairy) in D_MN10 room 9, the Big Key room (all-actors.json; the HD heart check skips only items 0 and 31, so fairies still come out in Hero Mode). The zc bottle-locations claim of no fairies before the Cave of Ordeals is wrong (Lakebed rooms 3 and 7 and Temple of Time room 8 have fairy pots too). Prep still leans on Tears and potions; step 7 of the rail-room step points at the fairy.

## Coverage mapping

poe-38 -> 24-arbiters-grounds-first-poe
poh-34 -> 24-arbiters-grounds-first-poe
poe-39 -> 24-arbiters-grounds-pillar-room
poe-40 -> 24-arbiters-grounds-chandelier-wing
stamp-surprised-midna -> 24-arbiters-grounds-midna-stamp
poe-41 -> 24-arbiters-grounds-fourth-poe
item-spinner -> 24-arbiters-grounds-death-sword
poh-35 -> 24-arbiters-grounds-rail-room
stamp-letter-d -> 24-arbiters-grounds-rail-room
hc-stallord -> 24-arbiters-grounds-stallord

## To confirm

- **Question:** Does loading a save made inside a dungeon start Link at the dungeon entrance in HD? **Tried:** library captures and research files (no statement). **Untried:** decomp restart-point code; play. **Blocked:** none. Used in 24 and 27 prep text; the handbook section "Where a load puts you" should settle it once.
