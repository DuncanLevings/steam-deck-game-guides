# Writing contract

Read with `docs/agents/writing-style.md`, `content-schema.md` (steps, handbook, databases) and `guide-authoring.md` (style and Stage 4 rules).

## Reader and voice
- Never played Hades. Hell Mode save. Steam Deck, controller. Say **Attack**, **Special**, **Cast**, **Dash**, **Call**, **Summon** and **Interact**, as the Controls screen does, not button letters. Only 00-setup maps them to buttons, and it tells the player to check the Controls screen.
- Short, plain sentences. Numbered actions. One idea per sentence. No filler, no em dashes, no praise. Explain a game word on first use or link it. British or US spelling as the game writes its names; "armour" in prose, "Armor" only in quoted UI.
- Original wording. Never copy or lightly edit the game's descriptions, dialogue or a guide's sentences.
- No source codes, file names, internal IDs or "the data says" in player text. No invented facts: check `research/`, `source-notes/` and the decoded data, or leave it out.
- Bugs and exploits are never advised. No save-file restores, save states or quitting to replay a room. Never rely on RetroAchievements-style pop-ups; Steam achievements are fine as a check.
- Attempts are random: every "get boon X" step says how to steer (keepsake, door symbol, Fated Authority) and what to do if it doesn't appear. Never present chance as certain.
- `verify` only for real factual doubt you couldn't settle, never for time or readiness, always ending "To be confirmed while playing"; report each one.

## Steps
- Full step ID = `<phase-id>-<slug>` from `step-ids.md`. Fixed. You may add a step if needed (report it), never rename or drop one.
- Every coverage ID listed in the phase stub's comment must be earned by that step. Put the matching Steam achievement in `achievement="…"`. Report the mapping `coverage id -> step id`. **Remove the stub comment** when the phase is written. Don't edit coverage.json, game.json or other people's files.
- Kinds: story, prep, grind, collect, boss, recruit, unlock, achievement, info, choice. "talk" in a stub becomes story, collect or unlock.
- Steps are 3 to 8 numbered actions, end with `Done when:`. Keep to what's needed now; the why goes in the handbook with `learn="hb:…"`.
- Boss steps: 4-colon `::::step`, then `:::threats`, then `:::plan`. Include the fallback if you lose: progress is kept, what to improve.
- Optional grinds: title starts `Optional:`, `priority=optional`, with `grants=`, `ifSkipped=`, `est=`.
- `at=` and `::area` only where a phase really moves between places in order.
- Spoilers: names of later bosses, characters and plot go in `:spoiler[…]` in titles, and phase `spoilerTitle` stays neutral. Phase frontmatter in the stub is right; improve the summary only if wrong.
- Coverage lists too long for a step (boons, prophecies) go to databases: link, and in the step list only what to aim for.

## Mods
IDs: `pony-qol`, `room-secret-indicator`, `electros-tweaks`, `pony-balance`; facts in `mods.md`. Write the step for the unmodded game; where a mod changes what the player does or a number they need, add `:::variant{when="mod:x"}` (inside a 4-colon `::::step`) with the difference. **Never write a mod's name in unconditional text**, and even in variants prefer describing the effect. `!mod:x` gives the unmodded side. No variant where nothing changes.

## Links
- Handbook: `hb:<topic>#<heading-slug>`; topic ID is the full file name without `.md` (`hb:05-boons#rarity-and-poms`). Headings in the existing handbook stubs are fixed; you may add `###` below them.
- Databases: `db:<db>/<entry>`. IDs are predictable: boons, hammers, keepsakes, well, foes, fish, contractor, codex = the English display name in kebab-case, apostrophes dropped (`lightning-strike`, `zeus-aid`, `cyclops-jerky`, `megaera-the-fury`). Aspects = `<sword|bow|shield|spear|fist|gun>-<aspect>` (`shield-zeus`, `spear-guan-yu`). Prophecies = the coverage ID (`prophecy-zeus-upgrades`).
- Steps: `step:<full id>`.

## Finishing
From the repo root run `npx tsx games/pc/hades/research/source-notes/tools/check.ts <filename part>` (errors and warnings for matching files, this pack only) and fix errors in your own files (links to parts others are still writing are expected; list them only if they look wrong). Final report, under 250 words: files done, coverage mapping, added steps, `verify` items, facts you couldn't settle. Keep the report about gaps, not a summary of the text.
