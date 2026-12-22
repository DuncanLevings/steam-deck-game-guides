# Phase notes — 11-dark-world-arrival

Research pass 2026-12-21, from the library.

- Pyramid heart: S002 ch.6 > 6.1, S003 Heart Pieces #13 (stairs down, right-hand stairs, drop a small ledge, right and up), S001 Pyramid of Power; stages.md ST-069. Redux: Pyramid bush items rearranged, nothing permanent (MD-076), given as a variant.
- Statue rupees: S041 (leftmost statue at the Pyramid's foot); pull-counter rule from code (SY-072, RT-011: 0 kills nothing, 1–3 green, 4+ unhurt red 80, 4+ hurt blue 20). Step tells the player to kill at least one enemy first, since a pull with no kills gives nothing.
- Quake: S002 6.1 route from the Pyramid (right 1, up 2, right 1 to the dark potion-shop screen, lift the rock, right 1, up 1); S001 throws the sign, S002 the skull rock beside it; both written as options. Catfish spits the medallion out: zelda3 `Catfish_RegurgitateMedallion`.
- Kiki: route to the grounds from S002 (right, down, right, up from the screen east of the Pyramid); maze directions from S001 (top: down, left, down, right, up, right). Prices 10 then 100 (DA-018, both walkthroughs). Settled from zelda3 code:
  - `LinkItem_Mirror`: with Kiki following, pressing Y shows message 289 and returns without warping, so the attempt is harmless and Kiki stays (fits S041 "try to draw Kiki into the Light World").
  - `Follower_BasicMover`: if Link is hurt while Kiki follows, Kiki flees and the follower is cleared; `Kiki_Flee` clears the tagalong event bits, so the 10-rupee offer repeats. That he can be found again in the maze is inferred from his lying-in-wait sprite (only removed once the door's screen flag is set); not marked verify since it's only a fallback.
  - `Kiki_LyingInwait` / `SpritePrep_Kiki`: once the door flag (screen event 0x20) is set he never appears again, so `monkey-magic` is missable after the door opens (MI-007).
- Save point: saving in the Dark World outdoors restarts on the Pyramid (zelda3 misc.c `Module05_LoadFile`, EN-040); saving inside a dungeon restarts at its entrance, so the save is made inside the palace door.
- Coverage: poh-24-pyramid-ledge (pyramid-heart), stone-hard-cash (statue-rupees), fault-line + item-quake-medallion (quake), monkey-magic (monkey).
- Skeleton changes: none (same five step ids).
- Verify: none.
