# Writing brief: parts written side by side

Read first: `docs/agents/writing-style.md`, `docs/agents/content-schema.md` (steps, areas, handbook), this file, then two finished phases as models: `phases/20-bones-and-bosses.md` and `phases/21-rings-and-reaper.md`, and `handbook/09-stage-settings.md`.

## Who writes what

Phase numbers follow play order. Use only your range; unused numbers are fine. IDs are permanent, so choose clean names: `NN-short-name`.

| Part | Range | Hours | Covers |
|---|---|---|---|
| 4 Arcanas, level-80 runs, evolutions, 6 adventures (main author) | 23 to 33 | 14 | |
| 5 Eudaimonia and pickup stages | 34 to 41 | 9 | Gracia's Mirror (Inverse), Seventh Trumpet (Endless), The Directer, `find-many-*`, Whiteout, Lycaeum, Westwoods, Laborratory, Carlo Cart, The Coop, Biggus Discus, Space 54, their relics, weapons and characters |
| 6 Emerald Diorama, Ante Chamber, Red Moon Manor | 42 to 50 | 11 | every `eme-*`, `lem-*`, `bmn*` achievement, their characters and relics, the Legacy of the Bloodmoon adventure |
| 7 Castlevania | 51 to 66 | 20 | every `tp-*` achievement, characters they give, relics, the Ode to Castlevania adventure. The 54 Castlevania secrets are part 10 |
| 8 Inverse and Darkanas | 67 to 76 | 12 | `reach-lv80-inverse-*` with Hyper also on (then also `clear-forest`, `clear-library`, `clear-warehouse`, `clear-tower`), Bat Country, Astral Stair, Mazerella, Tiny Bridge, Chaos relics, Room 1665, Darkasso, every `dark-*`, Treasury, `obtain-all-relics` |
| 9 Queen Sigma and 100,000-kill runs (main author) | 77 to 83 | 8 | |
| 10 Secrets | 84 to 96 | 16 | all secrets left: 25 base, 4 Emerald, 54 Castlevania, with their characters |
| 11 Hard clears (main author) | 97 to 107 | 14 | other `clear-*` |
| 12 Finish (main author) | 108 to 110 | 4 | |

Done before part 5: everything in phases 00 to 22, every level-50 Arcana, level-80 runs with Mortaccio, Cavallo, Ramba, O'Sole and Ambrojoe, all standard evolutions of base weapons, all PowerUps except Curse, Seal and the very expensive ones. Imelda has never had a Golden Egg. Inverse opens in part 5, Darkanas in part 8.

## Rules that bite

- One phase is at most 90 minutes. `est` in the frontmatter = the sum of its steps' `est`. Aim at the hours above; combine goals in one run wherever they fit.
- Step: `:::step{#PHASEID-name kind=... priority=... est=Nm at="..." learn="hb:topic#anchor" achievement="a,b" collects="x,y"}`, then `### Title`, body, `Done when: ...`, `:::`. Use `::::step` ... `::::` when it holds `:::threats` or `:::plan`. No blank steps, no step without `at`.
- Kinds: story, prep, grind, collect, boss, unlock, achievement. Bosses and coffins: `**Prep:**`, `:::threats`, `:::plan`.
- Grinds need `grants="..."`; recommended or optional grinds also `ifSkipped="..."`; optional titles start with `Optional: `.
- Every step sits under `::area[Name]{ends="..."}`. Phase intro: at most 3 sentences and 80 words.
- `spoilerTitle` must not name characters, bosses or stages the player hasn't met. `summary` stays vague about surprises.
- Every achievement and collectible id of your part (from `coverage.json`) appears in exactly the step that earns it. Never edit `coverage.json`; `sync-coverage.mjs` fills it and the main author runs it.
- Plain short English, no jargon without a definition, numbered instructions, bold key names. No file names, research IDs, "wiki" or "data" talk in player text. Never copy sentences from sources. No mod names. No spells except where nothing else works. Never suggest save states.
- Facts: game tables first (`source-notes/data/`, read with `source-notes/tools/lenient.mjs`), then `research/*.md`, then the wiki (vampire.survivors.wiki) for places and boss behaviour. Look up each stage and boss page before writing it. Never guess. What stays open after a real try: add `verify` to the step, say what is uncertain in the body, end that paragraph with "To be confirmed while playing.", and return the to-confirm entry (Question, Tried, Untried, Blocked).
- Time estimates and readiness are never `verify`.
- Links that exist: `hb:01-runs-and-stats`, `hb:02-weapons-and-evolutions#a-first-full-build`, `hb:03-chests-and-levels#how-to-level-faster`, `hb:04-powerups-and-gold#what-to-buy-first`, `hb:05-relics-and-pickups#relics` (also `#coffins`, `#rings-and-metaglios`, `#pickups`), `hb:07-dlc-weapons`, `hb:08-adventures#how-an-adventure-works`, `hb:09-stage-settings#hyper` (also `#hurry`, `#how-to-reach-minute-31`, `#limit-break`), `hb:09-arcanas#good-first-picks`, `hb:10-secrets#how-secrets-work`, plus your own new topic.

## Files you may write

- `phases/NN-*.md` in your range, and one new handbook topic if named in your task.
- `research/phase-notes/NN-*.md` for each phase (evidence, steps, coverage, open points; see `21-rings-and-reaper.md`).
- `research/source-notes/tools/db-parts/partN.json`: `{"weapons":[{"dlc":"base|Moonspell|Foscari|Chalcedony|FirstBlood|Emeralds|Lemon|Bloodmoon|ThosePeople","key":"TABLE_KEY","firstSeen":"phase-id","name":"","kind":"Weapon|Passive","does":"","evolves":""}],"characters":[{"dlc":"","key":"","firstSeen":"","name":"","weapon":"","bonus":""}],"stages":[{"dlc":"","key":"","firstSeen":"","name":"","layout":"","items":"","coffin":"","relics":"","bosses":""}],"relics":[{"id":"kebab","name":"","firstSeen":"","does":"","where":""}]}`. Weapon entries link as `db:weapons/kebab-key`. Levels, gains, prices and unlock text come from the tables by script. Don't repeat entries already in `data/*.json`.

Nothing else: not `game.json`, `coverage.json`, `ids.lock.json`, `data/`, other parts' files, the app or git. Commit nothing.

## Check your work

From the repo root: `npx tsx games/pc/vampire-survivors/research/source-notes/tools/check-part.ts phase-a,phase-b handbook-topic`. It must end with `0 errors`. Then compare your steps' `achievement` and `collects` ids with your part of `coverage.json` by script.

Browser: open your own tab with `tabs_create`, use only that tab, close it at the end, and never stop a server.
