# Stage 4 brief — Twilight Princess HD (shared by every writing batch)

Main-session brief for parallel Stage 4 writers, 2026-12-26. Each batch owns only the files named in its own assignment.

## Read first

1. `AGENTS.md` hard rules (step IDs permanent, original wording, never invent, `verify` rules, rule 12 on save states, rule 15 on mod names).
2. `docs/agents/guide-authoring.md` → Stage 4, Save discipline and the "Bring this guide up with R4" wording.
3. `docs/agents/content-schema.md` (phase and step syntax, `::area`, `at=`, `kind`, `priority`, `missable=`, `learn=`, `requires`, `::skipnote`, `:::variant{when="mod:screen-mirroring"}`, handbook sections, `firstSeen`).
4. `docs/agents/writing-style.md` in full (self-sufficiency rule, voice, step anatomy, play order and areas, grinds, boss steps, spoilers).
5. Model pack: `games/wiiu/zelda-the-wind-waker-hd/` (finished Wii U Zelda guide on Cemu, same owner rules; copy its density and shape: a dungeon phase there is about 15–17 KB, see `phases/05-dragon-roost-cavern.md`, its `handbook/` topics and `research/phase-notes/`).
6. This pack's research (`games/wiiu/zelda-twilight-princess-hd/research/`): `state.md`, `route-plan.md` (approved skeleton: phase table, grinds, missables, coverage placement), the phase stubs (planned steps in each stub's comment), `stages.md`, `missables.md`, `coverage.md`, `systems.md`, `rates.md`, `difficulty.md`, `endgame.md`, `data.md`, `reconcile.md`, `mods.md`, `device-compat.md`, `gate.md` (Open gaps), `source-manifest.md`.

## Owner rules for this pack

- Wii U USA v81 on Cemu 2.6 via EmuDeck; Steam Input gyro to right stick (gyro optional; the stick aims too).
- **Hero Mode** from a new file: double damage, no recovery hearts from grass, pots or enemies. Every dungeon phase opens with a prep step (bottles: potions, fairies, soup as available) and every boss step has a plan with Hero Mode damage in mind. No amiibo: never route amiibo content (Cave of Shadows, Ganondorf damage, amiibo refills); it is excluded from coverage.
- **Directions are for Hero Mode as shipped** (mirrored vs HD Normal). Walkthroughs S001, S003, S004 and S050–S052 use the GameCube = HD Normal layout: flip left/right and east/west from them (reconcile.md RC-00). Prefer landmarks over left/right. **Screen Mirroring** is an optional toggle the owner plays **off**: where a step still gives a left/right or east/west direction, add a `:::variant{when="mod:screen-mirroring"}` with the reversed direction (mods.md has the flip table). Never name the pack in text that shows without it.
- Full 100% incl. skippable extras (Fish Journal, both lures, 64 Rollgoal boards, 16 letters). Every optional grind says what it grants, a concrete done condition and what skipping costs (`::skipnote` downstream).
- In-game saves only. Never mention emulator save states, load states or rewind outside the 00-setup lockdown steps. Saving: **Save Game** on the Collection screen (D-pad down in HD; DC-060). Retries: Game Over → **Return to Title** and load the save, or quit Cemu (L5 long press) and relaunch (DC-062, DC-063). Never route Game Over → Retry as a way to keep progress from a failed attempt (zero-loss: back to the last save). Loading may put Link elsewhere than where he saved: say where.
- Exploits excluded: speedrun skips and glitches. Intended systems are fair game (Rollgoal, Magic Armor, Gengle, the full-wallet chest put-back).
- Handheld screen: short steps, no wide tables.

## Evidence

- Work from the library: `research/source-notes/` (cap/ captures, decomp/, decoded/ JSON, raw/ owner pastes). Grep before reading; read the section in full. No web fetches except for a named gap the library can't fill; record any new source in your phase note (the main session adds it to `source-manifest.md`).
- Validated game data beats walkthroughs for what it holds (chest contents, counts, wallet sizes, Poe and bug placements, letter table). Walkthroughs give route, room order and tactics; two sources for anything that changes what the player does.
- Before marking `verify`, try the data and the other walkthroughs. A remaining `verify` ends "To be confirmed while playing" and is listed in your phase note under `## To confirm` in the to-confirm.md entry format (Question, Tried, Untried, Blocked); the main session moves them into `to-confirm.md`. Times and readiness are never `verify`.
- Original wording only. Never copy source sentences or game text (decoded/messages-us.txt is private: confirm names only).

## What each phase batch does

For each phase in its range, in order:

1. Phase research pass → `research/phase-notes/<phase-id>.md`: audit the stub against stages/coverage/missables evidence, list each step's evidence (claim IDs, data refs), decisions, gaps. Short; link, don't repeat.
2. Write the phase file: replace the stub comment with real steps in play order inside `::area` bands with `at=`; keep the stub's frontmatter id and update `est` only if the work clearly differs. Step ids: `<phase-id>-<slug>`; keep the planned slugs where sensible. `learn=` chips point at this pack's handbook topic ids and their `##` section anchors as they stand in `handbook/*.md` (the handbook batches keep those headings unchanged).
3. Record the phase's coverage mapping in its phase note under `## Coverage mapping` as lines `coverage-id -> step-id`, using the exact ids in `../coverage.json`. **Do not edit `coverage.json`, `game.json`, `ids.lock.json`, `to-confirm.md`, `state.md`, or any file outside your range**; the main session merges.
4. Don't add `db:` links (databases come later).
5. Run `node node_modules/tsx/dist/cli.mjs scripts/validate-content.ts` from the repo root and fix every error in your files. Ignore other packs' errors, other batches' in-progress files, and the unmapped-coverage warnings.
6. Don't commit. Subagents: none.

Report back in under 300 words: phases written with step counts and est, coverage lines recorded, `verify` steps added, cross-phase dependencies the main session must check (things you assumed an earlier or later phase does), and validator result.

## Handbook batches

Write the topic bodies into the existing stubs in `handbook/` (keep the frontmatter id and every planned `##` heading text unchanged so phase `learn=` anchors stay valid; you may add sections at the end). Assume the player has never played the game. Facts from the research files with source/claim notes kept in a short research note `research/phase-notes/handbook-<batch>.md`. Same validator and report rules.
