# Brief for build files

P = games/pc/dark-souls-ii-bearer-of-the-curse-edition, B = games/pc/dark-souls-ii-scholar-of-the-first-sin, S = games/pc/dark-souls-ii-seeker-of-fire-2, T = P/research/source-notes/tools. Read P/research/writing-brief.md first (evidence, wording, links), then docs/agents/content-schema.md → Characters, passes and builds, and writing-style.md → Builds.

- You own only your `P/builds/<id>.md` files and `P/research/phase-notes/build-<id>.md`. No git, no game.json, no coverage.json. Check with `node node_modules/tsx/dist/cli.mjs T/pack.ts -c 00 <build id>`.
- **The six shared builds adapt B/builds/<id>.md** (our own text for the unmodded game): keep what still holds, change ids, step links and every changed fact. The two mod-only builds follow the format and depth of S/builds/moonlight-knight.md.
- Plan and numbers: P/research/build-candidates.md (sections on your build, 8, 9, 10) and the table in route-plan.md. Calculated, not play-tested. **Check every point total** (`T/find.mjs class|stats`; level = class level + points added).
- **The route decides.** Phase order is fixed. An item exists for the build only from the step that gives it: read those phases. Everything a bracket uses must come before that bracket. Requirements, upgrades, prices, slots, casts and load (under 70%) must be right for the level the player has.
- **Changed here:** no early Adaptability; the flask starts at 3; McDuff's Large Titanite Shards cost 4,000 and are locked until a great-soul boss is dead; about eight free ones up to the Bastille, so one weapon at +6 there, not two; lightning is resisted by Velstadt, the Throne Defender and others; first Dragon Ring is early, Chloranthy Ring late (25).
- Boss notes: go through P/data/bosses.json for every boss of both main playthroughs; say what to do where the build's damage is resisted (backup weapon, its level, where it comes from).
- No boss soul against the shared plan ("Covers" and handbook 12-souls); if the build wants another order, say exactly what it costs the checklist. No extra Bonfire Ascetic. The stat reset in 47-borrowed-stats needs level 54 to 69 depending on class, uses one Soul Vessel and changes back with a second: give exact numbers to change back to.
- Brackets from level 1 to the end of run 2, one per band of about 10 to 20 levels. Loot blocks (equip and keep) over the whole route. Play blocks: slots and controls, fight loop, dangers, later playthrough.
- Level pace: P/research/phase-notes/level-pace.md (written by the samurai's writer first; until it exists use boss souls and level costs yourself).
- Detours are inserted steps with ids `<build id>-<slug>`, only where the shared route doesn't already do it. Link shared steps, don't repeat them.
- Every core piece has a fallback that needs no luck. Honest summary: say when it is weak, and that it's untested. Credit authors only in `sources`.
- Phases 32 to 37 and 52 to 56 are still being written while you start. Do them last, and check links to them again before you report. Every other phase is final apart from the fact-check.

Report: level totals verified, changes against the plan, detours added, anything in the shared route that hurts the build, gaps.
