# Research request R02: Ratchet & Clank (2002, PS2, NTSC-U v1.00) — three RetroAchievements challenge methods

You are helping another AI assistant research a game guide. It can't open the pages below, so you will open them and report what they say. Accuracy matters more than completeness: never guess.

## Rules
1. Open every URL in **Sources**. Use only those pages, plus further pages of the same guide when it is split across pages. Don't use memory, search results or other sites unless a question says so.
2. Answer every question in **Questions**. Report facts only, one fact per line. If a source doesn't say, write `NOT FOUND`. Never fill gaps with guesses or general knowledge.
3. Every fact gets: the source ID, the section or heading where it appears, a short **verbatim** evidence quote from the page (at most 20 words), and a confidence level (`high` when the page states it plainly, `med` when you had to combine nearby sentences, `low` when it's implied).
4. Keep sources separate. If two sources disagree, report both facts and list the disagreement under **Conflicts**.
5. For each URL, report whether you could read it fully, partly or not at all.
6. Give your answer as a **downloadable Markdown file** named `R02-ra-methods.response.md`, in the exact format below. Don't write the answer in the chat; just give the file. Only if you can't create files, reply with one fenced ```markdown block instead.

## Context
- Game: Ratchet & Clank (2002), PlayStation 2, North American release v1.00 (SCUS-97199). RetroAchievements set for game ID 3070.
- Purpose: exact methods for three RetroAchievements challenges, so a step-by-step guide can describe them.
- Already known (don't repeat unless a source contradicts it): each achievement's one-line description. Kaboomy Vacuumy: the Bomb Glove testers in the first Kalebo III test chamber can't be swallowed by the Suck Cannon, and the room needs many tester bursts. Tang: the Taunter is reported as allowed. Hidden Swing: the target is a lone green Swingshot target on a rooftop seen from the taxi ride back from a gold bolt.
- An earlier request could read the game page's first achievement group only; the page then showed a security check. Open the achievement pages directly where you can; don't try to get around a security check.

## Sources
| ID | URL | What it is |
|---|---|---|
| A | https://retroachievements.org/game/3070 | RetroAchievements game page; follow the links to the achievements named below and read each one's comments |
| B | https://retroachievements.org/achievement/273955 | The "Alright Where's My Damn Tang" achievement page and its comments |

## Questions
1. Kaboomy Vacuumy (Kalebo III): how do commenters clear the first Bomb Glove testing chamber with the Suck Cannon and at most 3 shots? What do they swallow, and what destroys the testers (their own bombs, something else)?
2. Alright Where's My Damn Tang ("Oltanis Orbit"): how do commenters get 30 kills without weapons or melee? Where do they do it, which enemies, and what kills them?
3. Hidden Swing (Kerwan): from where do commenters reach the lone green Swingshot target (which building or platform they jump or glide from)?

## Response format
```markdown
---
request: R02
assistant: <your name and model, if known>
date: <YYYY-MM-DD>
sources:
  - id: A
    url: <url>
    title: <page title as shown>
    access: full | partial | blocked
    notes: <e.g. "pages 1–3 of 5 read">
---

## Q1 <short title>
- F1.1 | <fact> | A § <section> | "<verbatim evidence, ≤20 words>" | high
- F1.2 | <fact> | A § <section> | "<evidence>" | med
- NOT FOUND | <what was asked but not stated>

## Q2 <short title>
- F2.1 | …

## Conflicts
- <F-id> vs <F-id>: <what differs>

## Gaps
- <anything you couldn't read or answer, and why>
```
