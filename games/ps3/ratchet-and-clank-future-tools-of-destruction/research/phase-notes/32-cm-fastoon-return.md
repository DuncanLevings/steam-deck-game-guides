# Phase notes: 32-cm-fastoon-return

Stage 4, 2026-12-24.

## Evidence used
- Cannons and Cover Talwyn: S001 L3477-3505, S002 L4745-4790 (two cannons on the main platform, Hover-Saucers, four respawning ammo crates under the gear structure, canyon Swingshot and Versa-Targets, Gravity Ramp room, central tower zip-line).
- Court: S001 L3507-3560, S002 L4795-4852 (bridge vendor, Gravity Ramp by the Tachyon screen, three-vendor room, button door, Decryptor speed puzzle, tri-pads and bolt crank, forcefield, two red pads).
- Court fights repeat: `fastoon_return/scripts/battle3.lua` loads `enemies` outside the mission-3 window; `enemies.lua` re-arms `FX_barrier_totem2` and the Court segment until `LVL_FASTOON_RETURN_BOSS_1`; S001 L3562-3567 (Court enemies respawn when you return). Pads cutscene calls `complete_mission(... FINDTACHYON)` without setting the boss flag.
- Allies dance only while fighting; Fastoon return is one of the spots: S002 L5046-5052.
- Highest spawned weights of any planet level: `level.csv` RETURN.

## Decisions
- The "time one wave section" plan uses the Court (repeatable) rather than Cover Talwyn (mission-gated, one-off); Cover Talwyn is still timed as a free comparison.
- Strong warning against the chamber doorway in the Court step body.

## Verify
- None (Court repeat supported by both the scripts and S001).
