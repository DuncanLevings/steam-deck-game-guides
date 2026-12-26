# Phase note: 11-battleplex-bronze-silver (Stage 4, 2026-12-26)

Evidence: `stages.md` ST-13, §D; `acit_tables.txt` Arena (order, prereqs, prizes, bolts); S002 L1366-1468 (lobby, Bronze, Silver), skill points L2735-2787 and Round Trip L2593; IGN 075-077; vendor D§4/D§6 (Groovitron 22,000, Thermaflux 50,000); text bank (Interception, Party Crasher 50 dancing, Impatient Champion < 45 s, Praetorian Guard, Round Trip); `difficulty.md` (sinking platforms faster on Hard); D§7 arena XP pool 0.

## Steps
- `11-...-buy`: IGN 075 (vendor positions, prices), `difficulty.md` armour first. Moved to the start of the phase: the Groovitron helps Death From Above and the War Grok (S002 L1402, L1412; IGN 076).
- `11-...-bronze`: IGN 076, S002 L1382-1404. Interception method S002.
- `11-...-bronze-final`: IGN 076, S002 L1412-1416; WB003 not needed.
- `11-...-silver`: IGN 077, S002 L1440-1460; Box Basher prize (arena SILVER_4). Party Crasher method S002.
- `11-...-impatient` (new, optional): S002 (easier with RYNO V).
- `11-...-silver-final`: IGN 077, S002 L1464-1468.
- `11-...-round-trip`, `11-...-praetorian` (new, optional): text bank conditions; S002 methods.

## Changes from the skeleton
- `sp-party-crasher` moved from the buy step to the Silver step (50 dancing kills need fights, not a purchase).
- `sp-impatient-champion` moved from the Silver step to a new optional step; `sp-round-trip` and `sp-praetorian-guard` moved from the Silver final to new optional steps (Round Trip needs the Spiral, the final's prize; Praetorian Guard is a wrench-only replay). Each has an `ifSkipped` pointing at part 27.
- Quantum Reflector is reached at Bronze 2 (21st Zoni); ticked in the Bronze final step as planned.

## Gaps
- None needing `verify`.
