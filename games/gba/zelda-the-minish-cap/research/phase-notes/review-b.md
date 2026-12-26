# Stage 5 review, batch B (phases 14-27, handbook 02-16)

Reviewed 2026-12-26 against the Stage 5 checklist, writing-style.md and content-schema.md. Step ids unchanged.

## Fixed

- **Retries (save to load named):** 16 Great Fairy (the save before going in); 17 Simon's Simulation (now saves before the bed, says which save to load); 19 Gyorg Pair (prep saves at the big door, plan says load and take the red warp); 23 Black Darknut and 24 Vaati Transfigured gained a soft-reset line in the plan; 27 glitched-figurine reset now says "last save" and adds a save-every-few-figurines rule, so a reset never costs a long run of draws.
- **Mod variants in final boss plans:** 23 Black Darknut gained Hero and Wind variants; 23 Darknut trio gained Wind; 24 Vaati Transfigured gained Hero and Wind; 24 Vaati's Wrath gained Wind. 23 restock and 24 free-Zelda gained Wind variants (pots give no hearts or fairies on Wind; restock means potions from Syrup). Both steps were turned into `::::step` to hold the variants.
- **Facts:** 14 and 22 "large Rupee prize" for golden enemies replaced by the decoded 100 Rupees (at least 100 for the Tektite, which has one 200 form). 21 Siroc's chests said "Lost Woods" and the area band ended "you warp to the Royal Valley", which has no Wind Crest; now warp to Hyrule Town and walk through North Hyrule Field and the signpost wood. 26 DE remainder 130 to 125 shells (matches phase notes). 27 Herb "north of" Swiftblade's dojo changed to north-east (matches 25). Handbook 16 said Herb wants all 136 after the credits; the decomp counts 1-130 (to-confirm Resolved, handbook 11), corrected.
- **Glitched figurine:** handbook 11 still described it as a player report; rewritten from the decoded mechanism (to-confirm Resolved) with the soft-reset-without-saving fallback, matching phase 27.
- **Exact solutions:** 16 Dampé's shortcut directions moved into `:::plan`.
- **Areas and play order:** 17 Reborn oracle step had no `at=`; added. 17 vanilla had no warp into the Minish Woods or Castor Wilds bands; Remote Bombs step now warps in and out (Reborn butterfly step no longer warps twice). 24 courtyard band ended at the credits while the save step followed; `ends=` now "the game has saved after the credits". 14 golden Tektite skip condition moved to the top of the step.
- **Spoilers:** 15 and 19 summaries named the mini-bosses and bosses; replaced with neutral wording. 15 Element-lever step revealed the boss in visible text; wrapped in `:spoiler[]`, done condition reworded. Handbook 03 named Biggoron, the Mirror Shield, the Four Sword and the Light Arrows unspoilered; wrapped.
- **Version topics:** handbook 03 lacked MOD-022 (Goron punching spot, late map tile); added one line. Handbook 08 shields section showed only the vanilla after-credits trade; added a Reborn variant (early trade, Like Likes can't take the Mirror Shield). Handbook 04 checked against MOD-030 to MOD-091: complete.

## Checked, no change

- Grinds 25-27 and 26 top-up: `est`, `grants`, `Done when`, `ifSkipped`, `affects` present. Figurine maths match the decoded formula: 26% shown at 100 owned (36/136), 7% at 126 (10/136), floors 15/12/9/6 (Reborn 45/36/27/18), DE best of three; draw totals about 181/175/164 (DE 115/70/60, Reborn last two stretches 125/55).
- Missables: Gregal check is the first step of 18 with `missable=`, before the whirlwind; library check is the first step of 22, before the Four Sword, with a Reborn variant.
- Boss layering (Big Blue ChuChu, Big Octorok, Madderpillars, Red Darknut, Gyorg Pair, Darknuts, Vaati's three forms): prep names items only, threats carry no solutions.
- Mod names appear only inside `when` blocks or mod-only steps; validator agrees.
- Handbook 05-10, 12-15 accurate against systems.md, reconcile.md and data.md (charms, fairy 4 hearts, golden enemies 64 health = 32 Octoroks, wallet and bag sizes, 18 shared fusions, fickle rates).

## Left for the main session (cross-range or judgement)

- 17 (Reborn) and 21 (vanilla) split the oracle fusions by mod, but the vanilla gate (progress 7) is set by Gustaf in phase 16, so vanilla could also take them in 17. Harmless; a route choice, left as is.
- 18 calls it the "House of the Wind Tribe", 21 the "Home of the Wind Tribe"; pick one name.
- 14 says the west-door Mountain Minish chest in the south-west Minish Woods is opened "whenever you pass"; no later step names it. Check it is collected somewhere (phases 00-13 range or 17).
- Handbook 16 strongest state says "999 wallet" with no Definitive Edition variant (phase 27 now has one).

## Validator

`node node_modules/tsx/dist/cli.mjs scripts/validate-content.ts`: Minish Cap passes (316 steps, 28 phases, 16 topics), 0 errors and 0 warnings for this pack.
