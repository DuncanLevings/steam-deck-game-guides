# Research request R05: The Legend of Zelda: A Link to the Past (SNES) Redux — Steam Deck runtime

You are helping another AI assistant research a game guide. It could only read summaries of some pages below, so you will open them and report what they say. Accuracy matters more than completeness: never guess.

## Rules
1. Open every URL in **Sources**. Use only those pages, plus further pages of the same site when a question says so. Don't use memory, search results or other sites unless a question says so.
2. Answer every question in **Questions**. Report facts only, one fact per line. If a source doesn't say, write `NOT FOUND`. Never fill gaps with guesses or general knowledge.
3. Every fact gets: the source ID, the section or heading where it appears, a short **verbatim** evidence quote from the page (at most 20 words), and a confidence level (`high` when the page states it plainly, `med` when you had to combine nearby sentences, `low` when it's implied).
4. Keep sources separate. If two sources disagree, report both facts and list the disagreement under **Conflicts**.
5. For each URL, report whether you could read it fully, partly or not at all.
6. Give your answer as a **downloadable Markdown file** named `R05-device.response.md`, in the exact format below. Don't write the answer in the chat; just give the file. Only if you can't create files, reply with one fenced ```markdown block instead.

## Context
- Game: The Legend of Zelda: A Link to the Past, SNES, USA ROM, with the optional Redux ROM hack
- Purpose: choose an emulator core (Snes9x or bsnes in RetroArch on Steam) for the Steam Deck and check the hack's patching
- Already known (don't repeat unless a source contradicts it): Redux README asks for Snes9x 1.54.1 or newer; the repo patches folder has two .bps files; Snes9x and bsnes are free RetroArch DLC on Steam

## Sources
| ID | URL | What it is |
|---|---|---|
| A | https://github.com/ShadowOne333/A-Link-to-the-Past-Redux/tree/master/patches/Optional | Redux optional patches folder |
| B | https://github.com/ShadowOne333/A-Link-to-the-Past-Redux | Redux README |
| C | https://github.com/ShadowOne333/A-Link-to-the-Past-Redux/issues | Redux issue tracker (search "bsnes", "retroarch", "save", "SRAM") |
| D | https://www.reddit.com/r/SteamDeck/search/?q=zelda3%20link%20to%20the%20past | Steam Deck community search |

## Questions
1. List every file in source A with its exact name and extension, and any readme line saying what each does.
2. In source B, does any text say which SRAM size, save behaviour or emulator settings Redux needs (for example bsnes vs Snes9x, MSU-1 setup)?
3. In source B, is a version number or release name stated anywhere for the current .bps?
4. In sources C and D, list reports (title, date, link) about Redux or A Link to the Past on RetroArch with Snes9x or bsnes, on the Steam Deck, or the zelda3 native port (snesrev) on the Steam Deck. Give each report's core, version and outcome.
5. In source C, list any open or closed issue about lost saves, SRAM or crashes.

## Response format
```markdown
---
request: R05
assistant: <your name and model, if known>
date: <YYYY-MM-DD>
sources:
  - id: A
    url: <url>
    title: <page title as shown>
    access: full | partial | blocked
    notes: <e.g. "first page only">
---

## Q1 <short title>
- F1.1 | <fact> | A § <section> | "<verbatim evidence, ≤20 words>" | high
- NOT FOUND | <what was asked but not stated>

## Conflicts
- <F-id> vs <F-id>: <what differs>

## Gaps
- <anything you couldn't read or answer, and why>
```
