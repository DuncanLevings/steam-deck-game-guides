# Audit

2026-12-31. Seven checkers compared all 101 phases, the 16 handbook topics and the databases with the game's decoded files and two captured walkthroughs (phase-notes/factcheck-*). Four readers then followed every phase in play order, tracking keys, bonfires, souls, upgrades, sigils, tongues, coals, books and who is alive (phase-notes/playread-*). A reader who wrote none of it reread the rewritten parts with their neighbours (phase-notes/late-reread.md). Four checkers went through the 14 builds, which others had written (phase-notes/build-check-*). A last pass retried the open questions (to-confirm.md).

## Main corrections
- **Quest lockouts:** Patches and Siegward's armour, Anri's talk at the shrine, Leonhard's key, the Ringed City invaders' deadline, Irina's ten light miracles (a Cleric must buy the two known ones too), Orbeck's two starter sorceries.
- **Curse and the dark ending:** settled from the scripts. A Purging Stone clears hollowing and curse but never the Dark Sigils; only the Fire Keeper's cure ends that path. The stone is only unwise before Yoel's fifth gift.
- **Dead ends:** Eygon's body in the locked cell (48), the third summoner's bonfire (56, 84), the altar roof and Rosaria's rafters in playthroughs 2 and 3, bonfires never lit in playthroughs 2 and 3.
- **Patches' bridge scene** needs the Cathedral doors open and one Siegward talk in the same playthrough (72, 74, 92, 93).
- **Hand-ins:** every Estus and bone shard now goes in at the next shrine visit.
- **Expected levels** in the expansions match the souls the route gives.
- **Farms:** shackles take about 110 minutes for the first nine and about four hours for the next twenty without the drop mod. The steps say so.
- **Builds:** equipment load now counts rings; the black greatsword's skill adds fire, not dark; Lightning Spear comes in Farron Keep, not the Settlement; the Moonlight sorcerer's soul swap has its own spell counts.

## Decided
- The Deep Battle Axe (a mimic that kills new characters) and the Small Leather Shield (also a later drop) are on no checklist.

## Not independently checked
- Nothing has been played or run on the Deck. Builds, times and damage figures are calculated.
- The late reread opened small fixes only where the notes name a step.
- The way round Patches' bridge without him is pieced together from map data and one walkthrough.
- Shared-step edits after the build checks (02, 10, 17, 21, 50, 67, 73, handbook 03) were made by the lead.

## Checks run on 2026-12-31
- Pack check: 0 errors, 0 warnings, 0 unmapped. All 39 order rules hold. 537 of 537 checklist items lead to exactly one step. Coverage: 43 achievements.
- lint.mjs: one harmless finding, 00-setup (45 minutes of required steps against an est of 75, because the default mods add 30).
- 101 phases, 777 steps with the builds, none over 90 minutes: about 81, 26 and 13 hours.
- Type check passes. Whole library: errors only in Subnautica, which another session was writing.
- App: 1280x712 at the largest font with all 14 builds and all mods on: all 777 steps, 16 topics, 280 database entries and the overview pages. 1280x800 at the default font with two builds and the three default mods. No sideways scrolling, cut text, raw markup or page errors from this guide.
- `defaultOn`: three mods ticked on first opening, one unticked, and the choice was remembered.
- Three build lines (crimson-dancer, greatshield-guardian, katana-frost-scythe) were edited after the large-font run.
- A second default-size run was cut short by another session's unfinished change to the app's code; the first one had already opened every phase.

## Added on 2027-01-01: the build `silent-blade`
- Owner's request: a build that only sneaks and stabs from behind. Evidence: stealth.md. Written by the lead, checked by someone else (phase-notes/build-check-silent-blade.md).
- The check corrected the arrow seller, the advice for the Dancer and Midir, and several stab counts.
- No shared step, database or existing ID changed. Four steps belong to the build.
- Not known: enemy defence, so the number of stabs is an estimate.
- Checks run: validator 0 errors and 0 warnings (781 steps, 101 phases), lint without new findings. App at 1280x712, largest font: every step with this build and the build page, no sideways scrolling, cut text or raw markup.
