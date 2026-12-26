# Rates — Ratchet & Clank Future: Quest for Booty (PS3, Europe BCES00301 v01.01)

Updated 2026-12-25 (Stage 2). Prices, pools and thresholds are game data (`data.md`; tags as in `stages.md`). **No source times a grind or measures a bolt or XP rate.** The only observations are S001's checkpoints on Hard (50,000 bolts in hand at the treasure room; weapon levels at Slag 3 and 4). Every rate below is a **planning budget**, labelled as such, with its assumptions. Owner rules: intended farms allowed, glitches excluded, in-game saves only.

## 0. Time budgets per pass (planning budgets)

Anchor: the RPCS3 wiki's 3-4 h length (P04 L29), the two designer target times that survive in `difficulty.csv` (Prologue 950 s, Hoolefar 600 s for its first segment only; D§8), and the extra mod detours and puzzles.

| Pass | Budget | Notes |
|---|---|---|
| Prologue | 20 min | |
| Hoolefar, first visit | 75 min | five turbines, beacon; split at the turbines for the 90-minute phase limit if needed |
| Morrow Caverns | 45 min | Talwyn, Combuster mod |
| Island battle | 40 min | bay mods first (10 min), long battle |
| Darkwater Cove | 50 min | Gyro-Turbine, three riddles, Fight like a Pirate! |
| Lythoin Caves + Sprocket | 40 min | two mods, optional farm (R2) |
| Finale | 35 min | Alpha purchase, mod, four Slag fights |

Total ≈ **5 h 05 min** before any farm.

## R1. Bolts: 72,500

- **Need:** VersaBolt 10,000 (pass 2), map 12,500 (pass 4), Alpha Disruptor 50,000 (pass 4 to finale barge) (D§4).
- **Income (data):** pools 10,000 / 60,000 / 17,500 / 0 / 40,000 / 4,000 (D§7) plus fixed payouts in the battle (e.g. Skull Walker 750, Hothead 400, skinny pirates 300 each) and finale (300-550 per pirate).
- **Observed:** S001 (Hard, no farming) had 50,000 in hand at the treasure room in pass 5, after paying 22,500 (S001 L601). S003 says the Alpha can't be afforded before the end of the Cove (S003 L445-447). Both fit: the Alpha is bought at the Cove's Smuggler after Sprocket, or on the finale barge.
- **Planning budget:** **no bolt farm.** Smash every crate and kill everything on the way; buy the Alpha after Sprocket (S001 L656-659, S002 L241) or on the barge. Fallback if short at the barge: none known that pays well (floating heads pay 1 bolt, D§7), so the guide checks the bolt count after Sprocket and points at crate-heavy areas before leaving the Cove. T-BOLTS.

## R2. Weapon XP: six weapons to level 5 (10,651 XP)

- **Need:** level-5 thresholds (D§4); the Alpha needs none.
- **Observed:** S001 reached level 5 on five weapons by Slag 3 and on the Swarmers in Slag 4, using weapons over the wrench throughout (S001 L704-706, L722-723).
- **How XP is earned:** per kill, the same XP value the hero gets for that kill; Hard does not scale it (`confirm-code.md` #1, #3). Weapons cap at level 5. So big-XP kills (the battle's and finale's fixed payouts, D§7) should go to the weapon that needs levels, and wrench kills give weapons nothing (inference).
- **Farms (intended):**
  1. **Lythoin hot-heads**: the two pirates on ledges keep throwing floating heads until they are killed (S001 L617-620, L637-638); a self-refreshing crowd for the Swarmers and Predator, but each floating head is worth only 1 XP (D§7), so it is very slow: hundreds of kills for a few hundred XP. Spawns stop when you kill the throwers, so this is intended behaviour, not a glitch.
  2. **Morrow Caverns escape**: buccaneer waves after the weapons return, which do stop (W31 L14). For the Combuster and Grenade.
  3. **Hoolefar battle waves**: many enemies with large fixed payouts (D§7). For the Tornado and Ravager.
- **Planning budget:** use the newest weapons as main weapons on each pass and give them the high-XP kills. **No timed farm is relied on**; up to **15 min at the Lythoin hot-heads** is a top-up only for a small shortfall (assumption: it will not close a large one). Done when both read level 5 (Toxic Swarmers, Raptor Rockets). Skippable: if skipped, they can still level during the finale (S001), and the finale steps say which weapon to favour.

## R3. Hero XP: level 11 (15,000)

- **Need:** 15,000 hero XP (D§7).
- **Income (data):** pools 31,400 with per-pass XP limits (rewards depreciate past 1,200 / 2,000 / 3,000 / 4,000 / 6,000 / 3,750, D§7); battle and finale pay fixed XP outside the pools (e.g. finale skinny pirates 130, hunchbacks 330). Designer running total at the boss: 14,200 (D§11).
- **Planning budget:** **no hero farm.** Level 11 is expected during the finale, whose pirates pay fixed XP. Fallback: the Lythoin hot-head farm (R2) pays little (floating heads 1 XP; the hot-heads themselves 8 each, D§7); check the level before leaving the Cove. Done when the health bar reads 20. Level 11 is the cap (`confirm-code.md` #3).

## Exploit classification

| Method | Class | Why |
|---|---|---|
| Lythoin hot-head floating-head spawns | intended | Spawns are tied to living enemies and stop when they die (S001 L617-620) |
| Refilling ammo crates after Sprocket | intended | Placed by the designers around the arena (S001 L654-655) |
| RPCS3 Infinite Ammo patch | excluded | Cheat (`device-compat.md`) |
