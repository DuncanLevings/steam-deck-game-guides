# Audit

2026-12-31 to 2027-01-01. Six checkers compared all 93 phases, the 16 handbook topics and the databases with the mod's decoded files (phase-notes/factcheck-*). Five checked the 14 builds and their route notes (phase-notes/build-check-*). Four readers then followed every phase in play order, tracking keys, bonfires, souls and people (phase-notes/playread-*). Steps changed after that were read once more by someone else (phase-notes/playread-late.md).

## Main corrections
- **Bonfires:** 14 can't be used in this version (phase-notes/bonfires.md). None is lit, rested at or travelled to any more.
- **Moved places:** Distant Manor, the Old Wolf's altar, Ludleth beside Andre, the Greatshield of Glory, the order of Lothric Castle's courtyard, church and plaza.
- **Unreachable or missing:** McDonnell, the Proper Bow gesture, a handful of items with no source. Left off the checklist with a reason.
- **Dead ends:** Chaos Citadel, the Silvercat ledge, the Archdragon portal, the garden's way in, the giant's hall in every run, steps whose only directions stood in a skippable step.
- **Quests:** Sirris's second fight, Greirat's deadly trip, Yoel's gifts.
- **Bosses:** resistances completed from the files; Wolnir, the Consumed King and others fight differently here.
- **Builds:** spell lists fit the slots, load counts rings, frost only bursts, the plain Ring of Steel Protection beats its +1.
- **Checklist:** ten weapons that only this version has were missing and are added.

## Decided
- Weapons, shields and casting tools of the normal game that a seller always stocks are on no checklist (about 95). Topic 16 says so.
- Any Aspect Ratio stays off until it passes the test in Setup.

## Not independently checked
- Nothing has been played or run on the Deck. Builds, times and damage figures are calculated.
- Directions in changed areas come from the map's collision meshes. A scripted wall or door in the way could still be missed.
- The landing behind the crumbling bridge has a gap in the map data. That piece rests on the unmodded layout.
- Equipment load limits are the unmodded game's.

## Last try at open questions (2027-01-01)
- All six game questions are settled from the files: rematches give the boss soul every time, the Deacons' gallery opens from Rosaria's side, no mist stands in the ordinary moonlit city, and three smaller ones. phase-notes/verify-retry.md has the evidence.
- Six setup questions stay open. Only the Deck can answer them (to-confirm.md).
- The steps rewritten for this (05, 19, 20, 47, 52, 66, 67) were reread only by the lead.

## Checks run on 2027-01-01
- Pack check: 0 errors, 0 warnings, 0 unmapped. All 33 order rules hold. lint.mjs: 0 findings.
- 93 phases, none over 90 minutes.
- Whole library: one error, in the demo guide (thor-guides-demo, a missing deathRisk), not touched.
- App at 1280x712, largest font: every step with all 14 builds, 16 topics, 642 database entries and the overview pages. No sideways scrolling, cut text or raw markup. Run on a private copy of this pack, so other sessions' builds couldn't disturb it.

## Added on 2027-01-01: the build `silent-blade`
- Owner's request: a build that only sneaks and stabs from behind. Evidence: stealth.md. Written by the lead, checked by someone else (phase-notes/build-check-silent-blade.md).
- The check removed stabs on six enemies whose bodies have no backstab entry, and corrected Yhorm and the Carthus champion.
- No shared step, database or existing ID changed. Three steps belong to the build.
- Found, not changed: part 40 says about 16 Bloody Coins lay on the way, but the steps name only five of them. The Frigid Wyvern's entry says physical 20%, which is true of slashes only; thrusts aren't cut.
- Not known: whether hiding effects add up, and what the Hornet Ring and Shadow Mask add to a stab.
- Checks run: validator 0 errors and 0 warnings (1,002 steps, 93 phases), lint without new findings. App at 1280x712, largest font: every step with this build and the build page, no sideways scrolling, cut text or raw markup.
