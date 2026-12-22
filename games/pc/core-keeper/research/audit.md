# Data audit — Core Keeper

2026-12-22. Game 1.3.1.3. `source-notes/tools/databases.cjs` generates the databases, `builds.cjs` the build files, and `audit.cjs` checks recipes quoted in the text. Re-run all three after any edit (in that order).

| Database | Entries |
|---|---|
| bosses | 24 |
| gear | 578 |
| items | 215 |
| food | 77 |
| fish | 44 |
| pets | 19 |

| Check | Result |
|---|---|
| Recipe amounts quoted in phases and handbook | 263 checked by the final run, all match (the script reports one false difference, "Cookies & Milk") |
| Checklist items mapped to a step | 166 of 166 |
| Permanent health table | ten items, 590 |
| Boss order in text before each fight | no names outside spoiler tags, except the Colonel when she moves in |

Not covered by the script: drop shares, prices, enemy damage and skill figures. The writers took those from the research files listed in `phase-notes/`.
