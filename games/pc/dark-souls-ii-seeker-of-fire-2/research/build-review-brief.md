# Brief: fact-check of the builds

P = games/pc/dark-souls-ii-seeker-of-fire-2, T = P/research/source-notes/tools. You did not write these builds. Read P/research/builds-brief.md, P/research/writing-brief.md and docs/agents/content-schema.md (Characters, passes and builds). Look at each build for what is wrong, not for what is nice.

Check, against decoded data first (T/find.mjs, T/list.mjs, P/data/*.json, source-notes/data/sof), then the phases:
1. **Every item, spell and ring named**: exists in this mod, is where the build says, is reachable by the phase it is anchored to, price right, requirements (Strength, Dexterity, Intelligence, Faith, two-handed halving) met by the bracket at that point.
2. **Level totals**: recount every bracket by script from the class's start; compare with phase-notes/level-pace.md "Plan on".
3. **Numbers**: weapon and spell figures, with the flat damage field; infusion choice and which stone; upgrade materials available by then (shared phases don't spend them first).
4. **Inserted steps**: anchor makes sense, the player can get there and back from where the anchor step ends, nothing breaks in the shared phases that follow, no missable is lost, nothing needed later is spent (Branches, Lockstones, boss souls, Ascetics, unique stones).
5. **Reset in 59-borrowed-stats**: the numbers to change back to add up and allow every weapon and spell in use.
6. **Bosses**: advice against resistant bosses matches P/data/bosses.json.
7. **Text**: plain, no spoilers of later bosses outside :spoiler, no research codes, honest about what is weak or untested, gear not described as sure where a `verify` applies.

Fix build files directly, minimal. Do not edit phases, handbook or data: report those. Checks: `node node_modules/tsx/dist/cli.mjs T/pack.ts -c <build ids>` (now covers build files), `node T/lint.mjs`. No git actions, no `npm run content`, nothing outside P; scratch files only in your temp folder.

Write P/research/phase-notes/build-check-<ids>.md: finding, evidence, fix. Report: serious errors fixed (one line each), number of small ones, what is left uncertain, problems in shared files.
