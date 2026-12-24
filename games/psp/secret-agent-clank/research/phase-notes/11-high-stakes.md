# Phase note: 11-high-stakes (2026-12-24)

Evidence: S001 L303-306 (two Gadgebot breaks; henchmen trigger traps that hurt Clank); S003 #S09 (poker ends at the second Gadgebot break; a bit over half at the first; keep the Rhythm Bonus low; stop at 77,700 and hope health lasts; never Revive); S005 C.1 (△ Attack command, □ bite); RA#118 (exactly 77,700); game text 4136; R-A01 comment (time off the cursor, not the music).

## Decisions
- One run for both skill points; fallback replay from Case Files → Special Missions → High Stakes Room.
- "Stop pressing at 77,700" follows S003's implication that misses cost health but not points.
- Confirm pass (D01 code, `confirm-code.md` §1): the score must equal 77,700 exactly, checked once about 4 s into the end state; each hit +100 × min(streak/4 + 1, 20); a miss resets the multiplier and keeps the score. The plan now steers the last 1,000 at ×1 and the step's `verify` is removed.
