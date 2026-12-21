# Data audit — Grim Dawn

2026-12-21. `source-notes/tools/gen_dbs.py` generates the databases from the merged record layers (vanilla = base + GDX1-3; Grimarillion = vanilla + Grimarillion v98, data.md §1); `source-notes/tools/audit.py` checks the build file and keep list against them. Re-run both after any edit to the build, the keep list or the data (`py -I gen_dbs.py`, then `py -I audit.py`).

## Databases

| Database | Entries | Built from | Against the decoded totals |
|---|---|---|---|
| skills | 1,465: 325 vanilla (10 masteries), 1,140 Grimarillion-only (32 mod masteries) | each mastery's skill tree record; names, ranks and cooldowns from the skill record or its buff or pet child; a modifier's or transmuter's cooldown is shown as its change to the parent skill's | 325 of 325 vanilla tree records; 1,465 of 1,472 Grimarillion tree records (7 mod records have no name: two dual-wield helpers, a rune effect, the shared evade, two Lich pet records, the runeword mastery) |
| devotions | 109 (105 names; Crossroads split by affinity) | constellation records, their stars and the power star's skill | 109 of 110 records (the 110th is the Crossroads background, no stars); 559 stars; 62 with a celestial power |
| factions | 15 | faction quartermaster markets, `gamefactions.dbr` thresholds and discounts | 15 of 15 markets; 1,113 vanilla stock entries (1,126 with Grimarillion), grouped by tier, each name listed at the first tier that sells it |
| items | 90: 88 vanilla, 2 Grimarillion-only | item records by name (every level version), pet bonus records, faction stock | 90 of 90 names the build, its loot lists and the keep list use resolve to records; 41 link the route step that obtains them, 19 link the faction that sells them |

Grimarillion deltas carried as `variants` (`mod:grimarillion`): skills 2 (Thunderous Strike loses its -3 s cooldown cut; the Arcanist's Devastation goes from 8 s to 14 s), factions 7 (the stock additions in data.md §6), items 1 (Ascendant Cowl's top version adds +4 Ice Totem). Devotions: none of the fields shown change (data.md §4: only template lists and weapon flags). Grimarillion-only entries carry `when: "mod:grimarillion"` (the 32 mod masteries' skills, Medusa's Sash, Apples of Idunn).

Compiled `data/` size: 511,894 bytes (skills 424,117; items 33,955; factions 32,074; devotions 21,748). Database links inside entries: 975 (skill modifiers to their skill, item skill bonuses to the skill, items to the step and faction, faction stock to item cards). Validator: pass, no warnings for this pack.

## Checks

| Check | Count | Findings |
|---|---|---|
| Skill modifier → parent skill, against the build research's pairs (brackets.py) | 12 | 0 |
| Skill cooldowns the build states (Call of the Grave 24 s, Mark of Torment 16 s, Blight Fiend and Briarthorn 18 s, Wendigo Totem 4 s) | 5 | 0 |
| Skill ranks in the build's brackets: Necromancer or Shaman skill, rank within its max | 48 | 0 |
| Devotions in the build: constellation exists, stars within its count | 11 | 0 (Murmur 4 of 6 and Behemoth 3 of 6 are partial by plan; Murmur's power is its 4th star) |
| Item level versions the build states ("needs N", "(52, 70)") | 40 | 0 |
| Item skill bonuses the build states ("+3 Raise Skeletons") | 30 | 0 |
| Faction purchases in the build's reputation goals (item, faction, tier) | 6 | 0 |
| Keep-list and gear entries naming an item that has a card | 66 | 44 have one (the rest are groups such as "Morgoneth's set" or blueprints, not single items) |

## Not generated

- **Bosses and monsters.** `monsters.json` (1,656 records) is still unvalidated (data.md §3: a lead, not evidence), so no boss card ships. Validating it needs an independent source for a few resistances and levels, for example GrimTools' monster pages.
- **Blueprints and item sets** as their own databases: nothing in the route looks them up by name yet beyond what the item cards hold.

## Linking (2026-12-21, Stage 5 review)

First mention of an item, faction, skill or devotion per unit (step, handbook topic, build block, gear field, keep entry), outside `:spoiler[]`, headings, directive lines and existing links. Faction names that are also places (Devil's Crossing, Homestead, Rovers, Outcast, Barrowholm, Kurn, Noktukari) are linked only in reputation text (handbook 09; phases 13, 34, 42, 43, 44); generic skill names that clash with bosses or terms (Ascension, Dread, Destruction, Retribution and the like) are not linked in prose; devotions only on the build's Devotion lines. Grimarillion-only entries are linked only in the mod's own topic.

| File type | `db:` links |
|---|---|
| phases (60 files) | 198 |
| handbook (13 topics) | 41 |
| build (`ghol-acid-ritualist.md`): gear fields / blocks | 27 / 237 |
| `keep.json` items | 34 |

`audit.py` now reads the build and keep list as link text (links stripped), so its checks are unchanged by the links. Re-run after the linking: all checks as above (48, 11, 40, 30, 6 checked; 0 findings; 66 keep and gear entries, 44 with a card); generated `data/` unchanged (511,894 bytes, 975 links inside entries).
