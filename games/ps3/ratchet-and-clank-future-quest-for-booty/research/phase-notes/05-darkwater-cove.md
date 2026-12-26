# Phase note: 05-darkwater-cove (Stage 5 review, 2026-12-25)

Evidence: `stages.md` §B5; S001 L515-600, S002 L204-221, S003 L352-356, W33-W34; Lua `treasure_island/` scripts: `treasure_island.lua` (arrival autosave L60-64, weapons L84-88, beach door opened L316-319 and re-opened on load), `scene_organ_pirate.lua` L101-164 (sequences), `scene_drink_pirate.lua` L218-228 (tanks), `treasure_island.lua` (shadow eye volumes), `ti_battlefield.lua` (autosave at start L36 and end L192), `ti_checkpoints.lua`; `mobys.json` (0x74C positions).

## Steps
- `05-darkwater-cove-arrival`: Lua treasure_island.lua; S001 L520-525, S002 L205.
- `05-darkwater-cove-gyro-turbine`: S001 L536-540, S002 L207 and L357-359, S003 L352-356. This pass: `powerup_crate1` (instance 200) sits 53 units from `organ_pirate` among the left path's catapult pads, so it is the Gyro-Turbine (T-TI-CRATES). Verify kept and reworded (T-COVE-RETURN): no script closes the paths once `completed_treasure_island` is set, and the beach door re-opens from the save; geometry is play-only.
- `05-darkwater-cove-tune`: **sequences confirmed from the script** (1,2,3,4,1 / 1,2,4,1,2,3 / 1,4,3,2,1,4); S001 L544-555.
- `05-darkwater-cove-brew`: script order yellow-blue-third, third-red-yellow, third-blue-yellow, where the third tank's internal name is purple; S001 L566-572 and S002 L214-217 both call it green, so the step keeps green (what the player sees).
- `05-darkwater-cove-shadow`: S001 L579-592, S002 L219; eye volumes in the script.
- `05-darkwater-cove-fight-like-a-pirate`: S001 L595-600, S002 L221; Skull Walker 260 HP (D§7).

## Gaps
- T-COVE-RETURN (play-only).
