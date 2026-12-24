# To confirm — The Legend of Zelda: Majora’s Mask 3D

Facts research couldn't settle, each flagged `verify` in its step. The owner may give this list to another agent to settle before playing. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

## Open

Stage 2 entries carry a topic heading until Stage 4 gives them a step id.

### fishing: Grand Swordfish (fish-grand-swordfish)
- **Question**: What lets you land the Grand Swordfish in the Ocean fishing hole: no mask (S051), the Goron Mask (S052), or the Fierce Deity's Mask (search lead only)? Can the Fierce Deity's Mask be worn in the fishing holes at all?
- **Tried**: S051 and S052 fish tables; S060 journal text (says it needs superhuman strength, which fits a transformation); S059 search summaries.
- **Unchecked**: the fishing actors' code (MM3D-only actors 0x245-0x247, not decoded); a third written source. Plan: try the Goron Mask first. To be confirmed while playing

### minigame: lottery numbers repeat across cycles (nb-lottery)
- **Question**: Does the 3DS keep the N64 rule that each day's winning lottery numbers are drawn once per file, so numbers recorded in the notebook after a losing ticket win in a later cycle?
- **Tried**: N64 decomp (D01 `z_sram_NES.c`, `z_en_kujiya.c`: drawn at file creation only); S060 (the 3DS announces the numbers and records them in the notebook after a loss); coverage.md CV-041.
- **Unchecked**: the 3DS code itself (not decoded). The first ticket bought with recorded numbers confirms it. To be confirmed while playing

### version: Honey & Darling sword bug on v1.0 (bottle and minigame steps in East Clock Town)
- **Question**: What exactly triggers the v1.0 glitch that leaves Link without a usable sword in Honey & Darling's shop, and does a soft reset to a statue save fully recover?
- **Tried**: mods.md MOD-006 (Nintendo's 1.1 notes via S108, S109); S300 search summaries (link it to hanging from a ledge during a game); Project Restoration issue 164 says the mod keeps it.
- **Unchecked**: zeldawiki.wiki glitch and version pages (blocked earlier, 403); the v1.0 code. Plan: statue save before the shop, normal play. To be confirmed while playing

### route: frog choir needs all frogs in one cycle (37-frog-choir-woodfall)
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
