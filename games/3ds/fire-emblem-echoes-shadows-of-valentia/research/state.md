# Research state

Updated 2026-12-26. **Research gate passed, all eight recommendations approved** (`gate.md`). Stage 3 approved (`route-plan.md`). **Written, reviewed and checked; not play-tested, not committed.**

- Scope: Hard/Classic, original game plus Echoes Lunatic Mode Hack 1.5.1 as a mod switch, paid DLC in, Mila's Turnwheel used once only, for its accolade.
- Read first: `gate.md`, `stages.md` (index), `coverage-list.md`, `missables.md`, `rates.md`, `mods.md`.
- Private evidence in `source-notes/`: reader `tools/fe15.cjs`, battle scripts `decoded/scripts/` (made with `tools/cmb14.cjs`), event digests `digest/`.
- **Next:** owner tests the three setup questions in `to-confirm.md` and corrects while playing. See `audit.md` for what was not checked.
- Known digest errors: `events-alm.md` on the first Ram Wine and on Celica walking to Zofia Castle in Act 3. The stage files are right.
- Nothing is committed.

[Source manifest](source-manifest.md) · [Shared survey](../../../../docs/research/fire-emblem-guide-slate.md)

## Stage 4 progress (2026-12-26)

- Writers follow `source-notes/writer-brief.md` and `teams.md`; step ids come from `step-ids.json`; database ids from `source-notes/db-conventions.md`.
- First group, running: databases; handbook 02, 04-10; handbook 01, 03, 11-17 and setup; phases 001-009; 010-016 and 021; 017-020, 028-033; 022-027, 034, 035.
- Second group, to start: Act 4 Celica (036-038, 046-051); Act 4 Alm (039-045, 052-056); Act 5 (057-062); Act 6 (063-072); Act 6 (073-084).
- Then: `coverage.json` from `step-ids.json` (with the mod, the Dracoshield belongs to The Unbreakable Shield, and the Cogs are left out), two reviews, open items, screen check.
- Phases 001-009 written. Act 4 writers started (036-038 with 046-051; 039-045 with 052-056). Still to start: 057-062, 063-072, 073-084.
- Zofia's Champion is awarded by the Zofia Gate script (phase 008), not at Zofia Castle. Corrected in `rates.md`, `skeleton-coverage.md`, `step-ids.json`. Don't rerun `skeleton15.cjs ids`: it would undo this.
- Phases 017-020 and 028-033 written; Sweet Treats remapped to 033. Act 5 writer started.
- Phases 010-016 and 021 written. Writers running for Act 5 (057-062) and Act 6 (063-072, 073-084). All phases are now assigned.
- `q-14-secret-menu` has no step in `step-ids.json` yet: map it to the finishing step the 064 writer adds. 011 only starts it.
- A code check is running into `code-answers.md` (Retreat keeps kills?, talk expiry, convoy, save slots, second ending). Steps in 010-013, 015, 016, 018, 019, 029, 030, 033 state that kills stay after Retreat: reword if the answer is no or not found.
- Phases 022-027, 034, 035 written. Mod postpones Lima Armlet, Royal Shield (hideout) and the Sylvan Shrine area 2 chest: 057 and 064 must remind. Review: check 034's turn thresholds (275/300) against 13-turn-count.
- Setup and handbook 01, 03, 11-17 written. The Unbreakable Shield moved to 064 (4th scale is in Archanea Seaway 4). 034 turn limits now 260/300 as in handbook 13.
- Databases generated (`source-notes/tools/db15-all.cjs`, `db15-check.cjs`): 0 errors, 0 warnings with all links.
- Fact reviews started for Acts 1 and 2; output in `source-notes/edits/r1-act1.json` and `r1-act2.json`, applied with `tools/apply-edits.cjs`. Next: r1-act3c (017-020, 028-033), r1-act3a (022-027, 034, 035), r1-act4c, r1-act4a, r1-act5, r1-act6a, r1-act6b, r1-handbook. Then the second read in play order, once per setup.
- Handbook complete (02, 04-10 too). Fact review of the handbook can start.
- Phases 036-038 and 046-051 written. Running reviews: r1-act1, r1-act2, r1-handbook, r1-act3c. Not yet started: r1-act3a (022-027, 034, 035), r1-act4c (036-038, 046-051), r1-act4a (039-045, 052-056), r1-act5 (057-062), r1-act6a (063-072), r1-act6b (073-084).
- `q-31-mythic-medicine`: 033 can only start it for most players; finishing chances are 046 (`046-parcels-deliver-the-syrup-and-the-last-lance`) and 064. Map it to the 064 step.
- Phases 057-062 written. Armistice is awarded by the Rigel Castle script (056), not at the ending; `step-ids.json` and 062 corrected. Final battle: Alm finishes alone with Falchion (`teams.md`).
- Phases 063-072 written; quest items remapped to the new 064 steps in step-ids.json. With the mod q-16, q-20 (hideout) and q-29, q-33 (graveyard) may finish in 064: map both chances.
- Phases 073-084 written. Only 039-045 and 052-056 still being written. Running reviews: r1-act1, act2, handbook, act3c, act3a, act5, act6a. To start: r1-act4c, r1-act6b (look at 082 mod plan: breath 64 against 52 HP), r1-act4a.
- Mod breath values missing from notes: Creation 64, Fire Dragon 59, Dagon 51.
- Code answers in: Retreat keeps kills on the world map (exceptions listed in review-brief.md); texts corrected (s4, s5 edits). r1-handbook applied (33). Reviews r1-act4c and r1-act6b started. 074, 080 have extra mod-only reminder steps.
- r1-act2 (20) and r1-handbook-2 (5) applied; forge costs with gold + silver and Retreat fields fixed in the databases; new mod-only step 016-zofia-harbor-train-saber-in-novis-cemetery. r1-act4a must check 042's idol battle: Retreat is switched off there.
- r1-act1 (48) applied. Waiting: r1-act3c, act3a, act5, act6a, act4c, act6b; writer of 039-045, 052-056.
- All phases written. Mod: Fear Mountain Shrine's idol and treasure room postponed (042), so Alm lacks Hexlock Shield, Blessed Shield, Blessed Bow, Speed Ring, Duma's Lance until late: reviewers of 4c, 5, 6a told; handbook 05, 11 and teams.md to adjust. r1-act4a started.
- r1-act3c applied (30; the temple's experience spring IS usable in Act 3, second basement near part: that edit was dropped).
- coverage.json: generated by `source-notes/tools/coverage15.cjs` (rerun after r1-act6a adds `064-leftover-quests-clear-fear-mountain-shrine`).
- Open, mod: can Celica's team hurt Grieth (Def 25/Res 26) and Blake (31/29)? Reviewer a807f79cb5c400436 asked for a levelling step (edits file r1-act3c-2).

## Paused at the usage limit, 2026-12-26: resume here

- All 85 phase files (271 steps) and the handbook are written. check.sh: 0 errors, 0 warnings. coverage.json generated: 32 accolades, 147 other items.
- Reviewers left running, may have been cut off. For each file in `source-notes/edits/`: if present, read, check, apply; if missing, continue or restart that reviewer.
  - r1-act3a (022-027, 034, 035): a29c01705d5b4ffe3
  - r1-act4c (036-038, 046-051): a57e6625575548525
  - r1-act4a (039-045, 052-056): adda216e2d78b19b8
  - r1-act5 (057-062): ad4aaa1f16d4ea514
  - r1-act6a (063-072, plus new step 064-leftover-quests-clear-fear-mountain-shrine): a93adc54e512a8da5
  - r1-act6b (073-084): ac997ec13e019c09d
  - r1-act3c-2 (mod: levels for Grieth and Blake, 030 party size): a807f79cb5c400436
- Already applied: r1-act1, r1-act2, r1-act3c, r1-handbook, r1-handbook-2, s1 to s7. Don't apply them twice.
- Small fixes to do: handbook 12 line 128, forging from an Iron Lance is original only (the mod has none on Celica's road); phase `est` differs from its steps in 016 (mod 115), 064 (101 / 122 against 80), 080 (95 / 100).
- Then: rerun coverage15.cjs, game.json status and writtenThrough, second read in play order (review-brief-2), open-item pass with to-confirm.md, sources.md and audit.md, one-pack build and screen check at both Deck sizes in both setups. No commit unless the owner asks.
- r1-act5 (50) applied. Mae and Delthea never learn Nosferatu: checked in core-rom (B list = Mage and Priestess, W list = Cleric and Saint). 058 is 180m, an exception to the 90m limit (one repeated run, stop after any).
- Private app copy for the screen check: scratchpad `deckapp`, port 5207, `build-one.ts` and `screens.mjs` adapted.
- r1-act6a (24) applied; its new step is in step-ids.json; coverage regenerated; party sizes of three extra maps fixed (8, 12, 12).
- r1-act3a (34) applied.
- r1-act4c (30) applied; DB: Duma Gate first seen 046.
- r1-act6b (14) applied. Still out: r1-act4a, r1-act3c-2.
- Second read (play order) started: original 00-038 (r2-orig-1, ledger-orig-1.md), original 057-084 (r2-orig-3). Still to start: original 039-056 (r2-orig-2, after r1-act4a), mod 00-035, mod 036-058, mod 059-084 (after r1-act3c-2).
- Screen check: all phases and topics at both sizes, both setups: 0 problems (before the second read; repeat at the end). Rebuild with scratchpad `rebuild.sh`.
- r1-act3c-2 (16) applied: new mod step 030-grieths-citadel-level-before-grieth (Tigerstance, Roundhouse, Tempest Lance, Ragnarok Omega). Generators updated.
- r1-act4a (53) applied: the first fact review is complete. Mod boss plan for Berkut (039), Slayde (054), Rudolf (056): hold with Encloser, wear down from range, lance last. 035 split 30/60 min; its Alm step now forges the Rhomphaia +3 and the Longbow first.
- Started: r2-orig-2 (039-056), r2-mod-2 (039-058), r2-mod-3 (059-084).
- r2-orig-3 (19) applied.
- r2-orig-1 (31) applied: parcels land in the other convoy at once. Handbook 13 now says the first file will probably miss 500 turns. Waiting: r2-orig-2, r2-mod-1, r2-mod-2, r2-mod-3, r3-open.
- r2-mod-1 (20) applied, with two gold lines changed: Alm's five Gold Marks are saved for Rhomphaia +3 and Longbow (035); no second Ridersbane step with the mod.
- r2-orig-2 (19) applied: the original setup's second read is complete. Waiting: r2-mod-2, r2-mod-3, r3-open.
- r2-mod-3 (39) applied. Waiting: r2-mod-2, r3-open. Then teams.md/handbook 11 wording for the Rhomphaias.
- r2-mod-2 (24) applied: all second reads are complete. Waiting: r3-open.
- **Open: class level cap.** jobs.maxLv is 20 for human classes, 99 for monsters. In the mod 331 listed enemies stand above 20; tools/capdiff.cjs lists the lower capped stats. Once the code reader confirms it: change `lv` in maps.cjs to min(lv, maxLv), regenerate decoded/maps-mod.txt and the databases, correct the numbers in the mod texts, then apply r3-open.json.
- r3-open (32) applied. Level cap confirmed in the code (code-answers 8), put into maps.cjs, decoded maps and databases regenerated; old mod data kept as decoded/maps-mod-uncapped.txt. Mod numbers in the texts: two agents, edits/cap-1.json (000-043, handbook) and cap-2.json (044-084).
- Encloser settled (code-answers 16), flags in 039/056 removed; to-confirm.md written. Only setup flags remain.
- cap-1 (25) applied.
- cap-2 (36) applied.

- Boss skill question settled (code-answers 17). Final screen check: 0 problems in both setups at both sizes. audit.md, to-confirm.md, sources.md and game.json closed.
- Final review of the late changes (three fresh readers, source-notes/final-review-brief.md): final-3 (19) applied. Waiting: final-1 (bosses), final-2 (mod numbers). Then rebuild, screen check, audit.
- final-1 (13) applied: Hades' Sol (Anti-Armor) in the mod's last battle, two Physic casters for the finish, stop ranges by Alm's Attack. Waiting: final-2.
- final-2 (47) applied. OPEN: enemies without AI_MV still move to attack in reach; check 059 (Berkut, Rinea), 008, 024, 027, 033, 063, 067, 071, handbook 04 'Stays put', data/maps.json.
- **Unit flag 0x20 = can't move at all** (tools/rooted.cjs; matches every non-summoner the wiki calls Immobile). Without it and without AI_MV an enemy moves only to attack in reach (Move + range). 059 Berkut and Rinea ARE rooted: page was right, no change. final-5 applied (033, 044, 046, 062). Waiting: final-4 (all other maps, reviewer running).
- **Final review finished 2026-12-26.** final-4 (35) applied; 127 corrections in all. Validator 0 errors; screen check of every step repeated in both setups and sizes, no layout problems. Nothing committed. Next: only the owner's answer about a commit, then playing.
