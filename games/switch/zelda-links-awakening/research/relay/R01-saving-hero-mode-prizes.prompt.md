# Research request R01: The Legend of Zelda: Link's Awakening (Nintendo Switch 2019 remake, Ver. 1.0.1 / 1.1.0) — saving, death, Hero Mode healing and prize details

You are helping another AI assistant research a game guide. It can't open the pages below, so you will open them and report what they say. Accuracy matters more than completeness: never guess.

## Rules
1. Open every URL in **Sources**. Use only those pages, plus further pages of the same guide when it is split across pages. Don't use memory, search results or other sites unless a question says so.
2. Answer every question in **Questions**. Report facts only, one fact per line. If a source doesn't say, write `NOT FOUND`. Never fill gaps with guesses or general knowledge.
3. Every fact gets: the source ID, the section or heading where it appears, a short **verbatim** evidence quote from the page (at most 20 words), and a confidence level (`high` when the page states it plainly, `med` when you had to combine nearby sentences, `low` when it's implied).
4. Keep sources separate. If two sources disagree, report both facts and list the disagreement under **Conflicts**.
5. For each URL, report whether you could read it fully, partly or not at all.
6. Give your answer as a **downloadable Markdown file** named `R01-saving-hero-mode-prizes.response.md`, in the exact format below. Don't write the answer in the chat; just give the file. Only if you can't create files, reply with one fenced ```markdown block instead.

## Context
- Game: The Legend of Zelda: Link's Awakening, Nintendo Switch remake (2019), update 1.0.1 or 1.1.0. Not the Game Boy / DX versions: ignore facts that only apply to those.
- Purpose: a 100% guide played on Hero Mode with a zero-death policy (any death means reloading the last save).
- Already known (don't repeat unless a source contradicts it): the pause menu has a System page with Save; the old Game Boy Game Over menu offered save and continue, continue without saving, and save and quit; getting no Game Over at all gives a secret ending scene; Hero Mode doubles damage and removes recovery hearts from grass, pots and enemies.
- Questions 1–5 may be answered from any page you find by web search **if** Sources A–C don't cover them, as long as the page is about the Switch remake. Give each extra page an ID (E, F, …) with its URL.

## Sources
| ID | URL | What it is |
|---|---|---|
| A | https://game8.co/games/LoZ_Links_Awakening | Game8 Link's Awakening (Switch) guide hub; follow its pages for saving, Hero Mode, Secret Medicine, Chamber Stones, Rapids Ride, figurines, fishing |
| B | https://www.ign.com/wikis/the-legend-of-zelda-links-awakening | IGN wiki for the Switch remake |
| C | https://zeldawiki.wiki/wiki/Game_Over | Zelda Wiki, Game Over (series page; Switch remake section) |

## Questions
1. Death and saving in the Switch remake: the exact Game Over menu options (labels, in order); where Link respawns for each; how many hearts he restarts with; whether the game autosaves on death or when picking up items; and whether the death counter for the secret ending counts deaths that were never saved (for example the player dies, then reloads the last save).
2. Hero Mode healing: which of these still restore hearts on Hero Mode — apples from trees, the heart refill sold in the Mabe Village shop, the heart prize in the Trendy Game, Great Fairy fountains, fairies in bottles or caught with the Boomerang/net, Heart Containers, Secret Medicine?
3. Secret Medicine: Crazy Tracy's price for the first and later purchases in the Switch remake, and whether a bottled fairy revives Link automatically.
4. Chamber Stones sold in the Mabe Village shop: price each, how many, and when each appears in stock.
5. Rapids Ride race: the time limits for each prize (Piece of Heart, Secret Seashell, Chamber Stone), and whether one fast run gives all prizes not yet won or only the fastest tier.
6. Trendy Game figurines: the full list of figures in order, what unlocks each one, and the house or place where each figure is displayed after it is won.
7. Fishing: which catches give a Piece of Heart, a Secret Seashell, a Bottle and the Chamber Stones, including the size needed for the Ol' Baron Chamber Stone.
8. Color Dungeon tunics: whether the player can swap between the Red and Blue Tunic later, and how.
9. After the credits: does the save file continue, and from where (before the final boss, at the Egg, at home)?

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
