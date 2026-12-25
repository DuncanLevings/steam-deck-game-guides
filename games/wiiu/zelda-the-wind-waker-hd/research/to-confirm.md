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
- **Untried**: test on the Deck
- **Blocked**: none

### 00-setup-steam-layout
- **Question**: Do the back-button keyboard chords, the Long Press activator and the gyro-to-right-stick setting behave as written with Cemu? To be confirmed while playing.
- **Tried**: Steam Input docs, device-compat.md
- **Untried**: test on the Deck
- **Blocked**: none

### 00-setup-screen-layout
- **Question**: Does touch work on the GamePad picture after the L4 swap? To be confirmed while playing.
- **Tried**: Cemu source code only
- **Untried**: test on the Deck
- **Blocked**: none

### 00-setup-app-switching
- **Question**: Does R4 switching to the guide freeze and resume Cemu cleanly, including after sleep and in Desktop Mode? To be confirmed while playing.
- **Tried**: device-compat.md
- **Untried**: test on the Deck
- **Blocked**: none

### 00-setup-mod-check
- **Question**: Does the minimap enhancement load and show correctly on the Deck? To be confirmed while playing.
- **Tried**: mod author's notes (tested on PC Cemu 2.6)
- **Untried**: test on the Deck
- **Blocked**: none

### 00-setup-speed-check
- **Question**: Is the speed-fallback order right (which setting to lower first)? To be confirmed while playing.
- **Tried**: DC-028 (inferred)
- **Untried**: test on the Deck
- **Blocked**: none

### 14-tingle-statues-and-rock-spire-shop
- **Question**: Does a partial purchase at the Rock Spire shop start its closing countdown, and what does the remodel change? To be confirmed while playing.
- **Tried**: S001, S002, game text (messages exist, trigger unknown)
- **Untried**: event-flag decoding; play
- **Blocked**: none

### 15-tower-of-the-gods-goddess-statue
- **Question**: Exact spot of the Goddess Tingle Statue chest. To be confirmed while playing.
- **Tried**: room data only
- **Untried**: play
- **Blocked**: none

### 15-tower-of-the-gods-gohdan-photo
- **Question**: Can Gohdan be photographed for his figurine after the fight? To be confirmed while playing.
- **Tried**: S001, S002, game text
- **Untried**: play
- **Blocked**: none

### 25-cabana-and-savage-labyrinth-floors-31-to-50
- **Question**: Does a later visit to the Savage Labyrinth restart at floor 1? To be confirmed while playing.
- **Tried**: S001, S002, S003
- **Untried**: Zelda Wiki page (browser); play
- **Blocked**: none

### 30-nintendo-gallery-part-1-forest-haven
- **Question**: Can Makar still be photographed after he becomes a sage? To be confirmed while playing.
- **Tried**: S001, S002, game text
- **Untried**: Zelda Wiki (browser); play
- **Blocked**: none

### 30-nintendo-gallery-part-1-dragon-roost
- **Question**: Can Medli still be photographed after she becomes a sage? To be confirmed while playing.
- **Tried**: S001, S002, game text
- **Untried**: Zelda Wiki (browser); play
- **Blocked**: none

### 31-nintendo-gallery-part-2-great-sea
- **Question**: Where does Loot the Sailor stand? To be confirmed while playing.
- **Tried**: S001 (single), game text
- **Untried**: Zelda Wiki (browser); play
- **Blocked**: none

### 31-nintendo-gallery-part-2-monsters
- **Question**: Does Gohdan's wall photo still count on a revisit? To be confirmed while playing.
- **Tried**: S001 (single), S002
- **Untried**: decoded boss-room actors; play
- **Blocked**: none

### Handbook: Legendary Pictographs by moon phase
- **Question**: Which subject Lenzo sells on which moon phase. To be confirmed while playing.
- **Tried**: S001 (single source)
- **Untried**: Zelda Wiki (browser); play
- **Blocked**: none

### Handbook: ZR and R3
- **Question**: ZR is shield and crouch, R3 is first-person view on the Deck layout. To be confirmed while playing.
- **Tried**: DC-055 (inferred)
- **Untried**: test on the Deck
- **Blocked**: none

### Handbook: Phantom Ganon maze
- **Question**: The maze rule (follow the dropped sword's handle). To be confirmed while playing.
- **Tried**: S001 (single source)
- **Untried**: decoded maze rooms; play
- **Blocked**: none

### Handbook: magic costs
- **Question**: Magic Armor Rupee cost per hit, Hurricane Spin magic cost, magic meter units. To be confirmed while playing.
- **Tried**: S050, S052, game text
- **Untried**: decode from the code (cking.rpx); play
- **Blocked**: none

### Handbook: song patterns
- **Question**: The five song patterns other than Wind's Requiem. To be confirmed while playing.
- **Tried**: captures (absent)
- **Untried**: game text or layout files; the in-game song list covers it while playing
- **Blocked**: none

### 21-windfall-after-the-fortress-incredible-chart
- **Question**: When Tingle's IN-credible Chart letter arrives (after the Forsaken Fortress or after a wallet upgrade) and which postbox hands it over. Postage is 201 Rupees (game text). To be confirmed while playing.
- **Tried**: S001, S002 (C-28), game text
- **Untried**: event-flag decoding; play
- **Blocked**: none

## Resolved

<!-- Move entries here when settled: answer, source, date. -->

- **Mrs. Marie's second reward**: 40 Joy Pendants in total (20 after the deed). S002 and S001 agree (S001 counts the first tree pendant). 2026-12-25.
- **Ghost Ship by moon phase (MI-044)**: settled from the game text (Fishman tips); in phase 26. 2026-12-25.
- **Trading chain fees**: 560 Rupees, 3 trades per merchant a day, from the game text. 2026-12-25.
- **Chart salvage total**: about 5,100 Rupees (data.md DATA-007). 2026-12-25.
