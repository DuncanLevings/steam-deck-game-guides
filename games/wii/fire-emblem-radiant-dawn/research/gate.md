# Research gate: Fire Emblem: Radiant Dawn

**Status: approved by the owner, 2026-12-24.** Stage 3 (route skeleton) may start.

## Checklist

- [x] **Sources.** `source-manifest.md` lists every source, its capture and what was read. Three walkthroughs were read for all chapters: the Fire Emblem Wiki, a full Let's Play and a guide that compares Normal and Hard.
- [x] **Game data.** `data.md`: US disc RFEE01, Rev 1. Characters, classes, items, skills, supports, shops, chapters, placements and every event script are decoded. Growths and bases match a second source 73 of 73.
- [x] **Every map.** `stages.md` and seven chapter files, 1-Prologue to the last tower map, from the disc plus at least one walkthrough. Each was compared with the scripts for goals, items, talks and Bonus EXP.
- [x] **Every system.** `systems.md`, 25 entries.
- [x] **Every recruit.** `recruits.md`, 73 characters. No branching or hidden classes exist.
- [x] **Every coverage item.** 83 achievements, 73 recruits, 13 SS weapons and staves, 3 hidden scenes and 2 clears are in `coverage.json`. Their methods are in the chapter files. Steps are linked in Stage 3.
- [x] **Every missable.** `missables.md`, 44 entries with deadlines.
- [x] **Builds.** Not a build-driven game. Both runs follow the same story, so Stage 3 plans one route with run-specific parts.
- [x] **Grinds.** None can be repeated. `rates.md` holds labelled time budgets: 45 hours for Normal, 60 for Hard.
- [x] **Post-game.** None. `endgame.md` covers the strongest tower team.
- [x] **Mods.** None (`mods.md`).
- [x] **Exploits.** No method used is a bug.
- [x] **Device.** `device-compat.md`. Dolphin rates the game playable. Nothing has been tried on the owner's Deck, and no report of the transfer on a Deck was found. Setup checks both.
- [x] **Relay requests.** Both answered.
- [x] **Source registry.** Updated.

## Gaps to accept

1. **No turn-by-turn Hard playthrough was found.** Turn plans for Hard come from the disc's enemy data, a Hard comparison guide and a non-Hard playthrough. Steps will carry a fallback.
2. **The transfer is unproven on a Deck.** If it fails, Soren's last base conversation and some extra lines are lost. Everything else stays possible.
3. **Thirteen small questions** in `to-confirm.md`. The route avoids or checks each one.

## What the research fixes for the route

- **Normal run:** most chapter achievements, plus those that need Normal, such as defeating Ike in 3-13.
- **Hard run:** Pelleas, Lehran, the hidden scenes and 12 Hard achievements. Four fights or choices must all happen in this one run: Black Knight deployed in 1-Endgame, two fights in 3-7, Pelleas spared, and Soren against Pelleas in 3-Endgame.
- **Branch saves:** 3-13 on Normal, once holding the line and once defeating Ike.
- **Both runs:** nobody dies, and gear is moved before each army changes sides.

## Out of scope by the owner's decision

Rewards that need a third clear, Easy mode, Reverse Recruitment. Paired endings are listed in `stages-5.md` but aren't tracked as checklist items.
