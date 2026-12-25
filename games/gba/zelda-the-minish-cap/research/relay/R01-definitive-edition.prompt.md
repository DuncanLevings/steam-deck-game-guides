# Research request R01: The Legend of Zelda: The Minish Cap (GBA), Definitive Edition hack — release and player reports

You are helping another AI assistant research a game guide. It can't open the pages below, so you will open them and report what they say. Accuracy matters more than completeness: never guess.

## Rules
1. Open every URL in **Sources**. Use only those pages, plus further pages of the same guide when it is split across pages. Don't use memory, search results or other sites unless a question says so.
2. Answer every question in **Questions**. Report facts only, one fact per line. If a source doesn't say, write `NOT FOUND`. Never fill gaps with guesses or general knowledge.
3. Every fact gets: the source ID, the section or heading where it appears, a short **verbatim** evidence quote from the page (at most 20 words), and a confidence level (`high` when the page states it plainly, `med` when you had to combine nearby sentences, `low` when it's implied).
4. Keep sources separate. If two sources disagree, report both facts and list the disagreement under **Conflicts**.
5. For each URL, report whether you could read it fully, partly or not at all.
6. Give your answer as a **downloadable Markdown file** named `R01-definitive-edition.response.md`, in the exact format below. Don't write the answer in the chat; just give the file. Only if you can't create files, reply with one fenced ```markdown block instead.

## Context
- Game: The Legend of Zelda: The Minish Cap, Game Boy Advance, USA; hack "Definitive Edition" by Zeldafangirl
- Purpose: a walkthrough with an optional toggle for this hack
- Already known (don't repeat unless a source contradicts it): version 1.4, IPS for clean USA or Europe; L/R item wheels; Normal/Hard/Hero difficulty; bigger wallets; shell and figurine rebalance; Select opens the map; pause-screen reset button; 5-minute charms; fairies heal 12 hearts.

## Sources
| ID | URL | What it is |
|---|---|---|
| A | https://www.romhacking.net/hacks/9976/ | release page |
| B | https://www.reddit.com/r/zelda/comments/1wa7v4s/mc_minish_cap_definitive_edition_rom_hack_quick/ | release thread, including author comments |
| C | https://www.reddit.com/r/zelda/comments/1y5dc5u/mc_definitive_edition_rom_hack/ | player report and replies |

## Questions
1. Current version, its release date, and every changelog entry.
2. Every change the author or players describe that is NOT in "Already known", especially: items obtained at a different time or place, Kinstone fusion changes, dialogue changes, enemy or boss changes, removed missables.
3. Any stated difficulty detail: what Hard and Hero change (numbers), when it can be changed, what a Game Over does.
4. Every reported bug, crash, soft lock or save problem, with the version affected and whether it was fixed.
5. Which emulators or devices people report playing it on (mGBA, RetroArch, Steam Deck, original hardware), and any problem on them.
6. Required base ROM and patching instructions as stated, including any hash.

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
