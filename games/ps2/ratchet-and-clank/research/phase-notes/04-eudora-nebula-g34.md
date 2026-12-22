# Phase notes: 04-eudora-nebula-g34

## Evidence used
- Eudora route and GB-EUD-1: S002 L1294-1354, S003 L471-527, S004 L290-321; stages.md C settles the left/right conflict.
- Five lumberjacks (R-A01 L1546): S002 L1325-1338 places one after the raised-platform glide, one in the next building, three at the Suck Cannon; S004 L305-321 agrees (bigger axe enemy, then three giants).
- Any Ten: S001 L940-946, S002 L3825-3829, decomp (counts hits; ship returns after 10 s).
- Nebula G34 route: S003 L529-680 (order: Clank section, warship, station, Queen, Grind Boots), S002 L1357-1479, S004 L324-391.
- GB-NEB-1: S002 L1404-1413, S003 L637-640, S001, S007 disagree on the alcove (existing to-confirm entry, now keyed to the step).
- Girl Trouble: decomp `l06_blarg/hangar_door_and_gas_vents.c:2745` (Circle with non-wrench hand item while state >= 2 spoils), flag cleared on re-init (state 0, :2313). Hyper-Strike side pattern: S001 L954-995, S002 L3830-3843.

## Queen respawn (Girl Trouble and Damn Morpheus)
- Both achievements need the Queen fight; Damn Morpheus also needs her unharmed and the Morph-o-Ray (phase 14).
- S007 F01 alone says she respawns on return. Decomp: in the Queen's init (state 0, ~:2326) she deletes herself when `menu_item_enabled_19[4] != 0 && race_gates_base[8] == 0`; what those two flags mean was not identified. So a respawn is plausible but conditional.
- If she does not return, Damn Morpheus is only possible in Challenge Mode (Nebula replayed). Flagged to the lead.

## Decisions
- Taunter and Glove of Doom deferred to the Persuader.
- Warship crates looted before the button (S004 L359-370); no 100% item inside.
- Trespasser solutions not given (single source); the step teaches the rule instead.
