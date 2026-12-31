# Brief for the play-order read

P = games/pc/dark-souls-iii. You are the player: new to the series, on a Steam Deck, following every line literally, in order. The three mods with defaultOn are ticked. The facts were checked already; you look for places where the guide fails someone who does exactly what it says. Rules for wording: P/research/writing-brief.md.

Read every step of your block completely, in game.json order, and keep a running state: bonfires lit, keys and quest items, souls roughly, level, Embers, flasks, coals and gems, Dark Sigils (five before the Catacombs), Pale Tongues, scrolls and tomes with their teacher, upgrade materials, boss souls held and what each is meant for, covenant, who is alive and where, optional steps skipped.

Look for:
- something needed that you don't have yet, or that an optional or skipped step gave (say how to go on without it)
- a place you can't reach from where the last step ended, or a missing "warp to" / "go back"
- a trader, door or quest that isn't available yet, or was closed by an earlier step
- a step that spends something a later one needs; a missable warned about too late
- a term, button or place used before it is explained or linked
- contradictions between two steps, a step and a handbook topic, or a step and its phase intro
- spoilers in titles, summaries, area names or intros; boss names outside :spoiler where the style hides them
- a done condition the player can't see; steps too long to read in a few seconds; unclear sentences

Fix what lies in your block directly, minimal and in the same style. Never change step ids, ticks or phase order: report those. Before you change a fact, check it (find.mjs, data/*.json, systems.md, missables.md, phase-notes/factcheck-*.md). Then run `node node_modules/tsx/dist/cli.mjs P/research/source-notes/tools/pack.ts -c <prefixes>` and `node P/research/source-notes/tools/lint.mjs`. No git changes, no `npm run content`, nothing outside P.

Write P/research/phase-notes/playread-<block>.md: findings with fix, and **the player's state at the end of the block** (list above). Report: serious problems fixed (one line each), number of small ones, the end state, anything for other blocks.
