# Research request R01: Dark Souls III: The Convergence 2.2.1 (PC mod) — changelog, setup and player reports

You are helping another AI assistant research a game guide. It can't open the pages below, so you will open them and report what they say. Accuracy matters more than completeness: never guess.

## Rules
1. Open every URL in **Sources**. Use only those pages, plus further pages of the same guide when it is split across pages. Don't use memory, search results or other sites unless a question says so.
2. Answer every question in **Questions**. Report facts only, one fact per line. If a source doesn't say, write `NOT FOUND`. Never fill gaps with guesses or general knowledge.
3. Every fact gets: the source ID, the section or heading where it appears, a short **verbatim** evidence quote from the page (at most 20 words), and a confidence level (`high` when the page states it plainly, `med` when you had to combine nearby sentences, `low` when it's implied).
4. Keep sources separate. If two sources disagree, report both facts and list the disagreement under **Conflicts**.
5. For each URL, report whether you could read it fully, partly or not at all.
6. Give your answer as a **downloadable Markdown file** named `R01-convergence.response.md`, in the exact format below. Don't write the answer in the chat; just give the file. Only if you can't create files, reply with one fenced ```markdown block instead.

## Context
- Game: Dark Souls III on PC with The Convergence mod, version 2.2.1
- Purpose: an offline guide for one player on a Steam Deck; we need what changed in versions 2.0 to 2.2.1, the makers' own setup advice, and players' reports on refighting bosses
- Already known (don't repeat unless a source contradicts it): item locations, prices and boss health, read from the mod's files. Both DLCs are needed. Mod Engine 1 (`dinput8.dll`, `modengine.ini`) with `HoodiePatcher.dll` loads the mod. By its files, a boss beaten again through a statue gives its soul every time, but a Lord's cinders only once

## Sources
| ID | URL | What it is |
|---|---|---|
| A | https://www.nexusmods.com/darksouls3/mods/672?tab=logs | The mod's own changelog |
| B | https://www.nexusmods.com/darksouls3/mods/672 | The mod's main page |
| C | https://www.nexusmods.com/darksouls3/mods/672?tab=bugs | Reported bugs |
| D | https://www.nexusmods.com/darksouls3/articles/174 | An article by the mod's authors, probably on boss changes |
| E | https://www.nexusmods.com/darksouls3/articles/194 | An article by the mod's authors on version 2.2 |
| F | https://www.reddit.com/r/TheConvergenceMod/search/?q=boss%20statue%20soul&restrict_sr=1 | Search of the mod's community. Open up to five fitting threads (F1, F2, …) |
| G | https://www.reddit.com/r/darksouls3/search/?q=convergence%20boss%20statue%20soul&restrict_sr=1 | The same search in the game's community. Up to three threads (G1, G2, …) |

For F and G: if a community doesn't exist under that address, say so. Leave out posts on the Elden Ring version of the mod. Give the URL and date of every thread you use.

## Questions
1. For each version from 2.0 to 2.2.1: its date, and every change to bosses, areas, bonfires, doors, portals, keys, quests, covenants and achievements.
2. For versions 2.1, 2.2 and 2.2.1: every balance change to spells, weapons, classes, summons and status effects.
3. Does any source say whether Steam achievements still unlock with the mod?
4. Does any source say which achievements can't be earned?
5. Does any source explain the boss statues in the first arena (refighting bosses): what do they cost, and do they give the boss's soul again?
6. What do the articles say about how each boss fights: new attacks, phases, damage types, and which bosses were replaced?
7. Which bugs in 2.2.1 could stop a solo offline playthrough, and what is the fix for each?
8. Which game version (1.15.0, 1.15.1, 1.15.2) does the page say the mod needs, and what does it say about newer ones?
9. Which steps does article E give for installing or updating, in what order?
10. What do the sources say about save files: starting new, keeping an old save, separate saves, corrupted characters?
11. Do they mention Linux, Proton, the Steam Deck, Mod Engine 2 or me3? What exactly is needed or advised?
12. Which crashes or start-up problems are listed, and what is the fix for each? Which settings in `modengine.ini` or `HoodiePatcher.ini` are named, with what values?
13. What is said about using other mods together with this one?
14. F and G: does a player say that a boss refought through a statue did, or did not, give its soul a second time? For each: boss, mod version, date. Any bug or lasting side effect of refighting?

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
