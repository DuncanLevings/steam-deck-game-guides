# Data audit

Last run 2026-12-31, after the final edits, with `source-notes/tools/audit.cjs`.

| Check | Result |
|---|---|
| Positions | positions 496 unmatched 31. Each unmatched pair was read: a coordinate followed by a depth, a hand-chosen waypoint, or an area centre |
| Achievements and sites | 17 of 17 and 43 of 43 mapped |
| Recipes no phase names | 94 of 203: food, furniture and extras, or parts written under a shorter name. The blueprint sweep covers unlocking |
| Crafting stations | Checked against `CraftTree`. Seamoth MK2, Prawn Suit MK2 and Cyclops MK2 and MK3 are made at the Modification station |
| Independent review | Phases 00 to 38 all read against the data by separate reviewers. Phases 16 to 38 first, then 00 to 15 (24 findings). Worked through, except the open item below |
| Skip effects | 14 skippable steps; 11 warn the later steps that rely on them, 3 have nothing depending on them |
| Screen | All 257 steps, 22 topics and 5 lists opened at 1280 × 712 with the 28 px font. Nothing cut off or scrolling sideways. A planted oversized block was caught in every test frame |

Judgement, not data: parking spots, approach lines, creature settings, and what stays scannable after the cure.

Not settled: The Prototype registers databank entries for two living wyrms (Operational, Aggressive). Whether either can be scanned in play is unknown, so they are left out of the tick list.
