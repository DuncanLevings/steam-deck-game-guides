# Phase notes — 05-desert-palace

Research pass 2026-12-21, from the library.

- Route through the palace: S001 Desert Palace (rooms 1A to 2G) and S002 ch.3 3.2 agree on the order; stages.md ST-037 to ST-042. The S041 chest list (Despoiled the Desert) agrees on the four chests and the Map's hidden switch.
- Chests from data (decoded/chests.json): Glove big chest room 0x73, Map 0x74, Big Key 0x75, Compass 0x85. Four total (CV-013).
- Keys (DA-040): torch key in 0x73 (dash), pot keys in 0x63, 0x53, 0x43. pots.json confirms a pot **switch** in 0x74 (Map room, matches S001 and S041) and in 0x73 (the jar ring before the big chest). Pot positions: S001 (bottom-left pot, first tile room), S002 (second pot from the right in the long room; top-right pot in the second tile room).
- Silent man: sprite 0x39 (locksmith) on screen 0x3A at x 0x170, y 0x050 (usdasm bank_09 `Overworld_Sprites_Screen3A_1`; DA-052), so the upper right of the desert-entrance pass. Method: S041 (lift the sign beside him). The same screen has two rock hoarders (sprite 0x3E).
- Aginah's cave: entrance 77 on screen 0x30 (entrances.json); S001 and the S002 heart-piece page agree (north-east desert, bomb the south wall of Aginah's room).
- West heart: ST-042, S001 and S002 agree (south along the left edge of the cliff after the lower-left exit).
- Book: player.c `LinkItem_Book` (Y press near the tablet).
- Lanmolas: 16 HP each (DA-005); arrows do 4 (sprites.json sprite 0x54), so 4 arrows each, 12 total (S041 agrees). Contact damage 8/8/8 eighths = 1 heart for every mail. Rocks: 4 diagonal, 8 with one left (S001, S002). Spread-the-damage tactic: S041 suggestion, in own words.
- Flying tiles: S041 rule (no damage, no doorway, no Cape or Byrna); S001 and S002 both name the two tile rooms in the upper half. Later chances: Hera, Mire, Ganon's Tower (S041).
- Restart after a dungeon save: SY-091 says "that dungeon's entrance"; which of the palace's four entrances is used was not settled from code (which_entrance is WRAM, not traced through the load path), so the save step covers both cases instead of stating one.
- Coverage: a-cure-for-the-muteness (silent-man); poh-14-aginahs-cave (aginah-heart); despoiled-the-desert + eq-power-glove + chests-desert-palace (glove); poh-16-desert-west-entrance (west-heart); masonry-maneuver (flying-tiles); bested-lanmolas + boss-lanmolas (boss); worm-kebabs + pendant-of-power + hc-desert-palace + pend-pendant-of-power (pendant).
- Skeleton changes: reordered to play order (Glove and the west heart come before the flying-tile room, which is in the upper half). Added `05-desert-palace-pendant`: the boss step keeps the no-damage achievement (fires at the kill); Worm Kebabs and Pendant of Power both fire on the pendant pickup, so that step carries two achievements (one moment, can't be split further).
- Redux: nothing in this phase differs (MD-073 arrow cap starts at 30 as in vanilla). No variant.
- Nothing marked verify.
