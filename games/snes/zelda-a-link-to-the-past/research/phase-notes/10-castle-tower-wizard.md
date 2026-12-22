# Phase notes — 10-castle-tower-wizard

Research pass 2026-12-21, from the library.

- Approach: S002 ch. 5.1 (Sanctuary west, south through the woods, east to the castle, entrance hall west room, stairs up, out on the wall, east to the barrier); S001 agrees on the barrier and the Master Sword (ST-064).
- Tower floors 2 to 7: S001 (Agahnim's Tower floors 2–7) and S002 ch. 5.2 agree room by room. Keys (DA-040, decoded/keys.json): chests 0xD0 and 0xE0, blue archer 0xC0, red spear guard 0xB0 (the middle knight on floor 5). No map, compass or big key (DA-012, CV-014).
- Redux: room 0xB0 is in this tower (decoded/keys.json lists it under AgahnimsTower). Redux puts the Cannonball Soldier (sprite 0x6B, 3 HP, decoded/sprites.json) in the red spear guard's place as the key carrier (MD-072). The Redux ReadMe and mods.md MD-027/MD-072 call the room a Ganon's Tower room; that label is wrong, the room is the castle tower's. Written as a variant here.
- Ether cost 32 = a quarter of a full meter (SY-021).
- Agahnim: 96 HP (DA-005); each returned energy ball does 16 (zelda3 sprite_main.c Sprite_7B_AgahnimBalls, Sprite_GiveDamage(0, 16)): 6 returns, matching S001. The blue seeker ball splits into six on a hit or a wall (same function, CreateSixBlueBalls). Lightning tell (top centre, facing down): S001, S002, S041. Net reflects: SY-036, S001, S041.
- Achievement rules: S040 (net: "without unsheathing your sword"; no damage). S041 says the two combine. The curtain is cut in the room before the arena (S001, S002), so the sword is used before the fight starts.
- Respawn in a dungeon: entrance (SY-091). Dark World save after phase 3 restarts on the Pyramid (MD-078, EN-040).
- Redux recolour (MD-061) noted as a variant.
- Coverage: castle-caper + chests-hyrule-castle-and-passages (climb); you-really-bug-me-out + boss-agahnim-castle-tower (boss); bested-agahnim (no-damage); coward (dark-world).
- Skeleton changes: new `10-castle-tower-wizard-barrier` (approach and barrier), new `10-castle-tower-wizard-upper-floors` (floors 4–7), new `10-castle-tower-wizard-no-damage` (bested-agahnim) and new `10-castle-tower-wizard-dark-world` (coward), one achievement per step.
- Nothing marked verify.
