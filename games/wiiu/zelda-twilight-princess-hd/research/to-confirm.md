# To confirm — The Legend of Zelda: Twilight Princess HD

Facts research couldn't settle, each flagged `verify` in its step. The owner may give this list to another agent to settle before playing. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

## Open

<!-- One entry per open question:
### <step-id>
- **Question**: what exactly is uncertain
- **Tried**: sources, game files and mod files checked
- **Untried**: avenues still worth trying ("none" is required for anything left open when the guide is marked complete)
- **Blocked**: pages that refused access (with relay request, if any)
-->

**On-device checks (the owner's Deck).**

These need the Deck itself; no source covers Cemu 2.6 with this game on it.

### 00-setup-steam-shortcut
- **Question**: does the game launch from the Steam shortcut in Gaming Mode and hold a steady 30 fps on Cemu 2.6?
- **Tried**: device-compat sources (no Deck report for Cemu 2.x with TPHD).
- **Untried**: running it on the Deck.
- **Blocked**: needs the owner's Deck.

### 00-setup-steam-layout
- **Question**: do the back-button keys (L4 picture swap, L5 long-press quit) and the Steam Input gyro-to-right-stick settings work with this game, and do Steam's gyro menu labels match the step?
- **Tried**: Cemu hotkey and Steam Input docs in the library.
- **Untried**: on the Deck.
- **Blocked**: needs the owner's Deck.

### 00-setup-screen-layout
- **Question**: do taps on the Deck screen reach the game as GamePad touches on the swapped GamePad picture?
- **Tried**: Cemu's code (touch maps to the GamePad view).
- **Untried**: on the Deck with this game.
- **Blocked**: needs the owner's Deck.

### 00-setup-app-switching
- **Question**: does Cemu freeze and resume cleanly over many R4 switches; do sound and the right stick come back after sleep and wake; do button presses reach the game in Desktop Mode while the guide has focus; and does opening the Collection screen pause the game (used as "pause before R4")?
- **Tried**: R4 checked with Disgaea 5 Complete on 2026-12-17; manual notes (the GamePad Items screen doesn't pause, DC-041); no source on the Collection screen (handbook-a note).
- **Untried**: on the Deck with Cemu.
- **Blocked**: needs the owner's Deck.

### 00-setup-on-device-checks
- **Question**: steady speed, the slingshot and bow reticle, counters and mini-map drawn correctly, and the fallback order.
- **Tried**: device-compat sources (no measured Deck report).
- **Untried**: on the Deck.
- **Blocked**: needs the owner's Deck.

### 00-setup-mod-install
- **Question**: does the Screen Mirroring pack work on the Deck, and does a brand-new Hero file stay mirrored until it is saved and loaded (the patch skips the new-file setup code)?
- **Tried**: the pack's patch files against the v81 build (mods.md MOD-010 to MOD-012).
- **Untried**: on the Deck.
- **Blocked**: needs the owner's Deck.

**In-play and data checks.**

### 20-eldin-poes-and-malo-mart-gorge-cavern
- **Question**: do the flipped turn sequences in the Kakariko Gorge Lantern Cavern (Poe: left, left, right, right; Piece of Heart: left, left, right, left) lead to each target in Hero Mode, and what counts as a turn?
- **Tried**: S001, S004 and S050 sequences (GameCube frame, flipped); game data (Heart Piece, Poe and stamp O in D_SB02 room 0, no path); R04 paste request (no paste for this page).
- **Untried**: a walkthrough written for the Wii orientation; room geometry from the cave's collision data.
- **Blocked**: Zelda Dungeon, StrategyWiki and GameFAQs walkthroughs (403).

### 22-faron-poes-and-magic-armor-magic-armor
- **Question**: how many Rupees a second does the Magic Armor spend while worn in HD, and how many does one hit cost in Hero Mode (doubled or not)? Also handbook 09 → Magic Armor.
- **Tried**: GameCube decomp (1 Rupee every 11 frames, 10 per damage unit); Zelda Wiki and Zelda Dungeon wiki pastes (2 a second and 12 per attack; 1 a second); HD code search within the Stage 2 budget.
- **Untried**: locating the routine in the HD `Zelda.rpx`; timing it in play.
- **Blocked**: none beyond the gate's list.

### 23-gerudo-desert-roast-heart
- **Question**: can the roast Bullbo Piece of Heart still be taken after King Bulblin's fight burns the camp? (MI-012)
- **Tried**: S001 (no deadline stated), S004 (take it first), R02A/R02B (silent); data (event reward, no placed record).
- **Untried**: decomp event flow for the roast actor.
- **Blocked**: none; play check. The step takes it first, which covers both answers.

### 35-owl-statues-and-sky-cannon-cannon
- **Question**: does saving during the Sky Cannon part under Renado's sanctuary soft-lock the HD release?
- **Tried**: S002 warning (original releases); search summaries say later original prints fixed it; Zelda Wiki Sky Cannon page (owner paste R02C) silent; S001, S004 give no warning.
- **Untried**: HD-specific forum or video reports; the HD code.
- **Blocked**: Zelda Dungeon, GameFAQs (403).

### 24-arbiters-grounds-prep
- **Question**: where exactly does a load put Link? Dungeon saves are written as reloading at the dungeon entrance (05, 09, 17, 24, 27, 32, handbook 03 → Where a load puts you); where a load starts after saving in the Bulblin Camp (23) and in the Palace of Twilight courtyard (39) is not stated.
- **Tried**: decomp save structures (return place = stage, room, point); library captures and walkthroughs (silent).
- **Untried**: tracing when the return place is written in the decomp; play.
- **Blocked**: none. Steps already tell the player to walk back from the entrance or gate.

### 44-final-sweep-letters
- **Question**: what triggers each of the 14 non-Ooccoo letters, and is the "Kakariko Goods" letter the shop notice after the first King Bulblin fight? The step's trigger list is a rough guide.
- **Tried**: HD letter table (senders only), S004 letters page (triggers, single source), R03A (no list).
- **Untried**: decoding the trigger flags in `Zelda.rpx`.
- **Blocked**: no second written source.

### 29-fishing-journal-and-lures-sinking-lure
- **Question**: what does the code's "at least 10" size record mean for the three lure catches? Handbook 14 says "a small minimum size".
- **Tried**: GameCube decomp `check_kind`.
- **Untried**: HD code.
- **Blocked**: none.

### 41-cave-of-ordeals-floors-1-to-25-floors-1-9
- **Question**: do the Cave of Ordeals' buried hearts appear in Hero Mode (DF-011)? Steps and handbook 16 say not to count on them.
- **Tried**: difficulty.md sources (silent for Hero Mode).
- **Untried**: play.
- **Blocked**: none.

### hb:02-basics
- **Question**: which D-pad direction (or button) opens the full map on the TV, and which button gives the first-person look?
- **Tried**: message-bank glyphs (`{070008}`, `{070004}`), manual capture (symbols lost), all walkthrough captures.
- **Untried**: the HD font's glyph table in the dump; manual PDF page images.
- **Blocked**: no.

## Resolved

<!-- Move entries here when settled: answer, source, date. -->

### 29-fishing-journal-and-lures-loach
- **Answer**: young Hylian Loaches bite the bobber rod in the Kakariko Graveyard pond (S004; data: fish actor param 102 = journal slot 1, placed there). Settled at the phase 29 pass, 2026-12-26.
