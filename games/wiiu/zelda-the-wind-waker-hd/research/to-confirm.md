# To confirm — The Legend of Zelda: The Wind Waker HD

Facts research couldn't settle, each flagged `verify` in its step. The owner may give this list to another agent to settle before playing. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

## Open

<!-- One entry per open question:
### <step-id>
- **Question**: what exactly is uncertain
- **Tried**: sources, game files and mod files checked
- **Untried**: avenues still worth trying ("none" is required for anything left open when the guide is marked complete)
- **Blocked**: pages that refused access (with relay request, if any)
-->

### 00-setup-steam-shortcut
- **Question**: Does the game launch from Gaming Mode and hold 30 fps on Cemu 2.6? To be confirmed while playing.
- **Tried**: device-compat.md, EmuDeck and Cemu sources
- **Untried**: a Deck run by the owner (no other avenue can answer it)
- **Blocked**: none


### 00-setup-steam-layout
- **Question**: Do the back-button keyboard chords, the Long Press activator and the gyro-to-right-stick setting behave as written with Cemu? To be confirmed while playing.
- **Tried**: Steam Input docs, device-compat.md
- **Untried**: a Deck run by the owner (no other avenue can answer it)
- **Blocked**: none


### 00-setup-screen-layout
- **Question**: Does touch work on the GamePad picture after the L4 swap? To be confirmed while playing.
- **Tried**: Cemu source code only
- **Untried**: a Deck run by the owner (no other avenue can answer it)
- **Blocked**: none


### 00-setup-app-switching
- **Question**: Does R4 switching to the guide freeze and resume Cemu cleanly, including after sleep and in Desktop Mode? To be confirmed while playing.
- **Tried**: device-compat.md
- **Untried**: a Deck run by the owner (no other avenue can answer it)
- **Blocked**: none


### 00-setup-mod-check
- **Question**: Does the minimap enhancement load and show correctly on the Deck? To be confirmed while playing.
- **Tried**: mod author's notes (tested on PC Cemu 2.6)
- **Untried**: a Deck run by the owner (no other avenue can answer it)
- **Blocked**: none


### 00-setup-speed-check
- **Question**: Is the speed-fallback order right (which setting to lower first)? To be confirmed while playing.
- **Tried**: DC-028 (inferred)
- **Untried**: a Deck run by the owner (no other avenue can answer it)
- **Blocked**: none


### Handbook: ZR and R3
- **Question**: ZR is shield and crouch, R3 is first-person view on the Deck layout. To be confirmed while playing.
- **Tried**: DC-055 (inferred)
- **Untried**: a Deck run by the owner (no other avenue can answer it)
- **Blocked**: none


### Handbook: Magic Armor Rupee cost
- **Question**: How many Rupees the Magic Armor spends per hit in HD (the handbook tells the player to watch the counter). To be confirmed while playing.
- **Tried**: S050, S052 (no figure); US game text (message 143 says only that Rupees are spent when damaged); Zelda Wiki Magic Armor page (says HD spends Rupees on hits, no figure); the GameCube decomp (drains magic instead, so the routine is new to HD); `cking.rpx` (no internal symbols, only imports; scanned the item-counter block of the game state for Rupee writes, none in player code)
- **Untried**: none; the owner's play shows it on the first hit
- **Blocked**: none

## Resolved

<!-- Move entries here when settled: answer, source, date. -->

- **Mrs. Marie's second reward**: 40 Joy Pendants in total (20 after the deed). S002 and S001 agree (S001 counts the first tree pendant). 2026-12-25.
- **Ghost Ship by moon phase (MI-044)**: settled from the game text (Fishman tips); in phase 26. 2026-12-25.
- **Trading chain fees**: 560 Rupees, 3 trades per merchant a day, from the game text. 2026-12-25.
- **Chart salvage total**: about 5,100 Rupees (data.md DATA-007). 2026-12-25.
- **14-tingle-statues-and-rock-spire-shop**: the countdown starts at the first talk, runs seven days, then the ship remodels and reopens at once; bought slots get everyday stock, unbought items stay. Nothing is missable. Decomp (D05) + US text, data.md DATA-012. 2026-12-25.
- **15-tower-of-the-gods-goddess-statue**: the chest sits on the one lift that never moves (identical path points), high in the middle of the shaft. Dump, data.md DATA-011. 2026-12-25.
- **15-tower-of-the-gods-gohdan-photo** and **31-nintendo-gallery-part-2-monsters**: Gohdan spawns on every visit, is never deleted and always registers as a photo subject; photo counts after the fight and on revisits. Not missable. Dump + decomp, DATA-011; S001 agrees. 2026-12-25.
- **25-cabana-and-savage-labyrinth-floors-31-to-50**: every visit starts at floor 1 (one entry exit, no deeper exits). Dump, DATA-011. 2026-12-25.
- **30-nintendo-gallery-part-1-forest-haven** and **-dragon-roost**: after becoming sages, Makar stays in Molgera's chamber and Medli in Jalhalla's; both still register as photo subjects. Decomp + dump, DATA-011; Zelda Wiki agrees they stay in the temples. 2026-12-25.
- **31-nintendo-gallery-part-2-great-sea**: Loot works at the Boating Course: his own figurine text says so (US message 14358), with S001. 2026-12-25.
- **Handbook: Legendary Pictographs by moon phase**: decomp schedule (calendar day) + US messages 14202–14208 + Zelda Wiki agree; subject matches the moon of the night just ended. DATA-012. 2026-12-25.
- **Handbook: Phantom Ganon maze**: the handle points the way. US game text (message 832, the sword hilts are guideposts), Zelda Wiki, S001; the decomp turns the dropped sword toward a direction set per room. 2026-12-25.
- **Handbook: song patterns**: all six from the HD code table, identical to the decomp. DATA-013. 2026-12-25.
- **Handbook: Hurricane Spin cost and meter units**: 2 magic units per spin (HD code), meter 16 / 32 units (decomp). DATA-013. The Magic Armor part stays open above. 2026-12-25.
- **21-windfall-after-the-fortress-incredible-chart**: Tingle's letter arrives at the first day change after the second Forsaken Fortress (Tingle already freed), at any postbox, 201 Rupees postage; it waits if you can't pay. No wallet condition. Decomp + US text, DATA-012. 2026-12-25.
