# Research request R21: Disgaea 5 Complete (PC, all DLC) — which units to build for the story and the endgame

You are helping another AI assistant research a game guide. It can't open the pages below, so you will open them and report what they say. Accuracy matters more than completeness: never guess.

## Rules
1. Open every URL in **Sources**. Use only those pages, plus further pages of the same guide when it is split across pages. For Q7 you may also search Reddit r/Disgaea and Steam Community discussions for Disgaea 5; report each thread you use as a new source (C, D, …) with its URL. Don't use memory or other sites.
2. Answer every question in **Questions**. Report facts only, one fact per line. If a source doesn't say, write `NOT FOUND`. Never fill gaps with guesses or general knowledge.
3. Every fact gets: the source ID, the section or heading where it appears, a short **verbatim** evidence quote from the page (at most 20 words), and a confidence level (`high` when the page states it plainly, `med` when you had to combine nearby sentences, `low` when it's implied).
4. Keep sources separate. If two sources disagree, report both facts and list the disagreement under **Conflicts**.
5. For each URL, report whether you could read it fully, partly or not at all.
6. Give your answer as a **downloadable Markdown file** named `R21-team-picks.response.md`, in the exact format below. Don't write the answer in the chat; just give the file. Only if you can't create files, reply with one fenced ```markdown block instead.

## Context
- Game: Disgaea 5 Complete, PC (Steam), all DLC included, no mods.
- Purpose: name a main team of 10 for each story stage that becomes the endgame team, so the player doesn't train units they'll drop.
- Already known (don't repeat unless a source contradicts it): generics can reincarnate into any unlocked class keeping mastery; Gamer Guides' endgame list (Sage for Land Decimator, Christo, Professor, Maid, Killia, Magic Knight, Armor Knight, Metallia, Sicily); Angel Song (Celestial Host) +25% ATK to adjacent allies; Evil Eye (Chimera); Usalia's Overload Murmur of Rage; Zeroken's Underdog Bravery; Celestial Hostess is weaker than Celestial Host as a support.

## Sources
| ID | URL | What it is |
|---|---|---|
| A | https://disgaea.fandom.com/wiki/Usalia | Disgaea Wiki character page |
| B | https://www.reddit.com/r/Disgaea/wiki/index/d5/ | r/Disgaea wiki, Disgaea 5 pages (characters, endgame) |

## Questions
1. Which **unique characters** (story or DLC) does each source recommend building for the **endgame**, and why (unique Evility, Overload, aptitudes)?
2. Which unique characters does each source say are worth using **during the story** but not the endgame?
3. Do sources recommend **Usalia** as a main attacker, a support, or a Magichange partner? Give her unique Evilities with their effects.
4. For **Christo**, **Seraphina**, **Red Magnus** and **Zeroken**: their unique Evilities and Overload effects, and any source verdict on endgame use.
5. For the **DLC units** Sicily, Metallia, Pram, Desco, Fuka, Valvatorez, Artina, Laharl (both), Etna, Flonne: any source verdict on strength (story or endgame).
6. Do sources compare **Christo vs Professor vs a second Sage** as supports, or say how many supports an endgame team needs?
7. Search r/Disgaea and Steam Community for Disgaea 5 threads asking "who should I use / best team / which characters to level". Report each thread's recommended units and reasons (poster name per claim). At most 4 threads.

## Response format
```markdown
---
request: R21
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
