# Difficulty — Ratchet & Clank: Into the Nexus (PS3, USA BCUS99245, update 01.01)

Updated 2026-12-27 (Stage 2). Tags as in `systems.md` (D§n = `data.md`, TX#n = core text row, AR = arena table, EN = `enemy.csv`; Q1–Q9 = the EBOOT questions in `data.md` §12).

## What "max difficulty" means here

| Id | Claim | Evidence |
|---|---|---|
| DF01 | The menu names three settings, **Cadet, Hero, Legend**, chosen at a new game. They map to the `difficulty.csv` columns EASY, NORMAL, HARD by order; trophy text and scripts agree (Cadet → A Walk in the Park, Hero → The Adventurer, Legend → The Legend) | TX#81-84, #862-864; D§7, D§8 |
| DF02 | The setting can be changed at any time from the pause menu (Game Options); a change reloads the last checkpoint. The game's tip text only speaks of lowering it P02:25 and P03:126 say it cannot be switched after starting (superseded: contradicts the data) | TX#809, #1243, #1367; W025:575 |
| DF03 | **ULTRA, the unnamed fourth column**, is not on the menu. The text has a fourth difficulty description with no name. Scripts test ULTRA in the Silox flood (eased after 12 deaths, 6 on Hard) and in Silver and Gold arena timers. Two readings: **(a)** CM started from a Legend save runs on ULTRA. For it: CM's scripted bolt rewards appear ×4 (IGN/007-008: vault about 80,000 = 20,000 × 4, fuel station 4,000 = 1,000 × 4, horns 2,000 = 500 × 4; S001 and W Platinum prizes = data × 4), and ULTRA's `BOLT_REWARD_SIZE` is 4; the CM hint has two versions, "more challenge" and "extreme difficulty" (TX#1371-1372). **(b)** It is a cut setting, and CM applies its own ×4. For it: the CM-only Platinum scripts have Easy and Hard timer branches but no ULTRA branch; CM has its own scalars (`hero.csv` ChallengeHealth 20, `level.csv` ChallengeDamageMultiplier 3–7); IGN suggests playing CM on Cadet, which implies the menu still applies in CM (IGN/013-014) | D§7; AR; IGN; NS:547-578; W007:153. **Settled by the executable** (`confirm-code.md` §1): neither reading exactly. ULTRA is never a selectable setting; in CM every difficulty-scaled value is the chosen column × the ULTRA column (enemy health 1.1 × 4 = ×4.4 on Legend, XP ×2, raritanium drops ×1.5, scripted rewards ×4, dynamic difficulty off), except enemy damage, which is the chosen column × the level's ChallengeDamageMultiplier (3–7). Every CM run, any setting, Legend save or not |
| DF04 | **Story run: Legend** from the new-game menu, the hardest setting offered, and the one The Legend needs. **CM run: the hardest setting the game offers in CM**: Legend; CM adds the ULTRA layer on top by itself (DF03). No fifth or CM-only setting exists (`confirm-code.md` §1) | DF01, DF03; `../intake.md` |

## The difficulty table (`difficulty.csv`)

| Variable | Cadet | Hero | **Legend** | ULTRA |
|---|---|---|---|---|
| Enemy health | ×0.9 | ×1 | **×1.1** | ×4 |
| Enemy damage | ×0.5 | ×1 | **×1.5** | ×4 |
| Enemy projectile speed | ×0.6 | ×0.9 | **×1.2** | ×1.2 |
| Enemy target prediction | 0.25 | 0.5 | **0.75** | 1 |
| Health drops / health crate size | ×1.5 / 1 | ×1 / 1 | **×1 / 1** | ×1.5 / 2 |
| Ammo drops / ammo crate size | ×1.5 / 2 | ×1 / 1 | **×1 / 1** | ×1 / 1 |
| Bolt drops | ×1.2 | ×1 | **×1** | ×1 |
| Raritanium drops | ×1 | ×1 | **×1** | ×1.5 |
| Hero XP / weapon XP | ×1 | ×1 | **×1** | ×2 |
| Scripted bolt rewards | ×1 | ×1 | **×1** | ×4 |
| Aim assist | ×1.5 | ×1 | **×1** | ×1 |
| Ally HP (Nightmare Box ghouls, Zurkon) / cover HP | 1 / 2 | 1 / 1 | **1 / 1** | 3 / 3 |
| Ledge grab distance | ×2 | ×1 | **×1** | ×1 |
| Enemy group delay | ×1 | ×1 | **×0.75** | ×1 |
| Dynamic difficulty weight | 1 | 1 | **0.5** | 0 |

- **Per-enemy rows:** Legend is faster than ULTRA in places, for example the Brawler telegraph ×2 on Legend against ×1 on ULTRA, and Winged Demon (gargathon) delay ×0.5 against ×0.75. Neftin's arc speed is ×1.5 on Legend. Full rows in `inxs_tables.txt`.
- **Dynamic difficulty** (D§7): struggling raises a step from 0 to 4, giving hero damage up to ×1.3, enemy speeds down to ×0.8, and bolt, raritanium and XP rewards down to ×0.75. Legend runs it at half strength: factor = 1 + (step value − 1) × weight, so about ×1.15 damage and ×0.875 rewards at the top step on Legend. In CM it is multiplied by ULTRA's weight 0, so off (`confirm-code.md` §1).
- **Scripted Legend values** (AR, D§7):
  - Pest Control 30 s; To the Skies 65 s; Zero Hour Blitz 110 s; Doom Canyon 60 s; Lightning Rounds (CM) 120 s.
  - Silox jetpack fuel 45 (65 on Cadet). The Silox flood eases after 6 deaths.
  - Precision Shooter, Wrench-o-Rama, Stay Frosty, Cracking Time and Kill Shot set other targets on Easy and Hard (values not extracted; read them on screen).

## Trophy implications

| Id | Claim | Evidence | Status |
|---|---|---|---|
| DF05 | **Difficulty trophies stack.** After Mr. Eye the script reads `get_lowest_difficulty()`: Easy gives A Walk in the Park; Normal gives that and The Adventurer; Hard gives all three. S001, W and IGN agree that Legend gives all three | Lua mr_eye:360-375 (D§8); NS:1112-1116; W009:85-101; IGN/013 | Settled by the scripts |
| DF06 | **Never lower the difficulty during the story run.** The lowest setting used decides; lowering it for one fight lowers the result for good Raising it again does not restore it: the options handler only ever lowers the stored lowest value, and CM keeps it | D§8; TX#809; `confirm-code.md` §1 | Route rule. Settled |
| DF07 | The stored lowest difficulty is only ever Cadet, Hero or Legend (ULTRA is never stored), so the missing ULTRA branch in the trophy script never matters. The Legend story clear gives all three before CM | Lua mr_eye:360-375; `confirm-code.md` §1 | Settled |
| DF08 | **The Show Off** checks only `is_in_replay()`: any CM clear, any difficulty | Lua mr_eye:378-379 | Settled |
| DF09 | No trophy rewards ULTRA or a CM difficulty | `TROP.SFM` | Accepted |
| DF10 | **Excluded by policy:** IGN's advice to play CM on Cadet (IGN/013-014), to do Exterminator on Cadet (IGN/027), and the in-game cheats (Unlimited Ammo and others, D§10). These are intended features but break the max-difficulty rule. Cheats unlock by skill-point totals (`confirm-code.md` §7); whether they block trophies or saving was not traced | IGN; D§10 | Policy |

## How Legend shifts the route

- **Armour first.** Legend takes ×1.5 enemy damage with ×1 health drops. Buy Thug armour (×0.8, 10,000) on the first Kragg visit and Terachnoid (×0.65, 70,000) on arrival at Igliak, ahead of weapons the route doesn't need yet. Vendors keep their stock (D§5).
- **Nightmare Box early.** It is cheap (15,000 at Yerek), stops enemies and bosses from attacking (W083:58; IGN/025), and Your Worst Nightmare needs it on every type anyway. Mr. Zurkon (Kragg) as permanent support; Netherbeast and Warmonger for Mr. Eye (NS:777-779).
- **Health.** Hero XP raises max health by 10 per level. The story ends around L8–L9 (`economy.csv`), so story health stays near 80–90 (inference). Vendors refill health on access (W004:96).
- **Ammo.** Legend gives no ammo bonus (×1 drops, ×1 crates), unlike Cadet. Buy ammo at every vendor before a boss: the Rendezvous vendor is the last one before Mr. Eye.
- **Bolt timing.**
  - Story purchases total 446,000: 9 weapons 366,000 plus Thug and Terachnoid 80,000.
  - Thram (Vortex 75,000 + Warmonger 70,000) and Igliak (Netherbeast 85,000 + Terachnoid 70,000) are the heavy stops. W says the Gold Cup money funds the Thram weapons (W062:26).
  - Order at Igliak: armour first, the Netherbeast once bolts allow before Mr. Eye (`rates.md` R1).
- **Retries.** Single autosave (W024:93): a failed boss is retried from the checkpoint the game offers (continue, or back to the vendor, W023:2100-2104), never by lowering the difficulty.
- **CM:** enemies have ×4.4 HP and deal ×1.5 × the level's ChallengeDamageMultiplier (×10.5 at the prison, ×4.5–6.75 on the planets) (`confirm-code.md` §1). Omegas, Nether armour (×0.5) and hero levels beyond the story's are then the main levers; buy the cheap Omegas for the carry weapons first (`endgame.md`).

## Open questions

- **DF-Q1** Settled (`confirm-code.md` §1): ULTRA is a CM layer on top of the chosen setting; the menu keeps the three settings in CM. P03:43 also says the difficulty is chosen again on starting CM, which agrees: CM applies the chosen setting × ULTRA.
- **DF-Q2** Settled (§1): the lowest value is stored beside the difficulty, only falls, and CM inherits it.
- **DF-Q3** Settled (§1, §4): ChallengeDamageMultiplier replaces ULTRA's enemy-damage factor in CM; ChallengeHealth 20 is the Legend health base (difficulty 2), not CM. How it combines with the per-level health table is not traced; read max health on screen.
- **DF-Q4** Settled (§8): ×4 reaches arena first prizes and every scripted reward (horn sales included), not arena repeat prizes.
- **DF-Q5** (play): the Easy and Hard targets of the five loadout challenges (read on screen).
- **DF-Q6** (EBOOT, not traced): what raises the dynamic-difficulty step. Off in CM, half strength on Legend.
