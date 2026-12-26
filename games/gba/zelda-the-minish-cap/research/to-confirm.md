# To confirm — The Legend of Zelda: The Minish Cap

Facts research couldn't settle, each flagged `verify` in its step. The owner may give this list to another agent to settle before playing. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

## Open

### 00-setup-app-switching
- **Question**: does R4 switching work with RetroArch running the mGBA core (Gaming Mode pause, Desktop Mode behaviour), and does the game survive sleep and wake?
- **Tried**: guide-authoring.md Deck check (done with Disgaea 5 Complete, 2026-12-17); device-compat.md
- **Untried**: a run on the Deck with RetroArch and this ROM
- **Blocked**: needs the hardware; owner check while playing. To be confirmed while playing.

### 22-four-sword-and-last-fusions-reborn-shield
- **Question**: in the shipped Reborn patch, does Biggoron accept the Small Shield as soon as he is awake (before the credits), and is the chewing wait effectively instant?
- **Tried**: reborn.diff (BigGoron gate changed to EZERO_1ST, timer 10 frames); Reborn readme and mods.md notes
- **Untried**: diffing the shipped BPS output against the source build; playing the patch
- **Blocked**: no patched-ROM run in this environment. The step carries `verifyWhen="mod:reborn"` and an after-credits fallback. To be confirmed while playing.

### hb:12-rupees-shops-and-minigames#beedle-s-picolyte
- **Question**: what do the blue, yellow and orange Picolytes boost? The handbook gives one source's list (red hearts, orange fairies, yellow Rupees, green shells, blue other items, white Kinstones).
- **Tried**: systems.md SY-100 (one wiki); decoded drop tables (`decoded/droptables.json`; the Picolyte offset into the enemy table did not line up cleanly with the item ids within budget)
- **Untried**: tracing `picolyteType` to its table index in `src/itemUtils.c`; a second written source
- **Blocked**: none. Low stakes: the route uses only White Picolyte. To be confirmed while playing.

### 13-lake-and-waterway-heart-pieces-cabin-ledge (coverage id only)
- **Question**: is Lake Hylia save flag 10 the Flippers piece west of Hagen's cabin and flag 8 the Roc's Cape island piece? Only the checklist ids depend on it (`poh-lake-hylia-main-f10` in phase 13, `poh-lake-hylia-main-f8` in phase 20); the steps' directions don't.
- **Tried**: decoded positions against the room's transition coordinates (cabin door 672,888; f10 at 424,788; f8 at 528,236); three written sources' descriptions
- **Untried**: the room's collision and elevation data for the f8 platform; play test
- **Blocked**: none. To be confirmed while playing.

<!-- One entry per open question:
### <step-id>
- **Question**: what exactly is uncertain
- **Tried**: sources, game files and mod files checked
- **Untried**: avenues still worth trying ("none" is required for anything left open when the guide is marked complete)
- **Blocked**: pages that refused access (with relay request, if any)
-->

## Resolved

### 27-carlov-medal-and-music-house-carlov-medal: glitched figurine blocking the Carlov Medal (2026-12-25)
- **Answer**: real, and avoidable. Once every available figurine is owned the shown chance is 0, but the hidden floor still applies at the draw; a winning roll finds no unowned figurine and marks a random one (1–128) as owned without raising the count, so the count stays one short of 136 and the Medal never comes. Nothing is saved until the player saves, so a soft reset without saving undoes it. The step says never to draw when Carlov has nothing new, and to soft reset without saving if it happens.
- **Source**: decomp `src/object/figurineDevice.c` and `figurineMenu.c` (phase-notes/27).

### Herb's Music House requirement (2026-12-25)
- **Answer**: the house opens when figurines 1–130 are all owned, before or after the credits. Written sources saying 136 after the credits are wrong.
- **Source**: decomp `src/npc/sittingPerson.c` (counts bits 1–0x82, opens above 0x81). Phase 27 and handbook 11 updated.

### Red-Rupee dig spot by Link's house (2026-12-25)
- **Answer**: dropped, not settled. No step uses it and it isn't a checklist item, so nothing in the guide depends on it (rates.md RT-011, reconcile.md R10b keep the research record).
- **Source**: grep of every phase and handbook topic, 2026-12-25.
