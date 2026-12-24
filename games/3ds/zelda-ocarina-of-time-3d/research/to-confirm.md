# To confirm — The Legend of Zelda: Ocarina of Time 3D

Facts research couldn't settle, each flagged `verify` in its step. The owner may give this list to another agent to settle before playing. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

## Open

### 00-setup-gaming-mode-check
- **Question and what was tried**: Two Deck users report Azahar closing as soon as a game starts, one only in Gaming Mode; the maintainers couldn't reproduce it. Whether 2127.1.1 launches this game in Gaming Mode on your Deck is unchecked. To be confirmed while playing Details: research/phase-notes/00-setup.md.
- **Blocked**: nothing; needs a check in play

### 00-setup-mod-install (only with mod:ocarina-reframed)
- **Question and what was tried**: Your cartridge image is USA Rev 0; Ocarina ReFramed 2.5.1 lists only Rev 1. The game code matches across both revisions, so the mod folder should work, but it hasn't been run on this copy. If it crashes or misbehaves, the fallback is a decrypted Rev 1 copy of your CIA. To be confirmed while playing Details: research/phase-notes/00-setup.md.
- **Blocked**: nothing; needs a check in play

### 00-setup-screen-layout
- **Question and what was tried**: The layout menu paths are inferred from setting names in Azahar's source, not seen in the menus; the lower screen's readability at this size is also unchecked. To be confirmed while playing Details: research/phase-notes/00-setup.md.
- **Blocked**: nothing; needs a check in play

### 00-setup-steam-layout
- **Question and what was tried**: Back-button bindings that send keyboard keys to Azahar (F9, F6, Ctrl+Q) haven't been tried on a Deck. To be confirmed while playing Details: research/phase-notes/00-setup.md.
- **Blocked**: nothing; needs a check in play

### 00-setup-app-switching
- **Question and what was tried**: R4 switching and pausing were checked on the Deck with Disgaea 5 Complete on 2026-12-17, not yet with Azahar. Whether Azahar freezes and resumes cleanly many times in a row, whether sound and controls come back after the Deck sleeps and wakes, and the exact label and effect of the pause-in-background setting in Desktop Mode are unchecked. To be confirmed while playing Details: research/phase-notes/00-setup.md.
- **Blocked**: nothing; needs a check in play

### 00-setup-speed-check
- **Question and what was tried**: No measured Steam Deck report for this game on Azahar was found; the 3x internal resolution starting point is untested. To be confirmed while playing Details: research/phase-notes/00-setup.md.
- **Blocked**: nothing; needs a check in play

### 00-setup-motion-check
- **Question and what was tried**: Azahar's motion input on the Deck wasn't researched. To be confirmed while playing Details: research/phase-notes/00-setup.md.
- **Blocked**: nothing; needs a check in play

### 31-mq-biggoron-trade-skull-kid-money
- **Question and what was tried**: The game's Lost Woods data and the original game's code both point to him only appearing once your adult trade item is the Poacher's Saw or later; the 3DS code check itself wasn't found. To be confirmed while playing. Details: research/phase-notes/31-mq-biggoron-trade.md, research/confirm-pass-code.md.
- **Blocked**: nothing; needs a check in play

### 36-mq-spirit-temple-mirror-room
- **Question and what was tried**: The game's data settles the order of the rooms, the switch under the crate and the key's invisible chest. How the sun face in the mirror room gets lit, and how far each snake statue has to turn, weren't decoded. To be confirmed while playing. Details: research/phase-notes/36-mq-spirit-temple.md, research/confirm-pass-data.md CF-D09/D10.
- **Blocked**: nothing; needs a check in play

### 43-mq-ganons-tower-and-ending-save
- **Question and what was tried**: Whether the game writes anything to your file after the credits is unchecked (where saves reload is settled from the 3DS code). To be confirmed while playing. Details: research/phase-notes/43-mq-ganons-tower-and-ending.md, research/confirm-pass-code.md.
- **Blocked**: nothing; needs a check in play

