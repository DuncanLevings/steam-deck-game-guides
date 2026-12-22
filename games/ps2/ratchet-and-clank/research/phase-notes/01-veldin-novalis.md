# Phase notes: 01-veldin-novalis

Research pass 2026-12-21. Evidence from the library unless stated.

## Evidence used
- Veldin route: S002 L986-1004, S003 L185-216, S004 L142-149 (stages.md B1).
- Novalis waterworks, plumber 500, sewer pipe: S002 L1007-1040, S003 L218-262, S004 L167-177. GB-NOV-1 wall jump [1,2,3,7]; GB-NOV-2 crank door, swim, bomb wall [1,2,3,7]. Pyrocitor 2,500: data.md T1.
- Chairman, Kerwan infobot, courier ship: S002 L1056-1075, S004 L159-165.
- RA: Did We Just Become Best Friends (R-A01 L11-15), Look Plumber's Crack (L26-31, "an infobot on Novalis"), Shippity Sho-Da (L40-44), Abridged Novalis (L53-56).
- Weapons DB links: db:weapons/item-10 (Bomb Glove), item-16 (Pyrocitor).

## Abridged Novalis (not settled)
- Library: no guide describes a way round the bridge; R-A01 comments (L2350-2537) say nothing on it.
- Decomp: `l01_novalis/elevator_and_birdbot.c` `bomber_jet_update` starts the bridge-bombing cutscene when the hero enters a trigger cuboid (`is_point_in_cuboid(&g_hero.motion.pos, d->flag170)`), so the cutscene is position-triggered; the cuboid's location was not decoded (needs the level's cuboid table).
- Web (6 searches used): one search-engine snippet of a Speed Demos Archive forum post ("small skip: Novalis") describes jumping the river to a rock near a raised round platform. The SDA post and speedrun.com "Bridge Skip" thread both refused automated access (Anubis bot check / 403) and RetroAchievements achievement pages return 403. Not worked around. Relay candidate: ask for the RA achievement 'Abridged Novalis' comments or a video description.
- Step written as best attempt with `verify`; Challenge Mode replays Novalis (difficulty.md C-CM-1) so it is not lost for good.
- Next useful follow-up: decode Novalis cuboids from the level-01 gameplay file to see where the bomber trigger box sits relative to the river; or a relay request for the RA comments.

## Decisions
- RA Tobruk Crater (3 bolts) not mapped here: GB-NOV-3 needs the Hydro-Pack (phase 10).
- Take Aim and GB-NOV-3 left to phase 10 (stub plan).
- Pyrocitor bought now (needed for Kerwan's Flippy challenge and Aridia's sharks).
