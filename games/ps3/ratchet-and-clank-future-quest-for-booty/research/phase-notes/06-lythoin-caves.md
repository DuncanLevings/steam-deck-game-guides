# Phase note: 06-lythoin-caves (Stage 5 review, 2026-12-25)

Evidence: `stages.md` §B5 (Lythoin); S001 L602-659, S002 L223-241, S003 L395-400 and L431-435, W35; Lua `treasure_island/vc2_gameplay.lua` (checkpoints, cranks, Sprocket trigger autosave L225-228, half-health Hot Heads, refilling ammo spawners, exit sets `completed_treasure_island` L285-291), `vc2_scene_shingle.lua` L44-73, `scene_smuggler.lua` L299-317 (Alpha with autosave); `mobys.json`; pools D§7; `rates.md` R1.

## Steps
- `06-lythoin-caves-zero-kelvin`: S001 L605-609, S002 L224 and L365-367, S003 L431-435. This pass: `powerup_crate` instance 147 is 41 units from `vc2_entrance_viper1` among the entrance crates: the Zero-Kelvin pickup. Verify reworded (T-LYTHOIN-BACK): the caves' door-close calls are commented out and the first crank stays turned on reload, but geometry is play-only.
- `06-lythoin-caves-caves`: S001 L612-628, S002 L226-230. Circle glyph fixed (○ → ●).
- `06-lythoin-caves-dual-target`: S001 L630-635, S002 L230 and L361-363, S003 L395-400. This pass: `powerup_crate` instance 517 is 16 units from `wrench_spring_pad`, 28 from `vc2_hothead_gratedoor` and 56 from `vc2_boltplatform2_boltcrank`: gate, spring pad, last crank, as the step says.
- `06-lythoin-caves-farm`: floating-head payout 1 XP/1 bolt (D§7); optional grind has est, grants, ifSkipped, affects, Done when.
- `06-lythoin-caves-sprocket`: Lua vc2_gameplay.lua (half-health reveal, ammo spawners, doors open on death); S001 L641-655. Learn link now points to the renamed handbook heading.
- `06-lythoin-caves-alpha`: Lua scene_smuggler.lua (stay option, autosave). **Verify removed** (T-BOLTS): designer pools before the barge total 127,500 bolts against 72,500 needed, and S001 on Hard held 50,000 at the treasure room after paying 22,500 (S001 L601); the step keeps its count and the barge fallback.

## Gaps
- T-LYTHOIN-BACK (play-only).
