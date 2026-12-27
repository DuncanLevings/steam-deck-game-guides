# Phase note: 10-thram-fuel-station-and-islands (Stage 4, 2026-12-27)

Evidence: `stages.md`; Lua `SWAMP_WASTELAND/.../zone_sw_gp_02.lua` (horn thresholds 10/40/100 at 619-625; total = held + sold at 839-856; fuel trade scene, +1,000 bolts, then StartRescueBirdMission; satellites fuseSat1-3 give vault keys 2-4 at 4,000 bolts each, fuseSat4 = story bridge, no key; vault_key_1 and vault_key_5 placed in the open; fuel max 35, fuelstation_1-5, regen after 10 s grounded up to 3); `vendor.csv` via D§4 (Warmonger 70,000, Vortex Grenade 75,000); W053, W006, W026 (gold bolts), W008 and W075 (holo-plans), W014 (Jetpack Maverick, Death Defying); P01, P02, P03 Thram sections.

## Steps
- `-collect-horns-40-restore`: Lua thresholds and horn sale rule; W006. 100 = 40 fossils + 20 gargathons x3 (fossil_3_12 is the parrot fossil).
- `-buy-vortex-grenade-warmonger`: D§4 prices; reward amounts from the Lua.
- `-jetpack-both-thram-gold`: W026, P02 (tower beside the Smuggler's ship; arched root north of the start).
- `-fly-under-15-root`: W014, text bank. Death Defying fallback for 05 added here.
- `-pick-up-two-vault`: Lua key placement; W053 and P02 locations (rock at NE tip on foot; plateau by the crashed cruiser; NE island hoverboot satellite). Counter target 3 assumes 08 took the on-foot key (`vault-key-1`); the step offers it as a fallback without collecting the id again.
- `-jetpack-both-island-holo`: W008, W075, P02.
- `-collect-raritanium-crystals-thram`: W003 count (7); one satellite also spawns 2 (Lua fuseSat1). verify.

## Changes from the skeleton
- None to ids or covers. Wording notes that sold horns count toward 100.

## To-confirm
- **Thram raritanium positions.** Tried: W003, W053, P01-P03, Lua (crystal objects aren't named by area). Untried: play.
