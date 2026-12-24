# Research request R01: The Legend of Zelda: Ocarina of Time 3D (Nintendo 3DS, USA) — Master Quest rules, Boss Challenge and the end of the game

You are helping another AI assistant research a game guide. It can't open the pages below, so you will open them and report what they say. Accuracy matters more than completeness: never guess.

## Rules
1. Open every URL in **Sources**. Use only those pages, plus further pages of the same guide when it is split across pages. Don't use memory, search results or other sites unless a question says so.
2. Answer every question in **Questions**. Report facts only, one fact per line. If a source doesn't say, write `NOT FOUND`. Never fill gaps with guesses or general knowledge.
3. Every fact gets: the source ID, the section or heading where it appears, a short **verbatim** evidence quote from the page (at most 20 words), and a confidence level (`high` when the page states it plainly, `med` when you had to combine nearby sentences, `low` when it's implied).
4. Keep sources separate. If two sources disagree, report both facts and list the disagreement under **Conflicts**.
5. For each URL, report whether you could read it fully, partly or not at all.
6. Give your answer as a **downloadable Markdown file** named `R01-oot3d-master-quest-rules.response.md`, in the exact format below. Don't write the answer in the chat; just give the file. Only if you can't create files, reply with one fenced ```markdown block instead.

## Context
- Game: The Legend of Zelda: Ocarina of Time 3D, Nintendo 3DS, USA release. Its Master Quest mode is the 3DS version of Master Quest (mirrored world, harder dungeons), not the GameCube release.
- Purpose: the guide plays the normal quest to the end once to unlock Master Quest, then does a 100% run in Master Quest at its harder settings. These rules decide how the route prepares the player.
- Already known (don't repeat unless a source contradicts it): Master Quest mirrors the world left to right and enemies deal double damage; Master Quest has no Sheikah Stones; Master Quest saves are separate files from the normal quest; there are 100 Gold Skulltulas and 36 Pieces of Heart.

## Sources
| ID | URL | What it is |
|---|---|---|
| A | https://zeldawiki.wiki/wiki/Master_Quest | Zelda Wiki: Master Quest (covers the 3DS version) |
| B | https://www.zeldadungeon.net/wiki/Master_Quest | Zelda Dungeon wiki: Master Quest |
| C | https://zeldawiki.wiki/wiki/Boss_Challenge | Zelda Wiki: Boss Challenge (3DS feature) |
| D | https://www.zeldadungeon.net/ocarina-of-time-walkthrough/ | Zelda Dungeon Ocarina of Time walkthrough index (has 3DS and Master Quest chapters) |

## Questions
1. In the **3DS** Master Quest, do enemies, grass or pots drop recovery hearts? Is any other healing source changed (fairies, potions, recovery hearts after bosses)? Say which platform each statement is about.
2. In the 3DS version, how is Master Quest unlocked: by finishing the normal quest (watching the full credits?), and is it chosen when creating a new file? Can a file switch between quests?
3. Boss Challenge (3DS): how is it unlocked, where is it started (Link's bed in Kokiri Forest?), which bosses are available when, and how is the **Boss Gauntlet** (all bosses in a row) unlocked? Does the player keep their current hearts and items, and is healing allowed between bosses? Is there any reward for clearing it?
4. Does Boss Challenge also exist in Master Quest files, with any difference?
5. After beating Ganon, does the game save? If the player reloads a save made near the end, where does Link start (Ganon's Castle, Ganon's Tower, elsewhere)? Can the file be continued after the credits?
6. Does the 3DS Quest Status (or any screen) show the number of Gold Skulltula tokens collected?
7. Does the 3DS Master Quest change any non-dungeon content (overworld Gold Skulltulas, Pieces of Heart, minigames, prices), or only the dungeons?
8. Any other 3DS-only changes from the N64 game that affect a 100% run (Iron Boots and Hover Boots as gear, Gossip Stones, the Golden Scale fishing weight, Bombchu Shop prices, Dampé's grave-digging hours)?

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
