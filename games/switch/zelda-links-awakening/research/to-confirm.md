# To confirm — The Legend of Zelda: Link’s Awakening (Switch, 2019)

Facts research couldn't settle, each flagged `verify` in its step. The owner may give this list to another agent to settle before playing. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

## Open

<!-- One entry per open question:
### <step-id>
- **Question**: what exactly is uncertain
- **Tried**: sources, game files and mod files checked
- **Blocked**: pages that refused access (with relay request, if any)
-->

### coverage: Chamber Stone shop price
- **Question**: Is each of the seven shop Chamber Stones 1,280 rupees? (rates.md RT-001 rests on it: 8,960 of 10,640.)
- **Tried**: S003 Chamber Stone page (1,280); S001, S002 give no price; D02 ShopItem holds only a message label.
- **Blocked**: none. To be confirmed while playing (first stone after the Color Dungeon). Asked in relay R01 (2026-12-22).

### coverage: Fishing 150+ Chamber Stone threshold
- **Question**: The second fishing Chamber Stone: D01 names it fishing-150; S003 says a big Ol' Baron "at least 60 units". Which size triggers it?
- **Tried**: D01 fishing.py, D02 FishingFish (Ol' Baron 130 to 170), S003 Fishing and Chamber Stone pages.
- **Blocked**: none. To be confirmed while playing. Asked in relay R01 (2026-12-22).

### coverage: Figure stand locations
- **Question**: Which house holds the stand for each figure after CiaoCiao (Madam MeowMeow's table)?
- **Tried**: S001 Tail Cave chapter and items page, S002 walkthrough, S003 (Figurine page is a disambiguation), D02 CranePrize (flags only).
- **Blocked**: no figure page captured. To be confirmed while playing. Asked in relay R01 (2026-12-22).

### systems: Secret Medicine price
- **Question**: Tracy's price in the remake: S002 42; S001 68 for later purchases; S003 lists 7, 28, 42 across versions.
- **Tried**: S001 Key Cavern chapter, S002 Key Cavern approach, S003 Secret Medicine page.
- **Blocked**: none. To be confirmed while playing. Asked in relay R01 (2026-12-22).

### systems: Hero Mode and other healing
- **Question**: In Hero Mode, do apples, the shop heart pack, the Trendy heart prize, fairy fountains and Boomerang fairies still work, and does collecting a Heart Container refill hearts?
- **Tried**: S003 Hero Mode page (double damage, no hearts, no mini-boss fairies only); D02 ItemDrop has no mode field.
- **Blocked**: none. To be confirmed while playing. Asked in relay R01 (2026-12-22).

### systems: Saving, game over and the death count
- **Question**: How does manual saving work, what does the game-over screen offer, and is a death counted (for the zero-death ending) if the player soft-resets before saving?
- **Tried**: all captures; D02 Items shows autosave on most pickups.
- **Blocked**: none. To be confirmed in 00-setup on the chosen runtime. Asked in relay R01 (2026-12-22).

### coverage: Rapids Race prize stacking
- **Question**: Does one sub-30-second race give all three prizes, or only the fastest tier?
- **Tried**: S001, S002, S003; D01 rapids.py patches stacking in, implying vanilla does not stack.
- **Blocked**: none. Route races slowest tier first. To be confirmed while playing. Asked in relay R01 (2026-12-22).

### coverage: Tunic switching and post-credits file
- **Question**: How to change tunic later (S003: clear the Color Dungeon again; S001: come back and change), and where a file resumes after the credits.
- **Tried**: S001, S002, S003 Color Dungeon page, S002 Loose Ends.
- **Blocked**: none. To be confirmed while playing. Asked in relay R01 (2026-12-22).

## Resolved

<!-- Move entries here when settled: answer, source, date. -->
