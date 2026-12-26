# Difficulty — Ratchet & Clank Future: Quest for Booty (PS3)

Updated 2026-12-25 (Stage 2). Tags as in `stages.md`.

## What "max difficulty" means here

**There is a difficulty select: Easy, Medium, Hard.** It is picked at New Game (S001 L186-189 quotes the three flavour lines; S002 L134; D§8 front-end strings) and can be changed later from the pause menu (D§8 "Set the level of difficulty."; W20 L37 citing the manual). Intake rule: if a select exists, use the hardest. **Max = Hard, chosen at New Game and never lowered.** There is no Challenge Mode or other replay (D§8; W01 L38; S002 L456-458), so no second pass.

Hard is open from the start, with no unlock check (`confirm-code.md` #1, medium-high confidence: front-end Lua read by its constants; S001 L194-197 played it from New Game). Changing the setting mid-game only stores the new value, which applies on the next frame, with no lockout or penalty (`confirm-code.md` #1).

## What Hard changes

| Lever | Evidence | Value |
|---|---|---|
| Ratchet's weapon damage | Each setting pins the difficulty rating (Easy 0, Medium 5, Hard 10), overriding the hidden adaptive rating. Medium is ×1 throughout; Easy is the inverse of Hard | Hard ×0.5 (`confirm-code.md` #1, high) |
| Damage to Ratchet | same | Hard ×2 (`confirm-code.md` #1, high) |
| Health pickups | same; 5 HP base | Hard ×0.5, so 2.5 HP (`confirm-code.md` #1, high) |
| Ammo per crate | same | Hard ×2 (`confirm-code.md` #1, high) |
| Pickups spawned per crate | a further factor | Hard ×0.5, Easy and Medium ×1 (`confirm-code.md` #1; medium confidence on which pickup it affects) |
| Enemy behaviour | A few behaviours branch on the setting (which enemies was not mapped) | `confirm-code.md` §1 |
| Slag's pistol (finale) | Lua prologue/finale_boss_slag.lua: `get_difficulty()` 3 → bullet values 20 and 10, against 20 and 5 on Medium and 15 and 2 on Easy (D§8) | data |
| Other script branches | Only the Slag fight reads `get_difficulty()` in the 129 level scripts (D§8) | data |
| Bolts and XP | Not scaled by the setting | `confirm-code.md` #1 (high: no scaling in the readers found) |

S001's view after playing on Hard: the setting changes the fights, not the route (S001 L194-197).

## How Hard shifts the route

- **Health:** a hit costs double and health pickups heal half (`confirm-code.md` #1), so hero levels matter. Level 11 (20 nanotech) is the target; the wrench's damage also scales with Ratchet's HP (D§4).
- **Ammo:** ammo per crate is doubled on Hard, but weapon damage is halved (`confirm-code.md` #1), so more shots per kill. Keep the Fusion Grenade and Nano-Swarmers for crowds (every walkthrough's pick: S001 L449-452, L651, L671; S002 L239, L249).
- **Big fights:** the island battle (long, waves plus two cannon duels), Fight like a Pirate!, Sprocket and the four Slag fights are where Hard bites. Readiness is handled by step fallbacks (hard rule 4), not by `verify`.
- **Alpha Disruptor:** 796 power per shot with pierce once modded (S002 L338, L341); buying it before the finale makes the Slag fights much easier (S002 L239, L249). Affordability: `rates.md` R1.
- **Levels:** weapon levels reach 5 during normal play on Hard (S001 L704-706), so no grind is forced by the difficulty; any shortfall uses the farms in `rates.md`.
