# Phase note: 02-quantos (Stage 4, 2026-12-26)

Evidence: `stages.md` ST-02, §H C-ST8 and C-ST11; `missables.md` M18; S002 L742-825 (walkthrough), L2355-2367 (gold bolts 9-12), L3021-3031 (Zoni 1-3), L3341 (Blast mod), L2721 and L2727 (Cold Killer, Terrible Tourist); IGN 008-014; S004 (Wrenchmaster, Cold Killer, Terrible Tourist); `data.md` §4 (Bomb 1,000 and Eruptor 4,000 open at Zolar; Mr. Zurkon only teased here) and §7 (Zolar bolt pool 8,250); `collectibles.txt` (segments: bridge GB 2, rescue GB 1 + mod, village GB 1 + Z 3); Lua `ZOLAR_FOREST/global_zolar.lua` L144-148 (`on_num_alive(VILLAGE_BREAKABLES, 10)` awards Terrible Tourist; global, active all visit); `enemy.csv` (Zolar Walker 60 HP, Nefarious dropship 60 HP); text bank (skill-point descriptions, mission names).

## Steps
- `02-quantos-forest`: IGN 008 and S002 L754-768 agree on the route, both cranks and the first vendor (Bomb 1,000). Hover ramp and its bolt need the Hoverboots (IGN 008, 045; S002 L2363): phase 08. Wrenchmaster at the pack behind Qwark's second wall (IGN 008), backup in the swamp (IGN 009). Wrench throw R2 + ■ (IGN 008, text bank "Throw Ratchet's wrench with ... + ...").
- `02-quantos-children`: IGN 009 and S002 L768-776; gold bolt 2 IGN 009 and S002 L2367; Blast mod IGN 009 ("third ledge") and S002 L3341 ("after the second small moving platform", clockwise). Cold Killer: text bank "Destroy 100 zyphoids in Zolar Forest"; farm the flowers at the escort (IGN 010) and the swamp flower (S002 L770). Escort route IGN 010, S002 L778.
- `02-quantos-buy`: IGN 010 (vendor at the foot of the elder's stairs, Eruptor 4,000); data sale rows (both open at Zolar, C-ST8). S002 says Mr. Zurkon is for sale in the village; data says only teased here and on sale on Vorselon's ship (IGN 019): data wins, so Zurkon is bought in 03. Full-breath Eruptor shots: S002 L850 and L866.
- `02-quantos-temple`: IGN 011-012 and S002 L790-800 (traps, vessel, Zoni 1 in the vessel room, Zoni 2 back at the entrance). It Belongs in a Museum on taking the vessel (IGN 011; `facts.md` C1). Trap moves in `:::plan`.
- `02-quantos-defend`: IGN 013, S002 L804-812; walker beam and cover block both sources. Strafe = L2 (IGN 020, 022).
- `02-quantos-village`: Zoni 3 in the armoury after the battle (IGN 013, S002 L816, L3031). Terrible Tourist: Lua threshold 10; breakable list S004 and S002 L2727; easy-to-miss spots IGN 014. Stairs bolt IGN 010 and S002 L2359.
- `02-quantos-aphelion`: IGN 014 (teleport to the crash site, ship pulled free, log bolt); S002 L2355 (same bolt, filed as a return).

## Decisions and route changes (for the coordinator)
- **Order changed inside the phase:** the village step now comes after the battle, not before it. Terrible Tourist and the stairs bolt are done in one sweep once the armoury walkway and plaza are open (IGN 014 names the plaza below that walkway as easy to miss).
- **Coverage moved:** `zoni-zolar-3` is in `02-quantos-village` (the armoury Zoni is caught after the battle), not in `02-quantos-temple`. Please map it there in `coverage.json`.
- `sp-wrenchmaster` stays on `02-quantos-forest` as planned; the children step names the swamp as the backup.

## Gaps
- None that change what the player does.

## To-confirm
- None added in this phase.
