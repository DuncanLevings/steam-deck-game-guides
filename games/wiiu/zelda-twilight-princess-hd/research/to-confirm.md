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
- **Untried**: none. Only a run on the owner's Deck can answer it; device-compat.md holds no Deck report for Cemu 2.x with this game, and no game file, decomp or walkthrough can show how the Deck behaves. Rechecked at the final pass, 2026-12-26.
- **Blocked**: needs the owner's Deck.

### 00-setup-steam-layout
- **Question**: do the back-button keys (L4 picture swap, L5 long-press quit) and the Steam Input gyro-to-right-stick settings work with this game, and do Steam's gyro menu labels match the step?
- **Tried**: Cemu hotkey and Steam Input docs in the library.
- **Untried**: none. Only a run on the owner's Deck can answer it; device-compat.md holds no Deck report for Cemu 2.x with this game, and no game file, decomp or walkthrough can show how the Deck behaves. Rechecked at the final pass, 2026-12-26.
- **Blocked**: needs the owner's Deck.

### 00-setup-screen-layout
- **Question**: do taps on the Deck screen reach the game as GamePad touches on the swapped GamePad picture?
- **Tried**: Cemu's code (touch maps to the GamePad view).
- **Untried**: none. Only a run on the owner's Deck can answer it; device-compat.md holds no Deck report for Cemu 2.x with this game, and no game file, decomp or walkthrough can show how the Deck behaves. Rechecked at the final pass, 2026-12-26.
- **Blocked**: needs the owner's Deck.

