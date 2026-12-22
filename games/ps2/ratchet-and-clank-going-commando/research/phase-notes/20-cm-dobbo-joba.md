# Phase notes — 20-cm-dobbo-joba

Research pass 2026-12-22. Evidence: data.md T5 C-CM-8 (armour vendor lists every tier), C-CM-10 (Joba challenges index 11+ CM only); stages.md B10-B11, C (armour order); missables.md (R-A02 L244: skipping a tier lost its achievement); S004 L2426-2530 (Dobbo), L2595-2662 (Joba arena, Megapede tells), L4805-4810 (Impossible Challenge 2,000,000 in CM); S007 F06 (Joba CM challenge prizes 100,000 each); R-A01 L2540-2557.

## Decisions
- Armour step maps Duraplate and Electrosteel only: `ra-titan-s-training-suit` is already mapped by `07-dobbo-tetrafiber`. The step still tells the player to buy any missing tier in order.
- Joba list replay is the big money step (Impossible Challenge, single-source 2,000,000). The eight cheapest Ultra-capable Megas are mapped right after it.
- Joba races, birds, bolts skipped (done in run 1).
- Phase est kept at 90m (steps sum ≈95m).

## verify
- `20-cm-dobbo-joba-impossible`: 2,000,000 CM prize (S004 only) and whether the CM challenges need the earlier ones won again. Tried F06, data.md P2-5. Unchecked: arena prize records and list gating.

## Stage 5 review (2026-12-22)
- `20-cm-dobbo-joba-impossible`: prize part of the verify settled. NG++ details capture L830-835 gives the game's first-CM Joba prizes (50,000 to 125,000, and 2,000,000); with S004 L4805-4810 that is two sources. Verify narrowed to the list-gating question. Body now gives the CM prize range. Maktar first-CM range 15,000 to 90,000 from the same table, added to handbooks 06/07.

## Settled from the game's code (2026-12-22, data pass 3; details in data.md §5 P2-5)
- `20-cm-dobbo-joba-impossible`: prerequisites from the Joba records (v2.00 0x1B14D8): Impossible (10) ← Use Only The Wrench (7) ← Kill 90 in 90 (5) ← Infiltrator (1). Don't get hit by Megapede (11) ← Infiltrator (1); Kill 100 in 100 (12) ← 11. Both CM challenges need Challenge Mode (`L11_00443498-g8.c:54`). Prizes ×10 listed in the step. `verify` removed.
