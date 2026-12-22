# Research request R23: Disgaea 5 (Alliance of Vengeance / Complete) — Lv 99 levelling maps

You are helping another AI assistant research a game guide. It can't open the pages below, so you will open them and report what they say. Accuracy matters more than completeness: never guess.

## Rules
1. Open every URL in **Sources**. Use only those pages, plus further pages of the same guide when it is split across pages. Don't use memory, search results or other sites unless a question says so.
2. Answer every question in **Questions**. Report facts only, one fact per line. If a source doesn't say, write `NOT FOUND`. Never fill gaps with guesses or general knowledge.
3. Every fact gets: the source ID, the section or heading where it appears, a short **verbatim** evidence quote from the page (at most 20 words), and a confidence level (`high` when the page states it plainly, `med` when you had to combine nearby sentences, `low` when it's implied).
4. Keep sources separate. If two sources disagree, report both facts and list the disagreement under **Conflicts**.
5. For each URL, report whether you could read it fully, partly or not at all.
6. Give your answer as a **downloadable Markdown file** named `R23-lv99-maps.response.md`, in the exact format below. Don't write the answer in the chat; just give the file. Only if you can't create files, reply with one fenced ```markdown block instead.

## Context
- Game: Disgaea 5 Complete, PC (Steam); PS4 threads apply
- Purpose: list every map where a Cheat Shop star setting makes enemies exactly Lv 99
- Already known (don't repeat unless a source contradicts it): 4-2 at 16 stars, 6-4 at 9 stars, Martial Training First Trial at 1 star, 2-5 at 6 stars by merging Zombies

## Sources
| ID | URL | What it is |
|---|---|---|
| A | https://gamefaqs.gamespot.com/boards/835980-disgaea-5-alliance-of-vengeance/72622789 | GameFAQs thread "Level 99 enemies" |
| B | https://gamefaqs.gamespot.com/boards/835980-disgaea-5-alliance-of-vengeance/72630318 | GameFAQs thread "early levelling maps" |
| C | https://gamefaqs.gamespot.com/boards/204217-disgaea-5-complete/75439784 | GameFAQs thread cited by the wiki for the Lv 99 setup |

## Questions
1. Every map named for Lv 99 enemies: map number, stars, enemy type and count, EXP panels.
2. The team level and method posters used to survive and kill Lv 99 enemies early.
3. How fast it was, and the character level where it stops being worth it.
4. Any claim about how fast class mastery (class ranks) rises on these maps.

## Response format
```markdown
---
request: R23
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
