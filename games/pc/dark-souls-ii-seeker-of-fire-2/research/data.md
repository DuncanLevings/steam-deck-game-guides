# Game data: Seeker of Fire 2

DATA = the owner's downloads of 2.1.5 (9 Oct 2026) with the 2.1.6 update (29 Oct 2026) on top, main build, laid over the unmodded game. Read 2026-12-27. Column meanings and checks: `../../dark-souls-ii-scholar-of-the-first-sin/research/data.md`.

- The mod ships loose tables; its regulation holds only 19 identical tables, so the loose ones are what the game reads. The 2.1.6 update replaces EnemyParam, EnemyCommonParam and the Huntsman's Copse map and events.
- 65 new item names, 120 renamed; 30 bonfires renamed; about 1,044 of 1,338 items have different sources (renamed areas and people included). Lists: `source-notes/diff-names.txt`, `diff-tables.txt`.
- 21 of 28 map event scripts, 5 talk scripts and every map layout changed; three new enemy AI scripts (326000 the Rotten, 334000 Moonlight Princess, 680000 Sir Alonne).
- **The Cheat Room**: Huntsman's Copse (m10_23) objects 10236300 to 10236346 (corrected 2026-12-27), near the way to Undead Purgatory. The mod's own messages call it a cheat room (mapevent 6000 to 6104, 3002). It hands out the new spells and unique items. **Never a source in this guide.** Other sources decide whether an item is obtainable.
- Not settled: whether EnemyParam in 2.1.6 changes anything beyond balance; the names for bosses with a reused name id (Harvest Valley's first boss, Doors of Pharros, Grave of Saints) come from the health bar text and need the spawn data.

## Tools
Run with `node` from the repo root; `T=games/pc/dark-souls-ii-seeker-of-fire-2/research/source-notes/tools`.
`$T/build2.mjs` rebuilds data/sof; `$T/items.mjs` then `$T/db.mjs`; `$T/find.mjs item|map|lot|enemy|boss|weapon|spell|ring|class|stats|bonfire|ng "<text>"`; `$T/diff.mjs names|tables|items`; `$T/esd.mjs <map>` decompiles event and talk scripts. `SRC=old2024` reads the 2024 copy (never quote it).
The same tools in the base pack's folder read the unmodded game: run both to see a difference.
