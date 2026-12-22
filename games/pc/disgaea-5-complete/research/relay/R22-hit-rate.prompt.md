# Research request R22: Disgaea 5 Complete (PC) — how hit chance is calculated for spells and attacks

You are helping another AI assistant research a game guide. It can't open the pages below, so you will open them and report what they say. Accuracy matters more than completeness: never guess.

## Rules
1. Open every URL in **Sources**. Use only those pages, plus further pages of the same thread when it is split across pages. For Q4 you may also search Japanese Disgaea 5 wikis and blogs (for example wikiwiki.jp, seesaawiki, atwiki, 5ch summaries) with terms such as ディスガイア5 命中率 and 魔法 命中; report each page you use as a new source (C, D, …) with its URL. Don't use memory or other sites.
2. Answer every question in **Questions**. Report facts only, one fact per line. If a source doesn't say, write `NOT FOUND`. Never fill gaps with guesses or general knowledge.
3. Every fact gets: the source ID, the section or heading where it appears, a short **verbatim** evidence quote from the page (at most 20 words), and a confidence level (`high` when the page states it plainly, `med` when you had to combine nearby sentences, `low` when it's implied).
4. Keep sources separate. If two sources disagree, report both facts and list the disagreement under **Conflicts**.
5. For each URL, report whether you could read it fully, partly or not at all.
6. Give your answer as a **downloadable Markdown file** named `R22-hit-rate.response.md`, in the exact format below. Don't write the answer in the chat; just give the file. Only if you can't create files, reply with one fenced ```markdown block instead.

## Context
- Game: Disgaea 5 Complete, PC (Steam), no mods.
- Purpose: a player's mage never sees a spell hit chance above 50%, even with HIT about equal to the target's SPD. The guide needs to explain what sets the number and how to raise it.
- Already known (don't repeat unless a source contradicts it): the game's skill table has no accuracy field, so the rule is in the game code; Land Decimator has its own ~50% chance per enemy; Christo's Evility gives adjacent allies 100% accuracy.

## Sources
| ID | URL | What it is |
|---|---|---|
| A | https://gamefaqs.gamespot.com/boards/835980-disgaea-5-alliance-of-vengeance/78517585?page=1 | GameFAQs board thread "Just started" (mentions skill accuracy rising with skill level) |
| B | https://gamefaqs.gamespot.com/boards/835980-disgaea-5-alliance-of-vengeance/73032944 | GameFAQs board thread "Was magic damage nerfed for 5?" |

## Questions
1. What does each source say decides the hit chance of a **skill or spell** in Disgaea 5 (HIT, target SPD, skill level, facing, height, anything else)?
2. Is there a **cap or base value** for spell hit chance (for example 50%), and does it differ between spells and normal attacks or weapon skills?
3. Does raising a **skill's level** (at the Skill Shop) raise its hit chance? By how much per level?
4. From Japanese sources: is there a published **hit-rate formula** for Disgaea 5 (命中率の計算式)? Give it exactly as written, with what each term means.
5. What raises spell hit chance in practice (Evilities, Innocents, items, buffs, Christo, attacking from the side or back)?

## Response format
```markdown
---
request: R22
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
