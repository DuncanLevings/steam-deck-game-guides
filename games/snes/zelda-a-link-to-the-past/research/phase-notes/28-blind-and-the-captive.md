# Phase notes — 28-blind-and-the-captive

Research pass 2026-12-21, from the library and the zelda3 code.

- Phase 17 opens all seven chests and carries robbed-em-blind and chests-thieves-town (coordinator note; phase-notes/17). Not mapped here.
- Order: bomb the light floor and save first (`-boss-save`), because saving, dying or leaving drops the girl and she respawns in her cell (zelda3 tagalong.c, messaging.c, overworld.c; `SpritePrep_BlindMaiden`). Then `-cell` (fetch her up to the skeleton-knight corridor), `-trap`, `-boss`.
- Light floor: room 0x65 chest is bombs (DA-012); throw a bomb over the fence (S001 Floor 1, S002 ch. 9.2).
- Escort route up from the cells: S001 1L (upper-right skull switch opens the right-hand door back to 1E) and 2A. One source: `verify` on `-cell`.
- Refusal spots: zelda3 `kTagalong_IndoorInfos`, follower 6, message 0x124: room 0xDB at the bottom-centre exit (the entrance) and room 0xAB at local y 0x120, x 0x7C (the crystal switch room, lower-left part near its top). Stairs in room 0x64 drop her. The exact spot in 0xAB isn't seen: `verify` on `-trap`.
- Boss trigger: room 0xAC (above 1E) after the 0x65 floor is bombed, with her in the light (S001; tagalong.c).
- Blind: each damaging hit counts once, three per head, three heads, so 9 hits (sprite_main.c); RA guide (S041) agrees on 9. Somaria block bursts into four sparks (SY, handbook). RA condition (S040): only the Cane, then the maiden.
- Coverage: `-boss` cane-you-see-me-now + boss-blind; new `-no-damage` bested-blind; new `-crystal` crystal-in-the-statue + hc-thieves-town + crystal-thieves-town; `-trap` its-a-trap. `-cell` keeps its ID (phase 36 links it) with no coverage.
- Skeleton changes: `-boss-save` moved before `-cell`; added `-no-damage` and `-crystal`.
- Verify: `28-blind-and-the-captive-cell` (escort route up), `28-blind-and-the-captive-trap` (second spot).
