# Data audit

Last run 2027-01-01, after the final edits.

| Check | Result |
|---|---|
| Quoted recipes | `check-quotes.cjs`: 385 match. The rest are wording (each cast, mould left out, totals over several qualities) and were read by eye |
| Achievements | 50 of 53 mapped; 3 excluded with a reason |
| Databases | `make-db.cjs`: 108 creatures, 424 recipes, 103 foods, from the decoded tables. 5 promotional items have no region and are left out. Base game only |
| To-confirm items | 4 open, all needing the game on the Deck. No untried avenue |
| Screen | Phases 94 to 111 and the changed steps in 54 and 73, 4 handbook topics and the databases at 1280 × 800: no overflow, no raw markup. Earlier phases were checked as they were written |

Not checked: nothing has been played. Databases do not hold items the mods add.

## Independent review, 2027-01-01

Five separate readers checked every phase and handbook topic against the decoded data. About 60 findings; the serious ones were confirmed again in the data or code before the text was changed.

- **Blockers fixed:** a required kill of the Shadow, which nothing can hurt; the towers in 36, whose iron poles need a forge; beds planned in the open, which can't be claimed.
- **Budgets fixed:** bronze for quality 3, modded stations, iron and bark before the Mountain, black metal, iron and copper in the Mistlands, essences and Bloodgold for upgrades.
- **Left as is:** food headings in handbook 04 name late regions; boss and gear names there are hidden.
