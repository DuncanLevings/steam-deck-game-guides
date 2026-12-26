# Phase note: 01-prologue (Stage 5 review, 2026-12-25)

Evidence: `stages.md` §B1; S001 L210-233, S002 L136-145, W26; Lua `prologue/main.lua` L37-42 (six weapons given with XP 0 at the start), `npc_island/island_training.lua` L27-32 (taken); pools D§7 (10,000 bolts, 2,400 XP); `rates.md` R2; XP thresholds from `weapon.csv` (D§4).

## Steps
- `01-prologue-first-ship`: route S001 L210-226, S002 L136-141; electrified pirate S001 L224, S002 L141. **Verify removed**: the loan weapons keep their XP. EBOOT this pass: `hero_take_weapon` (core 0x1b5e80 → 0x34f2d0) only zeroes ammo (+8) and clears the owned byte (+16); `hero_give_weapon` (0x1b6028 → 0x34f348) sets owned and re-levels from the stored XP, and its XP argument defaults to −1 (keep) when omitted (wrapper 0x1ef7f4). The story's returns (`viper_caverns/main.lua` L902-904, `scene_battle_mayor.lua` L77-81, `treasure_island.lua` L84-88) omit it. Agrees with W31 L14.
- `01-prologue-second-ship`: turrets S001 L228-229, S002 L142-145; turret crash note from `device-compat.md`.

## Gaps
- None.
