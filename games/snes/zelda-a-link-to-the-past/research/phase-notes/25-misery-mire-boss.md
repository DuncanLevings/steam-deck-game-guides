# Phase notes — 25-misery-mire-boss

Research pass 2026-12-21, from the library.

- Walk back: S002 ch.11.2 (the path after the Cane: NE of the central chamber, north, east, big key door, dark room with the Somaria switch, blade-trap room, three crystal-switch rooms, boss door); S001 room notes cross-check. Doors stay unlocked; switches reset.
- Shops: Bomb Shop 30 for 100, general shops 10 bombs for 50, 10 arrows for 30 (DA-018). Arrow stock only in room 0x110 = "East of Village of Outcasts shop" (DA-019 + entrance table); bombs also at the Dark Lake Hylia shop (0x10F, screen 0x75).
- Boss data (`decoded/sprites.json`, zelda3 `Vitreous_SpawnSmallerEyes`, `Sprite_DoTheDeath`): 13 small eyes, 48 HP, bomb 4, arrow 16; the big eye 128 HP, arrow 16 = 8 arrows (S002 agrees). The big eye emerges when 9 eyes have died (`sprite_G = 9`); the 4 inner eyes ignore projectiles and stay. 9 × 12 = 108 bomb hits needed, so clustered blasts are essential; MI-015 / S041 advise a full bag. The big eye ignores projectiles while in the pool. Contact 24 eighths in the Blue Mail = 3 hearts.
- Redux: larger bomb cap (MD-020) noted in the prep.
- Coverage: a-bomb-for-sore-eyes-... + bested-vitreous + boss-vitreous (fight); crystal-in-the-mire + hc-misery-mire + crystal-misery-mire (crystal).
- Skeleton changes: added `25-misery-mire-boss-walk` (walk back as its own stretch) and `25-misery-mire-boss-crystal` (crystal achievement on the step it fires on). `-return` is now the shop prep.
- Verify: none.
