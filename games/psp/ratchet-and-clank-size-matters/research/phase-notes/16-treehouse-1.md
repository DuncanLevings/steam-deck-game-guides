# Phase notes: 16-treehouse-1

Research pass 2026-12-24, from the library only.

## Evidence used
- Entry: cheat "Climb the Treehouse" at 25 skill points (data.md §9 cheat table; S001 L3040-3064 "transport over from the cheats menu"; S003 L692-695). Skins/cheats under the pause menu's Special (S001 L1887-1889). Clock trick excluded (gate, exploit policy).
- Sprout-O-Matic freeze: S001 L3069-3071.
- TV in the middle of the first floor, four Gadgebot Survival challenges, 10,000 bolts each: S002 B5836-5850. Five emoticon names on the disc: TX 1078-1087 (stages §B12).
- Challenge 1 `^_________^`: 9 start / 3 finish, ASCII course (S002 B5836-5958). Challenge 2 `(>'.')>`: 10 start / 6 finish, 3 houses of 2 (S002 B5836-5958). No solutions in any source.
- Gadgebot Survival commands (Wait, Bridge, Detonate, Swing, Electrify at teleporters, direction pads): S001 L2137-2716, S002 B2346-2430, B3293-3384.
- R-A01 comments: one Treehouse puzzle called the hardest task in the set (L1512); one player solved all but one alone (L1567).

## Decisions
- Owner gate decision: play-time steps. Each challenge gets the goal, the bot budget (start minus finish) and a method in `:::plan` (free observation run, map teleporters, spend spare bots in walking order), marked `verify`.
- Course descriptions are my reading of S002's ASCII sketches, kept coarse (levels, where the house is) because the sketches are ambiguous.
- Coverage order follows S002's order (= TV order assumed); verify says so.
- The RA comment's "restart the first Clank challenge until x12" trick (R-A01 L1462) is not routed: its author doesn't know why it works, so it reads as a bug (exploit policy).

## Verify
- `16-treehouse-1-enter`: how to leave the Treehouse. Tried: S001, S002, S003. Next: look on entry.
- `16-treehouse-1-challenge-1`, `-challenge-2`: no tested solution; TV slot order vs checklist numbering. Tried: S001 (no Treehouse challenges), S002 (layouts only), S003/S004, R-A01 comments. Next: a video or second guide (relay) if the play-time method fails.
