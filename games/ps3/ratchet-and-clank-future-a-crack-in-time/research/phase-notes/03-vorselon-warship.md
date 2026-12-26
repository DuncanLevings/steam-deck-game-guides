# Phase note: 03-vorselon-warship (Stage 4, 2026-12-26)

Evidence: `stages.md` ST-03/ST-04, §H C-ST4; `missables.md` "Not missable, checked" (holo-plan 1 on the unavoidable path); S002 L826-891 (walkthrough), L2873-2883 (Phylax skill points), L3461 (holo-plan 1); IGN 016-022; `data.md` §4 (Mr. Zurkon 6,000, sale opens on Galacton) and §7 (Galacton visit-1 bolt pool 12,000); `enemy.csv` (Vorselon first fight 350 HP); `confirm-code.md` §4 (For a Rainy Day above 9,999 collected, spending never lowers it); text bank (mission names; U-turn prompt "pull back on [stick]"; skill-point descriptions "Do 5 U-turns within 20 seconds", "Destroy 20 fighters in a row without firing a missile").

## Steps
- `03-vorselon-warship-dogfight`: 25 fighters (IGN 017, S002 L840); R1 blasters, L1 missiles, shots destroy projectiles and mines (both). U-turn with the right stick pulled back (S002 L2879, IGN 017, text bank prompt). Stockpiler during this fight (IGN 017 sees it at the 20th kill; S002 L2883). Landing ▲ and autosave (IGN 017).
- `03-vorselon-warship-zurkon`: route IGN 018-019 and S002 L846-856; vendor in the chamber after the combined-robot room (IGN 019; S002 L856 calls it the weapons vendor); price 6,000 (data, IGN 019; S002's 4,000 is the earlier-game-save discount, C-ST4). Second vendor before the lift (IGN 021) is the fallback. The two sources count the thrusters differently (IGN: one run, then a bridge; S002: two runs, then a bridge), so the plan describes the rule, not a count.
- `03-vorselon-warship-infiltrate`: IGN 019-020 and S002 L856-878. Holo-plan on the floor of the Central Hub corridor (IGN 019; S002 L862 "swing your wrench at the glowing hexagon"; CT GALACTON FIRST_TIME R 1). Eruptor ammo from bursting crates (S002 L874). Laser sequences in `:::plan` (IGN 019 detail, S002 agrees in outline).
- `03-vorselon-warship-vorselon`: IGN 021 (vendor before the lift) and 022; S002 L884-888. Threats from both: orb streams, orbs on marked spots, invisibility, laser in the last part, no nanotech, ammo crates at the sides. Zurkon tracks him while invisible (S002 L886). Fandom WB004 agrees on teleport, invisibility, beams and spheres.
- `03-vorselon-warship-bolts`: executable rule; Zolar pool 8,250 plus Galacton 12,000 puts the 10,000 line inside this phase on a full-crate route (estimate from pools, not measured), so the step falls back to "it pops in the next phase".

## Decisions and route changes (for the coordinator)
- **Order changed inside the phase:** `03-vorselon-warship-zurkon` now comes before `03-vorselon-warship-infiltrate`, because the vendor stands before the Central Hub where the holo-plan lies. The Zurkon step also carries the route from the landing to that vendor.
- Phase est 50m → 55m (step budgets 53m).

## Gaps
- None that change what the player does.

## To-confirm
- None added in this phase.
