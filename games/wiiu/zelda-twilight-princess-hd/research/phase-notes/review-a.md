# Stage 5 review A (phases 00-22)

Reviewed 2026-12-26 against the Stage 5 checklist, writing-style, the Stage 4 brief and AGENTS.md hard rules. Step IDs unchanged. Evidence: phase notes, mods.md, missables.md (MI-002, MI-070), library captures (zc guardian puzzle page, trim/zc-all and th-all for goats, Dangoro, Fyrus, the hot springwater barrel).

## Fixed

| Phase | Step | Issue | Fix |
|---|---|---|---|
| 02 | talo | Retry said "your last save" with no save point named | Save line added before the locked gate; retry loads that save |
| 04 | shadow-beasts | Prep described the encounter (wall of Twilight); retry named no save | Encounter moved to threats; prep and plan name the Ordon Spring save |
| 05 | frontmatter | Summary named the mini-boss (Ook) | "the mini-boss" |
| 05 | ook | Retry "load your save" | Names the save from before the monkey rope |
| 05 | eighth-monkey | Variant said "the right hole is on your right" | "that hole is on your right" |
| 06 | gorge, tears-summit | Shadow Beast fights had no reset line | Retry lines added (wall of Twilight save); save line after the summit beasts |
| 06 | Death Mountain area | `ends` was Eldin restoring light, but the Renado step follows in the band | `ends="Renado points you to Mayor Bo"` |
| 06, 07, 18, 19, 21 | Howling Stone and skill steps | Skippable skill chain had no `ifSkipped`/`affects`/`requires` (13/14 had them) | 06 stone → 07 Shield Attack; 07 → 14 Back Slice (+requires 06); 18 stone → 19 Helm Splitter; 19 → 23 Mortal Draw (+requires 18); 21 stone → 23 Mortal Draw |
| 07 | goats | "Fast and clean" vague; sources: 20 goats in under 3 minutes | "Pen all 20 before the timer runs out" |
| 08 | frontmatter, area, gor-coron | Summary named King Bulblin and Gor Coron; area `ends` and title named Gor Coron | Summary and `ends` neutral; title name in `:spoiler[]` |
| 08 | king-bulblin | Retry "your last save" | Names the Ordon save from phase 07 |
| 09 | frontmatter | Summary named Fyrus | "the boss" |
| 09 | dangoro | "Stand at the edge, back to the middle" unsourced; sources say some throws land back on the platform | Reworded to sourced tactics (face him, hold A, keep boots on if the platform tips); retry names the save |
| 09 | boss | Prep leaked the weak spot ("too far to lock on to") | Moved into plan |
| 11 | Eldin Spring area | `ends` said north gate, but the next band is the trail | `ends="you head up the Death Mountain trail"` |
| 12 | kargarok | Retry with no save point | Save on the lake bed in prep; plan retry names it (fight and flight) |
| 13 | bloat | Save optional, retry vague | Save in prep; retry names it |
| 15 | rapid-ride | "Return to Title" after a run with no Game Over (also coordinator item) | Pay again or L5 quit and reload; Return to Title only on a Game Over |
| 17 | frontmatter, deku-toad | Summary named both bosses | Summary neutral; mini-boss title in `:spoiler[]` |
| 18 | frontmatter | Summary gave plot ("Cursed into a wolf, reach Zelda") | Neutral wording |
| 18 | skull-kid | Prep held threat info (Puppets, horn); no save; Done when named the boss | Moved to threats; save at the grove entrance; "the boss has fled"; boulder-poe step's mention in `:spoiler[]` |
| 20 | gorge-cavern | Turn sequences (scripted route) were in the visible body | Moved into `:::plan` with the variant inside; notes stay visible; `verify` kept |

## Checked, no change

- 00: lockdown, R4 step, L5 long-press quit, clean exit, Hero file creation with `missable=`; mod named only in its own step and variants. "Disable Mirroring (Hero Mode)" is a separate Cemu pack listed as never-tick, not the mod.
- Every left/right/east/west outside a variant scanned by script: all remaining hits are non-directional ("left" = remaining, "right beside").
- Guardian puzzle sequences match the captured page (Hero = left-first; variant = Normal).
- Grinds 15 rapid-ride, 19 star-game, 20 rupee-top-up have `est`, `grants`, `ifSkipped`, `Done when`.
- Ooccoo `missable=` in 05 and 09 sit before their deadlines; 07 letter warning present.
- Poe counts (9, 16, 27, 29) and Agitha payout (~700 from ten bugs) add up.
- No save-state, load-state or rewind wording outside 00.

## Left for the main session

- 23-gerudo-desert-mortal-draw: add `requires="19-castle-town-after-the-sword-helm-splitter,21-lake-hylia-and-zora-poes-howling-stone"` to match 28/35.
- Learn chips like `hb:18-bosses#diababa` may show boss names before the boss step is reached (handbook anchors); check how the app labels them.
- 08 graveyard: "the two gravestones that shift" is not located; harmless (optional Rupee).
- 15 to-the-domain rides from Kakariko rather than warping; matches S001, not checked whether a human-form warp is offered here.
- Validator: this pack 0 errors, 0 warnings.