### 00-setup-app-switching
- **Question**: does Cemu freeze and resume cleanly over many R4 switches; do sound and the right stick come back after sleep and wake; do button presses reach the game in Desktop Mode while the guide has focus; and does opening the Collection screen pause the game (used as "pause before R4")?
- **Tried**: R4 checked with Disgaea 5 Complete on 2026-12-17; manual notes (the GamePad Items screen doesn't pause, DC-041); no source on the Collection screen (handbook-a note).
- **Untried**: none. Only a run on the owner's Deck can answer it; device-compat.md holds no Deck report for Cemu 2.x with this game, and no game file, decomp or walkthrough can show how the Deck behaves. Rechecked at the final pass, 2026-12-26.
- **Blocked**: needs the owner's Deck.

### 00-setup-on-device-checks
- **Question**: steady speed, the slingshot and bow reticle, counters and mini-map drawn correctly, and the fallback order.
- **Tried**: device-compat sources (no measured Deck report).
- **Untried**: none. Only a run on the owner's Deck can answer it; device-compat.md holds no Deck report for Cemu 2.x with this game, and no game file, decomp or walkthrough can show how the Deck behaves. Rechecked at the final pass, 2026-12-26.
- **Blocked**: needs the owner's Deck.

### 00-setup-mod-install
- **Question**: does the Screen Mirroring pack work on the Deck, and does a brand-new Hero file stay mirrored until it is saved and loaded (the patch skips the new-file setup code)?
- **Tried**: the pack's patch files against the v81 build (mods.md MOD-010 to MOD-012).
- **Untried**: none. Only a run on the owner's Deck can answer it; device-compat.md holds no Deck report for Cemu 2.x with this game, and no game file, decomp or walkthrough can show how the Deck behaves. Rechecked at the final pass, 2026-12-26.
- **Blocked**: needs the owner's Deck.

## Resolved

<!-- Move entries here when settled: answer, source, date. -->

### 29-fishing-journal-and-lures-loach
- **Answer**: young Hylian Loaches bite the bobber rod in the Kakariko Graveyard pond (S004; data: fish actor param 102 = journal slot 1, placed there). Settled at the phase 29 pass, 2026-12-26.

### 20-eldin-poes-and-malo-mart-gorge-cavern
- **Answer**: the flipped sequences are right. Poe: left, left, right, right; Piece of Heart: left, left, right, left; stamp O: straight on, then left. A turn is each branch point; the first two are side tunnels off the passage. From a top-down map of the cave's collision mesh (`D_SB02` room 0 `kcl/room.kcl`, 6,794 triangles) with the Poe, the heart chest, stamp O and the 50-Rupee chest plotted from the stage records, mirrored for Hero Mode [D00]. Step's `verify` removed and stamp O's path added. Final pass, 2026-12-26.

### 22-faron-poes-and-magic-armor-magic-armor
- **Answer**: the drain is 1 Rupee every 11 frames (about 2.7 a second, 160 a minute at 30 fps), as on GameCube (`Zelda.rpx` 0x020875D4). A hit costs 10 Rupees per quarter heart of damage, counted after the multiplier (0x0201A3D0). Hero Mode's multiplier (0x02905130) doubles every damage path found, so a one-heart hit costs 80 Rupees. Units are quarter hearts (decomp `f_op_actor_mng.cpp:1418`, life max/5×4). The Hero flag is save byte 0x1014551F, the same flag the mirror code reads (mods.md MOD-006). [D00; D01] Handbook 09 and 16 and the step updated. Final pass, 2026-12-26.

### 23-gerudo-desert-roast-heart
- **Answer**: it can't be lost. The roast is the `Obj_rw` object (decomp `d_a_obj_rw.cpp`) in the base actor list of F_SP118 room 1, which loads on every story layer. Breaking it sets its switch and drops the Piece of Heart; if the switch is set and the piece wasn't taken, it is spawned again (`d_a_obj_rw.cpp:370-377`) [D00 placement; D01]. The HD object code wasn't compared, but the placement is HD's and nothing removes it. `missable` and `verify` removed; the step still takes it first. Handbook 19 deadline row removed. Final pass, 2026-12-26.

### 35-owl-statues-and-sky-cannon-cannon
- **Answer**: saving there is safe in HD. The cannon chamber (R_SP209 room 7) has a return-place marker that brings a load back beside the cannon only between Shad's first sight of it (F_0786) and his leaving (F_0785). The decomp puts Shad back at the cannon on such a load (`d_a_npc_shad.cpp:367-383`) on every version except Wii USA rev 0, the source of the old soft-lock; HD has that code (0x0260D0D8 checks flag 786 and loads the cannon position from 0x1004F270) [D00; D01]. The step's no-save rule and `verify` removed; handbook 19 rewritten. Final pass, 2026-12-26.

### 24-arbiters-grounds-prep
- **Answer**: a load sends Link to the saved return place (stage, room, point; decomp `d_com_inf_game.cpp:2288`), which only `Savmem` marker actors write, every frame while loaded (`d_a_kytag14.cpp:72`); areas without one keep the old value. 132 markers in HD stage data. Dungeons have a stage-wide marker at the entrance (some move it deeper after flags: Lakebed, Temple of Time, City in the Sky). Bulblin Camp: room 1 point 0, the arrival from the desert, until an area trigger in room 3 (path to Arbiter's Grounds) moves it there. Palace of Twilight until cleared: room 0 point 0, the entrance end of the courtyard [D00; D01]. Handbook 03, phases 23 and 39 updated. Final pass, 2026-12-26.

### 44-final-sweep-letters
- **Answer**: each letter in the decomp table (`d_meter2_info.cpp:1743`) waits on one save flag; HD's table (0x1012469C) and its flag-label table (0x1009F88C, 822 entries) match the decomp exactly. Triggers: Postman, Forest Temple cleared; Kakariko Goods, the scene where Colin is brought back after the first King Bulblin fight; Barnes Bombs, first bomb purchase; Barnes and Lanayru Tourism, Lanayru's light; Barnes (second), Arbiter's Grounds cleared; Telma, Master Sword; Malo Mart, Castle Town branch opens; Yeta, Snowpeak Ruins cleared; Agitha, Snowpeak Ruins cleared plus her first reward; Renado, Temple of Time cleared; Purlo and Jr., City in the Sky cleared; Shad, the Sky Book completed at the sixth owl statue; Ooccoo's two, a dungeon event that checks whether you met only her (first letter) or also her son (second) [D00; D01; S004 agrees]. Handbook 13 table (Barnes sender labels corrected) and the step updated. Final pass, 2026-12-26.

### 29-fishing-journal-and-lures-sinking-lure
- **Answer**: "at least 10" is the Sinking Lure condition: the size records of Hyrule Bass, Hylian Pike and Ordon Catfish must each be 10 or more, in centimetres (HD stores 100 × fish scale; USA display is inches, cm ÷ 2.54), and you must cast the Coral Earring rod within reach of one of two spots (`Zelda.rpx` 0x02468D58-0x02468DE0; decomp `d_a_mg_rod.cpp:4311-4329`). The first catch of a kind stores 1, and a later record is stored only if the player picks the first choice (decomp `d_a_mg_rod.cpp:2649, 2684`) [D00; D01]. Step and handbook 14 now say two of each, first choice, 4 inches or more. Final pass, 2026-12-26.

### 41-cave-of-ordeals-floors-1-to-25-floors-1-9
- **Answer**: buried hearts never appear in Hero Mode. The dig-spot actor skips a heart when the Hero flag is set (`Zelda.rpx` 0x02700EC4) and table drops spawn no heart (0x02AD0D54, 0x02AD0E84). Floors 3, 7, 18, 22, 27, 34 and 45 are affected; the Rupee digs on 14 and 39 aren't [D00]. difficulty.md DF-011, handbook 16 and the step updated. Final pass, 2026-12-26.

### hb:02-basics
- **Answer**: D-pad Up opens the full map on the TV; pressing the right stick in gives the first-person look. Message tag 7 index 8 draws the D-pad-Up icon and index 4 the pressed right stick (tag handler jump table 0x02A5D608, icon name table 0x10124D98, textures read from `res/LayoutRevo/main2DR.pack.gz`); the map and first-person messages use those tags [D00]. Handbook 02 controls table updated. Final pass, 2026-12-26.
