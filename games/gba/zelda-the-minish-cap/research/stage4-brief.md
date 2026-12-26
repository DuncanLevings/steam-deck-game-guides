# Stage 4 brief — The Minish Cap (shared by every writing batch)

Main-session brief for parallel Stage 4 writers, 2026-12-25. Each batch owns only the files named in its own assignment.

## Read first

1. `AGENTS.md` hard rules (step IDs permanent, original wording, never invent, `verify` rules, rule 12 on save states, rule 15 on mod names).
2. `docs/agents/guide-authoring.md` → Stage 4, Save discipline and the "Bring this guide up with R4" wording.
3. `docs/agents/content-schema.md` (phase and step syntax, `::area`, `at=`, `kind`, `priority`, `missable=`, `learn=`, `requires`, `::skipnote`, `:::variant{when="mod:reborn"}` / `when="mod:definitive-edition"`, handbook sections, `firstSeen`).
4. `docs/agents/writing-style.md` in full (self-sufficiency rule, voice, step anatomy, play order and areas, grinds, boss steps, spoilers).
5. Model pack: `games/wiiu/zelda-the-wind-waker-hd/` (finished Zelda guide; copy its density and shape: a dungeon phase there is about 15–17 KB, see `phases/05-dragon-roost-cavern.md`, and its `research/phase-notes/`).
6. This pack's research: `research/state.md`, `route-plan.md` (approved skeleton, phase table and coverage mapping), the phase stubs (planned steps in each stub's comment), `stages.md`, `missables.md`, `coverage.md`, `systems.md`, `rates.md`, `difficulty.md`, `endgame.md`, `data.md`, `reconcile.md`, `mods.md`, `device-compat.md`, `source-manifest.md`.

## Owner rules for this pack

- USA GBA, owner plays **vanilla**. Reborn and Definitive Edition are optional, mutually exclusive toggles: their text goes only in `:::variant{when="mod:reborn"}` / `when="mod:definitive-edition"` blocks or steps with that `when`. Never name either patch in text that shows without it.
- Max difficulty: vanilla has none (as shipped). With Definitive Edition on: **Hero** (3× damage taken, sword −2, no normal heart drops). With Reborn on: **Wind** if the Stage 4 check clears its options-reset bug, else **Water** (owner, 2026-12-25).
- Full 100%. Every optional grind says what it grants, a concrete done condition and what skipping costs (`::skipnote` downstream).
- In-game saves only. Never mention emulator save states, load states or rewind outside the 00-setup lockdown steps. Retries are a soft reset (A+B+Select+Start) and loading the in-game save. Reloading puts Link at the last named area entered (reconcile R04).
- Exploits excluded: Cucco reward storage, shell duplication, RNG manipulation. Fickle-fuser re-rolls by re-entering a room are fine.
- Handheld screen: short steps, no wide tables.

## Evidence

- Work from the library: `research/source-notes/` (cap/ captures, decomp/tmc, decoded/ JSON, mods/, raw/). Grep before reading; read the section in full. No web fetches except for a named gap the library can't fill; record any new source in `source-manifest.md` under a new ID in your batch's range.
- Validated game data beats walkthroughs for what it holds (item contents, counts, prices, fusion rewards, enemy HP, drop tables). Walkthroughs (S001 Zelda Dungeon, S002 Zelda Central, S003 Thonky) give route, room order and tactics; two sources for anything that changes what the player does.
- Before marking `verify`, try the decomp and the other walkthroughs. A remaining `verify` ends "To be confirmed while playing" and is listed in your phase note under `## To confirm` in the to-confirm.md entry format (Question, Tried, Untried, Blocked); the main session moves them into `to-confirm.md`. Times and readiness are never `verify`.
- Original wording only. Never copy source sentences or game text.

## What each phase batch does

For each phase in its range, in order:

1. Phase research pass → `research/phase-notes/<phase-id>.md`: audit the stub against stages/coverage/missables evidence, list each step's evidence (claim IDs, data refs), decisions, gaps. Short; link, don't repeat.
2. Write the phase file: replace the stub comment with real steps in play order inside `::area` bands with `at=`; keep the stub's frontmatter ids and update `est` only if the work clearly differs. Step ids: `<phase-id>-<slug>`; keep the planned slugs where sensible. `learn=` chips to this pack's handbook topic ids where a mechanic is first needed.
3. Record the phase's coverage mapping in its phase note under a heading `## Coverage mapping` as lines `coverage-id -> step-id`, using the exact ids in `../coverage.json`. **Do not edit `coverage.json`, `game.json`, `ids.lock.json`, `to-confirm.md`, or any file outside your range**; the main session merges.
4. Don't add `db:` links (databases come later from a separate pass).
5. Run `node node_modules/tsx/dist/cli.mjs scripts/validate-content.ts` from the repo root and fix every error in your files. Ignore other packs' errors and the unmapped-coverage warnings.

Report back in under 300 words: phases written with step counts and est, coverage lines recorded, `verify` steps added (and the to-confirm entries), cross-phase dependencies the main session must check (things you assumed an earlier or later phase does), and validator result.
