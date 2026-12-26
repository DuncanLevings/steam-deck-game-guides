# To confirm — The Legend of Zelda: The Minish Cap

Facts research couldn't settle, each flagged `verify` in its step. The owner may give this list to another agent to settle before playing. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

## Open

### 00-setup-app-switching
- **Question**: does R4 switching work with RetroArch running the mGBA core (Gaming Mode pause, Desktop Mode behaviour), and does the game survive sleep and wake?
- **Tried**: guide-authoring.md Deck check (done with Disgaea 5 Complete, 2026-12-17); device-compat.md; final pass 2026-12-26: every pack's device-compat.md and to-confirm.md (the Fire Emblem GBA packs record R4 confirmed with Disgaea 5 only, "not yet with RetroArch"; no pack has an owner check with RetroArch), `deck/README.md` and `docs/research/steam-deck-delivery.md` (sleep, wake and emulator trials listed as pending hardware tests). See phase-notes/final-pass.md.
- **Untried**: none — needs the owner's Deck run.
- **Blocked**: needs the hardware; owner check while playing. To be confirmed while playing.

<!-- One entry per open question:
### <step-id>
- **Question**: what exactly is uncertain
- **Tried**: sources, game files and mod files checked
- **Untried**: avenues still worth trying ("none" is required for anything left open when the guide is marked complete)
- **Blocked**: pages that refused access (with relay request, if any)
-->

## Resolved

### 22-four-sword-and-last-fusions-reborn-shield: early shield trade in the shipped Reborn patch (2026-12-26)
- **Answer**: confirmed in the shipped ROM. Biggoron's shield check tests the "met Ezlo" flag instead of the game-clear flag, so he takes the Small Shield as soon as he's awake, before the credits. His wait is 10 frames, counted only while you're away from the Veil Falls summit (a single-room area), so walking off the summit screen and back is enough.
- **Source**: Reborn ROM (USA header BZME) at 0x9366: `script_BigGoron3` flag arg 0x14 (EZERO_1ST) where the clean USA and DE ROMs read 0x55 (GAMECLEAR); `InitBiggoronTimer` at Reborn 0x536EC uses `movs r1,#10` where USA 0x5350C loads 36000. Decomp `src/gameUtils.c:894-901`, `include/roomid.h:117`. Details in phase-notes/final-pass.md.

### hb:12-rupees-shops-and-minigames#beedle-s-picolyte: what each colour boosts (2026-12-26)
- **Answer**: red hearts; orange fairies; yellow red (20) Rupees, and it blocks green and blue Rupee drops; green Mysterious Shells; blue bombs and arrows (each only once you own the Bomb Bag or Bow); white Kinstone pieces (mostly green). 200 Rupees each on the USA version; 900 frames (15 s).
- **Source**: decomp `src/playerItem/playerItemBottle.c:161-168` (picolyteType = item id 0x29-0x2E), `src/itemUtils.c:457-465` (adds `gEnemyDroptables[type + 6]`); entries 47-52 read from the USA ROM at 0x137C + 32 × index. Details in phase-notes/final-pass.md.

### 13-lake-and-waterway-heart-pieces-cabin-ledge: Lake Hylia f8 / f10 ids (2026-12-26)
- **Answer**: the current mapping is right. f8 (528,236) is on a 2x2 island in the open deep water of the north lake with two more 2x2 stepping platforms beside it (the Roc's Cape piece, phase 20). f10 (424,788) is in a gap in the south shore cliff above deep water, north-west of Hagen's cabin door (672,888) (the Flippers piece, phase 13).
- **Source**: room collision grid from the ROM's room map and tile types (`source-notes/tools/room_ascii.mjs`, map 3383872, types 3382000, 48x60 tiles); positions from decomp `data/map/entity_headers.s:17690-17694`, cabin door `src/data/transitions.c:63`.

### 27-carlov-medal-and-music-house-carlov-medal: glitched figurine blocking the Carlov Medal (2026-12-25)
- **Answer**: real, and avoidable. Once every available figurine is owned the shown chance is 0, but the hidden floor still applies at the draw; a winning roll finds no unowned figurine and marks a random one (1–128) as owned without raising the count, so the count stays one short of 136 and the Medal never comes. Nothing is saved until the player saves, so a soft reset without saving undoes it. The step says never to draw when Carlov has nothing new, and to soft reset without saving if it happens.
- **Source**: decomp `src/object/figurineDevice.c` and `figurineMenu.c` (phase-notes/27).

### Herb's Music House requirement (2026-12-25)
- **Answer**: the house opens when figurines 1–130 are all owned, before or after the credits. Written sources saying 136 after the credits are wrong.
- **Source**: decomp `src/npc/sittingPerson.c` (counts bits 1–0x82, opens above 0x81). Phase 27 and handbook 11 updated.

### Red-Rupee dig spot by Link's house (2026-12-25)
- **Answer**: dropped, not settled. No step uses it and it isn't a checklist item, so nothing in the guide depends on it (rates.md RT-011, reconcile.md R10b keep the research record).
- **Source**: grep of every phase and handbook topic, 2026-12-25.