### handbook 02 and 18 (after the credits)
- **Question and what was tried**: Whether anything is written to the file after the credits. Where late saves reload is settled from the 3DS code (CF-C02: castle saves reload at the castle's front entrance, tower and Ganon saves at the tower entrance); the ending code wasn't traced. The guide assumes nothing more is saved. To be confirmed while playing.
- **Blocked**: nothing; needs a check in play

### handbook 10 (token counter on the Gear screen)
- **Question and what was tried**: The House of Skulltula family tells you your running total (CF-D12, message file). Whether the Gear screen also prints a number is unchecked; tracing the Gear-screen draw code would settle it. To be confirmed while playing.
- **Blocked**: nothing; needs a check in play

### handbook 05 (arrow choice with the single-screen mod) (only with mod:ocarina-reframed)
- **Question and what was tried**: The mod keeps the game's Items screen and passes touches through, so double-tapping the Bow by touch works (CF-C05, mod source). Whether a button also opens the arrow menu is unchecked. To be confirmed while playing.
- **Blocked**: nothing; needs a check in play

### handbook 17 (first Master Quest load)
- **Question and what was tried**: That the camera and map behave normally on the first Master Quest load (DF-004). Device-only. To be confirmed while playing.
- **Blocked**: nothing; needs a check in play

## Resolved

### 14-mq-new-file-and-kokiri-start-file; handbook 04 and 17 (heart drops)
- **Answer**: Enemies, pots and grass drop hearts in Master Quest exactly as in the normal quest: none of the drop functions in the owner's code.bin reads the Master Quest flag. The one walkthrough saying otherwise is wrong. CF-C01, 3DS code. Settled 2026-12-24.

### 13-nq-ganons-castle-and-ending-save
- **Answer**: A save inside Ganon's Castle reloads at the castle's front entrance; a save in the tower, the collapse or either Ganon fight reloads at the tower entrance. The 3DS load code matches the N64 code case for case. CF-C02, 3DS code. (Post-credits saving stays open, see handbook 02 and 18.) Settled 2026-12-24.

### 17-mq-lost-woods-and-kakariko-hylian-shield
- **Answer**: A child can pull a grave only at night, and then always; nothing checks for Dampé or the boy. Adults can pull any time. CF-C03, 3DS code. Settled 2026-12-24.

### 15-mq-deku-tree-three-scrubs
- **Answer**: Facing them from where you land: left, right, then middle (each scrub's params hold its turn). CF-D03, scene data. Settled 2026-12-24.

### 18-mq-dodongos-cavern-main-hall
- **Answer**: The map chest is in the far left corner as seen from the entrance, near the skull, behind a breakable wall. CF-D04, scene data. Settled 2026-12-24.

### 28-mq-water-temple-key-1
- **Answer**: The top-level mark is on the ledge just outside the crate-switch room's upper door; the mark in the central pillar only sets the middle level. CF-D05, scene data. Settled 2026-12-24.

### 35-mq-gerudo-training-ground-maze
- **Answer**: A large crate sits right on the rusted switch in the maze centre. CF-D06, scene data. Settled 2026-12-24.

### 35-mq-gerudo-training-ground-iron-knuckle
- **Answer**: When a room timer runs out you're put back at that room's doorway as after a fall, and the clock restarts; you stay inside and don't pay again. CF-D07, scene data and N64 code. Settled 2026-12-24.

### 36-mq-spirit-temple-throne-tokens
- **Answer**: As you walk in, one token throne is straight ahead on the far wall and the other on your right. CF-D08, scene data. Settled 2026-12-24.

### 39-mq-child-cleanup-nut-scrub
- **Answer**: The boulder is in the last Lost Woods stretch just before the meadow's entrance, not inside the meadow. CF-D11, scene data. Settled 2026-12-24.
