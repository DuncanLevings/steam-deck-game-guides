# Handbook review (Stage 5) — topics 02 to 19

2026-12-26. Checked against `data/*.json`, `data.md`, `audit.md`, `systems.md`, `rates.md`, `reconcile.md`, phase notes and the phase files. No `##` heading renamed. Validator: 0 errors, 0 warnings for this pack; `audit.mjs` re-run, 0 findings.

## Fixed

- **07 Combat**: the Ending Blow is taught by the first Golden Wolf on the path to the Forest Temple (phase 4, `04-faron-twilight-ending-blow`), not given automatically. Sword basics, the Hidden Skills intro (now names the Hero's Shade) and the table row corrected.
- **06 Wolf**: Howling Stones: after the first pass you howl the tune again with the Golden Wolf on a cliff top (phases 06, 18, 21).
- **09 Rupees**: one-off purchase total said "a little over 3,200 before Charlo and the repair"; the table sums to 2,398 (3,698 with them). Now "about 2,400 / about 3,700".
- **11 Golden Bugs** (data and phase steps win):
  - Dragonflies are phase 15, not 16. The male is in Zora's Domain (`F_SP113`, the pool hill below the throne room), not by the Mother and Child Rocks. They now have their own group.
  - Male Ladybug pillar is on the **west** side in Hero Mode (phase note 16: data puts it east in the GameCube frame); the topic said east.
  - Male Grasshopper: east of the low rock wall (phase 11 note, data), not north-west of the Kakariko path.
  - Female Phasmid: dropped the unsupported "east".
  - Dayflies rewritten to match phase 23 and the S001 capture (boulder; northern of two trenches), replacing the "three trenches, middle one" text.
  - Snails: male described as in the phase-18 step (guardian room, ceiling under the stairway); the female's past-Temple-of-Time location is now inside `:spoiler[]`.
- **12 Stamps**: stamp V is at the bottom of the deep hole (phase 38), not "the chest by the fountain". Surprised Zelda is the fountain-area ledge. Grottos are placed in phases 19 to 23 and checked in 25.
- **14 Fishing**: journal route line said the story catches the Greengill in phase 1. Phase 29 logs the Loach (graveyard pond) and any of the other four. The Loach row now names the route's pond.
- **15 Minigames**: Rollgoal's next board loads when you re-enter the hut (phase 29). The Cucco stamp is on the third platform (phase 16). Hidden Village cats: the Cucco Leader is in the Howling Stone's yard and the Heart Piece appears in front of Impaz's house (phase 34).
- **16 Cave of Ordeals**: "the Palace of Twilight" now inside `:spoiler[]` (17 and 19 already hide it).
- **18 Bosses**: Diababa's eye is on its tongue, and the fight runs until it falls (phase 05 plan; "two rounds" was unsupported). In final battle part 3 you ride alongside and slash after a Light Arrow stun ("several hits", phase 46), not "spin attack, three times".

## Left as is

- Agitha total 1,650 Rupees (RT-020 budget; the exact figure is open).
- Magic Armor drain and per-hit cost (09, 16) keep "To be confirmed while playing" (to-confirm item already open).
- Wolf form and Twilight shown from the start (02, 06). They are the game's premise and phase 03 reaches them early. Dungeon names up to the City in the Sky stay visible in 12, 13 and 17, as in the model pack. The Palace, Hyrule Castle and plot are hidden.
- Boss `##` headings (18) stay visible because phase anchors depend on them. Their bodies are spoilered.
- Tables: all have 2 to 4 short columns, and none needs horizontal scrolling at the floor preset.
- Mod text: Screen Mirroring is named only inside variants (05, 11, 14).
- firstSeen: 10 → 18, 16 → 23, 18 → 05, the others none. All are sensible.

## Checked

- Every `learn=`/`hb:` anchor used by the phases resolves (validator). Grepped mechanics (Poe, stamp, Magic Armor, senses, Hidden Skills, Rollgoal, lures, Ooccoo, Collection screen, Owl Statues, Sky Book, grottos, portals, Bomblings, Horse Call, Tears). Each has a topic or database entry. Mini-bosses and the Palace Sol are handled inside their phase steps.
- These counts match data and coverage: hearts 45 + 8, Poes 60 (30 night / 26 any hour / 4 Arbiter's), Poe route bands 29/8/4/8/6/2/3, bugs 24, stamps 50 (19 dungeon / 12 field / 5 cave / 4 reward / 10 grotto), checklist 251 by group, upgrades 8, letters 16.
- Wallets 500/1,000/2,000 (DATA wallet table). Every stamp and bug phase number cited matches the database route steps.
- Save and reset wording: Save Game on the Collection screen (D-pad Down), Return to Title after Game Over, hold L5 otherwise. Retry is explained only as what not to use. No save-state, load-state or rewind wording appears.

## Phase fixes needed (not made; outside this range)

- **15 `rapid-ride`** step 6: "Under 25 at the end, choose **Return to Title**". There's no Game Over there, so it should say hold **L5**, relaunch and load the save from step 3.
- **35 `great-spin`** step 2 says to turn into a wolf to meet the Golden Wolf. Every other skill step (07, 19, 23, 28) and handbook 07 meet him as human Link. Check, and most likely change it to "as Link".
- **44 `jovani`** step 2: "He rewards you with 200 Rupees" when the curse lifts. SY-072 and RT-023 only support Gengle's 200 plus the Rupee stamp. Remove it, or source it.
