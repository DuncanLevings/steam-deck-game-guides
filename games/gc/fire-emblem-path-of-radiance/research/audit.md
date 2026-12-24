# Audit

2026-12-24. Three independent read-only reviews compared the written guide with the decoded disc data, the scripts and the captured sources: handbook and Setup; Chapters 1 to 16; Chapter 17 to the end. Every finding was fixed, or worded to cover both cases.

## Main corrections

- **Supports:** the recommended pairs exceeded the five-level cap.
- **Ch 10:** opening Cell 2 as first written would have set off guard A. Volke and Ike are now set down a turn earlier; the same goes for Cell 1 on the last turn. That a unit set down can't act the same turn is inferred from S006 (LP), not stated by a source.
- **Ch 5:** Dakova advances from turn 4 (script C06 fn14), not turn 5 (wiki).
- **Ch 12:** only Jill can start the talk with Ike (script C13).
- **Ch 19:** Naesala gets a Laguz Band on Difficult (script C20 fn71 and wiki), so he never changes back.
- **Thunder magic:** strong against dragons only. Wyvern riders have the flier trait and no dragon trait (job table). The item database label was wrong too.
- **Stealing:** tomes in an enemy's hands can't be stolen; those thefts were removed.
- **Ch 23 to 27:** there is one Full Guard (Ch 16 chest); each chapter names one wearer.
- **Duel:** Aether needs an attack from the next tile; two tiles avoids Luna.
- **Final:** Silence needs staff rank B (Elincia). The paladins come on turn 10. Tibarn needs about four turns.
- **Slots:** slot 3 is used for Ch 24, 27 and the final copies in that order, with a warning where it is overwritten. The third clear goes to slot 2, so all finished files survive.
- **Databases:** Paladin and Sage variants had wrong labels.

## Checks run

- `npm run validate`: 0 errors, no warnings for this pack.
- Coverage: every achievement and collectible in scope has a step (`coverage.json`, filled by script).
- App at 1280 x 712: all 65 phases, 17 topics and the databases, at the default and the largest text size, without sideways scrolling.

## Not independently checked

- (Closed in the second pass) The replay summaries for the Prologue to Chapter 16.
- The Dakova kill, the Ch 10 last-turn opening and the Ch 19 Naesala fight are planned from data. No source shows them done exactly this way.

## Second pass, 2026-12-24

The open list was worked through first (see `to-confirm.md`): Bonus EXP was read from the bytecode, and the save rules, carrying rule, Rhys's stats and Trial Map rules were settled. Then two fresh reviewers read the whole corrected guide, including the replay summaries that had not been checked. All 22 findings were fixed:

- Team lists now name everyone the plan needs (Ch 17, 21, Final, Lonely Isle, where Ike is locked in).
- Branch maps warn about the save prompt afterwards. Slot 2 now has a real rule: save there too at the base of every even chapter, and before Ch 17.
- Replays: hire Volke, keep Lethe alive, clear the east side before Mackoya, beat Muarim last.
- Ch 5 door duty from turn 4; Ch 16 northeast room door; unit cards of the Ch 10 prisoners and Jill.
- Late unit names in handbook 04, 05, 12 and 16 are hidden.

No reviewer found a missable without a step, or a way to lose a needed save by following the steps.
