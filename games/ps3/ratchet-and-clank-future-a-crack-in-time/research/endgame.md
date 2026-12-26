# Endgame — Ratchet & Clank Future: A Crack in Time (PS3)

Updated 2026-12-25 (Stage 2). What "strongest possible state" means, with costs from the decoded tables (`data.md`, D§n) and weapon names per C6 (`systems.md`). Unlike ToD, ACiT has real post-game content: the warp-back, Vorselon 3 and the Insomniac Museum, then Challenge Mode (CM).

## Strongest state (targets)

| Id | Target | Value | Cost / requirement | Evidence |
|---|---|---|---|---|
| EG01 | Hero level | **L19, 199 HP** (1,000,000 hero XP). One story run is designed to end near L13 (100 HP); WH006 and WH011 say 100 is the first-run cap | 1,000,000 XP; story pools 430,000 | D§7; C3 |
| EG02 | All 17 weapons at level 10 (Omega) | level 5 by XP in the story or CM, then the Omega (CM only), then levels 6–10 by XP | Omegas **5,105,000 bolts** (D§4, list in `systems.md` SY08); weapon XP to level 10 for all 17 = **2,204,000** (to level 5: 320,500) | D§4; WH011 L141; S002 L406-408 |
| EG03 | RYNO V | 10 holo-plans → Smuggler build → Axiom City spaceport; Mega at level 5 (50,000 XP), Omega 1,000,000 bolts, level 10 at 250,000 XP | the most expensive Omega and the biggest XP bar, so it is the last Omega | D§4, D§10; WH020 |
| EG04 | Best armour | Hyperflux, damage taken ×0.50. **No CM-only armour exists** in `armor.csv` (four rows only) | 250,000 (Gimlick) | D§6; WH027 |
| EG05 | Aphelion | all 11 Zoni rewards (35 Zoni for the last, Xulian Overthruster) | 40 Zoni also open Vorselon 3 | D§10 |
| EG06 | Constructo | all 21 mods (27 parts) | The Gunsmith | D§5 |
| EG07 | Collectibles | 40 gold bolts (all skins), 40 Zoni, 10 holo-plans, 46 skill points (1,040 points; all cheats and concept art), 20 Battleplex challenges, 16 space missions, all Clank bonus puzzles, camo crates per skill-point need | – | D§9, D§10; `systems.md` |
| EG07a | Trophies | 37 incl. platinum: story 16, difficulty 3, cups 4, collection 6, bolts 4, My Blaster 1, Terraklon Assassin, Glutton for Punishment, platinum | – | trophy file (`data/trp/trophies.json`) |

