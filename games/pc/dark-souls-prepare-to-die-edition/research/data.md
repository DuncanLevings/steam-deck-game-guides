# Game data

Status: **decoded, partly validated.** Read 2026-12-25 from the owner's Steam install, build 1480646, the build the owner plays.

## Files

The four `dvdbnd*.bhd5` headers are unencrypted. They index the matching `.bdt` archives by a hash of each file's path. Most files are DCX (zlib) compressed.

| File | Files indexed | SHA-256 |
|---|---|---|
| DARKSOULS.exe | | 67bcab513c8f0ed6164279d85f302e06b1d8a53abff5df7f3d10e1d4dfd81459 |
| dvdbnd0.bhd5 | 2439 | 48f8df35af7dbece0805994fe699e6e8ff99351022d135b0ea49e1a119078107 |
| dvdbnd1.bhd5 | 3679 | a1d814182df2f71be406aab5dc6da7bca696028d1ae7dfad12666d0f7c6cd9e0 |
| dvdbnd2.bhd5 | 93 | e4fb6eec5f38225c4f785f0172128bcd885605a49ee2acb5d8def513c3a14b83 |
| dvdbnd3.bhd5 | 33 | a0e0d0255e375838dc4a0ccff85b21f4896e01a06f43a4e78282dc4e3cba5de6 |

The `.bdt` archives weren't hashed.

## Tools

Private, in `source-notes/tools/`; output goes to `source-notes/data/`. Run in this order, each takes under a second:

1. `tables.mjs`: every parameter table and the English text
2. `world.mjs`: treasures, enemies and event awards from 18 maps
3. `items.mjs`: one source list per item
4. `talk.mjs`: item lots mentioned in NPC dialogue (leads, not proof)

`lib.mjs` holds the readers. `probe.mjs`, `def-check.mjs` and `evd-check.mjs` are for inspection.

## Decoded

| Table | Rows | Check so far |
|---|---|---|
| Parameter tables | 38 tables | Every row size equals the size from the game's own field definitions |
| Enemies in maps | 2,179 placed, dummies and both Darkroot versions included | 1,952 point to an existing enemy record; the other 227 not explained yet |
| Item lots | 1,524, of which 1,222 traced to a treasure, enemy or event | None against a written source |
| Items with a source | 686 | Sunlight Medal and Souvenir of Reprisal sources match S004 and S005. Demon's Spear and Stone Greatsword price (15,000) match S009 |
| Spells | 28 sorceries, 20 pyromancies, 24 miracles | 70 have a treasure, drop, event or priced shop source. Pursuers comes from a Snuggly trade. Only Escape Death has no source |
| Rings | 40 of 44 have a source | Old Witch's Ring is a Snuggly trade and a starting gift. No source: Ring of Condemnation, Ring of Blind Ghosts, Ring of Displacement |
| Boss soul rewards | 26 area rows | 24 boss entries in S003 all match |
| New Game Plus scaling | 15 enemy tiers | Health 1.54 to 2.7 times, attack 1.37 to 2.4 times. Each enemy record names its tier (`GameClearSpEffectID`). How later cycles stack is not read yet |

Notes:

- **Knight's Honor**: the weapon table marks the weapons that count (`trophySGradeId`), 47 in all. All 47 are in S009's list. S004 and S005 wrongly add Demon's Spear, and S005 also adds Gargoyle Tail Axe and leaves out Black Iron Greatshield.
- **Spell achievements**: the goods table marks which spells count (`compTrophySedId`): 24 sorceries, 19 pyromancies, 23 miracles. Not counted: the five Artorias of the Abyss spells and Escape Death.
- **Escape Death** appears only in a zero-price menu list, so it looks like cut content. Left out of coverage.
- **Upgrade achievements**: weapon rows also mark which upgrade path awards which achievement (`trophySeqId`).

- Spell type in the data: 0 sorcery, 1 miracle, 2 pyromancy.
- Darkroot has two map files with the same treasures. Count one.
- Drop chances are the listed weights. Item discovery changes them in play.
- **Sunlight Medal**: 3% from one enemy type in Lost Izalith (8 placed). **Souvenir of Reprisal**: 6% from one enemy type in the Painted World (7 placed). These are the offline sources for two covenants.

## Snuggly's trades

Item lots 3000 to 3200. The row label names what she takes, the row holds what she gives. Each has its own once-only flag; whether New Game Plus resets them isn't read yet. S004 confirms the Sack trade and the Pendant trade.

| Give | Get |
|---|---|
| Cracked Red Eye Orb | Purging Stone x2 |
| Bloodred Moss Clump | Twinkling Titanite |
| Purple Moss Clump | Twinkling Titanite |
| Blooming Purple Moss Clump | Twinkling Titanite x2 |
| Egg Vermifuge | Dragon Scale |
| Dung Pie | Demon Titanite |
| Humanity | Ring of Sacrifice |
| Prism Stone | Demon Titanite |
| Sunlight Medal | White Titanite Chunk |
| Pendant | Souvenir of Reprisal |
| Rubbish | Titanite Chunk |
| Dried Finger | Blue Titanite Chunk |
| Twin Humanities | Rare Ring of Sacrifice |
| Pyromancy Flame | Red Titanite Chunk |
| Pyromancy Flame (second row, probably the ascended one) | Red Titanite Slab |
| Skull Lantern | Ring of Fog |
| Sunlight Maggot | Old Witch's Ring |
| Xanthous Crown | Ring of Favor and Protection |
| Sack | Demon's Great Hammer |
| Ring of the Sun Princess | Divine Blessing x2 |
| Soul of Manus | Pursuers |

## Next

- Check samples of each table against the captured written sources
- Read the untraced lots: covenant rewards, bird trades and NPC gifts
- Read the event flags behind achievements and NPC quests (12 achievement ids found in event scripts so far)
- Upgrade paths and costs, shops with their unlock flags
