# Consistency pass (Stage 4, after the six writing batches)

Rule applied: each `tc-NN` maps to its get step plus one salvage step, the earliest one where the player holds the chart and passes the square with the Grappling Hook. Later salvage instructions for the same chart are kept as catch-ups ("only if you left it in <step link>") and don't carry the coverage id. Coverage-map files a–f were re-synced to the `collects=` attributes; no other mapping differences existed.

## Treasure Chart salvage

- **TC 3:** salvage moved to `08-eastern-sea-and-double-magic-chart-column-e` (the player passes E3 holding the chart, with a 500-wallet check). `17-bow-sweep-eastern-fairy` is now a catch-up (tc-03 removed); 28 north-east lists it as catch-up.
- **TC 4 / PoH 31:** kept in `17-bow-sweep-tc4-salvage`. `24-…-southern-fairy` became a catch-up step (collects removed, retitled "Catch up: …"), and the 24 prep list now says so. 17's Rock Spire return links to the salvage step.
- **TC 24:** kept in `10-windfall-second-visit-northern-fairy-salvage`; `12-outset-and-jabun-northern-fairy` is a catch-up for a full wallet (tc-24 removed).
- **TC 6, 14:** kept in phase 16; 28 centre lists them as catch-ups.
- **Phase 28 sweeps:** now raise only charts with no earlier salvage step: 43, 12 (south-west); 35, 28, 8 (west); 18, 42, 25, 29 (north-west); 27, 36, 34 (north-east); 44, 1 (centre); 40, 16, 17 (south); 46. Charts 9, 23, 11, 24, 7, 22, 10, 39, 30, 3, 37, 14, 6, 15 are catch-up lines with links to their earlier salvage steps. Some of the 28 primaries (8, 28, 29, 17, 34, 16, 40, 36, 18, 42, 1) come from before phase 22 but have no other salvage step, so 28 keeps them.
- Checked order: every salvage step comes after its get step and after the Grappling Hook (phase 05). TC 13 is raised only in 26 (24 only points to it). 17 doesn't repeat the Rock Spire warships or cave (both in 14).

## Other seams

- **square-e4:** coverage step is now 16 (`16-hyrule-and-cyclos-tower-salvage`, after the tower rises). 08 column E says E4 may have no Fishman yet and phase 16 feeds it.
- **poh-14:** only `10-windfall-second-visit-linda` maps it. `03-windfall-island-linda-and-anton` lost the id and gained `ifSkipped` plus `affects` on the phase 10 step.
- **Kogoli:** `22-earth-temple-kogoli-check` links back to `04-dragon-roost-island-kogoli-photo`.
- **sub-six-eye:** added to `11-greatfish-and-bombs-six-eye-submarine` and coverage-map-b.
- **chart-incredible:** new step `21-windfall-after-the-fortress-incredible-chart` (any postbox, 201 Rupees postage due, game text message2 #03320 and #03510, RT-003), mapped in coverage-map-d. Marked `verify` for the arrival trigger and postbox (C-28), listed in the 21 phase note. Handbook 07's special-chart table and handbook 13's mail list were updated to match (what it marks, postage).
- No broken `step:` links, `requires` or `affects` targets remain.

## Names, prices and totals

- "Doc Bandam" and "Fill-up Coupon" were already consistent. Elixir Soup (two servings), Legendary Pictographs (150 each), Mrs. Marie (20 for the deed, 40 in total for TC 45) all agree.
- Handbook 10: sunken treasure total is now "about 5,100" (24 Silver + 3 Orange). Handbook 11: trading chain total of 560 Rupees added to match phase 29.

## Not changed

- TC 1 could also be raised in 08's column E sweep (E5). It isn't in the duplicate list, so it stays in 28 centre. That's a possible later improvement.

`npm run validate`: 0 errors for this pack.
