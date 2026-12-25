# Rates — Ratchet & Clank Future: Tools of Destruction (PS3, USA BCUS98127 v02.00)

Updated 2026-12-24 (Stage 2). Prices, pools, prizes and XP thresholds are game data (`data.md`; tags as in `stages.md`). **No source read so far times any grind or measures a bolt, Raritanium or XP rate** (S001-S004, RG01-RG07, W01-W17 checked; the one timing is S001's 51-second Zorthan's Revenge, S001 L2481-2483). Every rate below is therefore a **planning budget**, labelled as such, with its assumptions. Owner rules: intended farms allowed, glitches excluded, in-game saves only.

## 0. Time budgets per level (planning budgets)

Anchor: the designers' dynamic-difficulty target times per tracked segment (`difficulty.csv`, about 8.3 h for the story; `difficulty.md`), plus collectibles and skill points. Story visit = level + its collectibles and skill points that fit on the visit. CM visit = faster traversal, longer fights.

| Level | Story | CM | Notes |
|---|---|---|---|
| Kerwan | 20 min | 15 min | |
| Cobalia (+ wilderness) | 50 min | 35 min | Smashing Good Time, both waterfalls, Giant Hunter, souls |
| Kortog | 75 min | 45 min | 11 pads (Been Around), Wrench Ninja 3 retry, 2 gold bolts, plan |
| Fastoon | 30 min | 20 min | |
| Voron | 15 min (+15 retries) | 15 min | 3 skill points + 5 bonus targets |
| Mukow (first) | 60 min | 45 min | ferris wheel and bridge skill points, Rogar cup 8 challenges |
| Nundac | 45 min | 30 min | Alphabet City, all souls, centipedes |
| Ardolis | 45 min | 30 min | Combuster-only Corsairs |
| Rakar | 15 min (+15) | 15 min | 3 skill points + bonus targets |
| Rykan V | 50 min | 30 min | two Gyro-cycle runs (1:45; no damage) |
| Sargasso | 75 min | 45 min | 16 Grunthors, 5 Troglosaur heads, 4 gold bolts, Arthropod skill points |
| Mukow (revisit) | 70 min | 50 min | Magnetum cup 10 challenges, 2 gold bolts, Peephole |
| Kreeli Comet | 60 min | 40 min | icicles, cauldrons, Mow Down Hoedown |
| Viceron | 60 min | 40 min | Heli-Pod fan gold bolt |
| Verdigris | 15 min (+15) | 15 min | |
| Jasindu | 40 min | 30 min | |
| Ublik Passage | 50 min | 35 min | |
| Reepor | 55 min | 40 min | |
| Igliak | 45 min | 30 min | 0:55 Gyro-cycle |
| Fastoon return | 80 min | 55 min | + RYNO detour |
| Revisits (Ardolis door guardians, general skill points) | 60 min | – | |

Story ≈ 18 h with collectibles; CM ≈ 11 h before farms. Phases must stay under about 90 min, so long levels (Kortog, Sargasso, Fastoon return) split at mission boundaries.

## R1. CM bolts for Omegas and Trillium (147,500,000)

- **Need:** 137.5 M Omega + 10 M Trillium (`endgame.md`).
- **Income in one CM run (data, before the multiplier):** placed-enemy pools 37.9 M; Leviathan Souls 21 × 800,000 = 16.8 M if all sold on Sargasso (Lua sargasso/smuggler.lua L87-91); arena first wins 121,000 × 100 = 12.1 M (the four story fights pay no bolts on the first win, `stages.md` §C; W04 L103 and S002 L4968-4969 give ×100; assumes first-win tiers pay again in CM, T-ARENA), plus the second wins of Introducing Crushto and Introducing Zorthan 1.1 M; boss bounties (CM Slag 500,000, Kerchu Guardian 300,000, Zorthan/energy boss 25,000, Crushto 15,000; `bot.csv`).
- **Planning budget:** average multiplier on enemy bolts ×3 (assumption: the multiplier resets on any hit, S004 L1511-1514, and each step needs more kills than the last, S002 L4944-4948; W04 L104 calls it slow) → about 114 M + 16 M + 13 M (arena) ≈ **143 M from the run itself**; shortfall ≈ 5-20 M, farmed by:
  1. **Arena repeats (CM, intended)**: third-and-later prizes × 100 (W06 prize tiers; W04 ×100): Everyone Wants a Piece 150,000; Zorthan's Revenge 130,000 (a ~1 min fight, S001 L2483); Light a Match 120,000; Return of Crushto 100,000 (1:00 limit). Budget **4 M bolts/h** (assumes ~2 min per Zorthan's Revenge loop including menus). The bolt multiplier does not apply to arena prizes (S002 L4969), so the multiplier can be ignored while farming the arena; They Were On Sale is still the quick way to build it up before leaving (W06 L196).
  2. **Fastoon return spawned waves (CM)**: spawned enemies there pay twice the usual per-enemy weight (pool ÷ 500 = 11,974 bolts per reward point, `level.csv`; e.g. a Cragmite Young is 20 points). Rate not measurable from data (how many spawn per minute); budget **5-8 M/h with a high multiplier**, to be measured (T-FARM).
