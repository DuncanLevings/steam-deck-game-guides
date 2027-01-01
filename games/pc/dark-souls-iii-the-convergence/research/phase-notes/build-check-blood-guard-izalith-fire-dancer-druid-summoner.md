# Build check: blood-guard, izalith-fire-dancer, druid-summoner

Tools: `ars.mjs` for every weapon figure (one-handed, before defence), `bossres.mjs` and `data/bosses.json` for resistances, `sp.mjs` for rings, `weapons.mjs` and `build-ar.mjs` for casting tools, `class.mjs`, `find.mjs`, `shops.mjs`, our own recount of levels and step links. Weapon comparisons count the rings the build wears. If two rings of one element don't add up, the axe and cutlass leads shrink but keep their order, except where marked *.

## Passed

- Levels: all 30 brackets add up from the class start, no stat falls, `after=` fits level-pace.md.
- Class kits, database links, 278 step links, requirements at each bracket, prices quoted in the notes.
- Stones by phase: axe +4 at 17 (14 Twinkling), Jade Sword +4 at 17, cutlass +3 at 20 and +4 at 43 (14 Scales), Chaos Flame +2 at 28, Essence Bloom +1 at 17 and +2 at 21, spear +4, White Mist +4, lightning sword +3 by 62.
- Tokens: 8 Frozen Tears in Irithyll, 5 Sunlight Medals and 5 Pale Tongues by 40.
- No build has inserted steps. No stretch of more than five phases without a note.

## Blood Guard: fixed

| Where | Finding | Evidence | Fix |
|---|---|---|---|
| 47-boss, winged half | Offered the lightning sword "for 15% more". At +0 it is far behind the axe +5 | about 245 x1.15 against 350 before rings | Axe |
| 66-demon-king, 28-boss, play-blood | Jade Sword called best on the Old Demon King | 28: 271 against 264 to 291 for the axe with rings. 66: 334 against 346 before rings | About even at 28, axe at 66 |
| 77-boss | Jade Sword "if you have raised it" | +4: 371 x1.2 = 445, spear +5: 517 | Spear |
| play-full, play-late, 53-ready, 63, 64, 82 and 90 princes, loot-9 | Spear "a fifth harder" than the axe at the same level | Only without dark rings (x1.15, x1.10) | Axe ahead or even* |
| 62-boss | "No other weapon does a third as well" | Jade Sword 56%, spear 45% of the lightning sword | "Not much more than half" |
| 57-boss, play-full | Praised bleed on her | Step 57-ready: half its usual damage | Said so |
| 42-trade | Said the step lets the book wait. It no longer does | Step text | Rewritten: buy Blood Blade today |
| 51-shells | "None of these is better" | Asmodeus 1.12 on all weapon damage (sp.mjs). Graz'zt raises only dark | Asmodeus with spear and lightning sword |
| 09-faith | Heal assumed to work from the blade | No data on it | Condition and the 1,000-soul chime |
| 65-edyrem | "Needs a lightning tool to be strong" | Flat +80 (systems.md) | Right reasons given |
| 19-talisman | "A tenth stronger" than the blade | Base 110 against 100, but the blade also grows with Strength and Dexterity | "At best" |
| Gear, +4 against +5 | "A tenth weaker" | 323 against 339 | A twentieth |
| 09-tool | +1 needs 3 Murky Sediment, two lie on the route | find.mjs | Said so |
| 12-boss, 65-plan | Ring not named; plan contradicted the Vyasa note | Steps 12-ready, 65 | Named, reworded |

## Izalith fire dancer: fixed

| Where | Finding | Evidence | Fix |
|---|---|---|---|
| play-late; 72, 77, 82, 87 (Vordt), 88, 90 knight; 66 Vordt and Watchers; 70 swordsman; 67 armour | White Mist or Jade Sword named for bosses where the cutlass does more | Cutlass +10 554, White Mist +5 449, Jade Sword +4 371, before rings | Cutlass |
| 46-boss | "Whichever shows the higher number" ignores resistance and rings | Cutlass +3 or better with two fire rings beats 309 x1.15* | Cutlass |
| 73, 74, 87 (Wolnir), 66 Wolnir and Caimar | Jade Sword offered beside better swords; "No fire" too strong | Wolnir takes 75% of fire: cutlass +10 about equal to White Mist | White Mist, or cutlass at +10 |
| Goal cutlass | "A quarter more than at +2" | 324 to 376 | A sixth |
| Gear, Pyromancy Flame | "A tenth weaker" than the Chaos Flame | 206 against 237 at +4 | An eighth |
| play | Fire Surge's layers stated as helping the cutlass | Item text speaks of fire resistance; not tested | Hedged |
| 51-shells | As Blood Guard | Orcus raises only fire | Asmodeus with the dark or lightning sword |
| 09-tool | +1 needs 3 Smoldering Stones, two lie on the route | find.mjs | Said so |

## Druid summoner: fixed

| Where | Finding | Evidence | Fix |
|---|---|---|---|
| Goal bloom | "Every nature spell hits about a tenth harder" | Essence Bloom has base 100 like the bough, only better scaling: 216 against 206 at +4 | A twentieth |

## Open

- Whether two rings of one element add up, and whether the Sacrificial Blade casts holy or lightning miracles.
- Equip load: the curve isn't decoded, so "under 70%" is advice, not a checked figure.
- Attunement slots are taken from the unmodded game.
- How strong the druid's beasts are in play, and whether they pass a fog door. The build says so.

## Shared files, not edited

- keep.json, Battlemage Band: "for everyone who hits with a weapon". It raises **physical** damage only. It does nothing for pure fire, dark, magic or lightning weapons, such as the main weapons of these three builds.
