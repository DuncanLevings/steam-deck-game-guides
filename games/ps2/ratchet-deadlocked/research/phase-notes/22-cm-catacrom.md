# Phase notes — 22-cm-catacrom

Research pass 2026-12-23. Evidence: stages.md C02; data.md T4 (CM prizes ×5.3), T5 (card conditions), T7 (nanotech: CM steps from 91); skill_points_us.json (Tough As Nails: "a Catacrom mission on Exterminator"); S003 L316-321, L1695-1713 (cards only in CM, only on a fly-in from a planet, not from the Battledome); S002 B568-623; S001 L669-724; R-A01 L296 (Brainwash-only wording), L1614 (10 Exterminator wins).

## Decisions
- Tough As Nails on the first Catacrom win (Valley of Heroes) rather than S003's Rise Up: any Catacrom challenge qualifies per the disc text.
- Brainwash-only run on On the Prowl (on foot; the Landstalker is only the finish point). Brainwash on Magma Cannon follows S003 L588.
- 10th Exterminator win = the last Catacrom side (3 Marauder + 7 Catacrom).
- Ace Hardlight fallback: replay big Dread Point sides (DP halve per win, no CM branch, T4).
- Est lowered from 70m to 60m (sum of steps).

## verify
- `22-cm-catacrom-cards`: whether max health reaches 101 by the first fly-in (gate item 11; T7 off-by-one, XP per kill not decoded). The step tells the player the card comes on a later fly-in if not; phase 30's card step re-checks.
