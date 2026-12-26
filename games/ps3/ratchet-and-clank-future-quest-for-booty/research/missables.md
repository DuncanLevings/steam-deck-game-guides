# Missables — Ratchet & Clank Future: Quest for Booty (PS3)

Updated 2026-12-25 (Stage 2). Tags as in `stages.md`.

Short answer: **almost everything optional is permanently missable.** There is no level select, no revisit and no Challenge Mode (D§8; S002 L456-458; W01 L38). Each pass ends with a one-way trip (`stages.md` §A), and after the credits the game returns to the front end (D§8). The save cannot be played on after the credits: it replays the ending on every load (`confirm-code.md` #2), so the final fight is the deadline for everything, and a separate manual save before the finale is the only way back (`endgame.md`).

## Permanent missables

| ID | Item | Window | Deadline (last safe point) | Evidence |
|---|---|---|---|---|
| M1 | **Talwyn Rescued!** (mission log entry) | Morrow Caverns escape, after the weapons return | Before confirming the "leave Morrow Caverns" prompt at the ship. Break the gate where she was cut off, kill the Pythor | Lua viper_caverns/main.lua L1090-1103, missions.lua L54-64, scene_leave_confirm.lua L7; S001 L445-461; S002 L189-191; W31 L18 |
| M2 | **Pyrocidic Precipitation** (Combuster mod) | same | same; it is just inside Talwyn's gate, left, behind steel crates | S001 L455-459; S002 L343-345; S003 L226-231 |
| M3 | **Concussion Detonators** (Fusion Grenade mod) | Hoolefar, island-battle pass, from landing | Before telling the Smuggler you're ready to leave for Darkwater Cove (Hoolefar can't be revisited) | S002 L194, L349-352; S003 L267-270; S001 L495, L499-508 |
| M4 | **Voltage Multiplier** (Shock Ravager mod) | same tunnel, second gate | same | S002 L353-356; S003 L311-316 |
| M5 | **Gyro-Turbine** (Tornado Launcher mod) | Darkwater Cove, left path towards Angstrom's Tune | Take it on the way to the Tune. Whether the Cove hub can be reached again after the treasure room is not stated by any source (T-COVE-RETURN), so the deadline is finishing the third riddle | S001 L536-540; S002 L207, L357-359; S003 L352-356 |
| M6 | **Zero-Kelvin Laser Diode** (Nano-Swarmers mod) | Lythoin Caves, left after the first Pythor | Before moving on from the first Pythor's area (the caves run one way to Sprocket; backtracking not documented, T-LYTHOIN-BACK) | S001 L605-609; S002 L224, L365-367; S003 L431-435 |
| M7 | **Dual Target Detectors** (Predator Launcher mod) | Lythoin Caves, behind the gate before the bridge to Sprocket | Before the bolt crank that turns the bridge to Sprocket | S001 L630-639; S002 L230-232; S003 L395-400 |
| M8 | **Alpha Disruptor** (buy, 50,000) | From the decoded map on Hoolefar (pass 4) | The Smuggler's barge at the start of the finale, before stepping onto Slag's ship | W36 L14; Lua prologue/scene_smuggler.lua L142-158; S001 L656-659 |
| M9 | **Anti-Matter Transfluxor** (Alpha mod) | Finale, first ship's roof, zipline at the front | Before taking the catapult to the next ship. Buy the Alpha first: whether the pickup works without the weapon is unknown (T-ALPHA-MOD) | S001 L680-686; S002 L253; S003 L468-471; W36 L18 |
| M10 | **Every weapon at level 5** | from each weapon's return | End of the last Slag fight (there is no post-game, `confirm-code.md` #2). Nano-Swarmers come last and have the least time: S001 got them to 5 only during the final fight (S001 L722-723) | S001 L704-706; D§4 |
| M11 | **Hero level 11 (20 nanotech)** | whole game | End of the last fight. Designer XP running total is 14,200 at the boss against 15,000 for level 11 (D§11), so it may land only at the very end; check before the finale (`rates.md` R3) | D§7, D§11 |

The story missions themselves can't be missed; M1 is the only optional log entry.

## Things that look missable but aren't

- **Turbine order** after Alpha is free (`stages.md` F3).
- **Talk choices** (the promise to Talwyn, Sprocket's three replies, answers to the Mayor) change only dialogue (W31 L18; Lua treasure_island/vc2_scene_shingle.lua L44-73).
- **Prologue weapon levels**: the loaned weapons are reported to come back at the level they had (W31 L14; one source, T-PROLOGUE-XP), so prologue XP is not lost. Not needed for the route either way.
- **Bolts**: the Alpha has three sale points (M8), so a shortfall at the first offer costs nothing.

## Not in scope (no counter in the game)

Easter eggs: Insomniac moon, sunken Qwark statue, Dan figure (`stages.md` §E). Mentioned in steps as optional flavour only.
