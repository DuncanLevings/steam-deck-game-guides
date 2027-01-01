# Brief for build files: The Convergence 2.2.1

P = games/pc/dark-souls-iii-the-convergence, R = P/research, T = R/source-notes/tools. Read R/writing-brief.md first, then docs/agents/content-schema.md (Characters, passes and builds), docs/agents/writing-style.md (Builds) and docs/agents/guide-authoring.md ("Build tie-ins"). Format models, both with the tie-ins done: games/pc/dark-souls-iii/builds/black-flame-swordsman.md and moonlight-sorcerer.md.

- You own only your `P/builds/<id>.md` files and `R/phase-notes/build-<id>.md`. No git, game.json, coverage.json, phases, handbook or data. Check with `node node_modules/tsx/dist/cli.mjs T/pack.ts -c 00 <build id>`.
- Plan and numbers: R/build-candidates.md (sections 1 to 5), systems.md, data.md. Calculated, not play-tested. **Recount every level total by script** (`T/class.mjs`).
- **The route decides.** Phase order is fixed. An item exists for the build only from the step that gives it: read those phases. Requirements, slots, focus, prices, titanite and load (under 70%) must fit the level the player has. If the build spends a boss soul differently from the shared step, say exactly what moves to the statues phases (66, 67).

## Tie-ins (owner rule, not optional)
1. **Item lines**: every gear tier's `via` and every "Equip if found" item links the shared step that gives it (`step:<id>`). The app derives the lines from those links.
2. **A checkpoint for every bracket**: `after=` names the shared step where its top level should be reached.
3. **Notes** (`::::note{#<build>-note-<slug> for=<shared step>}`, one per step and build): on every major boss where the build changes the plan (weapon, element, resistance, what doesn't work), and at every purchase, tool or weapon upgrade, infusion, respec, altar trade, and every material or soul the build saves or refuses to spend.
4. **Never more than five phases in a row without anything from the build**, in all three playthroughs. The validator warns: fix every such warning.
5. Inserted steps `<build id>-<slug>` only for real detours the shared route doesn't make. Link shared steps otherwise.

## The rest
- Boss notes: go through P/data/bosses.json for every boss of all three playthroughs, both DLCs.
- Brackets from the class's start to the end of playthrough 3, one per 10 to 20 levels. Loot blocks (equip and keep) over the whole route. Play blocks: slots and controls, fight loop, dangers, later playthroughs, per stage.
- Every core piece has a fallback that needs no luck. Honest summary: when it is weak, and that it is untested. Credit authors only in `sources`. Mods only in `when`.
- Infusions: name the gem, the coal and the phase that gives them, and leave the gem the all-infusions phase needs.
- Same level pace for every build: R/phase-notes/level-pace.md.

Report: level totals verified, changes against the plan, detours, quiet stretches left (should be none), anything in the shared route that hurts the build, gaps.

## Found while writing (wins over build-candidates.md)
- **Infusions, recomputed from the tables (handbook topic 07, phase-notes/handbook-01-08.md):** Raw leads only with low stats, from about +5. At 40 Strength or Dexterity with 12 Intelligence and Faith the Stone, Chaos, Essence and Dark group leads at +10 (325 against Raw 311, Refined 310, Heavy 307). Single-stat gems win clearly only from about 60 in their stat. Recheck every Raw or Heavy plan with the build's real stats.
- **Items that moved:** Gravelord Sword and Speckled Stoneplate Ring are in 26 (hour 31, not 15 / hour 18): the Gravelord build needs another weapon until then. Uchigatana is in 02 (hard optional fight). Morion Greatsword, Morion Blade, Toralad's Axe and Black Birch Wand only in 45. Current places: R/skeleton-coverage.md, and the phase files win.
- Sacrificial Blade on the ground route is in 18 (near Upper Cathedral); the Blood Guard class already starts with one. Great Lightning Spear (Blade of Gwyn) is in 22.
- The Consumed King doesn't resist fire (0%). All boss cuts: `T/bossres.mjs`.
- There is no Skeleton Key. Eleonora, the Prisoner Chief's Ashes and the Tome of Manus need the Jailer's Key Ring from the champion in the Profaned Labyrinth: phase 36, not 33.
- **Phases were renumbered** (93 now): the numbers in build-candidates.md, stages.md and other notes are the old ones. Use the files in P/phases and R/phase-notes/renum.json (old step id -> new). White Mist, Divine Blade and the rest: take the place from the phase files, never from a number in a note.
- Money is short from 31 to 65: say in the notes which purchases this build makes first at each shopping phase (09, 24, 32, 40, 51, 65) and which shared ones it leaves for later.
- The Watchdog's first soul stays unspent until 66 (one of its trades may need it); the Vessel and Lilianne fight one after the other, the Vessel first.
- `node T/steps.mjs <phase numbers>` lists steps, minutes and places of phases. Don't run outline.mjs, sync.mjs, renumber.mjs or pack.ts without `-c`.
- **research/boss-fights.md (new) wins over build-candidates.md, stages.md and the present phase text on how every boss fights**, which damage it deals and when it changes. The Consumed King and Wolnir are different fights from the unmodded ones; the phase steps are being rewritten to match. Check every boss note of your build against it.
