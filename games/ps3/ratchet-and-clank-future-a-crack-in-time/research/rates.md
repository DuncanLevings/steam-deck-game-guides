# Rates — Ratchet & Clank Future: A Crack in Time (PS3, USA BCUS98124 v01.01)

Updated 2026-12-26 (Stage 2; executable pass, `confirm-code.md`). Prices, pools, prizes and XP thresholds are game data (`data.md`, D§n; weapon names per C6 in `systems.md`). **No source in the library times a grind or measures a bolt or XP rate.** Checked: S002 (General Tips L636-700, the only farm method), S005 (notes L100-113, BT17, Terraklon Assassin, GT03-GT05), T01, WH003, WH006, WH011, WH017, WH023, and a text search of the IGN pages (S003) and S004 for farm / experience / multiplier / grind. So every rate below is a **planning budget**, labelled, with its assumptions; times are budgets, never `verify` (hard rule 4). Owner rules: intended farms allowed, glitches excluded, in-game saves only.

## 0. Time budgets (planning budgets)

Anchor: none sourced; budgets assume a guided run at max difficulty with the collectibles and skill points that fit each visit. Phases stay under about 90 minutes, so the long stops split at mission boundaries.

| Stretch | Story (Hard) | CM | Notes |
|---|---|---|---|
| Great Clock A, Zolar Forest | 65 min | 45 min | 4 gold bolts, 3 Zoni at Zolar |
| Phylax sector + Vorselon's ship 1 | 45 min | 30 min | 5 moons, 3 missions |
| Great Clock B | 40 min | 25 min | 5 bonus puzzles |
| Vela sector, Molonoth, Axiom City | 130 min | 90 min | Hoverboots exam, Ectoflux |
| Great Clock C | 50 min | 30 min | 8 bonus puzzles |
| Korthos sector, Krell, Battleplex (Championship I), Tombli | 240 min | 150 min | 15 cup challenges, 6 space missions, Thermaflux |
| Vorselon's ship 2, Great Clock D | 70 min | 45 min | |
| Bernilius, Valkyrie Citadel, Nefarious Station 1, Gimlick | 175 min | 120 min | Hyperflux |
| Nefarious Station 2, Great Clock E (final boss) | 45 min | 40 min | |
| Post-game: Corvus, Raritanium Cup, Vorselon 3, museum, clean-up | 180 min | – | includes My Blaster attempts |

Story ≈ 17–18 h with collectibles; CM ≈ 10 h before farms.

## R1. CM bolts for the Omegas (5,105,000)

