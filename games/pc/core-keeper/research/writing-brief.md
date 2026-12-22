# Writing brief: Core Keeper guide, Stage 4

Repo: C:\Users\Duncan Levings\Documents\Steam Deck Game Guides. Pack: games/pc/core-keeper/ ("the pack"). Route and research are owner-approved. You turn stubs into finished text.

## Read first
1. AGENTS.md hard rules; docs/agents/writing-style.md; docs/agents/content-schema.md (phase, step, help ladder, variant, area parts).
2. The style to match: pack phases/00-setup.md, 01-first-copper.md, 02-glurch.md, handbook/01-basics.md, research/phase-notes/00-02.md.
3. Your own stubs (each has a comment listing planned steps or headings).
4. Only the research you need, in pack research/: stages.md (read "Settled after the first pass" and "Corrections": later sections win), codex-walkthrough.md (section 7 on for lists, places, cards, shrines), systems.md with systems-crosscheck.md (crosscheck wins), achievement-methods.md, rates.md, endgame.md, missables.md, data.md, skeleton-coverage.md, gap-research.md; per mod: prehistoric-pack.md, apostles.md, pet-tree.md, minibalance.md, smartloot.md, mods.md. Exact recipes and sources: research/source-notes/data/items.json (array; name, stations, recipe, from) - query it with node, never print it whole. Percentages there are a share of rolls, not a chance per kill.

## Rules that are easy to break
- Use the planned step ids, kinds, priorities, est, coverage ids and when-conditions exactly as in the stub comment. Remove the comment when done. If a planned step is wrong, fix the content, keep the id, and say so in your report.
- Attributes: achievement="<coverage id>", collects="id,id" (ids without spaces), learn="hb:<topic>" or "hb:<topic>#<section>" with section slugs of headings that exist in the handbook stubs. est like 15m. Optional grinds: title starts "Optional:", plus grants= ; every kind=grind has est, grants and "Done when:". ifSkipped wherever affects is used. at= on every step inside an ::area.
- Steps with nested ::: blocks need the ::::step fence. Boss steps: visible prep that never says what the boss does, then :::threats, then :::plan, then Done when. Hard numbers: boss health is x1.5 and enemy damage x2 against the vanilla values in research; the book's damage numbers are Standard. Mod bosses follow prehistoric-pack.md's Hard rules. Give the fallback: collect the tombstone, eat, summon again.
- NEVER name a mod outside content gated by when="mod:<id>" (:::variant, a mod-only step, phase or topic). Never name a build or a build style as if the reader has it (no "as a summoner"); shared text says "your main weapon". Items that only exist through a mod are mod content too.
- One mod rebalances gear (id minibalance), another changes drop sources (smartloot), another adds drops (apostles-of-ambition). Do not state gear stats in shared text: link the database entry, which switches by itself. If a drop source or rate in a step differs with a mod, put the change in a :::variant.
- Never mention save states, restoring backups to undo things, exploits, or the spot 14 tiles from slime bosses. No console or chat commands.
- Wrap boss names, late unlocks and mod boss names in :spoiler[...] in step titles and in text before the player knows them.
- Database links: [Name](db:<db>/<id>) with db in bosses, gear, items, food, fish, pets. Ids are in pack data/*.json; check the id exists.
- Controller button names are unknown: describe the action ("hold the block button"), don't name buttons.
- Plain English, short sentences, imperative. No em dashes. Phase intro 1 to 3 sentences, 80 words at most, no list. Areas get plain unique titles and ends=.
- Never invent. If a fact isn't in the research or the data, search the local files first (no web). If it stays unknown, leave it out, or if the player needs it, use verify="... To be confirmed while playing". Never use verify for time or strength.
- Write original wording. Never copy text from the books in source-notes.

## Files
- Edit only the files assigned to you, plus one new notes file research/phase-notes/<range>.md (evidence used, decisions, gaps; short, like 00-02.md). List your verify items in it under "To confirm" as step id: question, tried.
- Do NOT edit game.json, coverage.json, data/, to-confirm.md, state.md, or anyone else's files. Other writers work in the same folder at the same time. No git commands that change anything.
- Put scratch scripts in your temp folder, not the repo.
- Check with: npx tsx scripts/validate-content.ts 2>&1 | grep -A200 "pc/core-keeper" | grep -E "✖|error|<your file names>" . It takes about 16 seconds; run it a few times, not after every file. Errors in other people's files or packs are not yours.

## Report back (short)
What you wrote, anything in the plan you had to change, facts you found contradictory, verify items. No recap of the content.
