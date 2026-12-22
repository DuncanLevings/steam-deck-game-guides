# Phase notes — 23-ice-palace

Research pass 2026-12-21, from the library.

- Route: S002 ch.10.3 is the spine (keys before the big key, then the Blue Mail); S001 Ice Lake (rooms by basement and visit) cross-checks each room. Both agree on every room used; S001 enters the fourth basement through the crumbling-floor room, S002 through the left-hand stairs — S002's order written.
- Chests: 7 real chests (`decoded/chests.json`): 0x2E Compass, 0xAE key, 0x3F Map, 0x1F Big Key, 0x5F key, 0x7E bombs, 0x9E Blue Mail (0x7E's key entry is unused). Keys: 6 small (DA-040: Bari 0x0E and 0x3E, pots 0x9F and 0x3F, chests 0xAE and 0x5F) and the Big Key 0x1F.
- Cane shortcut to the boss (S002 note, SNES only): pot over the floor switch in room 0xBE. Taken, since the Cane is owned from phase 20. All 7 chests are opened before it.
- Boss: Kholdstare shell 64 HP, Fire Rod 8 per hit = 8 shots; each of the three eyes 64 HP, Fire Rod 16 = 4 shots; sword, hammer and lamp also hurt the eyes, Bombos hurts the shell (`decoded/sprites.json` 0xA2/0xA3, DA-005). S002 gives the same 8 + 4 counts. Magic: half magic 8 a shot (DA-015), 20 shots = 160 > 128, so at least one potion. Contact 24 eighths in the Blue Mail = 3 hearts.
- Challenge rules from S040: Fire Rod only, then rescue the maiden; no damage, no Cape or Byrna.
- Redux: rooms 0x9E (big chest) and 0xBE (plate room) redesigned (MD-050, MD-072, MD-074; Redux ReadMe: GBA layout, three movable blocks, a pull lever reopens the door). 0xBE's switch-under-pot becomes a heart, so the Cane shortcut is gone. Exact layout not decoded: variants written from the patch notes plus the original long route (S002), flagged `verify` with `verifyWhen="mod:redux"` on `23-ice-palace-blue-mail` and `23-ice-palace-boss-save`. Tunic order (MD-024): first tunic is blue either way. Shell fades gradually (MD-026), noted in the boss prep.
- Coverage: deiced-the-palace + eq-blue-mail + chests-ice-palace (blue-mail); kholdstare-into-the-flames + bested-kholdstare + boss-kholdstare (boss); crystal-in-the-ice + hc-ice-palace + crystal-ice-palace (crystal).
- Skeleton changes: `23-ice-palace-keys` split into `-keys`, `-lower-keys` and `-big-key` (three stretches of play); added `23-ice-palace-crystal` so the crystal achievement sits on the step it fires on. The boss step still carries two achievements (challenge and no-damage fire at the same moment of one fight).
- Unsettled wording: "when the scene ends, make your way out to the front door" (whether the crystal scene puts Link outside isn't in the library).
- Verify: the two Redux-only flags above.
