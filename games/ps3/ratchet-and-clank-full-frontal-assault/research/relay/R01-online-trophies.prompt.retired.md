# Research request R01: Ratchet & Clank: Full Frontal Assault (PS3, USA BCUS98380, patch 1.05) — online trophies played alone, and RPCN

You are helping another AI assistant research a game guide. It can't open the pages below, so you will open them and report what they say. Accuracy matters more than completeness: never guess.

## Rules
1. Open every URL in **Sources**. Use only those pages, plus further pages of the same guide when it is split across pages. Don't use memory, search results or other sites unless a question says so.
2. Answer every question in **Questions**. Report facts only, one fact per line. If a source doesn't say, write `NOT FOUND`. Never fill gaps with guesses or general knowledge.
3. Every fact gets: the source ID, the section or heading where it appears, a short **verbatim** evidence quote from the page (at most 20 words), and a confidence level (`high` when the page states it plainly, `med` when you had to combine nearby sentences, `low` when it's implied).
4. Keep sources separate. If two sources disagree, report both facts and list the disagreement under **Conflicts**.
5. For each URL, report whether you could read it fully, partly or not at all.
6. Give your answer as a **downloadable Markdown file** named `R01-online-trophies.response.md`, in the exact format below. Don't write the answer in the chat; just give the file. Only if you can't create files, reply with one fenced ```markdown block instead.

## Context
- Game: Ratchet & Clank: Full Frontal Assault, PS3 (not the Vita version), patched to 1.05. Played on the RPCS3 emulator; its online service is called RPCN.
- Purpose: decide which online trophies a single player can earn without other people, and whether RPCN online works for this game.
- Already known (don't repeat unless a source contradicts it): the in-game hints say a custom game can be started with 1 player for practice; competitive play cannot use local split screen; Hero Academy needs a ranked match.

## Sources
| ID | URL | What it is |
|---|---|---|
| A | https://psnprofiles.com/search/games?q=full+frontal+assault (open the PS3 game, then its Trophies tab, then the trophy pages for Custom Job, Fear Does Not Exist…, Hero Academy and Ironmadman, including their comments) | PSNProfiles trophy pages and comments |
| B | https://www.playstationtrophies.org/search/?q=full+frontal+assault (open the PS3 game's trophy guide/roadmap and the same four trophy pages with comments) | PlayStationTrophies guide and trophy pages |
| C | https://forums.rpcs3.net/thread-182647.html (all pages) | RPCS3 forum thread for BCUS98380 |
| D | https://forums.rpcs3.net/thread-207423.html | RPCS3 forum thread "Ratchet & Clank multiplayer question" |

## Questions
1. Can **Custom Job** be earned by starting a custom match with only yourself? Does it pop at the start, at the end, or only after finishing the match?
2. Does a 1-player custom match count toward **Fear Does Not Exist…** (5 PvP matches)? Do quitting or surrendering count?
3. Does the custom-match menu require being signed in to PSN (online), or can it be started offline? Any report from RPCS3 with RPCN or with the network disconnected?
4. In a 1-player custom match, can the player **win** (destroy the empty enemy base) and does it count as a PvP win (skill points "Mad Skills" 5 wins, "Fear Me" 10 wins)?
5. **Ironmadman** (hoverboot 112 miles, run 26.2 miles, glide 2.4 miles): how long did it take people, which level or mode did they use, and does any AFK or rubber-band method work?
6. **Hero Academy**: any report of earning it in 2020 or later, or on RPCS3/RPCN? Did anyone boost it with two consoles or two accounts?
7. Sources C and D: does Full Frontal Assault (or any PS3 Ratchet & Clank game) connect to RPCN, find matches, or join custom games? Give dates and RPCS3 versions where shown.
8. Any trophy or skill point that sources say is glitched, missable, or needs a specific difficulty?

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
