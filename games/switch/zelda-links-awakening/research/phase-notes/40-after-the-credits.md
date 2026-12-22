# Phase notes: 40-after-the-credits

Research pass 2026-12-22.

- **Resume point.** No source says where a file picks up after the credits (MI-001, EN-040, G-02; R01 Q9 NOT FOUND). S002 Loose Ends says the save can be loaded and play continues; S001 and Game8 (R01 F6.11) say the BowWow figure appears after the game is completed, so the win must be kept somehow. `-load` therefore works for both cases and uses the crane belt as the test: if BowWow is missing, refight from the Egg (path unchanged in the file, MI-004) and load again. `verify` kept from the stub.
- **BowWow figure.** Needs `ShadowClear` + Pokey (DA-002, CV-031, D02 `CranePrize`; D01 crane_prizes.py comment). Stand: lower-left corner of Madam MeowMeow's house (R01 F6.11, single source). Madam MeowMeow's house is the left door (ST-009). Crane controls B right, A down, auto-drop (S003 trendy-game). Featured prizes autosave (SY-080, D02 `isAutoSave`).
- **Figure stone.** "Received after collecting all 10 Figures" (S003 chamber-stone); D01 places the reward in the owner's event flow (`GameShopOwner.bfevfl`, mod_generator.py `trendyChanges`), so it's given by the owner in dialogue. What triggers it is unsourced: `verify` on `-figure-stone`, with a fallback sequence (re-enter, check stands, play once).
- **Checklist.** Progress → Collection goals (app Progress view); Memories 32/50 (SY-062). Clean exit from DC-052. `::skipnote` for the phase 37 stone.
- **Ids.** All four planned ids kept. `-load` sits before the area (menu step).

## To confirm

- **What makes the crane game owner hand over the all-figures Chamber Stone** (talk after placing BowWow, re-entering, or another play). Flagged on `40-after-the-credits-figure-stone`.
- Post-credits resume point: already in to-confirm ("Post-credits file"); flagged on `40-after-the-credits-load`.
