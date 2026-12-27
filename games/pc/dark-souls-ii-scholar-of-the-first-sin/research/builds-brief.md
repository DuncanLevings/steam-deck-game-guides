# Brief for build files

P = games/pc/dark-souls-ii-scholar-of-the-first-sin. Read P/research/writing-brief.md first (evidence, wording, links), then docs/agents/content-schema.md → Characters, passes and builds, and writing-style.md → Builds. Models: games/pc/dark-souls-prepare-to-die-again/builds/crystal-sorcerer.md and knight-of-astora.md (complete format, depth and tone; never their facts).

- You own only your P/builds/<id>.md files and P/research/phase-notes/build-<id>.md. The pack check is the same `pack.ts -c 00` command, plus `-c <build id>`.
- Start from the staged plan in P/research/build-candidates.md (S1 to S6 and the B entries behind it). The published numbers stay unless the route or data breaks them; every change of yours is listed in the note. **Check every point total** with systems.md (class base stats; level = base level + points added).
- **The route decides.** The phase order is fixed for all builds: don't reorder. Read the phases that give your gear: an item exists for the build only from the phase whose step gives it. Requirements, weapon paths, prices, spell slots by Attunement, casts, Agility at your Adaptability and equip load at your Vitality must be right for the level the player has. Use find.mjs, ar.mjs (attack ratings, rough) and systems.md.
- Every spell, ring and weapon the build needs must come before the bracket that uses it. Give each a fallback that needs no luck.
- Boss notes: go through P/data/bosses.json for every boss of the route and say what to do where the build's damage is resisted (name the backup weapon, its upgrade level and where it comes from).
- Shared rules: no boss soul may be spent against the shared route (P/research/route-plan.md, handbook 12-souls); no extra Bonfire Ascetic unless you say what it makes harder and mark the detour optional; the stat reset in phase 42 uses one Soul Vessel and changes back with a second: say exactly which numbers to change back to.
- Brackets go from level 1 to the end of the third playthrough (about 150 to 170), one per level band of about 10 to 20 levels, each with Skills or Spells, Attributes (target numbers) and a required Gear check. Loot blocks cover the whole route: equip now, keep, sell nothing dear. Play blocks: controls and slots, fight loop, dangers, later playthroughs.
- Detours are inserted steps with ids `<build id>-<slug>`, only where the shared route doesn't already do it. Shared steps are linked, not repeated.
- Level pace: work out from boss souls (P/data/bosses.json) and level costs (systems.md) about which level the player has at phases 10, 20, 30, 42, 58; use the same table in your files: agree with P/research/build-candidates.md, which assumes about 30 by phase 9, 48 by 13, 75 to 90 by 30, 115 to 135 by 42, 150 by 58, unless the data says otherwise.
- Honest summary: say when it is weak. Nobody has played these. Credit authors only in `sources`.
- Phases 49 to 52 and 66 to 85 may still be stubs while you write: use skeleton-coverage.md and link by phase id only.

Report: level totals verified, changes against the published plan, detours added, anything in the shared route that hurts the build, gaps.
