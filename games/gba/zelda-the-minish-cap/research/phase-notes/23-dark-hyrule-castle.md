# Phase notes — 23-dark-hyrule-castle

Research pass 2026-12-25 (batch 21–27), library and decomp only.

## Evidence

- Room order and puzzles: S001 sections 6.1–6.5 (full dark castle chapter), S002 w-dark-hyrule-castle, S003 dark-hyrule-castle. All three agree on: west wing (statue gate, tile maze 1, blade-trap four switches → key), basement cannons, Keatons, bombable west wall, Red Darknut throne room, Compass east, stairs under the throne, outer whirlwinds, Black Darknut, four tower keys (torches + Ghini, switch cross + Fire Wizzrobes, tile maze 2 + Ghinis, Red Stalfos + eye targets), four lock blocks → Big Key, Big Key door, timed Darknut run.
- Tile maze solutions: S001 gives both paths; I re-traced them as direction counts and wrote them in original form in `:::plan`. The second path is long; the reset switch fallback is in the step text.
- Timer: decomp `gameUtils.c` timer of 10800 frames (3 minutes) started by the script in the hall past the Big Key door; it counts only in the castle; on expiry it resets the timer flags and fades. Bells as the warning cue per S001/S002. What happens on expiry isn't pinned (soft reset advised).
- Fairy refills: S002 (sparks via Boomerang, south room of the entrance, pots by the Dungeon Map ledge).
- Reload point: castle entrance (reloading-in-a-dungeon rule; S001).
- Mode variants: DE Hero (3× damage, fairies heal 12, charms 5 min) from difficulty.md; Reborn hard levels remove heart and fairy drops (difficulty.md, mods.md).

## Decisions

- Black Darknut and the final Darknut trio are written as boss steps (threats + plan) since they're the castle's real tests; no separate boss exists before Vaati.
- No collectibles in the castle: map, compass and Big Key are not tracked in coverage.json, so the phase has no coverage lines.
- Step est sum 78m against a 75m budget.

## Coverage mapping

None (no tracked collectibles in Dark Hyrule Castle).

## To confirm

None.
