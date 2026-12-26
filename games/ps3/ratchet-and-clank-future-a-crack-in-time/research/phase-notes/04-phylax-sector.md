# Phase note: 04-phylax-sector (Stage 4, 2026-12-26)

Evidence: `stages.md` ST-05, §C (Axiom barrier 6 Zoni), §E; `missables.md` M7, M8; S002 L892-928 (space missions, depot), L2373, L2383 (gold bolts 13-14), L3037-3049 (Zoni 4-6), L3349 (Beam mod); IGN 023-031; `collectibles.txt` (SS1: moon A GB + Z, B Z, C Z, X GB, Y mod); `data.md` §10 (Thrustmaster 500 at 6 Zoni, `give_reward()`); Lua `SPACE_SECTOR_2/functions.lua` L229, L342 (barrier needs Thrustmaster); text bank (mission names, "Thrustmaster 500 is needed to defeat the Barrier Satellites. Collect six Zoni").

## Steps
- `04-phylax-sector-alpha`: IGN 024, S002 L2373 and L3037 agree (lone round building, crank by a door, crater with four arrows between pad and building).
- `04-phylax-sector-beta-gamma`: IGN 025-026, S002 L3043-3049 agree on each course; Beta lies in the depot's asteroid field (IGN 025). Course moves in `:::plan`.
- `04-phylax-sector-sigma-tau`: 50 kills each, prize added automatically (IGN 027-028, S002 L2383, L3349). Moon X = Sigma GB, moon Y = Tau mod (CT and both walkthroughs). Mod name from `coverage.json` (Pistol: Beam Chamber).
- `04-phylax-sector-smuggler`: IGN 030 and S002 L894-898: shield drops after 20 fighters, 1,000 bolts paid automatically, schematics talk opens the RYNO quest. S002 calls the target a satellite and IGN a ship, so the step says "the shielded target marked on the radar". Ace Pilot is left for later (needs the Quantum Reflector, `stages.md` §F).
- `04-phylax-sector-depot`: IGN 029, S002 L918-924 (15 asteroids, gas hurts, 1,000 bolts). Zolar 3 + Phylax 3 = 6 Zoni gives the Thrustmaster 500 (data). Tow waits for 12 Zoni (IGN 031, S002 L900; Lua SS3 gate) and goes in 08 (`skeleton.md`). Warping to Vela opens Great Clock Sector Two first (S002 L926-991; GC2 entry is data-driven, `confirm-code.md` §7).

## Gaps
- None that change what the player does.

## To-confirm
- None added in this phase.
