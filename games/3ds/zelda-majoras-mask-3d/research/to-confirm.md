# To confirm — The Legend of Zelda: Majora’s Mask 3D

Facts research couldn't settle, each flagged `verify` in its step. The owner may give this list to another agent to settle before playing. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

## Open

Grouped by step. Device checks come first; they're also the on-device check list in research/device-compat.md.

### 00-setup-gaming-mode-check
- **Question**: Does Azahar 2127.1.1 launch this game in Gaming Mode on the Deck? Two users report Azahar closing as a game starts, one only in Gaming Mode.
- **Tried**: device-compat.md (Azahar issue tracker, S203-S205).
- **Unchecked**: a Deck run. To be confirmed while playing

### 00-setup-mod-install, 00-setup-mod-check (Restoration only)
- **Question**: Does Project Restoration 1.5.9 run on stock Azahar 2127.x on the Deck? Users report crashes or lock-ups with no known cause.
- **Tried**: mods.md MOD-020 (project issues 262, 272, 277); no report of it working on 2127.x.
- **Unchecked**: a Deck run through the intro. Gate decision 2: if it crashes, play with the toggle off and keep the Azahar log. To be confirmed while playing

### 00-setup-screen-layout
- **Question**: Are the hearts and icons on the small lower screen readable at 366 x 274 in Large Screen layout, and do taps land while swapped?
- **Tried**: device-compat.md (sizes from Azahar's layout code).
- **Unchecked**: measurement on the Deck. To be confirmed while playing

### 00-setup-steam-layout
- **Question**: Do back-button bindings that send keyboard keys to Azahar (F9, F6, Ctrl+Q) work on the Deck?
- **Tried**: device-compat.md; the OoT3D pack's identical setup (also unverified).
- **Unchecked**: a Deck run. To be confirmed while playing

### 00-setup-app-switching
- **Question**: Does Azahar freeze and resume cleanly when the guide is brought up with R4 many times, and after the Deck sleeps?
- **Tried**: R4 switching checked on the Deck with Disgaea 5 Complete (2026-12-17); device-compat.md.
- **Unchecked**: the same test with Azahar. To be confirmed while playing

### 00-setup-speed-check
- **Question**: Does the game hold full speed at 3x resolution in Clock Town and Termina Field, and do the blur effects (mask transformations) render without freezing?
- **Tried**: device-compat.md; no measured Deck report for this game found.
- **Unchecked**: a Deck run. To be confirmed while playing

### 04-woodfall-temple-boss, 17-great-bay-temple-gyorg (Restoration only)
- **Question**: With Restoration on, which openings are safest against the redesigned Odolwa, and which attacks hurt the stunned Gyorg in each stage?
- **Tried**: mods.md (the patch's change list and source); the patch's readme and site (two lookups); no written strategy for the patched fights exists.
- **Unchecked**: a play-through with the patch. The vanilla plans are sourced. To be confirmed while playing

### handbook 06-transformation-masks (Restoration only): Zora barrier while swimming
- **Question**: With Restoration on, does A+R still raise Zora Link's electric barrier while swimming, now that the fast swim is on A?
- **Tried**: mods.md; the patch source captures (the fast-swim trigger moves from A+R to A, and R still forces fast swim); the game text.
- **Also tried (2026-12-24)**: the patch source on GitHub (`source/rst/link.cpp` lines 103-128 move fast swim to A and only check whether the barrier is up; `hooks/rst_zora_swim.hks` overwrites original code whose contents aren't visible), README, release notes, issues.
- **Unchecked**: what the overwritten original code did. Handbook 06 and 19 don't claim either way. To be confirmed while playing

### 35-scarecrow-heart-pieces-lottery-day-2, 36-bank-with-the-takkuri-lottery-final-day, 41-the-moon-lottery-day-1
- **Question**: Does the 3DS keep the N64 rule that each day's winning lottery numbers are drawn once per file, so numbers recorded in the notebook after a losing ticket win in a later cycle?
- **Tried**: N64 decomp (D01 `z_sram_NES.c`, `z_en_kujiya.c`: drawn at file creation only); S060 (the 3DS announces the numbers and records them in the notebook after a loss); coverage.md CV-041.
- **Unchecked**: the 3DS code itself (not decoded). The first ticket bought with recorded numbers confirms it. To be confirmed while playing

### 37-frog-choir-woodfall-one-cycle
- **Question**: Does the 3DS keep the N64 rule that returned frogs reset with the Song of Time, so all four must be returned in the cycle of the choir?
- **Tried**: N64 decomp (D01 `z_en_minifrog.c` frog flags; `z_sram_NES.c` persistent-flag list: not kept); missables.md MI-020; route-plan.md question 1.
- **Unchecked**: the 3DS code (not decoded). Cheap test: return the Laundry Pool frog, reset, check it's back at the pool. To be confirmed while playing

### data lead: Pirates' Fortress barrel (no coverage item)
- **Question**: A barrel in the Pirates' Fortress has the Stray Fairy drop index with the variant bit set (DATA-005). Does a Stray Fairy ever appear from it?
- **Tried**: DATA-005 drop-table reading; every temple total already matches 15 and Clock Town 1.
- **Unchecked**: the barrel actor's 3DS code. Curiosity only; nothing depends on it. To be confirmed while playing

<!-- One entry per open question:
### <step-id>
- **Question**: what exactly is uncertain
- **Tried**: sources, game files and mod files checked
- **Blocked**: pages that refused access (with relay request, if any)
-->

## Resolved

### 26-inverted-stone-tower-air-room, 26-inverted-stone-tower-upright-sweep (resolved 2026-12-24)
- Settled from the scene data (data.md DATA-010): the Elegy-platform fairy chest needs the upright underwater switch (same cycle); the upright water-room fairy is the chest the inverted sun face makes. Steps rewritten, verify removed.

### 40b-final-day-fishing-grand-swordfish, 43-after-the-credits-grand-swordfish (resolved 2026-12-24)
- Goron Mask or Fierce Deity's Mask reels it in, and Fierce Deity can be worn in the fishing holes: a first-hand catch account (touriantourist blog, Fierce Deity, says Goron also works) and Gamer Guides (Goron Mask, draw it out with a smaller fish) agree; Fandom lists both. No catch account supports "no mask". Verify removed; route order unchanged.

### 32-old-lady-and-three-day-games-save (resolved 2026-12-24)
- Symptom: after a game, B holds the Ocarina or a bottle instead of the sword (Nintendo Life on the 1.1 patch; player reports). Fix reported: get on and off Epona; the Song of Time doesn't fix it. The statue save made before each visit makes recovery certain either way. Step and handbook 14 updated.


<!-- Move entries here when settled: answer, source, date. -->
