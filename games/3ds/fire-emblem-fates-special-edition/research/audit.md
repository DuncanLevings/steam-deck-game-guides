# Audit

2026-12-25. Independent read-only reviewers compared every phase with the decoded game, mod and extra-map data. A second set then read each campaign in play order with a ledger of units, items, money and couples. A third pass covered the handbook and samples of the databases. The applied corrections are in `source-notes/edits/*.json` (private), each with its evidence.

## Main corrections

- **First pass (180 corrections):** Countermagic returns magic from any distance; weak units placed where enemies shoot through walls; two children who could not be reached in time (Paralogues 17 and 21); a setup check that failed on a correct install; the danger zone of the last Birthright boss; the turn 1 lure and the limits of the Rescue plan in the last Conquest battle; the stealth map (Revelation 24) raising the alarm.
- **Second pass, play order:** capture steps that relied on units who weren't there; castle buildings needed for late recruits; kept items never handed out; seals bought twice; spare maps for the couples with the tightest deadlines.
- **Databases:** weapon ranks on joining by campaign, two mod recruits missing from Birthright, places in Birthright and Conquest Chapter 12.

## Not independently checked

- Nothing has been played. Most battle plans for Birthright and Revelation, the fixed-team extra maps and the level targets come from map data, not from play reports.
- Speed, layout, back buttons, the mod and the extra maps on a Steam Deck.

## Third pass and open questions

- **Handbook and database samples (19 corrections plus 5 database lines):** Counter answers magic from the next tile; the mod's reward books keep their level requirement; saving after Revelation 16 and 27 with the mod; unmarked spoilers.
- **Program code:** eight open questions answered (`to-confirm.md`, Resolved). Largest effects: the guards at the locks of Revelation 25 wake as a group, one persuasion per battle won, no campaign save after the credits, the guards of the last mod battle in Conquest count once, not three times.

## Checks run

- Pack check: 0 errors, 0 warnings. Databases regenerated after the last generator edit. 848 of 848 checklist items have a step.
- App (private copy, build of this pack only): every step of all three campaigns and every handbook topic opened at 1280x800 and 1280x712, largest font, original and mod. No sideways scrolling, no cut text, no page errors.
