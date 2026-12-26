# Research request R04: Twilight Princess HD (Wii U, USA v81) — Kakariko Gorge lantern cavern and Kakariko female ant

You are helping another AI assistant research a game guide. It can't open the pages below, so you will open them and report what they say. Accuracy matters more than completeness: never guess.

## Rules
1. Open every URL in **Sources**. Use only those pages, plus further pages of the same guide when it is split across pages. Don't use memory, search results or other sites unless a question says so.
2. Answer every question in **Questions**. Report facts only, one fact per line. If a source doesn't say, write `NOT FOUND`. Never fill gaps with guesses or general knowledge.
3. Every fact gets: the source ID, the section or heading where it appears, a short **verbatim** evidence quote from the page (at most 20 words), and a confidence level (`high` when the page states it plainly, `med` when you had to combine nearby sentences, `low` when it's implied).
4. Keep sources separate. If two sources disagree, report both facts and list the disagreement under **Conflicts**.
5. For each URL, report whether you could read it fully, partly or not at all.
6. Give your answer as a **downloadable Markdown file** named `R04-gorge-cavern.response.md`, in the exact format below. Don't write the answer in the chat; just give the file. Only if you can't create files, reply with one fenced ```markdown block instead.

## Context
- Game: The Legend of Zelda: Twilight Princess HD, Wii U, USA, latest update (v81), played in Hero Mode from a new file, no amiibo
- Purpose: write exact directions for two collectibles whose sources disagree.
- Already known (don't repeat unless a source contradicts it): the cavern under Kakariko Gorge (reached by bombing rocks) holds a Piece of Heart in a lantern chest, an Imp Poe and, in HD, a stamp; the female ant is inside a boarded house in Kakariko Village. Directions in these sources use the GameCube layout; say which layout (GameCube or Wii) each source uses if it says.

## Sources
| ID | URL | What it is |
|---|---|---|
| A | https://www.zeldadungeon.net/twilight-princess-walkthrough/ | Zelda Dungeon walkthrough (open the chapter that covers the Kakariko Gorge cavern and the Golden Bug or Poe Soul chapters) |
| B | https://www.zeldadungeon.net/wiki/Golden_Bugs | Zelda Dungeon wiki, Golden Bugs |

## Questions
1. The path through the Kakariko Gorge lantern cavern to the Piece of Heart chest: every turn or landmark in order, and which layout the directions use.
2. The path to the Poe in the same cavern, and to the HD stamp chest if mentioned.
3. Which Kakariko Village house holds the female ant: its side of the street, its neighbours (for example Barnes' shop, the inn, Renado's sanctuary) and how to get in.

## Response format
```markdown
---
request: R04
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
