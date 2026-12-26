# Research request R03: Twilight Princess HD (Wii U, USA v81) — Postman letters

You are helping another AI assistant research a game guide. It can't open the pages below, so you will open them and report what they say. Accuracy matters more than completeness: never guess.

## Rules
1. Open every URL in **Sources**. Use only those pages, plus further pages of the same guide when it is split across pages. Don't use memory, search results or other sites unless a question says so.
2. Answer every question in **Questions**. Report facts only, one fact per line. If a source doesn't say, write `NOT FOUND`. Never fill gaps with guesses or general knowledge.
3. Every fact gets: the source ID, the section or heading where it appears, a short **verbatim** evidence quote from the page (at most 20 words), and a confidence level (`high` when the page states it plainly, `med` when you had to combine nearby sentences, `low` when it's implied).
4. Keep sources separate. If two sources disagree, report both facts and list the disagreement under **Conflicts**.
5. For each URL, report whether you could read it fully, partly or not at all.
6. Give your answer as a **downloadable Markdown file** named `R03-letters.response.md`, in the exact format below. Don't write the answer in the chat; just give the file. Only if you can't create files, reply with one fenced ```markdown block instead.

## Context
- Game: The Legend of Zelda: Twilight Princess HD, Wii U, USA, latest update (v81), played in Hero Mode from a new file, no amiibo
- Purpose: list every letter as a 100% item with the event that sends it, and catch any letter that can be missed.
- Already known (don't repeat unless a source contradicts it): there are 16 letters. Senders: Renado, Ooccoo (two letters), the Postman, Kakariko Goods, Barnes (two), Barnes Bombs, Malo Mart, Telma, Purlo, a letter signed Jr., Agitha, Lanayru Tourism, Shad, Yeta.

## Sources
| ID | URL | What it is |
|---|---|---|
| A | https://zeldawiki.wiki/wiki/Letter | Zelda Wiki article (Twilight Princess section, and any linked list of Twilight Princess letters) |
| B | https://zeldawiki.wiki/wiki/Ooccoo | Zelda Wiki article |

## Questions
1. For each of the 16 letters: sender, when or after which event it arrives, and where the Postman delivers it if a place is stated.
2. The exact conditions for each of Ooccoo's two letters (for example: whether Ooccoo must be picked up in a given dungeon, whether she must not be used to warp out, before which boss), and whether either can be missed for good.
3. Who signs the "Jr." letter and what triggers it.
4. Any letter that can be missed permanently, or that never arrives under some condition.

## Response format
```markdown
---
request: R03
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
