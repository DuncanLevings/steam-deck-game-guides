# Audit — Disgaea 6 Complete

2026-12-30.

| Check | Result |
|---|---|
| Bold names in phases and handbook against the game's text | 120 non-matches, all interface paths, numbers or phrases, except two item names (fixed: any Glasses or Spear of Legendary rarity) |
| Evility effects against the decoded values | 454 written, 0 wrong numbers |
| Two independent fact-checks, phases and handbook | 34 findings; those the data or a source supports were fixed |
| Third fact-check, rewritten endgame | 18 findings, all acted on |
| Final review, late phases and route order | 11 findings, all acted on: top class ranks, Karma for Stat Limit Break, relevelling after class mastery, Statistician farm, 16× before 32× |
| Route walk, Episode 5 to 20-star Baal | 12 findings, all acted on: D-Merits before the final climb, gear and mastery before the 0-star fight, growth Evilities collected on Carnage, early sets, teachers' levels, backup team details |
| Coverage | 46 achievements and every listed collectible mapped |
| App at 1280 × 712, largest font | 89 pages, 322 steps: no overflow, no errors; repeated after the fixes |

## Main corrections
- The first Baal bill needs the postlude cleared (notice row 1506): phase moved behind the postlude in `game.json`; its ID keeps the number 23 because step IDs are permanent.
- Act 1 has 49 One Time Bonuses, not 50: the last one is taken in Act 2.
- Normal items stop at level 500 and Carnage items at 2,500 (gamedefine 303-305): final weapons must be Rakshasa ones.
- Overlord's Guard holds four units (group row 17).
- Karma limits: the two largest Juice Bar claims wait for the level 500,000 D-Merit (vices rows 8 and 10).
- Study Maniac, Auto Recovery, Board Killer and others are not sold: steps now give a fallback.

## Second pass (completion)
- Quest checklist (440) and item checklist (1,341) generated from the tables; tick lists added to the app.
- Replay enemies decoded for every story, postlude and Martial stage (map unit column 39): bonus steps now name them.
- Carnage Baal moved behind level 99,999,999 in `game.json`: both clears with stated stats were at that level.
- Shoes, belts, orbs, glasses and muscles have no rank 36 to 39: dive rank 35 for rank 40.
- Unique Innocents can't be moved: Freezer has to be farmed in the Witch's own staff.
- Equip Unique Evility counts once per unit; all D-Merits give one more slot.
- Evility sources: shop grade, reincarnation pool, quests and One Time Bonuses decoded.

## Not settled
- No clear of Carnage Baal at level 9,999,999 found, and no form-by-form report of one at any level. The Witch plan there is carried over from the Rakshasa clear.
- Geo notes for Carnage III to V and Martial trials 5 and 6 rest on one player's written descriptions.
- Stealing rank 39 Rakshasa gear from Baal or his helpers: no report found.
- A player report of a Rakshasa Barefoot X: not found; the rule comes from the emblem case and the item ranks.
- Whether the 50% item collection quest counts rarities.
- Whether Super Reincarnation offers the element page as creation does; the steps have a fallback.
- The Witch's INT target for Baal at 20 stars is scaled from the 0-star clear.
- Story and levelling sets are chosen from the data; no player reported these exact lists.
- Level of gear on the DLC bosses at 20 stars (one source).
- No video was watched. Four auto-generated transcripts were read.
- Nothing has been played on a Steam Deck.
