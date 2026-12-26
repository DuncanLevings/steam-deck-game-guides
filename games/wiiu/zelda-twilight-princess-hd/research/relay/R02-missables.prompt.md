# Research request R02: Twilight Princess HD (Wii U, USA v81) — missables and points of no return

You are helping another AI assistant research a game guide. It can't open the pages below, so you will open them and report what they say. Accuracy matters more than completeness: never guess.

## Rules
1. Open every URL in **Sources**. Use only those pages, plus further pages of the same guide when it is split across pages. Don't use memory, search results or other sites unless a question says so.
2. Answer every question in **Questions**. Report facts only, one fact per line. If a source doesn't say, write `NOT FOUND`. Never fill gaps with guesses or general knowledge.
3. Every fact gets: the source ID, the section or heading where it appears, a short **verbatim** evidence quote from the page (at most 20 words), and a confidence level (`high` when the page states it plainly, `med` when you had to combine nearby sentences, `low` when it's implied).
4. Keep sources separate. If two sources disagree, report both facts and list the disagreement under **Conflicts**.
5. For each URL, report whether you could read it fully, partly or not at all.
6. Give your answer as a **downloadable Markdown file** named `R02-missables.response.md`, in the exact format below. Don't write the answer in the chat; just give the file. Only if you can't create files, reply with one fenced ```markdown block instead.

## Context
- Game: The Legend of Zelda: Twilight Princess HD, Wii U, USA, latest update (v81), played in Hero Mode from a new file, no amiibo
- Purpose: a full-100% walkthrough needs every permanent deadline and one-way area.
- Already known (don't repeat unless a source contradicts it): difficulty is fixed at file creation; Heart Pieces, Poe Souls, Golden Bugs and stamps stay collectable; the Palace of Twilight entrance leads back to the Mirror Chamber; after the credits the game reloads a save from before the final battle; chests with Rupees that don't fit the wallet are put back.

## Sources
| ID | URL | What it is |
|---|---|---|
| A | https://zeldawiki.wiki/wiki/Permanently_Missable_Items | Zelda Wiki list (find the Twilight Princess section) |
| B | https://zeldawiki.wiki/wiki/Unrevisitable_Area | Zelda Wiki list (Twilight Princess section) |
| C | https://zeldawiki.wiki/wiki/Sky_Cannon | Zelda Wiki article |

## Questions
1. Every Twilight Princess item, Heart Piece, letter or reward listed as permanently missable, with its deadline, and whether the page says the HD version differs.
2. Every Twilight Princess area listed as unrevisitable, and from what story point.
3. The Sky Cannon save-and-quit softlock (saving in or around the cannon room in Kakariko): which versions or printings have it, whether it was fixed, and anything said about the Wii U HD version.
4. Whether the Bulblin Camp roasted boar Piece of Heart can be lost after King Bulblin is beaten there or the camp gate is opened.
5. Whether Hyrule Castle (its chests and treasure room) can be re-entered after the final battle, and whether a save is offered after the credits.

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
