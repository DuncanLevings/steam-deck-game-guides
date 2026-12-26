# Stage 5 review A (phases 00-13)

Reviewed 2026-12-26 against the Stage 5 checklist, writing-style and AGENTS.md hard rules. Step IDs unchanged. Evidence: phase notes, mods.md (MOD-017, MOD-041/082, MOD-090), missables.md (MI-005, MI-007), decoded item locations, library walkthrough texts.

## Fixed

| Phase | Step | Issue | Fix |
|---|---|---|---|
| 01 | castle | Plot reveal (Zelda turned to stone) visible before the step is current | Wrapped in `:spoiler[]` |
| 01 | woods-heart-piece | "Once you've explored that stretch, a cry comes from back near the bridge" vague; sources: the cry stops you on the path, piece is west of that spot | Reworded |
| 01 | jabber-nut | Barrel house "east side"; sources say south-east | Corrected |
| 02, 05, 10 | frontmatter | Summaries named bosses (Madderpillar, Big Green ChuChu, Gleerok, Mazaal) in the route list | Replaced with "the mini-boss" / "the boss" |
| 02, 05 | prep (DE variants) | Claimed pots still give hearts on Hero; only "no normal heart drops" is sourced, pots unconfirmed | Reworded to "don't count on hearts from enemies, grass or pots" |
| 02 | madderpillar | No Reborn/DE boss notes; retry didn't name which save | Added Wind and Hero variants in `:::plan`; retry names the combo and the door save |
| 02 | boss | No DE note; retry combo | Added Hero variant in plan; combo named |
| 03 | area 1 `ends` | Ended on "bomb your way out", which happens in the next area's first step | `ends="you cross the narrow bridge west"` |
| 03 | dusty-stall | Skippable, affects a figurine, no `ifSkipped` | Added `ifSkipped` |
| 03 | hagen-red-piece | Feeds the 08 Hagen fusion; no `affects`/`ifSkipped` | Added both |
| 04 | golden-tektite-fusion | Gates 06's golden Tektite; no `affects`/`ifSkipped` | Added both; 06 step gains `requires` |
| 05 | boss | No DE note; retry didn't name save | Added Hero variant; retry names the save by the hole |
| 07 | intro | Verbatim copy of the summary | Rewritten (objective + keep 60 Rupees) |
| 07 | rem-minish | 60-Rupee warning sat in `Done when` | Moved to the top of the step |
| 07 | eenie-and-meenie | Reborn variant stated the European lock as fact (MI-007 is a lead) | Hedged; still says finish in one go |
| 07 | eenie-and-meenie | Gates Goron Cave and Meenie's Crenel chest; no `affects` | `affects` 20 goron-cave, 14 beanstalk; `ifSkipped` extended |
| 08 | intro | Near copy of summary | Rewritten |
| 08 | hagen | Re-opened the chest phase 03 already takes (same chest: east door, ladder) | Points to the 03 piece, with fallback; `affects`/`ifSkipped` for the ranch wallet |
| 08 | boomerang | Stockwell's shop "blue-roofed"; sources and 03 say giant Rupee on the roof | Corrected |
| 08 | dog-food | "second bottle"; Smith's chest earlier in the phase is the second | "third bottle" |
| 08 | tingle | `affects` missed Knuckle and the Magical Boomerang | Added |
| 08 | postman-and-candy | Candy's platform gates 12 trilby-caves; no `affects` | Added with `ifSkipped` |
| 09 | intro | Verbatim copy of the summary | Rewritten |
| 09 | first-gold-kinstone | DE variant sat outside `:::plan` (strategy leaking into prep); no save point; no Reborn note | Variant moved into plan, Reborn Wind variant added, save line added to prep, retry names the save |
| 10 | prep (Reborn) | "harder difficulty levels" vague | "On Wind" |
| 10 | darknut | Boss step had no prep/save line; DE variant outside plan; retry gave no combo | Prep line added; variants (DE + new Reborn) inside plan; combo named |
| 10 | mazaal | DE variant outside plan; no Reborn note; retry gave no combo | Fixed as above |
| 11 | intro | Verbatim copy of the summary | Rewritten |
| 11 | areas | Town `ends` said "leave town" but play warps; last area ended mid last step | `ends` "you warp to Lake Hylia" / "you leave the fountain cave" |
| 11 | goron-wall | Gates the Goron Cave; no `affects` | Added with `ifSkipped` (matches 14) |
| 12 | librari | MOD-017: Reborn keeps the library open; no variant. "elsewhere" vague (MI-005: Lake Hylia). Gates 13's golden Octorok | Reborn variant; "at Lake Hylia"; `affects`/`ifSkipped` |
| 12 | knuckle, eastern-hills-wall, scrub-tree, lake-fusions | Gate later steps, no `affects` | Added with `ifSkipped` |
| 12 | magical-boomerang | `requires` missed Knuckle | Added |
| 12 | western-wood | "Walk south from Trilby Highlands" though play is in North Field; `ends="the phase ends"` | Route from the town warp; `ends="you leave the Western Wood"` |
| 13 | intro | Near copy of summary | Rewritten |

Counts: spoilers 4, self-sufficiency/facts 9, structure (`affects`/`ifSkipped`/`requires`/areas) 19, help-ladder leaks 3, retry wording 6, mod variants 9 added or corrected, intros 5.

## Checked, no change

- 00: lockdown, keyboard clear, R3 reset, clean exit, A+B+Select+Start and the Wind/Hero setup all present; patch names only inside `when` blocks.
- Grinds (03, 08 Cucco rounds; 12 Cucco PoH) have `est`, `grants`, `ifSkipped`, `Done when`.
- Gregal (08) has `missable=` before its deadline (Cloud Tops, phase 18).
- Heart counts in `Done when` lines add up (5 after 02, 7 after 05; Waveblade's 10-heart check met in 13).

## Left for the main session

- Hero: whether pots/grass/floor flames still drop hearts is unconfirmed (MOD-041 says only "no normal heart drops"); text now avoids the claim. Handbook 04 could state it once settled.
- Stockwell's shop location: 03 says "in the south of town"; not checked in a source.
- Wind Crest wording: 03 says press A and the stone crumbles; 09 says touch it. Harmless, not reconciled.
- Cross-range `affects` targets added: 14-mount-crenel-revisited-beanstalk, 20-cape-sweep-and-the-goron-cave-goron-wall / -goron-cave. Their ids resolve (validator clean).
- Validator: Minish Cap pack 0 errors, 0 warnings (the 2 errors are in other packs).
