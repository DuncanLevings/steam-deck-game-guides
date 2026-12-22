# Phase notes — 26-super-bomb-and-helmasaur-king

Research pass 2026-12-21, from the library.

- Super Bomb: 100 at the Bomb Shop (Dark World Link's house, entrance table 0x6C); sold with crystals 5 and 6 plus the smiths reunited, no tempering (DA-047, DA-050). No dash, no ledge jumps (S001, S002). Set off with A next to the crack (zelda3 tagalong.c: A drops it and starts a 3-count). Crack on the Pyramid's west side (S002 "left side", EN-020). A lost bomb returns to the shop (EN-020).
- Fountain: zelda3 `Sprite_WishPond3`: choose yes, pick the item, answer the first option; Dark World: bow → Silver Arrows bow, Tempered Sword → Golden. Throwing anything else is not routed (the "unchanged" path's return of the item isn't clear in the code), so the step says throw nothing else.
- Palace of Darkness walk back: S002 ch.6.2 (from the entrance after the Hammer). Phase 12's notes leave exactly one small key for the basement door before the boss (coordinator note); step 7 uses it.
- **Open check settled (DA-007): the Hammer does count against the mask.** zelda3 `HelmasaurKing_CheckMaskDamageFromHammer` (sprite_main.c, 9e8385): while the mask is on (`sprite_C < 3`) and the hammer is in hand (`link_item_in_hand & 10`, hammer = 2), an overlap with the mask's hitbox (8 px below the body box) takes 1 HP per hit. The mask breaks below 32 HP (`kHelmasaurKing_Tab1`), so about 17 hammer hits from 48 (S041 says 16). Sword contact with the mask goes to the "tink" path in `Sprite_CheckDamageFromLink` and does nothing. S040's condition text (hammer only on the mask, then silver arrow) matches. After the mask: silver arrow 100 vs ≤31 HP = one arrow (DA-002, sprites.json 0x92). Speed doubles after the mask (velocity shift in `Sprite_92_HelmasaurKing`). Contact 8 eighths in the Blue Mail = 1 heart.
- Coverage: item-silver-arrows (silver-arrows); mallet-and-skewer + bested-helmasaur-king + boss-helmasaur-king (boss); crystal-in-the-dark + hc-palace-of-darkness + crystal-palace-of-darkness (crystal).
- Skeleton changes: added `26-super-bomb-and-helmasaur-king-walk` and `26-super-bomb-and-helmasaur-king-crystal`.
- Verify: none.
