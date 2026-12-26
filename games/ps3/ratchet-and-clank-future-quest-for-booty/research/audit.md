# Data audit — Quest for Booty (PS3, Europe BCES00301 v01.01)

Run 2026-12-25 (Stage 5). Scripts (private, git-ignored, `source-notes/tools/`), adapted from Tools of Destruction: `qfb_gen_dbs.cjs` builds the three databases, `qfb_link_dbs.cjs` adds each step's `Cards:` line, `qfb_audit.cjs` checks the content. Input: `source-notes/data/tables/qfb_tables.json` (from `qfb_tables.cjs`), `mobys.json`, `coverage.json`, `data/*.json`, and the script and EBOOT facts in `data.md` (Smuggler prices, pool checks, Hard factors). No mods. Re-run order after any edit: `qfb_gen_dbs.cjs`, `qfb_link_dbs.cjs`, `qfb_audit.cjs`.

## Databases

| Database | Entries | Built from |
|---|---|---|
| `data/weapons.json` | 8 | `weapon.csv` + `mods.csv` pickup text: base and level-5 names, weapon XP to levels 4 and 5, power at levels 3 / 4 / 5 (the table's damage × 10, the weapon screen's figure), the same halved for Hard (`difficulty.csv` HeroDamageBase 0.5, confirmed in the EBOOT), what level 5 adds, max ammo, ammo per crate and doubled for Hard (AmmoCrateBase 2), the mod, how it is got. The wrench: 35% / 50% of Ratchet's maximum health |
| `data/weapon-mods.json` | 7 | `mods.csv` (one row per QfB weapon: the effect, in our words) and the "installed" text; location per `stages.md` §C (walkthrough locations, since the pickup pvars aren't decoded) |
| `data/hero-levels.json` | 11 | `hero.csv`: XP and health for levels 1-11 (the 88 filler rows are skipped, as the EBOOT does) |

- Ids come from the game's own weapon ids (`wpn-robohive`, `mod-alphanova`) and the hero row number (`hero-level-11`), never list order. `firstSeen`: the six story weapons from `01-prologue` (lent there, and named in the handbook), the Alpha Disruptor from `04-island-battle` (first offered), each mod from the phase of its step. Where-obtained text is in `:spoiler[]`, as in the handbook.
- Back-links: weapon cards link the first-held step and the level-5 check (`07-finale-level-check`); mod cards link their step; the level 11 card links the level check.
- Links in: handbook `04`, `05` and `06` link the whole databases. `qfb_link_dbs.cjs --dry` gives 21 of 52 steps a `Cards:` line; it has **not** been run on the phases yet (a phase review was in progress).

## Checks

| Check | Result |
|---|---|
| Every number of 100 or more in `phases/*.md`, `handbook/*.md` and `data/*.json` against table values and derived values (weapon XP and XP between levels, damage, power × 10 and its Hard half, max ammo, crate ammo and its Hard double, mod values, hero XP and steps, level pools and limits, enemy HP, bolts and XP for every pass, difficulty values, Smuggler prices and sums, the all-six XP total) | **132 numbers: 128 matched, 4 reviewed by hand (below), 0 mismatches** |
| Number of 10 or more written within 70 characters after a weapon, level-5 or mod name, against that thing's own values | 35 hits, 0 flagged. **0 mismatches** |
| Coverage vs data | weapons 7 (6 to level 5 + the Alpha Disruptor) = 7 in `weapon.csv` with QfB names; mods 7 = 7 placed 0x74C pickups = 7 `mods.csv` rows = 7 "installed" strings; hero level cap 11 = `hero.csv` (and the EBOOT); gold bolts placed 0, holo-plans 0 — all match `coverage.json` (22 items: 7 + 7 + 1 + 1 + 6) |
| Totals | all six weapons to level 5 = 10,651 XP (handbook `04`); story purchases 22,500, with the Alpha 72,500; bolt pools 131,500; XP pools 31,400 |

The threshold is 100, not ToD's 1,000, because QfB's figures are small (weapon XP 350-1,994, power 15-796).

## Numbers not in the tables (reviewed, left as written)

- Handbook `01` link targets: RPCS3 forum thread ids 180139 and 181679, RPCS3 pull request 19606, and a YouTube start time of 390 s. Not game data.

## Fixed in the review

- No number was wrong against the data. Handbook `04`, `05` and `06` gained one line each linking their database.
