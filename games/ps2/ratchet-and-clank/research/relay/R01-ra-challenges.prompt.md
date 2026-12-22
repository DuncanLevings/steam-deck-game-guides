# Research request R01: Ratchet & Clank (2002, PS2, NTSC-U v1.00) — RetroAchievements challenge methods

You are helping another AI assistant research a game guide. It can't open the pages below, so you will open them and report what they say. Accuracy matters more than completeness: never guess.

## Rules
1. Open every URL in **Sources**. Use only those pages, plus further pages of the same guide when it is split across pages. Don't use memory, search results or other sites unless a question says so.
2. Answer every question in **Questions**. Report facts only, one fact per line. If a source doesn't say, write `NOT FOUND`. Never fill gaps with guesses or general knowledge.
3. Every fact gets: the source ID, the section or heading where it appears, a short **verbatim** evidence quote from the page (at most 20 words), and a confidence level (`high` when the page states it plainly, `med` when you had to combine nearby sentences, `low` when it's implied).
4. Keep sources separate. If two sources disagree, report both facts and list the disagreement under **Conflicts**.
5. For each URL, report whether you could read it fully, partly or not at all.
6. Give your answer as a **downloadable Markdown file** named `R01-ra-challenges.response.md`, in the exact format below. Don't write the answer in the chat; just give the file. Only if you can't create files, reply with one fenced ```markdown block instead.

## Context
- Game: Ratchet & Clank (2002), PlayStation 2, North American release v1.00 (SCUS-97199). RetroAchievements set for game ID 3070.
- Purpose: exact methods for a few RetroAchievements challenges, so a step-by-step guide can describe them.
- Already known (don't repeat unless a source contradicts it): the achievement titles and their one-line descriptions; Abridged Novalis means getting the new ship on Novalis without crossing the bridge or triggering the bridge-destruction cutscene; the cutscene is triggered by walking into an area near the bridge.
- For Sources A and B you may open the individual achievement pages linked from the game page (each achievement title is a link) and read their comment threads.

## Sources
| ID | URL | What it is |
|---|---|---|
| A | https://retroachievements.org/game/3070 | RetroAchievements game page for Ratchet & Clank (PS2); follow the links to the achievements named in the questions and read each one's comments |
| B | https://www.speedrun.com/rac1/forums | Speedrun.com forum for Ratchet & Clank (2002); look for threads about a Novalis "bridge skip" |
| C | https://www.speedrun.com/rac1/guides | Speedrun.com guides for the same game |

## Questions
1. Abridged Novalis: how exactly do you reach the chairman / new ship on Novalis without crossing the bridge or triggering the bridge-bombing cutscene? Give the route (where you jump, which rock or platform, any gadget needed) and anything that makes the attempt fail.
2. Hidden Swing (Kerwan): where is the out-of-the-way green Swingshot target above a building, and how do you reach it?
3. Bolts In Between the Cushions (Kerwan): how many boxes must be broken, does it count across visits or one session, and are any boxes easy to miss?
4. Real Men Can Sving Vithout Silly Toys (Kerwan): where does the 1:08.00 timer start and stop, and does the in-game fitness course timer count?
5. Box Breakquist (Rilgar race): what counts as a "different" bolt box, and does it need one race or one visit?
6. Damn Morpheus, What You 'Bout To Do? (Nebula G34): can the Alien Queen fight be repeated after you first beat her (on a revisit, or only in Challenge Mode)? How do comments say they earned it?
7. Welcome to the Ring of Heroes! (Umbris): where does the 3:10 timer start, and what route do commenters use?
8. Alright Where's My Damn Tang: which planet or area is "Oltanis Orbit" here, and which enemies count as non-respawning?

## Response format
```markdown
---
request: R01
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
