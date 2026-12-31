# Data audit

Run 2026-12-31 after the last edit, with `source-notes/tools/audit.mjs`.

- 257 of the 501 achievement conditions contain a number. 247 numbers match the step's text directly.
- The other 10 were read by hand. Eight are written as words or as a time (five, seven, eight, twelve, sixteen, 9:00), one is part of a weapon's name (BFC2000-AD), and one is the other of two conflicting totals (Little Clovers: the step uses 23, the in-game text says 20).
- Databases rebuilt from the game's tables without any change: arcanas 22, weapons 186, characters 221, stages 35, relics 52, secrets 84, darkanas 15.
- Coverage: 501 of 501 achievements and 434 of 434 collectibles have exactly one step.
- Conflicts between the game's files and other sources that remain open are in `to-confirm.md`.