- **Need:** 5,105,000 (the ToD discount never applies to Omegas, settled by the executable, `confirm-code.md` §12). Story purchases (666,000) are covered by story income without a grind (`endgame.md`).
- **Income in one CM run (data, before the multiplier):** carry-over ≈ 0.4 M from the story; level pools 897,350 (assumed equal to the story's); Battleplex **×5** in CM (settled by the executable, `confirm-code.md` §3, §11; WH011's ×10 is wrong): the cup win counters reset in CM, so the first CM win of each challenge pays the full prize ×5 = **760,000** for the 152,000 set (T-CMARENA settled); boss bounties (Azimuth 3 × 50,000, Nefarious 25,000, Vorselon 2 10,000, etc., `enemy.csv`; whether inside the pools is EBOOT-only).
- **Multiplier:** up to ×20, grows with kills while Ratchet takes no damage (WH011 L141; WH014 Gameplay; TX L3051). **Settled by the executable** (`confirm-code.md` §3): CM only; at ×m it takes 2m kills to reach ×m+1 (×1 → ×20 = 380 kills); any health loss resets it to ×1; it multiplies enemy-kill bolt drops (crates not traced). In CM there is no level-pool falloff on bolt drops.
- **Planning budget:** average ×3 on pools (assumption: hits reset it and later steps need more kills, as in ToD) → about 2.7 M; plus 0.76 M Battleplex and 0.4 M carry ≈ **3.9 M from the run**; shortfall **1.2–2.5 M**, farmed by:
  1. **S002 multiplier crate loop (intended):** replay the Gold Cup's 100-enemy challenge (The Quick and the Dead, Gold challenge 3; corrected 2026-12-26, Endangered Species is a 3-minute survival: 100 enemies in 2 minutes, WH023 L233, L260) until the multiplier reads ×20, then fly to Krell Canyon (Lumos) or Gimlick Valley (Morklon) and sweep the crates on Hoverboots, then the other level, repeating (S002 L660-673). Budget **1–2 M bolts/h** (the multiplier applies to enemy-kill drops, settled; assumption: crate bolts are multiplied too and crates refill when a level is re-entered, as S002's loop implies; measure on the first loop, **T-FARM**).
  2. **Battleplex prize replays in CM (intended):** replay prizes ×5 (settled by the executable): the second win of a challenge pays round((prize × 0.33 + 25) / 50) × 50, later wins the same with 0.1, each ×5 (e.g. Endangered Species 12,500, Overkill 41,250 per WH023's replay column). Budget **0.25 M/h**. The multiplier does not touch prizes (the prize code has no multiplier).
- **Done when:** all 17 Omegas bought. **If skipped:** the last Omegas (RYNO V 1,000,000 first) stay unbought; no trophy depends on them.

## R2. Bolt trophies (10,000 / 50,000 / 250,000 / 1,000,000 collected)

- Count bolts **collected**, spending included (S005 GT03 L853-860; T01; WH003 L148). **Settled by the executable** (`confirm-code.md` §4): every positive bolt gain adds to `StatId.Bolts`; spending never lowers it; thresholds above 9,999 / 49,999 / 249,999 / 999,999.
- Story income ≈ 1.05–1.1 M (pools 897,350 + Battleplex 152,000 + gold-bolt rewards, missions, puzzles) → **Thrifty lands in the story** (S005 reached it just before the final battle). **No grind.** Fallback if it has not popped by the credits: the post-game clean-up (Raritanium Cup 75,000 first clears, missions) or the first CM level.

## R3. Weapon XP (the biggest grind)

- **Need:** level 5 for all 17 = **320,500** weapon XP; level 10 for all 17 = **2,204,000**, so **1,883,500** in CM after level 5 (D§4 rows; per weapon in `acit_tables.txt` Weapons).
- **How XP flows: settled by the executable (T-WXP, `confirm-code.md` §8).** Each kill pays the weapon in hand the same XP as the hero. In the story a level segment's XP pool caps full-rate XP: past the pool kills pay 25%, and past 125% of it 10%. In CM there is no falloff and kill XP is ×2. Sources say only that weapons level by use (S002 L406) and stop at level 5 until the Omega (S002 L408; WH011 L141). **Corrected 2026-12-26** (`phase-notes/35-cm-farm-1.md` → Restructure): a kill pays enemy XP × the level's XPSpawn (segment +36); the figure this file calls the "pool" is XPLimit (+32), the story falloff threshold. The Great Clock levels pay 0, but the Battleplex pays XP (XPSpawn 5, XPLimit 50,000) and bolts (BoltSpawn 10); a full run of The Quick and the Dead pays about 1,660 weapon XP in CM.
- **Story budget:** weapon XP equals the hero XP of the kill (settled), story pools (430,000) cover level 5 for all weapons owned early, but the late arrivals (RYNO V 50,000, Chimp-o-Matic 18,000, Rift Inducer 28,000, Mag-Net 16,500) finish in the post-game or CM. Rotate the weapon in hand toward those below level 5 once a carry weapon caps (`difficulty.md`). Fastoon Warrior (one weapon to level 5) comes early in the story without effort.
- **CM budget:** CM kill XP is ×2 with no pool falloff, so a CM run pays about 860,000 or more to the weapons in hand vs 1.88 M needed → about **1.0 M from farming**. Farm (restructured 2026-12-26): finished planets bring back crates but not their story enemies (T-RESPAWN settled), so the farms replay the story in a **second Challenge Mode**, one stretch per farm part, with the late planets (XPSpawn Tombli 10, Valkyrie 11, Nefarious 12, Gimlick 13) paying most; Battleplex replays (The Quick and the Dead, about 1,660 XP a run, roughly 30,000 XP/h) are the last top-up. Planning budget **300,000 weapon XP/h** for the weapon in hand (a 60,000 pool doubled, in about 25 minutes) → about **3.5 h**, split into phases of at most 90 minutes and spread over the CM run. Re-budget after the first CM hour from the measured XP bar .
- **Done when:** every weapon shows level 10 (Omega). **If skipped:** strongest state only; no trophy.

## R4. Hero XP to L19 (1,000,000)

- Story pools 430,000 (full rate; kills past a pool pay 25% then 10%) + CM about 860,000 (×2, no falloff; settled by the executable, `confirm-code.md` §8) + boss XP (`enemy.csv`, e.g. Vorselon 3 25,000, Nefarious 15,000, Azimuth 3 × 6,000–10,000) ≈ 0.9 M; Zoni XP (18,600 if per-Zoni XP) is story-only. No shortfall expected; any gap **closes during the R3 farm; no separate grind** (contingency 1 h at the R3 farm). There is no first-run cap (C3 settled): level 19 is reachable whenever XP allows.
- **Done when:** 199 max HP shown.

## R5. My Blaster Runs Hot, 10,000 points

- Skill, not farm. Tips: S005 BT17 L444-480 (wave 1 at the top door builds a multiplier worth about 1,500 points; rescue civilians at 100 each when safe; use the overheat beam on crowds; play single-player). Budget **30–60 min of attempts**, placed in the post-game clean-up so a bad streak never blocks the story. Trophy at score ≥ 10,000 (settled by the executable).

## R6. Battleplex (first clears and replays)

- First clears (20) are one-offs, budgeted in §0; replays only for R1 money or a skill point. Raritanium Cup opens on entering Bernilius (D§3). CM bolt prizes ×5, and the cups' win counters reset in CM (settled by the executable).

## R7. Fixed one-off items (no rate needed)

40 gold bolts, 40 Zoni, 10 holo-plans, 21 mods, 46 skill points, 16 space missions, Clank bonus puzzles, 29 moons: counts in D§10 and per stop in `stages.md`. Skill-point retries are inside §0.

## Exploit classification of the fastest methods

| Method | Class | Evidence |
|---|---|---|
| Building the ×20 multiplier on a Gold Cup challenge replay (The Quick and the Dead; corrected 2026-12-26) | **intended**: the multiplier is the game's announced CM system (TX L3051) and cup replays have a designed replay prize tier; S002 presents it as an ordinary strategy, with no glitch involved | S002 L660-673; WH023 replay column; WH011 L141 |
| Hoverboot crate sweeps of Krell Canyon and Gimlick Valley under the multiplier | **intended**: breaking crates on revisited planets is normal play (planets stay revisitable, D§9); no out-of-bounds, clip or duplication is used | S002 L669-673 |
| Battleplex prize replays (×5 in CM) | **intended**: designed replay tier and CM prize multiplier | WH023; WH011 L141 |
| Replaying the story in a second Challenge Mode for weapon and hero XP | **intended**: the game offers a new Challenge Mode at the credits and in Extras, keeping weapons, XP and bolts | text bank 00afdd22, 00ae0760; `confirm-code.md` §13 |
| Camo crates | **intended**: designed hidden bonus crates with their own counter | WH003 L128; TX L861, L3426 |
| Warp-back after the credits | **intended**: the game's own post-game option (not a save state); the route takes the story save's warp-back, and the first CM save starts a second Challenge Mode instead | DC L116; TX (D§3 row 20) |
| Lowering the difficulty for Vorselon 3 or the CM run (S005) | intended by the game, **excluded by policy** (max difficulty), not an exploit question | S005 L770-800, GT05 |

No glitch-based farm appears in any source read. Nothing routed relies on a bug.

## Open items for `to-confirm.md` (all measurable in play or answered by the EBOOT)

- **T-MULT**: settled by the executable, crates included (resolved 2026-12-26, `confirm-code.md` §13).
- **T-CMARENA**: settled by the executable (cups restart in CM; bolt prizes ×5).
- **T-WXP**: settled by the executable (kill XP to the weapon in hand); the level-5 name switch was not traced (see in play).
- **T-RESPAWN**: settled 2026-12-26 (`phase-notes/35-cm-farm-1.md`): finished planets refill crates, not story enemies; the farms moved to a second Challenge Mode.
- **T-FARM**: measured bolts/h and XP/h of R1 and R3 on the first loop (play; budgets, never `verify`).
