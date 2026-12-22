# Phase notes — 08-tower-of-hera

Research pass 2026-12-21, from the library.

- Route and rooms: S001 (Death Mountain > Tower of Hera floors 1 to 6) and S002 ch. 4.2 agree on the order: 2F crystal switch, 1F caged key, 2F map, NW locked door, 1F flying tiles, torch room big key, 3F star tiles, 4F compass, 5F star tile hole to the pearl platform, 5F pots, 6F boss. stages.md ST-054 to ST-058.
- Chests (data, DA-012, decoded/chests.json): map 0x77, big key 0x87, compass and big chest (Moon Pearl) both in 0x27. Four chests; the pearl is opened last, so `heras-treasure` fires on the pearl step.
- Keys (DA-040, decoded/keys.json): one small key, a standing key in 0x87 (the caged key); big key chest 0x87. S002's "locked door" on floor 3 can only be a big-lock door (one small key, used on the 2F north-west door), so the step says the Big Key opens any big-lock door from floor 3 up, without placing it exactly.
- Caged key: S001 frees it with the crystal switch (worm released), S002 also allows the Boomerang over the blocks. Both written.
- Mirror back to the entrance from the big key room: S001; SY-037 (mirror in a dungeon returns to the entrance).
- Fairy pool via the northernmost north-west hole on 5F, warp tile back: S001, S002 agree. Heart pots inside orange blocks on 5F east: S002 (S001: pots full of hearts).
- Moldorm: 12 HP, Fighter's Sword 2 per slash, dash = slash class: 6 hits (DA-005, DA-041, SY-003; S001 six, S002 five then one more, C-07). Speeds up after 5 (S002). Falling off drops Link to 5F and resets him (S001, S002). Charged sword held out blocks his head (S001, S041); Boots dash through him (S001, S002, S041); south wall stops knock-off (S002). Timer starts on entering the arena (S041, single source).
- Achievement rules: S040 (Gone in 20 Seconds: Fighter's Sword, no Hammer; Bested Moldorm: not harmed). S041 advises against combining them, but the boss dies once per file (MI-014), so both are taken in one fight with R3 as the retry.
- Respawn after Save and Quit in a dungeon: its entrance (SY-091).
- Redux: no Hera room changes (MD-074). Pendant names: the Redux script's third-pendant message reads "Pendant Of Power" (cap/redux/code/text/scripts/Redux_Script_Finished.txt line 91; vanilla Message_005B reads Wisdom, usdasm text.asm 2632). The message is chosen by how many pendants you hold, and Hera is the third here, so the variant names Power. MD-040 (pendant 3 drop position fix) has no step effect.
- Coverage: heras-treasure + eq-moon-pearl + chests-tower-of-hera (moon-pearl); gone-in-20-seconds + boss-moldorm (boss); bested-moldorm (no-damage); pendant-of-wisdom + hc-tower-of-hera + pend-pendant-of-wisdom (pendant).
- Skeleton changes: the stub's boss step held four achievements' worth of items; split into `08-tower-of-hera-boss`, new `08-tower-of-hera-no-damage` (bested-moldorm) and new `08-tower-of-hera-pendant` (pendant-of-wisdom, hc, pendant), one achievement per step. The coverage map in skeleton-coverage.md needs these three rows updated.
- Masonry Maneuver: Hera's 1F flying-tile room is noted as a second chance inside the lower-floors step (mapping stays with 05-desert-palace).
- Verify: `08-tower-of-hera-boss`: whether a fall off the arena counts as harm and whether the no-damage check forgets a hit after leaving the room (only used as an optional shortcut; R3 is the main retry). Tried: S040, S041; unchecked: the RA achievement logic itself.
