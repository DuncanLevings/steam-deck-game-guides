# Phase notes: 19-story-wrap-up

## Evidence used
- Dread Points: T4 payout rule (half per earlier win, no CM branch); card check > 399,999 (T5, L01 0x650BC4); 354,000 + 25,000 + 16,000 + 12,000 = 407,000 (stages.md S17, rates.md).
- Cards awarded only in Challenge Mode on arriving at DreadZone Station from a planet: S003 L1705-1713.
- Alpha mods: vendor sells them only in CM (T2); story source not decoded (stages.md S17, gate item 1).
- One-way Control Level and preparation list: S002 B1670-1684 (its "not at max difficulty" advice is ignored).
- Save menu: disc text 321-343 (OPTIONS → SAVE / LOAD, "Select file"), 12530 ("Do you want to save in this file?").

## Decisions
- No `::area`: the steps span Maraxus, the Battledome and menus.
- Save step writes the pre-finale state to a spare file, then to the usual file, so play continues in the usual file and the spare stays untouched.
- Alpha mod achievements stay mapped here (skeleton); if the story doesn't give 50, phase 41 must pick them up without re-mapping (coordinator note).

## Verify
- `19-story-wrap-up-dread-points`: whether Dread Points and win counts carry into Challenge Mode (gate item 2). Tried: T4/T5 code reads; no CM branch found for Dread Points, carry-over code not traced.
- `19-story-wrap-up-alpha-mods`: how the story gives alpha mods (gate item 1). Tried: T2 vendor table (CM only), RA unlock rates.
