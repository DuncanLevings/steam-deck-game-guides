# Phase notes — 37-cm-comic-2-aquatos

Research pass 2026-12-23. Evidence: data.md T4/P2-8 (Infernox 1,000,000, x0.20, listed from the start in CM), P2-1 (repeat pay rule, rounded to 50 after x10), P2-2 (crystal pay x10 = 20,000; counters not in keep list → medium); S001 C14 (ship vendor list and prices L6929-7016: 2x2,000 wings, 2x4,000 noses, 31 paints = 76,000; total 88,000), C10 (Skill Master, Trophy Room in quarters), M14-M17 (L1833-2265), C05H (Items screen Found/Remain/Used, L754-764), C09D (Map-O-Matic shows crystals, L6545); S002 B2355-2385 (Tyhrra-Guise prompts shown on screen; pipe out of the office; buyer pays for the 2 crystals).

## Decisions
- Infernox step handles the case where it was bought in the story cleanup (33's optional step).
- Tyhrra-Guise button sequences left out: the game shows each prompt (S002), and the sequences are single-source (S001).
- Betrayal of the False retry points to the Aquatos phase (coverage mapped in 08).
- Crystal check uses Items → Remain and the Map-O-Matic.

## verify
- `37-cm-comic-2-aquatos-crystal-check`: whether crystals reset in CM. Tried: data.md T8 keep list and P2-2 (nibble map, held and sold counts not kept → very likely reset). Untried: play. The step itself settles it.

## S003 pass (2026-12-24)
- Comic replay step links the story time-trial route as the quickest way through (S003 G0800). CM comics can be skipped (S003 L87-88): the step still says never skip.

## Verify pass 2026-12-24 (game data)
- `37-cm-comic-2-aquatos-crystal-check` settled: a new Challenge Mode reloads every per-level save block from the disc's default image, including the pickup-source nibble map 0x1BBE90 the crystals use, and doesn't restore it (data.md P3-3). The crystals come back every run. verify removed; step rewritten as a check that they're back.
- Follow-up outside the verify step (not edited here): this phase's summary and intro, and the King Amoeboid step's line 'If a Sewer Crystal drops ... the crystals reset', still treat the reset as unknown; so does `44-cm-arena-sewers`.
