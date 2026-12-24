# Research state — Deadlocked

- Scope: see ../intake.md (NTSC-U v1.00 on PCSX2; story on Hero, then Challenge Mode on Exterminator; 100% = in-game + RA set 10873, nothing excluded). Re-check OpenRAC's rac4 port when play starts.
- Current stage: **Stage 3 route skeleton written 2026-12-23 (`skeleton.md`), waiting on the owner.** Next: Stage 4 handbook, then phases.
- Disc: `source-notes/data/disc/deadlocked.iso` (from `Downloads\ratchetdeadlocked.chd` via chdman), SHA-256 dda48512…55a42b.
- Files: `intake-findings.md`, `data.md` (game data T1-T8, 15 gaps in §4), `stages.md` (35 stages; every RA id and the 304 collectible ids placed once; §D settles 13 source conflicts), `systems.md`, `missables.md`, `rates.md`, `endgame.md`, `difficulty.md`, `gate.md`. `../coverage.json` filled (133 + 304, steps empty).
- Stage generator (private): `source-notes/tools/stagegen/` (`placements.cjs` → stages.md section C and coverage.json; fails on any unplaced or doubled id). Edit the placements and rerun rather than hand-editing section C.
- Key findings: Dread Points gate the planets and Ghost Station's 250,000 needs nearly every side; first-win Dread Points total 354,000, so the Ace Hardlight card needs second wins (S17); data.md T4's medal colours are wrong (walkthroughs agree on Green/Blue/Gold/Black).
- Open (play): gate.md verify candidates 1-11 (alpha mod source in the story, CM carry-over, Mega flag order, skins, cut rows, two RA fallbacks, Mini-Turret capacity, Exterminator unlock point, story money, farm rate, nanotech off-by-one).
- Paste requests: P01-P04 received; none open.
- Cover image: supplied by the owner 2026-12-24 (`media/cover.jpg`).
- **Research gate passed 2026-12-23** (owner). Stage 3 skeleton next.
- **Stage 3 skeleton written 2026-12-23** (`skeleton.md`): 42 phases plus 00-setup (about 41 h), 10 handbook topics including 01-links; every coverage id named once in a phase's planned steps (generator `source-notes/tools/skeleton/`). Waiting on owner approval before Stage 4.
- **Stage 3 skeleton approved by the owner 2026-12-23.** Stage 4 writing started.
- **Stage 4 done 2026-12-23:** 43 phases and 10 handbook topics written; 437/437 coverage mapped, synced to coverage.json; verify items in to-confirm.md. Stage 5 next.
- **Stage 5 done, marked complete 2026-12-23:** two reviews (00–20 + handbook, 21–42), weapons and challenges databases (audit.md: 0 mismatches, 437/437 coverage), Deck preview at 1280×712 with no horizontal scroll. Open: play-only items in to-confirm.md.
