# Phase notes — 12-annihilation-nation-2

Research pass 2026-12-23. Evidence: stages.md §B 14, §D (visit order); data.md P2-1 (prizes, unlock tree, story-event exception for Scorpio, eight-time champ = Suicide Run + The Annihilator won); S001 L2952-3015 (M28-29, Maze of Blaze bolt), L6200-6395 (challenge list and tree, Scorpio and Twins); S002 B2712-2780 (BBQ Boulevard layout, Scorpio), B3622 (#14 Maze of Blaze: take the right-hand button).

## Decisions
- `ra-it-s-you` moved from the BBQ step to the Scorpio step: the Courtney meeting is the Scorpio story event (P2-1 event 1) and both guides place the cutscene after Scorpio.
- Suicide Run's prerequisite (Pyro Playground) is won in 06; Cremation Station needs Maze of Blaze (P2-1).
- Arena deaths: whether they count toward the 50-death limit is unknown (skeleton choice), so the steps say to quit a failing run instead of dying.
- Phase est lowered 80m → 70m (step budgets sum to 68m).

## Verify
- `12-annihilation-nation-2-map-check`: planet-unlock order after Daxx (data.md P2-11 not decoded; S001 and S002 differ). Route follows S001's chart; S001 says Scorpio also gives the Holostar coordinates, S002 that the Daxx facility gives the Obani coordinates, so both are likely offered. Next: read the map in play.

## Verify pass 2026-12-24 (game data)
- `12-annihilation-nation-2-map-check` still open: `unlock_planet` (01:0x449A50) found, but most unlocks come from a shared class-3950 object whose target planets are set at run time (data.md P3-7).
