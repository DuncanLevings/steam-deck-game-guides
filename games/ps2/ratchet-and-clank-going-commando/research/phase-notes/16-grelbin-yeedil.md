# Phase notes: 16-grelbin-yeedil

Research pass 2026-12-22, from the library only.

## Evidence used
- Grelbin revisit: S004 L3507-3545; bolts S004 L4210-4235, F02 #36-38; Be a Moon Child S004 L4452-4458, L3644-3650, F01 (101, Mapper), RA (100), data.md P2-3 (award when no moonstone is left).
- Yeedil: S004 L3653-3745 (route, timed room, bosses, RYNO II); bolts S004 L4237-4252, F02 #39-40; Infiltrator answer S004 L4784-4790.
- Final boss: S004 L3700-3745 (rolls, floor smash with Troopers, eaten objects give missiles/meteors/bombs, Hover Tanks; Charge Boots, Shield Charger, Kilonoids, Megaturret).
- Per-run counters: R-A01 L2487-2531 (500/1,000 swings, manual save, reset in New Game Plus; fewer than 50 deaths, reset in New Game Plus); missables.md.
- Challenge Mode choice: data.md P2-6 (Yeedil offers go back / Challenge Mode), F05 (Circle = Challenge Mode, Cross = time warp), S004 L3742-3745 ("press O").

## Decisions
- Wrench swings: a counted set of 1,100 by the Yeedil vendor followed straight away by Save Game, so the achievements don't depend on uncounted swings across the run. No in-game counter exists to check.
- Cautious Commando: its own step after the boss (one outcome per step); the death tally is the player's own. Fallback: a fresh tally in run 2, since the counter resets with Challenge Mode.
- Dismantling the Mutant is left to phase 24, as planned.
- Story checklist before Yeedil: deaths, 38 platinum bolts, 10 boosts, planet skill points, museum, armour order.
- est raised 70m → 90m (sum 92).

## verify
- `16-grelbin-yeedil-cautious`: whether a Challenge Mode finish can still award it, and whether space-combat losses count as deaths. Tried: R-A01, R-A02 p1, missables.md, data.md P2-6 (four zeroed player-block fields are candidates; counters not identified). Next: the counter addresses in a data pass, or on device.

## Needs elsewhere
- A death tally must start at the beginning of run 1 (phase 01 or 00-setup) for this phase's check to work.

## Settled from the game's code (2026-12-22, data pass 3; details in data.md §5 P2-5)
- `16-grelbin-yeedil-cautious` (still open): not settled. The RA condition isn't in local evidence, and the death counter's address is still unknown (data.md P2-6 lists four zeroed player-block fields; two of them turn out to be the crystal and moonstone counts, v1.01 0x1A7A1A and 0x1A7A1C, so the candidates are 0x1A7A10 and 0x1A7A14).
