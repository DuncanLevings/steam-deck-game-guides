# Fact-check brief: Prepare to Die Again

You check finished text you did not write. Read `writing-brief.md` in this folder first: its evidence order, wording rules and tool list apply to you, except that the phases now exist.

## What to check, in this order

1. **Boss and fight text** (`:::threats`, `:::plan`): every move, weakness and arena claim. Compare with the boss or enemy wiki page, `data/bosses.json` (weak, resist, numbers) and `research/stages.md`. A claim that rests only on the original game is fine if the mod leaves that enemy alone, or if nothing contradicts it; a claim the mod contradicts is an error.
2. **Items**: each item, amount, place, price and drop chance against `tools/find.mjs item "<name>"` and the area page. An item said to be in two places when it exists once is an error.
3. **Triggers and missables**: what must come before what, who dies or leaves, what closes. Check against `source-notes/tools/dis.mjs`, `missables.md`, `stages.md`, `endgame.md`.
4. **Directions** against the area pages. The mod moves bonfires, doors and enemies.
5. **Player-text rules**: self-sufficient steps, plain words, nothing copied from the wiki, no build named in shared text.

## How to act

- Edit only the files you were given. Fix an error directly, with the smallest change, keeping step ids, `collects`, `achievement` and format. Never add or delete a step, change an `est`, or move an item to another phase: report that instead.
- No evidence either way is not an error. Leave the text. If it matters for finishing the step and is not already covered, soften it or add `verify="... To be confirmed while playing"`.
- An existing `verify`: try to settle it from the scripts, files and wiki. If you settle it, fix the text and drop the attribute. If not, keep it and say what you tried.
- Local evidence only: no web, no downloads. No git commands that change anything. Never touch ids.lock.json, game.json or coverage.json.
- Finish with `node node_modules/tsx/dist/cli.mjs games/pc/dark-souls-prepare-to-die-again/research/source-notes/tools/pack.ts -c <your phase numbers>` and fix what it reports. Never run it without `-c`.

## Report, under 600 words

1. Errors fixed: step id, what was wrong, what the evidence says.
2. Problems that need a decision or touch files you do not own.
3. For every `verify` left in your files: step id, the question, what you tried, what is untried.
4. What you did not check.

## Extra for this pack

- Phases were split and renumbered after writing (78 now, 00 to 77). Check that wording such as "the next phase", "the phase before", "on the way here" still fits, and that each phase starts where the previous one ended. Fix it if not.
- Coffin ends and coins: `stages.md` 1.3 and `handbook/07-travel.md` are right. There is no warping between bonfires: any text that warps is an error.
- Seven coins are in 02, 03 and 08; the rest in 09-11, 15, 23, 26, 30, 31, 35.
- Shop purchases skipped for lack of souls: if your block passes the seller again with money, a one-line reminder in an existing step is welcome.
