# Brief for build files: Dark Souls III

P = games/pc/dark-souls-iii, T = P/research/source-notes/tools, B = games/pc/dark-souls-ii-bearer-of-the-curse-edition (format model: B/builds/black-blade-samurai.md and sorcerer.md). Read P/research/writing-brief.md first, then docs/agents/content-schema.md (Characters, passes and builds) and writing-style.md (Builds).

- You own only your `P/builds/<id>.md` files and `P/research/phase-notes/build-<id>.md`. No git, game.json, coverage.json, phases, handbook or data. Check with `node node_modules/tsx/dist/cli.mjs T/pack.ts -c 00 <build id>`.
- Plan and numbers: P/research/build-candidates.md (S1 to S6) and build-candidates-2.md (S7 to S15), systems.md. Calculated, not play-tested. **Recount every level total by script** (soul level = the points above the class's start, `T/find.mjs class`).
- **The route decides.** Phase order is fixed. An item exists for the build only from the step that gives it: read those phases. Requirements, slots, focus, prices, titanite and load (under 70%) must fit the level the player has. No build may take a boss soul from what the shared route trades it for; if it wants another order, say exactly what moves to a later playthrough. No Pale Tongue before New Game Plus. Dark spells only through Karla's tomes.
- Boss notes: go through P/data/bosses.json for every boss of all three playthroughs, both DLCs: what to do where the build's damage is held back (backup weapon, its level, where it comes from).
- Infusions: name the gem, the coal and the phase that gives them. A weapon infused for the build must not use the only gem the all-infusions phase needs; if it does, say where the second comes from.
- Brackets from level 1 to the end of playthrough 3, one per 10 to 20 levels. Loot blocks (equip and keep) over the whole route. Play blocks: slots and controls, fight loop, dangers, later playthroughs. Use the exact required section labels (validator warns).
- Level pace: P/research/phase-notes/level-pace.md. Every build uses the same pace.
- Detours are inserted steps `<build id>-<slug>`, only where the shared route doesn't already do it. Link shared steps.
- Every core piece has a fallback that needs no luck. Honest summary: when it is weak, and that it is untested. Credit authors only in `sources`. Mods only in `when`.
- Respec: Rosaria gives five per playthrough, each costs a Pale Tongue; using one does not join her covenant, but check missables.md before advising it in playthrough 1.

Report: level totals verified, changes against the plan, detours added, anything in the shared route that hurts the build, gaps.
