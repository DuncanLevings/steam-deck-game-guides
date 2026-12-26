# Research request R01: Twilight Princess HD (Wii U, USA v81) — Magic Armor cost

You are helping another AI assistant research a game guide. It can't open the pages below, so you will open them and report what they say. Accuracy matters more than completeness: never guess.

## Rules
1. Open every URL in **Sources**. Use only those pages, plus further pages of the same guide when it is split across pages. Don't use memory, search results or other sites unless a question says so.
2. Answer every question in **Questions**. Report facts only, one fact per line. If a source doesn't say, write `NOT FOUND`. Never fill gaps with guesses or general knowledge.
3. Every fact gets: the source ID, the section or heading where it appears, a short **verbatim** evidence quote from the page (at most 20 words), and a confidence level (`high` when the page states it plainly, `med` when you had to combine nearby sentences, `low` when it's implied).
4. Keep sources separate. If two sources disagree, report both facts and list the disagreement under **Conflicts**.
5. For each URL, report whether you could read it fully, partly or not at all.
6. Give your answer as a **downloadable Markdown file** named `R01-magic-armor.response.md`, in the exact format below. Don't write the answer in the chat; just give the file. Only if you can't create files, reply with one fenced ```markdown block instead.

## Context
- Game: The Legend of Zelda: Twilight Princess HD, Wii U, USA, latest update (v81), played in Hero Mode from a new file, no amiibo
- Purpose: budget Rupees for wearing the Magic Armor in fights and in the Cave of Ordeals.
- Already known (don't repeat unless a source contradicts it): in the GameCube code the armor drains 1 Rupee every 11 frames while worn and a hit costs 10 Rupees per damage unit instead of hearts; at 0 Rupees it becomes heavy. Price 598 Rupees after the Malo Mart donations. Hero Mode doubles damage taken.

## Sources
| ID | URL | What it is |
|---|---|---|
| A | https://zeldawiki.wiki/wiki/Magic_Armor | Zelda Wiki article (all versions) |
| B | https://www.zeldadungeon.net/wiki/Magic_Armor | Zelda Dungeon wiki article |

## Questions
1. How many Rupees the Magic Armor drains over time while worn, stated as Rupees per second or per time unit, and for which version (GameCube, Wii, Wii U HD). Does the drain stop during cutscenes, menus or while standing still?
2. How many Rupees a hit costs while wearing it (per heart, per quarter heart, or per hit), and for which version.
3. Anything said about Hero Mode (HD) and the Magic Armor: is the Rupee cost of a hit doubled like heart damage?
4. Any other HD difference for the Magic Armor (price, drain, behaviour with a 2,000 Rupee wallet).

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
