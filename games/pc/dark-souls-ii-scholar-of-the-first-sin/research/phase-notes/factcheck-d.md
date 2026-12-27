# Fact check, block d: phases 53 to 85, handbook 13 to 15

Evidence keys: DATA = decoded tables (spawns, lots, bosses, shops). OQ = `open-questions.md`. W1, W2 = walkthroughs. "Phase n" = the first-run text of the same place, itself checked against W1/W2.

| Step | What was wrong | Evidence | Fix |
|---|---|---|---|
| 53-bell-watch-1-hunt, 54-bell-watch-2-hunt, intro of 54 | Said the kill count carries into the next playthrough | OQ 12: unknown | Finish the rank within one playthrough |
| 55-dragon-and-king-dragon-memory | Sent the player back through the chapel; Freja's hall lies the other way | W2 line 1258, phase 27 | Archway, walkway, hall of spiders, web |
| 56-licia-fight | Open question | OQ 2 | Verify dropped, orb is kept |
| 57-smithing-straid | Open question | OQ 3 | Verify dropped, 30,000 souls in total |
| 59-before-ng-fume | Open question | OQ 4 | Verify dropped, broken statues stay broken |
| 59-before-ng-branches | Listed the Rise of the Dead figure, already freed in 34 | W1 has only one there | "if you never freed it" |
| 60-r2-start-champions | Open question | OQ 5 | Verify dropped, yes, yes, no, with the join-and-leave fallback |
| 60, 61 | Wrong name for the Pursuer's soul | DATA item 64000000 | Soul of the Pursuer |
| 61-r2-wharf-sentry | Ship's wheel | W2, phase 10 | Compass |
| 61-r2-wharf-straid, 62-r2-sinner-descent | Red exploding hollow and jailers placed in the wrong area | DATA spawns at intensity 2 | One jailer and three dogs above; exploding hollow below |
| 61-r2-wharf-branch | Chest placed on the outer ledge | W1, phase 10 | Through the window, down, door on that floor |
| 61-r2-wharf-key | Verify | OQ 6 | Softened, lever hint, detour kept |
| 63-r2-copse-way | Left out the bridge lever and the locked hut's key; wrong new enemies | W1, phase 14, DATA | Lever, key and invader added; one extra phantom |
| 63-r2-copse-cave | "More necromancers than last time" | DATA: none added | Removed |
| 64-r2-peak-valley | Branch placed in the second poison area past The Mines | W1, phases 17 and 75 | Hole behind the first giant |
| 64-r2-peak-covetous | Told the player to run the wrong way from the roll | Phases 18 and 75 | Along his length |
| 65-r2-keep-smelter | Ladder round his hall, step optional | OQ 7 | Fight him, step required, verify and ifSkipped removed |
| 66-r2-woods-ornifex | Branch in a metal chest | DATA, W1 | Corpse |
| 66-r2-woods-descent | "One or two" phantoms; levers missing | W2 names one; phase 27 | One phantom, both levers |
| 67-r2-gutter-pit | Told the player to leave the rats' boss alone, but the way down is behind it; Gilligan's talk isn't needed | W1, W2, W2b (he moves after Mytha) | Beat it (2,679 health) or buy the 12,000 ladder |
| 67-r2-gutter-climb | Bridges and caves after Central Gutter; "light every stand" calls an invader | Phase 29, W1 | Order corrected, caution added |
| 68-r2-castle-key | Lift has no power until the stone giant wakes; new red phantom missing | W1, phase 32, DATA spawn 853500 | Both added |
| 68-r2-castle-mirror, 71-r2-giant-lord-boss | Signs that need skipped talks | missables.md | Reworded |
| 69-r2-crypt-amana | Crumbled Ruins placed past the fog; healer called new | Phase 34, DATA | Order corrected |
| 71-r2-tower-depths-fume | 14,140 health | Ascetic burned in 59 gives intensity 3: 15,655 | Corrected |
| 71-r2-tower-depths, 72 | Two parts numbered 13 | game.json order | 14 and 15 |
| 72-r2-throne-again | Open question | OQ 8 | Verify dropped, all return |
| 73-r3-coast-dragonrider | Circle side contradicted "away from the weapon" | Phase 60 | Shield side |
| 74-r3-sinner-water | Bastille Key placed in the dog yard | W1, phase 11 | Broken end of the bridge |
| 75-r3-keep-1-open | Lever and hut key missing | W1, phase 14 | Added |
| 76-r3-keep-2-cross | Ladder round the demon stated as fact; one lever instead of two | OQ 7, phase 19 | Fight with 10,030 health, both levers |
| 82-r3-king-road-riders | Said the Ascetic raised the two riders and more | OQ 11, DATA boss bonfires | Only the lower castle; health 7,047 / 2,823 and 10,988 |
| 83-champion-rings-farm | Open question; suggested an Ascetic | OQ 9 | Unlimited as a Champion |
| 84-rat-tails-offer | 10 and 20 tails give upgrade stones | DATA covenant lots | Smooth stones |
| handbook 15 | Phase counts per run | game.json | 63; 13 + 2; 9 + 5 |

Time estimates raised where steps gained work: 67 (82m), 68 (84m), 75 (90m), 76 (76m).

## Not settled

- 61-r2-wharf-key: which side the second lever stands on. Verify kept.
- 66-r2-woods-pharros: the red cleric and the phantom by the archway come from W2 only. The spawn table shows one extra enemy whose type we couldn't name near Chapel Threshold.
- 67-r2-gutter-climb: two or three red exploding hollows: W2 says two, DATA has three rows.
- Outside the block: 19-iron-keep-1-magerold calls Magerold "she"; W1 and W2 both say "he". 12-souls (The bell watch) says to carry on in the second playthrough; a half-finished count may not carry over. 

## Follow-up

- 76-r3-keep-2-shop: Magerold is a man, "she/her" corrected (W1, W2). No other case in the block; 85 already said "he".
- Mimics from intensity 2 (see factcheck-b.md): no step in the block opens the three chests. A short warning about the Thunder Quartz Ring+1 chest was added where the text mentions the way to Belfry Sol: 54-bell-watch-2-hunt, 65-r2-keep-central, 76-r3-keep-2-idol. The Majula mansion and Eleum Loyce aren't visited in runs 2 and 3.
