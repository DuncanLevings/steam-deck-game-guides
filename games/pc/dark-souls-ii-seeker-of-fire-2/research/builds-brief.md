# Brief for build files

P = games/pc/dark-souls-ii-seeker-of-fire-2, B = games/pc/dark-souls-ii-scholar-of-the-first-sin. Read P/research/writing-brief.md first (evidence, wording, links, "Settled while writing"), then docs/agents/content-schema.md → Characters, passes and builds, and writing-style.md → Builds. Format, depth and tone: B/builds/*.md (complete files of the unmodded guide). **Their facts are mostly wrong here:** items, prices, places, stats and bosses changed.

- You own only your P/builds/<id>.md files and P/research/phase-notes/build-<id>.md. Check with `node node_modules/tsx/dist/cli.mjs P/research/source-notes/tools/pack.ts -c 00 <build id>`.
- Start from P/research/builds.md (sections 3 to 5, conflicts, unknowns) and the build table in P/research/route-plan.md. The numbers there are calculated, not play-tested. List every change in your note. **Check every point total** against this mod's class stats and costs (`T/find.mjs class|stats`, systems.md; level = class level + points added).
- **The route decides.** Phase order is fixed. Read the phases that give your gear: an item exists for the build only from the step that gives it. Requirements, upgrade paths, prices, slots by Attunement, casts, Agility and load at your stats must be right for the level the player has. Use the data tools.
- Everything a bracket uses must come before that bracket. Give each core piece a fallback that needs no luck.
- Boss notes: go through P/data/bosses.json for every boss of both runs and say what to do where the build's damage is resisted (backup weapon, its level, where it comes from).
- No boss soul against the shared plan (route-plan.md, handbook 12-souls); if the build wants another order, say exactly what it costs the checklist. No extra Bonfire Ascetic. The stat reset in 59-borrowed-stats uses one Soul Vessel and changes back with a second: give exact numbers to change back to.
- Brackets from level 1 to the end of run 2, one per band of about 10 to 20 levels: Attributes with target numbers, Spells or skills, Gear check. Loot blocks over the whole route. Play blocks: slots and controls, fight loop, dangers, later playthrough.
- Work out the level pace from boss souls and level costs at phases 10, 20, 30, 45, 59, 67 and 84, and write it in your note; the first writer's table in P/research/phase-notes/level-pace.md is shared by all.
- Detours are inserted steps with ids `<build id>-<slug>`, only where the shared route doesn't already do it. Link shared steps, don't repeat them.
- Honest summary: say when it is weak and that it's untested in the notes to the reader where that matters. Credit authors only in `sources`.
- Never the Cheat Room.

Report: level totals verified, changes against the plan, detours added, anything in the shared route that hurts the build, gaps.
Phases 28 to 32 are being finished while you read; every other phase is final. The Twisted Barricade is in 33.
