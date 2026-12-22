# Research request R07: The Legend of Zelda: A Link to the Past (SNES, USA 1.0, and the Redux ROM hack) — RetroAchievements hash support

You are helping another AI assistant research a game guide. It can't open the pages below, so you will open them and report what they say. Accuracy matters more than completeness: never guess.

## Rules
1. Open every URL in **Sources**. Use only those pages, plus further pages of the same guide when it is split across pages. Don't use memory, search results or other sites unless a question says so.
2. Answer every question in **Questions**. Report facts only, one fact per line. If a source doesn't say, write `NOT FOUND`. Never fill gaps with guesses or general knowledge.
3. Every fact gets: the source ID, the section or heading where it appears, a short **verbatim** evidence quote from the page (at most 20 words), and a confidence level (`high` when the page states it plainly, `med` when you had to combine nearby sentences, `low` when it's implied).
4. Keep sources separate. If two sources disagree, report both facts and list the disagreement under **Conflicts**.
5. For each URL, report whether you could read it fully, partly or not at all.
6. Give your answer as a **downloadable Markdown file** named `R07-ra-redux.response.md`, in the exact format below. Don't write the answer in the chat; just give the file. Only if you can't create files, reply with one fenced ```markdown block instead.

## Context
- Game: The Legend of Zelda: A Link to the Past, SNES, USA 1.0 (No-Intro, SHA-1 6D4F10A8B10E10DBE624CB23CF03B88BB8252973), optionally patched with the fan hack "A Link to the Past Redux" (ShadowOne333, repo build after v10.2.4)
- Purpose: the guide tracks the RetroAchievements set for this game; it needs to know whether the set unlocks when the game is played patched with Redux in RetroArch (which hashes the patched ROM).
- Already known (don't repeat unless a source contradicts it): the base set is game 355 with 109 achievements; RetroArch hashes soft-patched content after applying the patch.

## Sources
| ID | URL | What it is |
|---|---|---|
| A | https://retroachievements.org/game/355/hashes | Supported hashes for the base set |
| B | https://retroachievements.org/game/23705 | Possibly the Redux hack's own entry (check its title) |
| C | https://retroachievements.org/game/17102 | Possibly a related hack entry (check its title) |
| D | https://retroachievements.org/game/355/comments | Base set comments |

## Questions
1. Source A: list every supported hash for game 355 with its label (file name, region, patch named in the label). Is any hash labelled as Redux, DX, or another patch?
2. Sources B and C: the exact title of each entry, its console, how many achievements it has, and its supported hashes with labels. Is either the "A Link to the Past Redux" hack?
3. Any source: does it state whether Redux (or the "DX" hack it is based on) is compatible with the base set's achievements?
4. Source D: any comment that mentions Redux, DX, a patched ROM or a hash not working; quote the comment date for each.

## Response format
```markdown
---
request: R07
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
