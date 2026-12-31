# Brief: fact-check of the builds

P = games/pc/dark-souls-iii, T = P/research/source-notes/tools. You did not write these builds. Read P/research/builds-brief.md, P/research/writing-brief.md and docs/agents/content-schema.md (Characters, passes and builds). Look at each build for what is wrong, not for what is nice.

Check, against decoded data first (T/find.mjs, P/data/*.json), then the phases:
1. **Every item, spell and ring named**: exists in the unmodded game, is where the build says, is reachable by the phase it is anchored to, price right, requirements (Strength, Dexterity, Intelligence, Faith, two-handed halving) met by the bracket at that point.
2. **Level totals**: recount every bracket by script from the class's start; compare with phase-notes/level-pace.md.
3. **Numbers**: weapon and spell figures, with the flat damage field; infusion choice and which gem and coal; upgrade materials available by then (shared phases don't spend them first).
4. **Inserted steps**: anchor makes sense, the player can get there and back from where the anchor step ends, nothing breaks in the shared phases that follow, no missable is lost, nothing needed later is spent (boss souls, gems the all-infusions phase needs, Pale Tongues, slabs, scrolls and tomes).
5. **Load and focus**: under 70% at every bracket with the named gear; focus and slots allow the spells listed.
6. **Bosses**: advice against resistant bosses matches P/data/bosses.json.
7. **Text**: plain, no spoilers of later bosses outside :spoiler, no research codes, honest about what is weak or untested, gear not described as sure where a `verify` applies.

Fix build files directly, minimal. Do not edit phases, handbook or data: report those. Checks: `node node_modules/tsx/dist/cli.mjs T/pack.ts -c <build ids>` (now covers build files), `node T/lint.mjs`. No git actions, no `npm run content`, nothing outside P; scratch files only in your temp folder.

Write P/research/phase-notes/build-check-<ids>.md: finding, evidence, fix. Report: serious errors fixed (one line each), number of small ones, what is left uncertain, problems in shared files.

**From the lead (2026-12-31):**
- Compare the builds with each other: the same boss, item, price or spell figure must not be described in two ways. black-flame-swordsman and its note (phase-notes/build-black-flame-swordsman.md, decoded spell damage) are the reference where nothing contradicts them.
- Karla's spells are bought early only at the cost of levels; check each build says so.
- Claims from general knowledge (weapon skills, casting with odd weapons) need a source or "To be confirmed while playing".
- Phases are still getting small fixes. Check step links again before you report.
