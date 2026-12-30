# Fact-check, block g: handbook and databases

Before the first interruption: read all 16 topics, the four databases, both generators, systems.md, missables.md, endgame.md. No edits had been made. Confirmed against the item data so far:
- Branches 13 + 3, Lockstones 17 + 10, Ascetics 18 (table adds up), Shards 6, Dust 5, Soul Vessels 12, medals 5 + 3, scales 3 + 1 + 1, wedges 6 + 5: all correct.
- Awestone sources (1% drops, Vengarl's head) and tokens: correct.

## Findings by topic

Format: topic: what was wrong; evidence; fix.

- 02-combat, damage table: counts didn't match the boss cards, and heavy strikes said "None" resist. Recounted from data/bosses.json: lightning 22/7, dark 15/13, magic 15/11, fire 13/13, strikes 12/4 (Covetous Demon, Chariot, Rotten, Aldia). Fixed. Poison 11 and bleed 13 of 40: text right.
- 02-combat, strikes: damage taken is 0.7 for the Covetous Demon and Aldia, 0.85 for the Chariot and the Rotten (sof bosses.json). The build writer is right. Added to the text without names.
- 03-stats: level prices near 48 and 98 are 3,980 and 13,096 (levels.json). Fixed to 4,000 and 13,100.
- 05-upgrades: Chloanne sells one Palestone, not a supply (stock 1). Fixed; "you risk nothing" removed.
- 06-magic: Melentia sells several miracles; Lifedrain Patch also needs an Ascetic or a second run. Fixed.
- 07-branches, serious: "keep a Branch for the passage under Majula" is wrong. The figure guards only a chest (block a, 08-passage-statue). First Branch opens the Things Betwixt cave, then Straid and Rosabeth. Fixed.
- 07-branches: two mimics carry a Branch (Majula, Aldia), not "several". Fixed.
- 07-branches, serious: the Lockstone table left out four places the checklist uses (Forest, Havel's Ring, Covetous Gold Serpent Ring, Dragonslayer Greatbow) and listed Shulva, where no phase uses one. Rebuilt from phases 03, 12, 14, 20, 40, 54. Which hidden Forest room holds the Bloodbite Ring stays open, as in 03.
- 10-covenants: a chasm needs its brazier and the mist, not every enemy dead (58). The Rat King needs the Rat Tail. Fixed.
- 12-souls: bell watch stops at 40 minutes, as in 60. Fixed.
- 14-crowns: "a traitor, a step names him" is the unmodded game. The mod has no such spawn in Eleum, and no step names one. Removed. One of the four knights already waits in the cathedral. Fixed.
- 15-playthroughs: later bosses gain 10 to 20%, but Alonne gains 40% and Elana 29%. Fixed.
- rings, spells: Ring of Thorns+1 comes from Pate after the Fallen Giant win, not only in Tseldora; Crest of the Rat and Poison Mist need the covenant and its tail, not either area's boss. Fixed in gen-db.mjs, both generators run.
- 01, 04, 08, 09, 11, 13, 16: no error found.
- Checked and right: 40 bosses, 53 boss weapons (33 + 20), 81 rings (14 with +1, none +2), 129 spells (24 new), 15 boss-soul spells, 68 + 17 + 1 phases, all trade tables, Ascetic burns, every database entry collected by a step.

## Phase errors, reported and not edited

- 74-r2-gutter and 73: the Branch for Hidden Chamber was wrong (the figure stands in the giants' cave). The reviewer of that block has fixed it since.
- 33-exiles, buying step: Lifegems "25 each" is the stock; the price is 300.
- 13, 14, 17, 41: boss soul names differ from the item names.

## Not checkable from files

Ring effect sizes, falls, enemy-return count, damage taken in later runs, the crowns' blessing, whether achievements appear offline.
