# Data audit — Secret Agent Clank (PSP, USA UCUS-98697 v1.01)

Run 2026-12-24 (Stage 5 review), after the last content edit. Scripts (private, git-ignored, `source-notes/tools/dec/`): `gen_dbs.cjs` builds the three databases, `link_dbs.cjs` adds each step's `Cards:` line of database links, `audit.cjs` (adapted from the Size Matters audit) checks the content. Input: `source-notes/data/tables/sac_tables.json` (from `sac_tables.py`), `coverage.json`, `data/*.json`. No mods.

## Databases

| Database | Entries | Built from |
|---|---|---|
| `data/weapons.json` | 15 (14 upgradable weapons + RYNO) | gadget records 2-16: V1-V4 names, XP per level, max ammo, ammo price, Titan/Proto upgrade (price = V4-row price, data.md §12.3), mods with price and where sold |
| `data/skill-points.json` | 65 | skill point table (name, level, area); conditions are our own paraphrases |
| `data/challenges.json` | 42 (25 arena, 8 Gadgebot, 9 vehicle) | arena records (prize, prerequisites), Gadgebot and vehicle prize tables |

- Back-links: each skill point and challenge card links its coverage step; each weapon card links the step where it is first taken and the step where it maxes out. `firstSeen` follows the step's phase (Stainless Steel stays at 02, where its arena opens).
- Links into the databases: 116 of 208 steps carry a `Cards:` line (skill points, challenges, weapons named in bold or owning a mod the step collects); handbook `06`, `07` (twice), `10`, `11`, `12` and `16` link the whole database.

## Checks

| Check | Result |
|---|---|
| Every number of 1,000 or more in `phases/*.md` and `handbook/*.md` against table values (weapon and item prices, XP per level, ammo, mod prices, hero XP, challenge prizes, skill point conditions) and derived totals | 406 numbers: 375 matched; 31 reviewed by hand below; **0 mismatches** |
| Numbers written right after a weapon, mod or item name against that thing's own values | 42 hits, 0 mismatches |
| Challenge prizes written after the challenge's name | 10 hits, 0 mismatches |
| Skill point thresholds (numbers in each condition, within 3 lines of the skill point's name) | 25 checked, 24 present; I Kill the Rock writes "all three" in words (correct) |
| Cheat thresholds | 15 mentions, all match the cheat table |
| Skins | 13 bought skins = 23 titanium bolts; Klunk and Robo-Ratchet (2 + 2) listed only after the credits, so the route's 11 + 2 split (19 + 4) holds. The two "Cowboy" hits are Clank's (2) and Qwark's (1) rows, both correct |
| Coverage counts vs tables | skill points 65, titanium bolts 23, alien codes 27, cheats 14, arena 25, Gadgebot 8, vehicle 9, weapons at max 15, weapon mods 19 — all match |
| Story totals | 5 bought weapons 178,000; 5 items 105,000 (Clank Fu Kick, Hot Foot, Agency PDA, Hypno-Watch, Bolt Grabber); 14 bought mods 280,000; total 563,000 |
| Challenge Mode totals | Titans 3,200,000; Protos 1,500,000; RYNO 2,000,000; Hot Foot 2.1 Beta 200,000; Clank mods 400,000; Clank first 2,100,000; RYNO + Titans 5,200,000; total 7,300,000; story + CM 7,863,000 |
| Prize totals | arenas 139,000, Gadgebots 56,000, vehicles 95,000 = 290,000; Breakout challenges 2-4 = 40,000; Graveyard's three mods 75,000 |
| XP | to V4 for all 14 weapons 282,000; RYNO 3 × 14,300 = 42,900 |

## Numbers not in the tables (reviewed, left as written)

- **Farm targets** 1,350,000 / 2,700,000 / 4,050,000 / 5,400,000 and the 900,000-an-hour planning rate (phases 33, 37-39, handbook `09`): planning budgets from `rates.md`; 5,400,000 = RYNO + Titans + 200,000 ammo, the earlier targets are quarters of it.
- **Bolt display** 9,999,999 (font shrinks) and 99,999,999 (clamp): decoded code addresses in data.md §7, not table values.
- **Guidance scores**: about 39,000 at the poker's first break (a little over half of 77,700; phase 11 and handbook `05` now agree), about 110,000 before the opera's last scene (S003).
- `00-setup` serial, file size, years and PPSSPP issue number; RA set id 2758; the 2,948 / 5,000 inventory example.

## Fixed in the review

- No number was wrong against the data. Text fixes from the review: save files named file 1 / file 2 everywhere (26, 27, 35, 36, 09, 11, handbook 02, 15, 19, 20); hydrofoil raise on the Deck's bumpers (13, 31, handbook 12); casino tally of 16 marked as worked out (09); generic arena plans in 02 and 06 labelled as general habits; Robo-Ratchet spoilered in early-visible text (handbook 17, 20, phase 25).

## Re-run after the confirm pass (2026-12-24)

Same script, after folding in `confirm-code.md` and `confirm-web.md`. **416 numbers: 376 matched, 40 reviewed by hand, 0 mismatches.** All table checks as before (I Kill the Rock still written in words). The 9 new hand-reviewed numbers are code facts from `confirm-code.md`, not table values:

- **1,000** (six times): the Lucky Sevens steering margin (phase 11, handbook `05`), and the arena drop-bolt pool (phase 33, handbook `09`, `10`), record field +0x2C (§3, §6).
- **77,800**: the first score above 77,700 (the score moves in steps of 100, §1).
- **3,800 and 4,400**: the Mess Hall and Showers Challenge Mode XP pools, record field +0x28 (phase 40; 3,500 / 4,000 / 5,000 happen to match other table values).

No other number changed. Coverage attributes (`collects=`, `achievement=`) were not touched, so `sync_coverage.cjs` was not needed.

## Re-run after the farm rework (2026-12-24)

Same script (`node audit.cjs <pack dir>`), after rewriting phases 33 and 37-41 and handbook `08`, `09`, `10`. **430 numbers: 381 matched, 49 reviewed by hand, 0 mismatches**; every table check as before (weapon/mod/item names 42 hits, challenge prizes 10 hits, 0 mismatches). The new hand-reviewed numbers are derived, not table values:

- **127,000 / 66,000 / 193,000**: first Challenge Mode win prizes of the 19 unwon challenges, phase 40 (Cells 2-5 as bolt values 4 × 6,000; Mess Hall 9,000 + 10,000 + 11,000 + 8,000; Yard 10,000 + 10,000 + 12,000 + 10,000; Showers 11,000 + 12,000) and phase 41 (Showers 14,000 + 12,000; Breakout 12,000 + 13,000 + 15,000), from data.md §9 and the bolt values per arena (`confirm-code.md` §8.10).
- **135,000**: Ratchet's hero XP left for the restarts: 333,600 − 100,000 − 20,700 − 77,800 = 135,100.
- **4,500 / 1,000-1,250**: planning values for one Battle Royale run (pool 5,000) restarted before the end, and a won challenge's quarter pool (rates.md §4).
- **1,000** (handbook `09`, `10`): the arena drop-bolt pool, as before.
- Farm targets and the 900,000 rate unchanged (planning budgets).

## Open

- Titan/Proto purchase path and exact vendor UI were not traced in code; the prices follow S005 and the V4 row (data.md §12.3).
- The arena XP rule on won challenges is now settled from code (×0.25; CM clears wins); only Restart Challenge XP retention stays in `to-confirm.md` with the other play-time items.
- The Clank levels' bolt totals and the drone spawner's value are in the compressed level files and stay planning budgets (rates.md §5).
