# Data audit

Run 2026-12-31 after the last edit, with `source-notes/tools/audit.mjs`, `early-links.mjs` and `foreign.mjs`.

- **Coverage:** 483 of 483 achievements and 133 of 133 collectibles have exactly one step.
- **Goals:** 299 goals contain a number. 267 match the step's text directly. The rest were read by hand: smaller prestige marks covered by a higher one in the same step, and numbers written as words.
- **Weapons:** all 88 craft costs in the steps match the decoded recipes.
- **Order:** every character unlocks before the phase that finishes them. No step links to a skill, rune or weapon the route hasn't opened yet. Tenacity sets in the character phases fit the Runic Power available then (8, later 9).
- **Time:** step estimates add up to each phase's estimate, about 86 hours.
- **Databases**, generated from the game's files: characters 23, weapons 111, skills 375, runes 128, curses 14, bosses 22.
- **Final review:** text checks (`lint.mjs`) for early names, titles, list length and odd characters; the unlock check now runs before `firstseen.mjs`, so it can fail.
- **Fresh-reader review:** 40 findings, checked against the data. All fixed except one accepted: the builds page lists every character by name from phase 1.
- **App check:** 87 pages at 1280×712 with the largest font and all phases revealed. Nothing scrolls sideways.
- **Not tested:** nothing was played, and nothing ran on a Deck. Open items are in `to-confirm.md`.
