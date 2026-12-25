# Difficulty and playthroughs

| ID | Finding | Evidence | Status |
|---|---|---|---|
| DIF-01 | The US disc offers Easy, Normal and Hard. Hard is the Japanese Maniac | Menu text on the disc; S006 | settled |
| DIF-02 | Hard opens only after Normal is cleared | Disc text; S005 and S006 agree | settled |
| DIF-03 | Hard: enemies about 2 levels higher, less EXP, half the Bonus EXP earned at double the cost, no enemy range display, no weapon triangle, no map affinity effect. Enemy numbers and objectives are the same as Normal | Disc text, S005, S006; levels in `data.md` DAT-08 | settled, except that the exact level rule is not located in code |
| DIF-04 | Battle Saves (reloadable saves in the middle of a map) exist on Easy and Normal. Hard has only a suspend save, deleted when loaded | Disc text; S006 | settled |
| DIF-05 | No optional Hardcore mode exists | Disc menu text | settled |
| DIF-06 | Some content needs a second run **started from clear data** | Scripts test the run counter in 3-Endgame's Pelleas choice and in the final chapter's maps | settled: the test is "run 2 or later", which agrees with S006 |
| DIF-07 | Second-run content: sparing Pelleas (joins 4-2), Lehran (final map), Ike's memory scene (needs the Black Knight deployed in 1-Endgame and a fight with Ike in 3-7 that both survive), some epilogues and one song | Scripts for the choices and scenes; S006 for the epilogues and song | settled from these; full list due at the gate |
| DIF-08 | The full sound room needs 3 clears. Some class profiles need repeat runs. There are no Trial Maps | S006 | single source |
| DIF-09 | No achievement needs a third run. Most chapter-clear achievements ask for Normal, 12 ask for Hard, and two (sparing Pelleas, recruiting Lehran) need a second run. So the Normal run carries most of the list and the Hard run the rest | S011, full list read | settled from the list |
| DIF-10 | Length: about 40 to 50 hours a run | S005 | estimate |
