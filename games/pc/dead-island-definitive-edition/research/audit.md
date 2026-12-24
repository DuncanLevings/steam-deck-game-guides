# Audit (2026-12-24)

- Coverage: 374 of 375 items mapped to a step. Excluded: the Slash blueprint, which nothing in the game gives. Mods don't change the checklist.
- Data: blueprints (69), skills (156) and weapons (102) are generated from the decoded tables by the private `db.py`, rerun after the last edit.
- Checks: `cov.py` clean for all 49 phases; `npm run validate` gives 0 errors and no warnings for this pack.
- Independent fact-check, three reviewers: phases 00-16, 17-29, and 09 with 30-48, against the decoded files and the walkthrough notes. 19 findings, all corrected. The larger ones:
  - The arena visit came after the drive to the city, where no travel map is open yet. On the Road now follows the arena for all four characters.
  - Arena C: the next Butcher after wave 14 comes in wave 21, and Rams come in every wave from 17. Arena A repeats wave 16 for ever, with one Butcher.
  - Logan's skill order had a locked skill. Sam B's now has room for Bone breaker and Picklock.
  - No workbench at the hotel pools. Molotov blueprint placed by its computer.
  - Jungle fast travel points open by quests. Town Square is inside City Hall.
  - New Game Plus: the way from the laboratory to the prison, and Banoi Butcher before The Green Mile.
- Resting on one source: the Banoi Butcher deadline, the end of Remains of the Damned, the level 13 report for Arena A.
- Read from files, not played: the quest XP bonus, arena start levels, orange drops, Carlos and Maria's encounter, unlock points for jungle fast travel.
- App, largest font (28px), 1280 x 712: every step, handbook topic and database list opened, without mods and with all three. 272 steps opened without mods (before the last three were added) and 279 with them. No sideways scrolling or raw markup.
- Open, for play: the items in to-confirm.md. None blocks the route.
