# Fact check: phases 11 to 24, handbook 06 to 08

Every step and handbook line was read against the game data, the talk and event scripts, `missables.md` and the two walkthroughs (S002, S003).

## Fixed

| Where | What was wrong | Evidence | Fix |
|---|---|---|---|
| 17-shrine-tower-lift | "If the gate stays open, go on." Patches then never reaches the shrine before Irithyll, so no armour for Siegward | Event 14005620; his talk below Rosaria's sets 73500262/263, which start the lock-in | Go back, talk to him there, ride again |
| 15-cathedral-2-patches | The talk was shown as skippable | Same flags | Says why it matters; what to do if he isn't there |
| 17-shrine-tower-forgive | No help if the armour isn't in his shop | Shop flag 70000403 needs the Settlement talk and the open front doors (63500201); S002 sends you to the well first | Fallback line |
| 15-cathedral-2-altar, -bridge | Called "graveyard doors"; a player couldn't tell they are the front doors, or that Siegward's move hangs on them | Flag 63500201 | Named, reason given |
| 16-deacons-anri | "At risk" was too weak | Anri appears in the Catacombs only after the Firelink talk (74000700) | Deadline and loss stated |
| 21-before-catacombs-others | "If they've gone, that is fine" was only true after the talk in 16 | Same | Condition added |
| 14-cathedral-1-lift | A certain Deep Gem was missing | Treasure lot 3500630; S002 | New line and done condition |
| 14-cathedral-1-shop | Told to buy a charm the player already has | 03-high-wall-1 gives two | Buy only if used up |
| 11-road-tome | Drop point described by a tree no source names | S002: right side, before the second bridge | Reworded |
| hb 07-magic, rule 1 | Said Orbeck leaves at four bosses as a fact | Talk and event scripts: complains after three, leaves after six; S002 says four | Both given; advice stays before the fourth |
| hb 06-infusions, resins | Gold Pine Resin's first seller missing | Shop row 110106: Dreamchaser's Ashes, stock 3 | Added |
| hb 08-status, dark | Gael missing from the bosses that resist dark | Boss data | Added |
| 12-woods-orbeck, 15-cathedral-2-rafters, 18-farron-1-estus, 19-farron-2-gate | Wording too close to S002 | S002 | Rewritten, same facts |

## Confirmed by the talk scripts

- Anri and Horace: Halfway Fortress (two Anri talks), Firelink after the Deacons, side hall left of the giant staircase, ledge by the hanging bridge. The second Catacombs talk opens only after the first. All places in the steps match.
- Yoel dies on the first visit to the Catacombs. Yuria needs five sigils and none cured.
- Siegward, Greirat's second errand, Hawkwood, Eygon and Sirris: conditions in the steps match.
- The Hawk Ring list of 19 pickups matches the script.
- Great Swamp Ring: the crab by the tome's tree, nearer the keep.

## Open

- Yoel's fifth draw at 15 hollowing: wiki and S002 agree, the script shows only 0, 2, 6 and 12. The verify flag stays on 10-shrine-1-yoel.
- Orbeck: four bosses (S002) or six (scripts). The route is safe under both.
- 17-shrine-tower-crow: that the crow's gift is lost on travelling was not found in the data. The advice is harmless.
- Directions inside areas rest on the two walkthroughs; the data only confirms item positions.
