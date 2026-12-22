# Phase notes: 01-aranos-oozla

Research pass 2026-12-22.

## Evidence used
- Route: S004 L1228-1431 (Aranos, Oozla store path, ruins, Tractor Beam, bolts). stages.md §1-2.
- Prices: Chopper 5,000, Blitz Gun 15,000 (data.md T1); Tractor Beam 1,000 (S004 L1411, data.md gadget row).
- Platinum bolt 1: S004 L1423-1426, L3938-3942; F02 #1.
- Prehistoric Rampage: F01 (over the Megacorp Outlet; tip: group of 4 on the ruins route); stages.md "near the store".
- Boss weapon-XP tip: R-A01 player comment (finishing blow gives the weapon a lot of XP).
- Space-ish Wars: R-A01 L2214-2231 (conditions). Game code: `pair_game_update` (class 2189, `src/levels/shared/L00_003B63D8-counter-g8.c`): two ships, centre pull, screen wrap, shots end at the middle or time out. Spawned from the five-entry extras menu (`extras_menu_handle_input`, `src/game/002D16C8-g32.c:68`, entry 2), not placed in any level (`mobys.py 2189`: 0 instances in all 27 levels). Text bank 12491 "Space-ish Wars" sits with Insomniac Museum/extras strings (12489-12498, "Pete's Retro Games").

## Decisions
- Store path and boss first, ruins second (S004 order; Dynamo comes after the boss, so the skeleton's order was swapped).
- Oozla platinum bolt 2 and ra-oozla-s-platinum-customer left to phase 10 per the skeleton. Note: S004 (L1427-1431) says bolt 2 can be taken on this first visit once the store and Tractor Beam are done; moving it here would give one more platinum bolt for the Endako Mod Shop.
- Blitz Gun purchase may slip to Maktar (same vendor list there).

## verify
- `01-aranos-oozla-pterodactyls`: exact spot of the four pterodactyls (F01 store vs ruins tip). Tried S004, F01, stages.md.
- `01-aranos-oozla-space-ish-wars`: where the game is started on Oozla, and its controls. Tried S004, S007 F01-F06, R-A01, R-A02 p1-6, S001, the text bank and the decomp (spawn path found, trigger not traced: who opens the extras menu on Oozla). Remaining: trace callers that open the extras page (`g_extras_menu_page`) or check in play.

## Settled from the game's code (2026-12-22, data pass 3; details in data.md §5 P2-5)
- `01-aranos-oozla-space-ish-wars`: started from Pause → Special → Random Stuff (`extras_menu_handle_input`, `002D16C8-g32.c:61-75`), which only exists in Challenge Mode (v2.00 0x2D0438); Space-ish Wars is enabled by the Challenge Mode byte (0x2D2C70-0x2D2C8C). Step rewritten as a "later" step done on the Challenge Mode Oozla visit. Step stays in this phase (ids are permanent); **a move to phase 17 by deprecating it and adding a new step is an owner decision**. Narrowed `verify`: controls, and whether the RA condition checks more than the level.
