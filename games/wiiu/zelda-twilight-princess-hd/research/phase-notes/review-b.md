# Stage 5 review, batch B (phases 23-46)

Reviewed 2026-12-26 against the Stage 5 checklist, writing-style.md, content-schema.md and the stage 4 brief. Step IDs unchanged.

## Fixed

| Phase / step | Problem | Fix |
|---|---|---|
| 23 bridge-piece | Skippable step that opens the Gerudo Mesa warp and the Cave of Ordeals had no `ifSkipped`/`affects` | Added; affects 35 desert statue and 41 prep |
| 23 mortal-draw, 26 howling-stone, 28 jump-strike, 34 howling-stone | Hidden Skill chain had no skip links (13/14 already did) | `ifSkipped`/`affects` added; 28 and 35 great-spin gained `requires` |
| 24 death-sword | Retry said to load "the save outside the door", but a dungeon save reloads at the entrance | Says you restart at the entrance and walk back |
| 25 summary | "tightrope stamp" (data chest name) | "Surprised Zelda stamp" |
| 27 blizzeta plan | "reflection in the ice above her" | Spikes reflected in the icy floor (thonky, lh boss guide) |
| 27 hearts `at=` | "East wing" with no variant possible in `at` | "Spiral-ramp wing" |
| 30 boards, 43 boards-37-63 | No skip links between the Rollgoal steps | 30 `affects` 43; 43 gained `ifSkipped`/`affects` board-64 and a skipnote of 30 |
| 35 great-spin | Wording close to the zc walkthrough; met the Golden Wolf as wolf Link | Rewritten; human form (zc checklist rule, every other skill step); location left to the map mark (sources disagree: north end vs central square) |
| 39 place-sol | "Carry it to the south end ... leave by the north door" (contradictory, near-copy of the source) | Rewritten without the contradiction |
| 39 prep, 45 prep | No Game Over line for the dungeon's non-boss fights | Return to Title / load / never Retry added |
| 41 prep | Failed run "goes back to this save" with no reset method | Return to Title at Game Over, load the mesa save |
| 44 strongest-state | Said a post-credits save can't collect anything (contradicts ST-243 and the phase intro) | Removed |
| 44 letters | "Forest Temple and Goron Mines rules" vague and wrong for letter 2 | States both rules (Forest Temple no-warp; warp in Goron Mines to Temple of Time) |
| 44 jovani | Jovani's own 200-Rupee reward unsupported (SY-072, zc walkthrough name only Gengle) | Removed; Gengle "up to 200" (SY-072), also in the 44 skipnote |
| 44 charlo `at=`, 45 garden titles and `at=` | East/west in titles and `at` that a variant can't flip | "Inside the town gate", "first garden", "windmill garden" |

## Left as is

- Steps before the first `::area` with no `at=` (39, 41, 45 prep): allowed by the schema.
- 23 roast Heart Piece `verify` and 35 Sky Cannon `verify`: already in phase notes with Tried/Untried.
- Twili Midna stamp named in body text and attributes (41, 44, 45): the handbook names it throughout, so it reads as a stamp name. Owner call if it counts as a spoiler.

## For the main session (cross-range or handbook)

- Handbook 18 Blizzeta says to watch spike shadows; the sources say the reflection in the ice floor (phase 27 now says so).
- Phase note 24 says no fairies before the Cave of Ordeals, but phase 32 has a fairy in the pots by Armogohma's door. Check DF-012 (pot fairies in Hero Mode) and fix whichever is wrong.
- systems.md SY-012 puts the Great Spin wolf in the central square; the zc walkthrough says the north end. Phase 35 now relies on the map mark.
- 21 Lake Hylia howling-stone has no `ifSkipped`/`affects` to 23 mortal-draw, and 18 howling-stone none to 19 helm-splitter (outside this range).
- Angry Midna (data: GC south-east chest = Hero south-west) and the 39 fog-room Compass chest (also south-west) point to the same corner. Check which chest is which while playing.

## Checked, no change

- Boss steps 23, 24 (2), 27 (2), 31, 32 (2), 33, 36, 37, 39, 40 (2), 42 floor 49, 45, 46: prep / threats / plan present, prep doesn't describe the boss, every plan names Return to Title and the save to load.
- Every left/right/east/west/clockwise outside titles has a screen-mirroring variant, and the mod is never named.
- Grinds 29, 30, 38, 41-43: `est`, `grants`, `Done when:` present.
- Missables: 23 roast (before the gate), 32 Ooccoo letter (last dungeon), 34 cats, 45 stamps, 46 final-door save with `missable=`.
- Counts in 38 (57 Poes, 42 pieces = 18 hearts 2 pieces, 39 stamps) and 44 (20 hearts, 47 stamps, gear) match coverage and endgame.md EG-001 to EG-012.
- No save-state or rewind wording.

## Validator

`node node_modules/tsx/dist/cli.mjs scripts/validate-content.ts`: zelda-twilight-princess-hd passes (393 steps, 47 phases, 19 topics), 0 errors and 0 warnings for this pack.
