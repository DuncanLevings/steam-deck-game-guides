# Phase notes — 32-mq-shadow-temple

Research pass 2026-12-24 (batch mq5), from the library only (no web lookups).

- Sources: stages-mq.md MQ-160 to MQ-174, MQ-246, MQ-247, MQ-251, MQ-267 (data chests), MQ-272 (6 keys: 5 chests + 1 loose), MQ-281, MQ-302 to MQ-304; S056 GameFAQs "Shadow Temple Master Quest" (3DS); S050 Wikibooks MQ Shadow Temple; S051 Zelda Central MQ Shadow Temple; missables.md MI-034, MI-046 to MI-048; coverage.md Shadow rows.
- Decisions:
  - **Nocturne step dropped**: phase 30 already learns the song (its note maps song-nocturne-of-shadow). Phase 32 starts at the graveyard ledge; summary and intro adjusted, est 90m to 85m.
  - **GS2 placed per S056 and data (MQ-303)**: in the four-ReDead room at the end of the fan bridge (room 19), not the invisible-spike room (S050/S051). coverage.json's name for `gs-mq-shadow-wind-hint` still says "invisible-spike ReDead room": the lead should correct it.
  - GS3: "rubble in the corner by the locked door" (S056) used instead of S050's GameCube "north-west".
  - Sides: S056 (3DS) for the Gibdo room (left/south), the Compass door (first on the left), the frozen eye (right) and GS5 (wall to the left facing the boss door); S050's GameCube sides agree once mirrored. Hidden-passage side mirrored from S050 (right to left). Maze side room described by its vases and spinning skulls, not compass (S050 says west, GameCube).
  - Keys are not numbered in the text: sources disagree on how many locked doors sit between the sacred-feet guillotine and the invisible-spike room (S051 two, S050 one); the steps just say "locked door" where each source has one.
  - Brown block: warning callout, not `missable=` (nothing is lost; save, Restart and reload at the entrance recovers it, MI-034).
  - Bongo Bongo: S050 says avoid Hover Boots, S056 recommends them; the plan says try without first and offers the boots. Ice Arrows come later (phase 35), so the plan is the no-Ice-Arrow method (S050). Normal arrows with the Lens on (MQ-174).
  - Optional second Dead Hand (arrows) folded into the Boss Key step as a fallback if arrows are low.
  - Minor chests (blue rupees, arrows) swept in passing (CV-003).
- ReFramed: button note in the prep step (mods.md controls table: items by button, assigning items, boots on D-pad Left/Down).
- Coverage: hover-boots → equip-hover-boots; falling-spikes → gs-mq-shadow-falling-spikes; fan-bridge → gs-mq-shadow-wind-hint; hidden-passage → gs-mq-shadow-after-wind; statue-bridge → gs-mq-shadow-after-ship; boss-door → gs-mq-shadow-near-boss; bongo-bongo → hc-bongo-bongo, medallion-shadow.
- Verify: none.