**Totals.**
- **Story purchases:** 12 priced weapons 356,000 (355,000 if the RYNO's 1,000 row is never charged) + armour 310,000 = **666,000 bolts**; with a ToD save **591,000** (four weapons half price, −75,000).
- **CM purchases:** Omegas **5,105,000** (if C2 resolves in S002's favour and the ToD discount halves the four ToD Omegas, 147,000 + 249,000 + 312,000 + 402,000 = 1,110,000 → saves 555,000 → **4,550,000**).
- **XP:** hero 1,000,000; weapons 2,204,000 in all.

## What the two runs provide (data; before the CM multiplier)

| Income | Story | CM | Notes |
|---|---|---|---|
| Level bolt pools | **897,350** | same pools assumed (897,350) | `level.csv` has one pool per level, no CM column as ToD had; whether CM scales pools is EBOOT-only |
| Battleplex | 152,000 first clears | ×10: **1,520,000** if CM is a fresh save whose cups start over (it is a new save, DC L115), else replays only: 50,050 per full set × 10 = 500,500 | WH023 prize table; WH011 L141 (×10); assumption T-CMARENA |
| Gold bolts | up to 53,250 if `GoldBoltReward` is bolts per gold bolt (250 → 5,000 by sector) | 0 (gold bolts carry over) | meaning EBOOT-only; WH003 L126 says gold bolts pay bolts |
| Boss bounties | e.g. Vorselon 1,000 / 10,000 / 100,000, Azimuth 50,000 per phase (3), Nefarious 25,000, Valkyrie Cassiopeia 10,000, elite dropship 10,000 | same × multiplier | `enemy.csv` (negative = fixed bounty); whether inside or on top of pools: EBOOT-only |
| Space missions, Clank puzzles, camo crates | not tabulated | – | WH003 L126-128 |
| Level XP pools | **430,000** | 430,000 assumed | D§7 |
| Zoni XP | 18,600 if `ZoniXPReward` is XP per Zoni | 0 (Zoni carry) | meaning EBOOT-only |

**Reading.**
- **Story:** about 1.05–1.1 M bolts of income against 0.59–0.67 M of purchases, so the story is not tight overall, only at Gimlick (Hyperflux 250,000; `difficulty.md`). Thrifty (1,000,000 collected, spending counts) lands in the story: S005 reached it just before the final battle (S005 GT03 L846-860; W003 L148). **No bolt grind in the story.**
- **CM:** carry about 0.4 M from the story. With cups starting over, the Battleplex alone gives 1.52 M; pools at an average ×3 multiplier give about 2.7 M; total ≈ 4.6 M against 5.1 M of Omegas. The shortfall (about 0.5 M, up to 2 M if the cups do not reset) is the R1 farm in `rates.md`.
- **Hero XP:** 430,000 + 430,000 + boss XP ≈ 0.9 M, short of 1,000,000 by about 100–150 k; the weapon-XP farm closes it (`rates.md` R4).
- **Weapon XP is the largest grind:** 2.2 M needed against roughly 0.86 M of hero-XP-equivalent kills over both runs, if weapon XP equals kill XP (unknown, T-WXP). `rates.md` R3.

## Post-game chain (order)

1. **Final boss (Hard)** → credits → the game offers **warp back to before the Azimuth fight** or **start CM**. Choose the warp-back first (S005 notes L111-113; T01 p2 recommends it too). Everything stays collectible after the warp-back (F Post-game; D§9 found no permanent missable).
2. **Finish all 40 Zoni** (if not done in the story phases) → Vorselon arrives in the Corvus Sector after the credits (`f_check_vorselon3_unlocked`, D§3 row 21).
3. **Vorselon 3** on Vorselon's warship (third visit): 6,500 HP base, 16 damage per hit before difficulty (D§3; `enemy.csv`); **Terraklon Assassin** (EBOOT-only check, D§9). Bring the RYNO V and Mr. Zurkon (S005).
4. **Insomniac Museum**: teleporter on an SS5 moon (`unlock_museum()` needs Vorselon arrived, 40 Zoni and visit 3 done) → **Insomniac** on load (D§3 row 23; D§9).
5. Post-game clean-up before CM, on the story save: Raritanium Cup (opens on entering Bernilius), remaining skill points, space missions, My Blaster 10,000, Preferred Customer, gold bolts with the Treasure Mapper. Nothing here needs CM.
6. **Start CM** from the Extras menu (it creates a new save; the story save stays). CM targets: Omegas, levels 6–10, hero L19, Glutton for Punishment.

## Challenge Mode plan (proposal for Stage 3)

- **Setting:** Hardcore under the max-difficulty rule, or Hard; owner decision at the research gate (`difficulty.md` DF03).
- **Purchase order:**
  1. Omegas for the carry weapons the route leans on, so XP flows into levels 6–10 early: Mr. Zurkon 147,000, Dynamo of Doom 171,000, Tesla Spikes 205,000, Plasma Striker 233,000, Groovitron 249,000, Negotiator 244,000 (about 1.25 M by the Battleplex if the cups pay ×10 there).
  2. Then the Constructo three (cheap: 96,000 / 104,000 / 255,000) and the mid-price Omegas as bolts allow.
  3. Last: Chimp-o-Matic 501,000, Rift Inducer 499,000, Mag-Net 402,000, and the **Omega RYNO V 1,000,000**, with the farm.
- **Multiplier play:** build the multiplier early in each level and avoid hits; S002's method builds ×20 on a Gold Cup replay (Endangered Species, 100 enemies) before a crate run (`rates.md` R1).
- **Done when:** all 17 Omegas at level 10, hero L19 (199 HP), CM final boss beaten (Glutton for Punishment). If the R1/R3 farms are skipped: the RYNO Omega and some weapons stay below level 10; no trophy depends on Omega levels (trophy file has none), so skipping costs only the strongest-state targets.
