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

### 26-inverted-stone-tower-air-room, 26-inverted-stone-tower-upright-sweep
- **Question**: What spawns Stray Fairy 10's chest (one guide: the underwater switch in the upright water room, pressed this cycle) and Stray Fairy 14's chest (guides name different switches)?
- **Tried**: two walkthroughs (S001, S002); the decoded scene data places the chests but not their triggers (three fairy chests share one room).
- **Unchecked**: the chests' switch flags against the switch actors (not decoded). Both steps have fallbacks. To be confirmed while playing

### handbook 06-transformation-masks (Restoration only): Zora barrier while swimming
- **Question**: With Restoration on, does A+R still raise Zora Link's electric barrier while swimming, now that the fast swim is on A?
- **Tried**: mods.md; the patch source captures (the fast-swim trigger moves from A+R to A, and R still forces fast swim); the game text.
- **Unchecked**: the barrier activation code (not in the captures). Handbook 06 and 19 don't claim either way. To be confirmed while playing

### 40b-final-day-fishing-grand-swordfish, 43-after-the-credits-grand-swordfish
- **Question**: What lets you land the Grand Swordfish in the Ocean fishing hole: no mask (S051), the Goron Mask (S052), or the Fierce Deity's Mask (search lead only)? Can the Fierce Deity's Mask be worn in the fishing holes at all?
- **Tried**: S051 and S052 fish tables; S060 journal text (says it needs superhuman strength, which fits a transformation); S059 search summaries.
- **Unchecked**: the fishing actors' code (MM3D-only actors 0x245-0x247, not decoded); a third written source. Plan: try the Goron Mask first. To be confirmed while playing

### 35-scarecrow-heart-pieces-lottery-day-2, 36-bank-with-the-takkuri-lottery-final-day, 41-the-moon-lottery-day-1
- **Question**: Does the 3DS keep the N64 rule that each day's winning lottery numbers are drawn once per file, so numbers recorded in the notebook after a losing ticket win in a later cycle?
- **Tried**: N64 decomp (D01 `z_sram_NES.c`, `z_en_kujiya.c`: drawn at file creation only); S060 (the 3DS announces the numbers and records them in the notebook after a loss); coverage.md CV-041.
- **Unchecked**: the 3DS code itself (not decoded). The first ticket bought with recorded numbers confirms it. To be confirmed while playing

### 32-old-lady-and-three-day-games-save (Honey & Darling sword bug, v1.0)
- **Question**: What exactly triggers the v1.0 glitch that leaves Link without a usable sword in Honey & Darling's shop, and does a soft reset to a statue save fully recover?
- **Tried**: mods.md MOD-006 (Nintendo's 1.1 notes via S108, S109); S300 search summaries (link it to hanging from a ledge during a game); Project Restoration issue 164 says the mod keeps it.
- **Unchecked**: zeldawiki.wiki glitch and version pages (blocked earlier, 403); the v1.0 code. Plan: statue save before the shop, normal play. To be confirmed while playing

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

<!-- Move entries here when settled: answer, source, date. -->
