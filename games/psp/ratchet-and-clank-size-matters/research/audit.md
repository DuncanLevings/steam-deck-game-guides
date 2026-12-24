# Data audit — Ratchet & Clank: Size Matters (PSP, USA UCUS-98633 v1.01)

Run 2026-12-24. Scripts (private, git-ignored): `source-notes/tools/dec/gen_dbs.cjs` builds the three databases; `source-notes/tools/dec/audit.cjs` checks the content. Inputs are the decoded tables from the owner's UMD (`source-notes/data/tables/wpn/LEVEL_01.txt` from `weapons.py --mods --noaddr`, `sm_tables.json` from `tables.py`, `text_en.json` from `locdat.py`), `research/data.md` §4–§9, `coverage.json` and `stages.md` (armour spots only). Vanilla game only: the balance mod's numbers were not audited here.

## Databases built

| Database | Entries | Built from |
|---|---|---|
| `data/weapons.json` | 13 (12 weapons + RYNO) | weapon rows (V1–V4 and Titan rows: price, XP per level, bolts per round, max ammo), mod rows (23), gadget ids, mod owners and vendor planets from data.md §4/§6 |
| `data/armour.json` | 28 (7 sets × 4) | armour piece and set tables (per-piece and full-set reduction), Clank prize table, spots from stages.md |
| `data/clank-challenges.json` | 30 (2 arenas × 3 types × 5) | Clank reward table (bolts, armour piece), names from coverage.json, Toss goal counts from the game's own challenge text ("Goals to win: N") |

- Entry ids use the game's own numbers: `gadget-<gadget id>-<name>`, `armour-<piece index>-<name>`, `clank-<reward id>-<name>`.
- Back-links (`got`, `v4Reached`, `titanBought`, `v8Reached`, mod steps, `found`, `won`) come from each matching coverage item's first step; the generator fails if a step doesn't exist. `firstSeen` is the phase of that step.
- **No damage values.** The weapon rows carry no damage field that was decoded.
- Generator self-checks: 13 weapons; all 23 mods in the table placed on a weapon at the table's price; 30 Clank rows match the coverage order (planet prefix checked).

## Checks

