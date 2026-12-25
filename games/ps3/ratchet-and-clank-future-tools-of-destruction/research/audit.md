# Data audit — Tools of Destruction (PS3, USA BCUS98127 v02.00)

Run 2026-12-25 (Stage 5 review); re-run 2026-12-25 after the EBOOT code pass edits. Scripts (private, git-ignored, `source-notes/tools/`): `gen_dbs.cjs` builds the five databases, `link_dbs.cjs` adds each step's `Cards:` line, `audit.cjs` checks the content. Input: `source-notes/data/tables/tod_tables.json` (from `tod_tables.cjs`), `mobys.json`, `coverage.json`, `data/*.json`, the arena repeat-prize table in `stages.md` §C. No mods. Re-run order after any edit: `sync_coverage.cjs`, `gen_dbs.cjs`, `link_dbs.cjs`, `audit.cjs`.

## Databases

| Database | Entries | Built from |
|---|---|---|
| `data/weapons.json` | 15 | `weapon.csv` + `vendor.csv`: names (base, level 5, Omega), price and vendor planet, Omega price, XP rate label, XP thresholds for levels 2-10, damage per level, max ammo, ammo price, Raritanium tree total. Omega fields are in `:spoiler[]` (post-story) |
| `data/raritanium.json` | 15 | `mods.csv`: every node (stat, value, Raritanium cost), node count, total, the special node (our own description) |
| `data/devices.json` | 9 | `vendor.csv` + `weapon.csv`: price per unit, number carried, duration, vendor planet; the Golden Groovitron from the Cobalia script |
| `data/armour.json` | 4 | `armor.csv` + `vendor.csv`: damage multiplier and cut, price, vendor planet (Trillium: CM, Mukow armour vendor) |
| `data/arena.json` | 18 | `arena.csv`, paired with the in-game names per `stages.md` §C: cup, rule (ours), first-win prize (story fights: item only), next-win bolts, CM first win ×100 |

- Ids come from the game's own ids (`wpn-goopmine`, `rar-robohive`, `dev-copter`, `armor-tetramesh`, `arena-iff-b-10`), never list order. Vendor level ids map to planets per `stages.md` §A. `firstSeen` = phase of the step where each thing is first held or first offered.
- Back-links: weapon cards link the first-held step and the level-10 step; tree, device, armour and arena cards link their coverage step.
- Links in: 67 of 240 steps carry a `Cards:` line (from `collects=` and bold names of weapons, devices and armour already visible in that phase); handbook `03`, `04`, `05` (twice), `09` and `12` link the whole databases.
- The four unused `arena.csv` rows (Challenge 13, Smashing Good Time, Take To The Skies, Bombbot-ocalypse) are left out.

## Checks

| Check | Result |
|---|---|
| Every number of 1,000 or more in `phases/*.md` and `handbook/*.md` against table values and derived values (prices, Omega prices, ammo, XP thresholds and XP still needed to level 10, damage, Raritanium node costs and tree totals, armour, device prices, arena first-win, repeat and ×100 prizes, hero XP, level pools, enemy health, soul prices, sums) | **392 numbers: 377 matched, 15 reviewed by hand (below), 0 mismatches** |
| Number written within 70 characters after a weapon, armour, device or arena name, against that thing's own values | 197 hits; 8 flagged, all reviewed: each is the correct value of the next item in the sentence (Terraflux 300,000 after "Mag-Net Launcher"; Trillium 10,000,000 after "Terraflux"; Omega Plasma Stalker 3,000,000 after "Trillium"; Omega RYNO 50,000,000 after "Plasma Beasts"; a group XP figure of about 80,000 after four weapon names). **0 mismatches** |
| Coverage vs data | gold bolts 29 placed + 3 space combat = 32; holo-plans 13; Raritanium trees 15 = 164,850 over 189 nodes; arena 18; devices 8 + Golden Groovitron; armour 4; weapons at max 15 — all match `coverage.json` (skill points 60 with values, skin costs 8 and cheat thresholds 14 now also match the EBOOT's own tables, `confirm-code.md` §6) |
| Leviathan Souls | Nundac 8 (class 775), Sargasso 16 (class 724), Cobalia 3 scripted = 27; 21 sold after 6 traded; story sale 168,000, CM 16,800,000. Phases 01, 05, 08, 19, 22, 24, handbook `08`, `12` agree |
| Text counts | "32 gold bolts" ×8, "13 holo-plans" ×9, "15 weapons" ×13, "18 challenges" ×4, "60 skill points" ×2 (55 in the story + 5 in CM where written) |

## Numbers not in the tables (reviewed, left as written)

- **CM planning figures** (phases 21-28): 16,000,000 / 23,000,000 / 28,000,000 / 51,000,000 / 60,000,000 / 75,000,000 / 85,000,000 / 109,000,000 paid so far, 28,000,000 and 11,000,000 left to spend: budgets from `rates.md` R1 and the skeleton's bolt plan, not table values.
- **4,200,000** (phase 21) = Rogar first wins 42,000 × 100; **7,200,000** (phase 25) = Magnetum first wins 79,000 less They Were On Sale's 7,000, × 100. Both confirmed by the EBOOT: CM clears every win counter, so first CM wins pay the full prize ×100 (`confirm-code.md` §2).
- **47,000** and the other "about" XP figures for the Medium group (phase 29): rounded from 77,836-80,520 / 63,336-65,520 / 45,936-47,520 / 25,056-25,920 (XP left to level 10 from levels 6-9).
- `00-setup` RPCS3 build number 20783 and the RPCS3 pull request 19606 in handbook `01`: not game data.

## Fixed in the review

- No number was wrong against the data. Consistency fixes: Leviathan Soul counts (phase 22: Beta has 1 Basilisk, 8 in all; research files now 27 / 21 sold / 16,800,000), Golden Groovitron seller (`systems.md`, `data.md`), Rakar battleship target (handbook `07`: the blue weak point, not the white laser pods), phase budgets in `skeleton.md` (02 70m, 03 65m, 10 75m, 12 85m; totals 20h15m story, 39h10m overall).
