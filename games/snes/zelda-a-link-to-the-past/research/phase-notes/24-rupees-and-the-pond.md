# Phase notes — 24-rupees-and-the-pond

Research pass 2026-12-21, from the library.

- Archery: 20 a round, 5 shots, prizes 4/8/16/32/64 = 124 (RT-013, S001 Village of Outcasts); location one screen south of the village (entrance table: "Arrow game", screen 0x69; S041). Perfect = 5 of 5 (S040).
- Lost Woods chest game: 100 a play; 300 six in 16, else 20 or 1 (RT-014, ROM). Location: entrance table screen 0x00 (Lost Woods); "log near the north-east exit" from S041 only. S001 confirms the game, not the spot.
- Plains of Ruin cave (coordinator request; RT-002): S002 ch.7 places it one screen east of the Dark World swamp, cracked wall in the north-east corner, a man gives 300, a bombed north wall holds four 20-rupee chests. Entrance table: "Swamp thief cave hideout", screen 0x74 (the screen south of the Bomb Shop, 0x6C), room 0x11E. Written as `24-rupees-and-the-pond-ruin-cave` (collect / recommended). One walkthrough source plus data for the location; the "once only" gift is from S002's wording.
- Farm: rupee pull, 4 kills with no hit then pull = 4 red = 80 (SY-072, RT-011); westmost Pyramid statue (S097 via SY-072; phase 11 uses it). Repeat after re-entry is a forum claim + code inference: `verify` on the farm step.
- Pond: costs and steps DA-016 / SY-080 / SY-081; 999 wallet cap RT-004; refund-overflow bug SY-082 / rates §5 (avoid). Redux caps MD-020 / MD-073 (bombs 20–60, arrows 30–99), refund fixed (SY-100).
- Coverage: links-longbow-training-master (archery), lost-woods-winner (lost-woods-game), ready-to-blow + up-bombs-max (bombs), full-quiver + up-arrows-max (arrows).
- Skeleton changes: added `24-rupees-and-the-pond-ruin-cave`. Farm done-condition: wallet at 999 (one farm step; the arrows step sends the player back to the loop if short and keeps 100 for the Super Bomb).
- Verify: farm statue repeat (all setups); bombs achievement threshold under Redux (`verifyWhen="mod:redux"`).
