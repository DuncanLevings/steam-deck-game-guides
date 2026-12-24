# Phase notes: 40-cm-titan-levels

Stage 4, 2026-12-24, from the pack's source library only.

## Evidence used
- Titan XP 8,000 per level, RYNO 14,300: data.md §4. 20% rule and restart trick: R-A01 L2574-2578 (classified intended in systems.md). RESTART CHALLENGE / QUIT CHALLENGE menu: text bank 445-446. Quick select arrangement: S005 (Inventory, ○).
- Tyhrranoid Recycling as the dense room: S003 K287-291 (90+ Tyhrranoids).

## Decisions
- Done condition = every Titan at V.3 and RYNO at V.3; 41 finishes with saves.

- Confirm pass (D01 code, `confirm-code.md` §3, §6): a won challenge pays ×0.25 of its XP pool and drop-bolt pool (not 20%); Challenge Mode start clears every arena, Gadgebot and vehicle win; CM XP pools are fixed per arena (3,500 / 3,800 / 4,000 / 4,400 / 5,000). Setup now asks the player to judge runs needed from one run's XP.

## Verify
- 40-cm-titan-levels-grind: narrowed to whether XP earned before Restart Challenge is kept (XP is added per kill, no rollback seen, restart path not traced). Next: watch a Titan's XP across a restart on device.

## Farm rework, 2026-12-24 (game code)
- Evidence: arena CM XP pools 3,500/3,800/4,000/4,400/5,000, ×0.25 once won (data.md §9, §13); weapon XP k² rule gives Titans ×1 and the RYNO ×16/×9/×4 in CM (`confirm-code.md` §8.12). Ratchet needs 333,600 − 100,000 (story first wins) − 20,700 (run's five first challenges) = 212,900 after phase 39; Titans need 192,000.
- Decisions: the old plan kept Tyhrranoid Recycling unwon, which would have locked the Mess Hall Mega (prerequisites 2-4). Now the 19 unwon challenges are all won except Battle Royale (Breakout Mega, no dependents). Phase 40 = restart test + 14 wins (54,000 XP, 127,000 bolts) at about 6 min each; 90m kept. The restart verify moved into step 1 as a test, with the fallback in 41.
