# Audit — Disgaea 6 Complete

Last run 2026-12-31, after the full rewrite.

| Check | Result |
|---|---|
| Bold names in phases and handbook against the game's text | 120 non-matches, all interface paths, numbers or phrases, except two item names (fixed: any Glasses or Spear of Legendary rarity) |
| Evility effects against the decoded values | 454 written, 0 wrong numbers |
| Two independent fact-checks, phases and handbook | 34 findings; those the data or a source supports were fixed |
| Third fact-check, rewritten endgame | 18 findings, all acted on |
| Final review, late phases and route order | 11 findings, all acted on: top class ranks, Karma for Stat Limit Break, relevelling after class mastery, Statistician farm, 16× before 32× |
| Route walk, Episode 5 to 20-star Baal | 12 findings, all acted on: D-Merits before the final climb, gear and mastery before the 0-star fight, growth Evilities collected on Carnage, early sets, teachers' levels, backup team details |
| Full rewrite, three independent route reviews (setup to Episode 9, Episode 10 to Carnage, Rakshasa to the end) | All findings the data or a source supports were fixed |
| Evility point costs in the text against the data | 388 figures, 0 wrong |
| Database links | 1,490, all resolve; 19 labels differ from the entry name, all on purpose |
| Published step IDs | 357 old IDs, none missing |
| Coverage | 46 achievements and every listed collectible mapped |
| App at 1280 × 712 and 1280 × 800, 28 px font | 79 pages each: no overflow, no empty page, no console errors |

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

## Third pass (full rewrite)
- Post-story order: exploding party, class mastery and growth climb before the Rakshasa stages; gear after them.
- Stat Limit Break is sold only after Rakshasa V: the Witch's second climb moved to phase 43.
- Aptitude to 255 costs about 1,040,000 Karma a stat, not a few hundred: every buying list redone.
- One item stat stops at about 1 trillion; gear in total is capped until the final superboss falls.
- Earlier line "Unique Innocents can't be moved" is now an open item (menu entry exists).

- Raised drops: excluded at first, allowed by the owner on 2026-12-31. Steps 50 and 52 and handbook 15 use it; prices follow the points formula (K16), which reproduces M33's 11.7 million for an Epic Mushroom Soup.

## Not settled
Facts are in `to-confirm.md`. Judgement calls:
- 12 trillion INT for Baal at 20 stars is scaled from the 0-star clear; that plan has not been reported by a player.
- The hit-chain plan for 20 stars comes from a video description.
- Carnage Baal: wins are documented, a form-by-form account isn't. The turn plan is ours.
- Martial trials 5 and 6 and Carnage III to V rest on one or two players' descriptions.
- Early, story and levelling Evility sets are our picks from the data.
- Phase times are budgets. No video was watched; captions and descriptions were read.
- Nothing has been played on a Steam Deck.
