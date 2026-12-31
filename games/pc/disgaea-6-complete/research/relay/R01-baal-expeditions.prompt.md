# Research request R01: Disgaea 6 Complete (PC, Steam) — Baal and expeditions

You are helping another AI assistant research a game guide. It can't open the pages below, so you will open them and report what they say. Accuracy matters more than completeness: never guess.

## Rules
1. Open every URL in **Sources**. Use only those pages, plus further pages of the same guide when it is split across pages. Don't use memory, search results or other sites unless a question says so.
2. Answer every question in **Questions**. Report facts only, one fact per line. If a source doesn't say, write `NOT FOUND`. Never fill gaps with guesses or general knowledge.
3. Every fact gets: the source ID, the section or heading where it appears, a short **verbatim** evidence quote from the page (at most 20 words), and a confidence level (`high` when the page states it plainly, `med` when you had to combine nearby sentences, `low` when it's implied).
4. Keep sources separate. If two sources disagree, report both facts and list the disagreement under **Conflicts**.
5. For each URL, report whether you could read it fully, partly or not at all.
6. Give your answer as a **downloadable Markdown file** named `R01-baal-expeditions.response.md`, in the exact format below. Don't write the answer in the chat; just give the file. Only if you can't create files, reply with one fenced ```markdown block instead.

## Context
- Game: Disgaea 6 Complete, PC (Steam). The Switch version (Defiance of Destiny) is close enough to use; say which version a page covers.
- Purpose: a full-completion guide needs a reliable way to beat the last superboss and to count expeditions.
- Already known (don't repeat unless a source contradicts it): Baal has 2, 3 and 4 forms on the Normal, Carnage and Rakshasa tiers; he regenerates 40% per turn; the Rakshasa tier cuts normal attack damage by 95%.

## Sources
| ID | URL | What it is |
|---|---|---|
| A | https://imgur.com/a/NDbYMY6 | Image guide to the Rakshasa tier of Super Overlord Baal |
| B | https://psnprofiles.com/guide/14849-disgaea-6-complete-trophy-guide | Trophy guide for Disgaea 6 Complete. You may also open the "Item World Scholar" and "Damage-oholic" trophy pages it links to |

## Questions
1. In A: the team, each unit's class, level, stats, Evilities and equipment.
2. In A: the turn-by-turn plan for each of the four forms, including where units stand.
3. In A: the range and shape of Baal's attacks.
4. In B: does an Item World Research expedition count when it starts or when it returns? Do your own Item World trips count?
5. In B: a tested character and setup for over 100,000,000,000,000 damage, with numbers.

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