| Check | Result |
|---|---|
| Every number of 1,000 or more in `phases/*.md` and `handbook/*.md` against the decoded values (prices, XP, bolts per round, mod prices, health XP, Clank prizes, crate totals) and derived totals | 450 numbers, 386 matched directly; the other 64 reviewed by hand below |
| Numbers within 25 characters after a weapon, gadget or item name, against that item's own values (catches a right number on the wrong weapon) | 0 mismatches (2 hits are the ~287,000 / 286,000 Titan XP note and two cut-off reads of 2,500,000 / 3,000,000, all correct) |
| Numbers after a mod name against that mod's price | 0 mismatches (hits are sums of two mods or a price range, all correct) |
| Handbook `04` tables vs the weapons DB (13 V1 rows: price, XP to V2/V3/V4; 12 Titan rows: price, XP to V6/V7/V8) | 25 rows, 0 mismatches |
| Story totals | 9 bought weapons 390,000; 4 items 125,000; 13 story mods 280,000; total 795,000 |
| Challenge Mode totals | 12 Titans 10,550,000; RYNO 9,999,000; 10 mods 7,550,000; total 28,099,000; Titan XP V5→V8 3,924,000 ("about 3.9 million"); RYNO XP 1,434,000 |
| Phase money targets | 13,050,000 (last two Titans + 10 mods); 1,800,000 (five Kalidon CM mods); 1,750,000 (Mirage + Ricochet); 2,000,000 (Smart Reflector + Pierce); 2,750,000 / 3,250,000 / 2,050,000 / 2,250,000 (purchase + 250,000 RYNO refill = 50 × 5,000); 10,149,000 (RYNO + 30 rounds × 5,000 at V1); 170,000 (six Challax story mods); 90,000 (five Quodrona story mods); 35,000 (Dayni arena first wins, armour prizes as armour) — all match |
| Health | start 5; 15 at 24,750; 30 at 90,000; cap 50 at 229,500; cap 75 at 488,250 — match |
| Armour reductions (handbook `05`, phases 15, 20, 27, 28, 31) | 5/9/12/16/21/23/24% per piece, 20/36/48/64/84/92/96% full set — match |
| Clank prizes (handbook `08`) | 1,000–5,000 by position; armour on the five listed 5th challenges; first wins 65,000 — match |
| Toss goal counts (phases 04, 09, handbook `08`) | Metalis 5/6/8/9/10, Dayni 5/8/5/6/8 — match the game's text |
| Bolt multiplier | 1, 1, 2, 3, 3, 5, 5, 6, 6, 8, 10 kills = 50 to ×12 — match |
| Crates | 1,000 × planet number, 55,000 per run, ×2 in Challenge Mode — match |
| CM enemy factors (handbook `03` table) | every "×a to ×b" range covers the CM/story ratios of the decoded tiers (Dreamtime health 11.6–13.5 and Dayni health 5.8–7.0 are written "about ×12 to ×14" / "×6 to ×7") — match |
| Skill point thresholds | 1:32, 26 crabs, 4 Pygmies, 10 cameras, 25 kills, 600, 0:45, 3:25, 23 troopers, 1,535, 10 jumps, 70 clones, 1:45 — all present where the skill point is named |
| Cheat thresholds (handbook `07`, `03`, `08`) | 14 rows match the cheat table; Hardcore Mode 24, Climb the Treehouse 25 |
| Skins | 4 / 4 / 6 / 6 = 20 titanium bolts — match |
| Coverage counts vs tables | skill points 25, armour 28, Clank 30, cheats 14, skins 5, titanium bolts 20 (= skin total), weapons 13, mods 23 — match |

## Numbers not in the game data (reviewed, left as written)

- **Giant Clank checklist scores** (over 1,900 on Challax; Challenge Mode 950 and 2,000): checklist and walkthrough figures; the disc only holds 600 and 1,535. The text says so.
- **Farm session figures** (1,650,000 / 1,550,000 / 1,700,000 / 1,800,000 per session, 1.25 million an hour, 4.5 million from the two runs, 400,000 / 150,000 margins, "about 13,000,000"): planning budgets, stated as such in handbook `10`.
- **Bolt cap 9,999,999** (phase 26): from walkthroughs, not decoded. Harmless as written (spend before farming more).
- **Skyboard prizes** 2,500 / 3,500 / 5,500 / 7,000 (handbook `09`): PS2 walkthrough figures; the text already says they couldn't be read from the disc.
- PPSSPP issue numbers and the disc serial in `00-setup`.

## Mismatches found and fixed

None. Every number that the decoded data holds matches it, so no numbers were changed. The only content edits are one sentence each in handbook `04`, `05` and `08` linking the new databases (`db:weapons`, `db:armour`, `db:clank-challenges`).

## Open

- **Armour prize: "instead of" or "as well as" bolts.** data.md §9's summary says the 5th challenge "also" gives armour, but the reward record's type field is 2 (armour) for those rows and the bolts are paid only when the piece is already owned (0x118FE8). Handbook `08`, phase 09 (35,000) and the Clank DB all follow the type-field reading (armour instead; 65,000 for all first wins). If the game pays both, the totals rise by 25,000 (5 × 5,000). Not a route risk.
- **"Every bolt is multiplied"** (phases 15, handbook `10`): the multiplication itself wasn't read (data.md §11); handbook `10` already flags crate bolts as probable.
- **Titan name format** ("Titan Dual Lacerators" vs "Titan Lacerator") is still untraced (data.md §11); the DB names only the V4 form and the prices.
- **Mootator award**: the all-Dayni-challenges prize is from walkthroughs; consistent with price 0 and no vendor entry, award code not traced.
