# Build note: moonlight-knight

Player file: `builds/moonlight-knight.md`. Nothing here is play-tested.

## Sources

- Sword, mace, staff and spell totals: `source-notes/tools/ar2.mjs`, `dps.mjs`, with the wave and swing multipliers from the move data (heavy one-handed 0.9 + wave 1.0, two-handed 0.75 + wave 1.25, two-handed light 1.2).
- Boss resistances: `source-notes/data/sof/bosses.json`, `enemy-stats.json`.
- Detour: `route-video.md` part 11, `web-research.md`, phases 19, 26, 28 and their notes.
- Levels: `level-pace.md`.

## Checked

- Stat totals: all 12 brackets equal the top level (sum of stats minus 53). The reset row equals level 142.
- Sword, magic infusion: 463 at +4 with 26 Intelligence, 547 at 40, 601 at +5 with 45, 616 at 50. Bare +0 is about 262, so +3 with the infusion (423 at 26) is about 60% more.
- Estimated two-handed light hit, sword +5 at 50 Int against a plain Mace +10 at 18 Str: Aged Smelter Demon 389/308, Velstadt 364/332, Fume Knight 352/291, Burnt Ivory King 372/291, Nashandra 388/351, Aldia 397/218. At sword +4 with 30 Int against Mace +6: Mytha 275/275, Freja 227/245.
- Crystal Stallion: 4,570 health, magic 37%, fire 23%. At 22 Int and a +3 staff, Great Heavy Soul Arrow about 242, Great Soul Arrow about 192 a hit; 10 and 15 casts give about 5,300, before Fireball.
- If the Stallion is dead early, phases 26 to 28 still work: tick what is done. Phase 20 needs one Lockstone, and the two chests give five.
- The detour stops before the chapel, so the one-time duel in phase 27 isn't touched.

## Changes against the plan

- Magic infusion = **Faintstone** (McDuff, one for 4,000), not Magic Stone. With a Magic Stone the sword totals 341 at +3 and 26 Int, against 423 with a Faintstone and 383 with none.
- No trip to Cromwell on the detour.
- Mace stays plain. Lightning adds little on the bosses that resist magic.
- The horse's 23,000 souls come early, so phase 26 pays nothing later.
- Soul Greatsword comes free from Carhillion at 30 Intelligence (phase 21 step), not in phase 41.

## Open

- Doors of Pharros to Mercenary Campsite before the shared route: nobody has shown it (`verify`, fallback given).
- Exact spot of the valley doorway, and of the Lizard Staff in or beside Najka's arena (`verify`).
- Whether cut and wave both hit at touching distance, whether weapon buffs strengthen the wave, and the Mirror Knight's reflection in this version. The text says so or avoids a promise.
