# Final pass on to-confirm items (2026-12-26)

## Picolyte colours (hb:12 Beedle) — settled
- Drinking sets `gSave.stats.picolyteType = bottleContent` (the item id) and `picolyteTimer = 900` frames (decomp `src/playerItem/playerItemBottle.c:161-168`). Item ids: Red 0x29, Orange 0x2A, Yellow 0x2B, Green 0x2C, Blue 0x2D, White 0x2E (`include/item.h`, enum from line 33, one comment line).
- `CreateRandomItemDrop` (`src/itemUtils.c:457-465`) adds `gEnemyDroptables[picolyteType + 6]` (USA) to the drop odds for enemy, object and area drops.
- The table runs on in ROM past the declared 18 entries; `gEnemyDroptables` starts at USA ROM 0x137C (32 bytes per entry). Entries 47-52 read from the owner's ROM:
  - 47 Red: hearts +250
  - 48 Orange: fairies +250
  - 49 Yellow: 20-Rupee (red Rupee) +500, and 1- and 5-Rupee drops set to -999 (blocked)
  - 50 Green: Mysterious Shells +250
  - 51 Blue: bombs +125, arrows +125 (only if you have the Bomb Bag / Bow: `CreateItemDrop`)
  - 52 White: Kinstone pieces, red +20, blue +40, green +190
- USA price is 200 for every colour (`src/itemMetaData.c` non-EU block lines 178-183; the EU block differs).
- Timer: 900 ticks, decremented once per frame in `src/interrupts.c:303-310`, so 15 seconds at 60 fps.

## Lake Hylia f8 / f10 — settled
- Heart pieces in `data/map/entity_headers.s:17690-17694`: f8 at (0x210,0xEC) = (528,236), f9 at (232,40), f10 at (0x1A8,0x314) = (424,788).
- New tool `source-notes/tools/room_ascii.mjs` decompresses the room's bottom map (ROM 3383872) and tile types (ROM 3382000), maps types to act tiles and collision with the decomp's tables, and prints a 48x60 grid. Run: `node room_ascii.mjs 3383872 3382000 48 60 528,236,f8 424,788,f10 672,888,cabin`.
- f8 sits on a 2x2 land patch (tiles 32-33, rows 14-15) in the open deep water of the north lake, with two more 2x2 stepping platforms at tiles 28-29/14-15 and 35-36/11-12: the Roc's Cape hop island.
- f10 sits in a gap in the south shore cliff (tile 26, row 49), right above deep water and up and to the west of Hagen's cabin door (672,888 = tile 42,55, `src/data/transitions.c:63`): the Flippers ledge piece.
- So the current mapping is right: f10 in phase 13, f8 in phase 20.

## Reborn shield trade — settled against the shipped ROM
- The shipped Reborn ROM has a USA header (BZME), not Europe, and keeps the same layout at this script.
- Gate: `script_BigGoron3` (`data/scripts/veilFalls/script_BigGoron3.inc`) checks a flag right after CameraTargetEntity. Byte pattern `8704 1408 XXXX 0408 2c00 5b08 011d` at ROM 0x9366 in all three ROMs: USA and DE read flag 0x55 (GAMECLEAR), Reborn reads 0x14 (EZERO_1ST, set when you first meet Ezlo, `include/flags.h:96`).
- Timer: `InitBiggoronTimer` (`src/gameUtils.c:899`). USA 0x5350C: `ldr r0; ldr r1; add; ldr r1,=0x8CA0 (36000); str; bx lr`. Reborn 0x536EC: same with `movs r1,#10` (0x210A). Shipped patch matches the source diff.
- `BiggoronTimerHandler` (`src/gameUtils.c:894`) counts down one tick per frame only while you're out of AREA_VEIL_FALLS_TOP, which is a single room (`include/roomid.h:117`). So leaving the summit screen and coming back is enough; vanilla is 36000 frames = 10 minutes away.
- Tool used: scratch scripts (no repo change); the offsets above are enough to repeat it.

## R4 / RetroArch — still open
- Searched every pack's device-compat.md and to-confirm.md: the Fire Emblem GBA packs record R4 confirmed on the Deck with Disgaea 5 Complete only, "not yet with RetroArch". No pack has an owner check with RetroArch.
- `deck/README.md` and `docs/research/steam-deck-delivery.md` list sleep and wake and emulator trials as pending hardware tests.
- Nothing left to try without the Deck.
