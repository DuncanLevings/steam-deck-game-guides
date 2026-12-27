# Endgame — Ratchet & Clank: Into the Nexus (PS3, USA BCUS99245, update 01.01)

Updated 2026-12-27 (Stage 2). What "strongest possible state" means, with costs from the decoded tables (`data.md`, D§n). Into the Nexus has no superboss and no post-game area: the post-game is the return to before the final mission, then Challenge Mode (CM) with Omega weapons, Nether armour and the Platinum Cup.

## Strongest state (targets)

| Id | Target | Value | Cost / requirement | Evidence |
|---|---|---|---|---|
| EG01 | Hero level | **L20, 200 HP** | 12,500 hero XP; one story run reaches about 2,700 if `economy.csv` ranges are cumulative totals (inference), so CM and a farm are needed | D§6 |
| EG02 | All 12 weapons at **V6** (Omega) | V1–V3 by XP, then the Omega (CM only, weapon at V3), then V4–V6 by XP | Omegas **3,250,000 bolts + 12 gold bolts**. Weapon XP: V3 thresholds sum to 3,310 and V6 thresholds to about 14,015, if the columns are cumulative (Q2) | D§4; TX#1381; IGN/022 |
| EG03 | All raritanium grids complete | every cell of the 12 weapon grids | **599 raritanium** (1 per normal cell; specials free; `systems.md` C-DATA3; the engine deducts `mods.csv` Cost, `confirm-code.md` §3). Plus the wrench grid (7 cells) if its cells cost raritanium (to see) | D§4; W027 |
| EG04 | Best armour | **Nether, damage taken ×0.5** | 1,500,000 bolts, CM only | D§5; RG/028 |
| EG05 | RYNO VII | 9 plans → Plumber (after the vault); Omega RYNO VII 1,000,000; V6 at 3,000 XP | the most expensive Omega and the biggest XP bar, so it is the last weapon to finish | D§4, D§10 |
| EG06 | Destructapalooza | all 20 challenges, Platinum Cup included (Iron Lombax last) | Platinum is CM only | AR; NS:445 |
| EG07 | Skill points | all 40 (unlocks every cheat and concept-art threshold) | 18 Netherverse in `CLANK_PUZZLES` replays | D§9; W024 |
| EG08 | Collectibles | 12 gold bolts, 9 holo-plans, 6 vault keys, 100 horns, vault opened, parrot | story save | D§10 |
| EG09 | Trophies | 23 incl. platinum: story 4, difficulty 3, The Show Off, cups 3, Vault Cracker, purchases 2, weapon levels 2, Gold Rush, Greed, Your Worst Nightmare, Precious Metal, Exterminator, Into the Nether Region | – | `TROP.SFM` |

**Totals.**
- **Story purchases:** 9 weapons 366,000 + Thug 10,000 + Terachnoid 70,000 = **446,000 bolts**, plus ammo.
- **CM purchases:** Omegas 3,250,000 + Nether armour 1,500,000 = **4,750,000 bolts** and 12 gold bolts.
- **Raritanium:** 599 for the weapon grids.
- **XP:** hero 12,500; weapons about 14,015 in all (Q2).

## What the two runs provide (data; planning reading)

| Income | Story (Legend) | CM | Notes |
|---|---|---|---|
| Drops (enemies, crates) | `economy.csv` expects 111,200–543,000 bolts by the end of Igliak | same drops × multiplier (up to ×10 by W and IGN) | Reading the ranges as cumulative expected totals is an assumption (A-ECON) |
| Destructapalooza first prizes | 127,000 + 30 Rar (Bronze 18,000, Silver 44,000, Gold 65,000) | Platinum 110,000 + 22 Rar, **×4 = 440,000** by the CM reward size; story cups again ×4 = 508,000 **if** CM resets cup wins (A-CUPS) | AR; C-ST2 |
| Thram rewards | 68,000 (satellites 12,000, vault 20,000, parrot 5,000, fuel station 1,000, 60 surplus horns 30,000) | ×4 = 272,000 **if** the chain resets in CM (A-THRAM; IGN/007-008 report the CM values, so at least some of it pays again) | D§10; IGN |
| Netherverse | 6,000 | 24,000 | D§10 |
| Boss bounties | Neftin 5,000, Mr. Eye 12,500 | × multiplier (loot drops take the CM kill multiplier, not the reward size; `confirm-code.md` §8) | EN |
| Hero / weapon XP | up to about 2,710 | ×2 in CM (ULTRA layer, `confirm-code.md` §1) → about 5,400 | D§6, D§7 |
| Raritanium | up to about 216 (`economy.csv`) + 30 cup prizes | drops ×1.5 in CM (`confirm-code.md` §1), + 22 Platinum | D§6, D§7 |

