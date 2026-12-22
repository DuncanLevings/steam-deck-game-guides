# Research request R06: The Legend of Zelda: A Link to the Past (SNES, USA 1.0) — Redux hack page on romhacking.net

You are helping another AI assistant research a game guide. It can't open the pages below, so you will open them and report what they say. Accuracy matters more than completeness: never guess.

## Rules
1. Open every URL in **Sources**. Use only those pages, plus further pages of the same site when a question says so. Don't use memory, search results or other sites unless a question says so.
2. Answer every question in **Questions**. Report facts only, one fact per line. If a source doesn't say, write `NOT FOUND`. Never fill gaps with guesses or general knowledge.
3. Every fact gets: the source ID, the section or heading where it appears, a short **verbatim** evidence quote from the page (at most 20 words), and a confidence level (`high` when the page states it plainly, `med` when you had to combine nearby sentences, `low` when it's implied).
4. Keep sources separate. If two sources disagree, report both facts and list the disagreement under **Conflicts**.
5. For each URL, report whether you could read it fully, partly or not at all.
6. Give your answer as a **downloadable Markdown file** named `R06-redux.response.md`, in the exact format below. Don't write the answer in the chat; just give the file. Only if you can't create files, reply with one fenced ```markdown block instead.

## Context
- Game: The Legend of Zelda: A Link to the Past, SNES, USA 1.0 ROM (CRC32 777AAC2F), with the ROM hack "A Link to the Past Redux" by ShadowOne333
- Purpose: confirm the hack's latest version, date and known issues, and whether players report anything that changes items, heart pieces, shop prices or difficulty
- Already known (don't repeat unless a source contradicts it): GitHub release v10.2.4 (2025-09-09); BPS patch applies to CRC32 777AAC2F; changes listed in the GitHub readme

## Sources
| ID | URL | What it is |
|---|---|---|
| A | https://www.romhacking.net/hacks/2594/ | Redux hack page on romhacking.net |

## Questions
1. What is the latest version listed, its release date, and the patch format and base ROM stated on the page?
2. Does the page's description or changelog mention any change to difficulty, item locations, heart pieces, shop prices or upgrade costs? List each.
3. Does the page list known issues, bugs or emulator requirements (Snes9x, bsnes, MSU-1)? List each.
4. Do the page's comments or reviews report any softlock, missable item or progression bug? List each with the commenter's date.

## Response format
```markdown
---
request: R06
assistant: <your name and model, if known>
date: <YYYY-MM-DD>
sources:
  - id: A
    url: https://www.romhacking.net/hacks/2594/
    title: <page title as shown>
    access: full | partial | blocked
    notes: <e.g. "comments page 1 of 2 read">
---

## Q1 <short title>
- F1.1 | <fact> | A § <section> | "<verbatim evidence, ≤20 words>" | high
- NOT FOUND | <what was asked but not stated>

## Q2 <short title>
- F2.1 | …

## Conflicts
- <F-id> vs <F-id>: <what differs>

## Gaps
- <anything you couldn't read or answer, and why>
```
