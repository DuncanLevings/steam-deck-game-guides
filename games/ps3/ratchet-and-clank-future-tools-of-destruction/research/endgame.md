# Endgame — Ratchet & Clank Future: Tools of Destruction (PS3)

Updated 2026-12-24 (Stage 2). What "strongest possible state" means, with costs from the decoded tables (`data.md`; tags as in `stages.md`). The post-game is Challenge Mode (CM): there is no superboss and no post-game area; the end of CM is Tachyon again (S001 L4627-4631).

## Strongest state (targets)

| Target | Value | Cost | Evidence |
|---|---|---|---|
| All 15 weapons at level 10 (Omega) | Omega names in `coverage.json`; level 5 first (the Raritanium tree need not be complete, S002 L4932-4936, S004 L1497-1499), then buy the Omega version in CM, then levels 6-10 by hit XP | Omega prices **137,500,000 bolts** in all (RYNO 50,000,000; Negotiator 9,500,000; Nano-Swarmers 9,000,000; Alpha 8,500,000; Buzz Blades 8,000,000; Shard Reaper 7,500,000; Predator 7,000,000; Fusion Grenade 6,500,000; Mag-Net 6,000,000; Combuster 5,500,000; Tornado 5,000,000; Pyro Blaster 4,500,000; Shock Ravager 4,000,000; Razor Claws 3,500,000; Plasma Beasts 3,000,000) | D§4 (`vendor.csv` MegaPrice) |
| Weapon XP | to level 5 for all 15: 259,811; level 6 thresholds 328,600; to level 10: 1,530,495 → about **1,201,895** weapon XP in CM after buying the Omegas (if the Omega starts at its level-6 threshold, D§4) | kills | D§4 (`weapon.csv` XP rows) |
| All Raritanium upgrades | 189 nodes | **164,850 Raritanium** (RYNO 37,000; Mag-Net 25,000; Razor Claws 19,500; Negotiator 16,700; Alpha 15,000; Nano-Swarmers 13,100; Pyro Blaster 9,900; Buzz Blades 7,350; Tornado 5,450; Shard Reaper 4,200; Predator 3,275; Shock Ravager 2,800; Fusion Grenade 2,400; Plasma Beasts 1,850; Combuster 1,325) | D§5 (`mods.csv`) |
| Best armour | Trillium, damage taken ×0.35 | **10,000,000 bolts** (CM) | D§6; W14 |
| Hero level | 98, **999** health | 989,000 hero XP | D§7 (`hero.csv`) |
| Devices | all 8 + Golden Groovitron (infinite Groovitron) | Golden Groovitron **2,000,000 Raritanium** (CM, Cobalia) | Lua cobalia/tradeport.lua L372-440; S001 L355-357 |
| Skill points / cheats | 60 / 750 points → all 14 cheats and extras | – | `stages.md` §D |
| Skins | 7 for 32 gold bolts + Convict Ratchet by code | – | W16 |

**Totals.** Story purchases: weapons 895,000 + armour 430,000 + Gyro-cycle 5,000 = **1,330,000 bolts** (devices extra, per unit). CM purchases: Omegas 137,500,000 + Trillium 10,000,000 = **147,500,000 bolts**; Raritanium **2,164,850** less whatever the story already spent on trees.

## What the two runs provide (data pools; before the CM multiplier)

| | Story | CM | Needed |
|---|---|---|---|
| Bolts (placed enemies) | 1,068,493 | 37,869,508 | 1.33 M story; 147.5 M CM |
| Raritanium (placed enemies) | 63,268 | 3,687,158 | 2,164,850 |
| Hero XP (placed enemies) | 166,500 | 724,870 | 989,000 total |

Extra income on top of pools: crates and pirate chests (chests 20× a crate), spawned enemies (paid per enemy, §B of `stages.md`), Leviathan Souls (story: 21 sold at Sargasso = 168,000; CM: 21 × 800,000 = **16,800,000**), arena prizes (story first wins 121,000, the four story fights paying no bolts on the first win, `stages.md` §C; CM ×100 → **12,100,000** if first-win tiers pay again in CM, T-ARENA; arena and soul prizes are not multiplied, S002 L4969), boss bounties (absolute values in `bot.csv`, e.g. Captain Slag CM 500,000, Kerchu Guardian CM 300,000), and the CM multiplier (up to ×20 on enemies, crates and Raritanium).

Reading: the story is tight (1.07 M from pools vs 1.33 M of purchases; souls, crates, chests and the arena cover the gap). The story cannot finish the Raritanium trees (63 k vs 165 k). CM Raritanium is ample (3.7 M base vs 2.16 M), so it is not a separate grind. CM bolts depend on the multiplier: at an average ×3 on enemy pools plus souls and arena, one CM run gives about 140 M, so a shortfall farm is planned (`rates.md` R1). Hero XP falls about 98 k short of level 98 on pools alone; spawned enemies and farming close it (`rates.md` R4). Weapon XP is the largest grind (`rates.md` R3).

## Order of CM purchases (proposal for Stage 3)

1. Trillium Armor (10 M): halves damage again versus Terraflux.
2. Omega versions of the crowd and boss weapons the route leans on (Plasma Beasts 3 M, Nano-Swarmers 9 M, Fusion Grenade 6.5 M, Shard Reaper 7.5 M), so kill XP flows into them early.
3. The rest as bolts allow; the Omega RYNO (50 M) last, with the farm.
4. Golden Groovitron as soon as 2 M Raritanium is spare (after finishing the trees).
