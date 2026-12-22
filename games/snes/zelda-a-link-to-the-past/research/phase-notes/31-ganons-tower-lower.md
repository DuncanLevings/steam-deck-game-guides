# Phase notes: 31-ganons-tower-lower

Research pass 2026-12-21, from the library.

- **Route.** Both walkthroughs (S001 StrategyWiki Ganon's Tower, S002 Zelda Dungeon ch. 13) plus the RA guide's 26-chest list (S041, Boarglary). Neither walkthrough opens every chest: S001 calls the right-hand (compass) branch optional and S002 skips the map. The full route was put together from all three: right-hand branch to the compass, Magic Mirror back to the entrance hall (S041: the Mirror inside the tower doesn't void the swordless run), then the left-hand branch to the map, the warp maze and the cracked floor.
- **Chests (decoded/chests.json, DA-012).** 26 real chests. Lower floors before the hole: 0x8C right stairs 2 (arrows, bombs), 0x8D tile room key, 0x9D 4 (compass, 1 rupee, 20, arrows), 0x7B 4 (bombs, arrows, 20, 20), 0x8B map, 0x7D key, 0x7C 4 (arrows x2, bombs x2), 0x8C dark-room chest (arrows) = 19. The rest are in phase 32. The spike-pit chest 0x5B is unused.
- **Keys (DA-040, keys.json).** 8 small keys: torch 0x8C, pots 0x8B and 0x9B, chests 0x8D, 0x7D, 0x3D, mini-helmasaur drop 0x3D, pot 0x7B (on the skipped branch after the compass room, so not collected). Doors on this route: 0x8D→east, map door, 1S door, firesnake south door (lower), plus the third-floor door and two sixth-floor doors. Collected keys cover them as long as the torch room's right door isn't opened (S001 says it's pointless). The top-floor door isn't counted as a small-key door; if play shows it is, the 0x7B pot key is the fallback.
- **Swordless check (the Stage 4 open item, DA-048): settled yes.** From the US vulnerability table (sprites.json) and zelda3 code:
  - Armos Knights: silver arrow 100 vs 48 HP, one each (both walkthroughs agree).
  - Lanmolas: silver arrow 100 vs 16 HP; Fire Rod 8.
  - Moldorm: arrows deflected (deflect flag); the tail is checked only through `Sprite_CheckDamageFromLink` (zelda3 `Moldorm_HandleTail`), which Hammer swings use; Hammer = class 3 = 4 damage vs 12 HP, three tail hits.
  - Agahnim 2: his ball (sprite 0x7B) reverses on any player-melee hit when `button_b_frames` < 9 (sprite.c 2639ff). With no sword it stays 0, and the Hammer path (`link_item_in_hand` 2) passes; seeker balls split into six when hit. Matches the RA achievement's own premise and S041.
  - Shutter-room enemies (Stalfos, Zazaks, Wizzrobes, Gibdos, mini Helmasaurs, mimics, Eyegores): Hammer, arrows or Fire Rod kill each; red mimics/Eyegores need arrows. Mini Helmasaurs tink a frontal melee hit (sprite.c, type 0x13).
  - **Medallions don't work swordless**: `LinkItem_Ether/Bombos/Quake` refuse when the sword value is 0 or 0xFF (player.c 2652ff). S001/S002's Ether advice for the fifth floor and S002's Bombos tip can't be used; written around in phase 32.
- **Retry point.** A Light World save reloads with the mountain start offered; a Dark World save reloads on the Pyramid (zelda3 misc.c 565–577). So the pre-tower save is on the Light World summit beside the Turtle Rock warp tile.
- **Fairy revival.** S041 says to keep fairies "not for revival use"; written as a precaution (release fairies by hand), not as a confirmed rule.
- **Coverage.** ferdinand-magellink + mapcompass-all on `31-ganons-tower-lower-chests` (the map is the later of the two, and the last dungeon map/compass on the route). Moved here from phase 32's chest step: it fires at the map pickup.
- **Skeleton changes.** New steps: `-compass`, `-warp-maze`, `-invisible-floor`. `-minibosses` is the Armos Knights only; Lanmolas moved to phase 32 (they're on the fourth floor). No cannonball-soldier variant: room 0xB0 is in Agahnim's castle tower, not here (keys.json), so MD-027's label is wrong.
- **Conflicts.** Island-room switch: S001 says use a bomb, S002 a Somaria block; both written. Torch key: S002 says it isn't needed; it's taken anyway for the key count.
- **Verify.** `31-ganons-tower-lower-warp-maze`: the warp order follows S001; S002 gives a different order from a different start.