**Reading.**
- **Story:** income of roughly 0.6–0.75 M against 446,000 of purchases, so the story is not short overall. The tight stops are Thram (145,000 of weapons) and Igliak (155,000 for the Netherbeast and Terachnoid), with the Gold Cup's 65,000 in between (W062:26). **No story bolt grind.** Greed (1,000,000) does not land in the story; it comes early in CM (IGN/024).
- **CM:** about 0.2 M carried over, plus drops at an average ×4 (planning) about 2.0 M, plus Platinum 0.44 M and whatever of the cups and Thram pay again, gives **about 2.9–3.4 M against 4.75 M**. The shortfall of about 1.4–1.9 M is the R1 farm in `rates.md`.
- **XP:** about 8,100 from both runs against 14,015 for the weapons (and 12,500 for the hero, which levels in parallel): **about 6,000 weapon XP from farming** (`rates.md` R3).
- **Raritanium:** about 550–600 from both runs against 599: small or no shortfall (`rates.md` R4).

## Post-game chain (order)

1. **Mr. Eye on Legend** → credits → The Legend, The Adventurer, A Walk in the Park, Cross the Streams, Into the Nether Region.
2. **Return to before the final mission** (W067:47) and clean up on the story save. Everything that needs the Jetpack or Hoverboots is cheaper here than in CM, which removes them (TX#2741):
   - the Yerek ramp gold bolt and the Thram chain;
   - the Gold Cup (gold bolt, holo-plan, Treasure Mapper) and the RYNO VII;
   - remaining skill points; all 12 gold bolts collected (`missables.md` M7).
3. **Start CM** at the hardest setting it offers (`difficulty.md` DF04).
4. **CM story run:** Omegas as bolts allow, Nether armour, Platinum Cup once Gold is replayed or carried (AR `hard_cat`, `PREREQ_REPLAY`), Netherverse skill-point replays, The Show Off at Mr. Eye.
5. **CM farms** until EG01–EG05 are done (`rates.md` R1, R3, R4). Up Your Arsenal and Armored and Dangerous close here, then The Pride of Fastoon.

## Challenge Mode plan (proposal for Stage 3)

- **Purchase order** (prices D§4):
  1. Cheap Omegas for the carry weapons first, so XP flows into V4–V6 early: Omniblaster 40,000 (smallest V6 bar, 415 XP, so the quickest **Going Commando**), Fusion 50,000, Repulsor 60,000, Nightmare Box 90,000, Nether Blades 120,000, Mr. Zurkon 150,000.
  2. **Nether armour** (1,500,000) once the multiplier income allows. CM enemy damage is Legend ×1.5 × the level's ChallengeDamageMultiplier (3–7) (`confirm-code.md` §1), so halving damage taken is worth more than any single Omega. Owner choice at Stage 3: armour before or after the mid-price Omegas.
  3. Winterizer 180,000, Plasma 300,000, Warmonger 360,000, Vortex 420,000, Netherbeast 480,000.
  4. **Omega RYNO VII 1,000,000** last, with the farm. P03:67 buys the Nether armour last (the owner choice in step 2 stays open).
- **Multiplier play:** keep the multiplier by avoiding hits; it resets on any hit (TX#1651). Zurkon and the Nightmare Box draw fire.
- **Done when:** all 12 weapons at V6, Nether armour bought, hero L20 (200 HP), every grid cell bought, the Platinum Cup won, CM beaten.
- **If the farms are skipped:** the last Omegas and V6 levels stay open, so Up Your Arsenal (and the platinum) stay open too; Armored and Dangerous needs the Nether armour. These are trophy grinds, so the route marks how much remains rather than skipping them silently.