- Done condition: 147.5 M spent. If skipped: the Omega RYNO (50 M) is the last buy, so skipping the farm costs the RYNO's Omega levels and No, Up YOUR Arsenal / The Hardest of Core.

## R2. Raritanium (164,850 trees + 2,000,000 Golden Groovitron)

- **Story:** pools total 63,268 plus crates, chests and Leviathans → about **60-80 k** by the end of the story (budget). Buy drop-rate, ammo and damage nodes first; no story grind (finishing trees in the story would need roughly 100 k more and is cheaper in CM).
- **CM:** pools 3.69 M before the multiplier (Reepor 859,936; Fastoon return 1,197,375; Viceron 196,269), and the multiplier multiplies Raritanium (W04 L104). Budget: trees complete by about Rykan V in CM, the Golden Groovitron affordable by Reepor/Fastoon return; **no dedicated grind**. Contingency: Reepor spawned enemies in CM (1,719.9 Raritanium per mineral point; designed double weight).
- Done condition: all 15 trees complete; Golden Groovitron bought.

## R3. Weapon XP (the biggest grind)

- **Need:** story level 5 for all 15 = 259,811 weapon XP (RYNO 80,520 of it, only from the end of the story); CM level 6 → 10 for all 15 ≈ **1,201,895** (D§4 thresholds).
- **How weapon XP flows (settled, T-WXP):** XP is paid per hit, scaled by damage and enemy strength, not per kill (S002 L425-428, S004 L148-156, L769-770), so the weapon that does the damage levels, even if another weapon lands the kill. A weapon stops gaining XP at level 5 until its Omega version is bought (S004 L155-156, L1497-1500): XP spent on a level-5 weapon in the story is wasted, so the story rotates the weapon in hand toward the ones below 5. `vendor.csv` also gives each weapon an XP rate (Slow/Med/Fast); its size is unmeasured (T-FARM).
- **Story budget:** story XP pools 166,500 < 259,811, so not every weapon reaches level 5 in the story on pools alone; level the route's main weapons to 5 in the story, the rest in CM (CM XP flows at 3-9× story rates; S002 L4925-4928 recommends CM for finishing level 5; the Omega needs level 5 only, not a finished Raritanium tree, S002 L4932-4936, S004 L1497-1499).
- **CM budget:** CM XP pools 724,870 + spawned enemies + arena; shortfall about **400-500 k** weapon XP. Farm: CM Fastoon return or Reepor spawned enemies (XP 179.8 / 146.3 per point; e.g. a CM Tachyon Walker Advanced is 100 points). S001 levelled weapons by repeating Igliak for its walkers (S001 L4481-4485). Planning budget **100 k weapon XP/h** for the weapon in hand → about **4-5 h of farming**, split into phases of at most 90 min and spread over the CM run.
- Done condition: all 15 Omega at level 10 (No, Up YOUR Arsenal). If skipped: lose that skill point and The Hardest of Core.

## R4. Hero XP to level 98 (989,000)

- Story + CM placed pools 891,370; spawned enemies, bosses and the R3 farm add more. Budget: level 98 reached during the R3 farm; **no separate grind** (contingency 1 h at the R3 farm). Done condition: 999 health shown.

## R5. Fixed one-off items (no rate needed)

Leviathan Souls (27 per run; 6 traded, 21 sold, Bolts in the Bank needs 20), gold bolts, holo-plans, arena first wins, skill points: counts in `stages.md`. Skill-point retries are budgeted in §0.

## Exploit classification of the fastest methods

| Method | Class | Evidence |
|---|---|---|
| Selling souls only on Sargasso (×4 price; CM ×100) | intended (Smuggler's stated prices; S001 advises it) | Lua; S001 L1129-1137 |
| Arena repeats for third-tier prizes; CM ×100 | intended (prize tiers designed in; W04 documents ×100) | W06; W04 L103 |
| Repeating They Were On Sale to raise the multiplier to ×20 | intended (W06 L196 describes it as the easy multiplier method) | W06 L196 |
| Farming spawned enemies on Reepor / Fastoon return | intended (designers doubled spawned rewards there, `level.csv`) | D§7 |
| Jackpot crates before breaking crates | intended pick-up | S001 L981-985 |
| Charge Boots bridge skill point | intended; S001 calls it inconsistent ("glitch" in registering), not an exploit | S001 L3873-3893 |

No glitch-based farm appears in any source read. Nothing is routed that relies on a bug.
