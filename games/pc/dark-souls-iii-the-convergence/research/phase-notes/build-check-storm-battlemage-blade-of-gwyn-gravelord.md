# Build check: Storm Battlemage, Blade of Gwyn, Gravelord (2027-01-01)

Evidence: the decoded tables (weapon attack recomputed per level and infusion, spells, shops, lots, resistances), bosses.json, the phases as they stood after the fact-checks. Nothing was played.

## Serious, fixed

| Build | Finding | Evidence | Fix |
|---|---|---|---|
| Storm Battlemage | Midir "takes off 70% of magic", so the plan sent the axe against him | Magic is cut 40%, plain blows 60%, slashes 70% (data, step 62-midir-ready). After the cut: axe +5 about 160 plus 96 from Darkmoon Blade; Crystal Claymore +10 about 290 plus 96 | Crystal Claymore with Darkmoon Blade in 62-midir-boss, 62-midir-ready and the play text |
| Gravelord | The same wrong 70% in the play text and 62-midir-ready | As above; dark is 80% | 40%, dark 80%. The advice (Lightning Claymore) was right |
| Storm Battlemage | Staff at +4 by Part 40 | Needs 24 Glimmering Dust, plus 3 for the first staff. About 16 lie on the way. The Forossan Sages badge it then wears drops Storm Debris instead | +3, and the Forossan Survivors badge (10% a kill) named for Dust |
| Blade of Gwyn | Talisman at +4 by Part 40 | Same: about 16 Sacred Idols lie on the way, 3 go into the first talisman, and the sun badge it wears from Part 22 drops Medals | +2 or better, Seekers badge named for more |

## Small, fixed

| Build | Finding | Fix |
|---|---|---|
| Blade of Gwyn | Lightning greatsword "over two thirds" stronger than the first sword. Recomputed 412 to 452 against 278: 1.5 to 1.6 times | "About half as much again" (goal and 24-shrine-2-infuse) |
| Blade of Gwyn | No note where the route now hands in the Blessed Lightning Tome | Note on 24-shrine-2-tomes: opens Lightning Stake, 7,500 souls, 30 Faith, can wait |
| Blade of Gwyn | 42-garden-boss called lightning the best element; fire is cut just as little (0) | "Loses nothing" |
| Storm Battlemage | Blade and Claymore "weigh 21" (10.5 + 9) | "Almost 20" |
| Storm Battlemage | 61-ringed-2-dragon: "crystal sword or axe, whichever is at hand", against the same dragon | Crystal sword |
| Gravelord | 09-shrine-1-tool asks for 3 Arcane Crystals, the route has given 2 | Said so, with the badge that drops them |

## Checked and right

- All 27 brackets recount to their level totals and fit level-pace.md.
- Class starts, spell requirements, focus costs, prices, sellers and tome gates.
- Weapon requirements at each bracket. Attack comparisons ("more than one and a half times", "about a quarter more", and so on).
- Ring effects. Boss notes against the resistance values, all three playthroughs.
- Inserted step blade-of-gwyn-two-edges: between the Ringed City dragon and Midir, with the way back open. 14 Scales and a Slab are in hand by then.
- All step links exist.

## Uncertain

- The load curve isn't decoded. The builds say "under 70%" and name what to take off first. Weapon weights are data, the share of the load isn't.
- Whether a stat ring such as the Hunter's Ring meets a weapon requirement is taken from the unmodded game.
- Damage after resistance uses the cut only. Flat defence isn't included. The order of weapons at Midir doesn't depend on it: the crystal sword has the higher attack and the smaller cut.
- Resin or weapon spell on an infused weapon: the shared step 09-shrine-1-infuse says "should" and asks for a test. Storm's Darkmoon Blade on the Crystal Claymore rests on the same point.

## Shared files

- keep.json, keep-claymore: "several builds start with" it. None of these three does (Part 03 gives it), and no other build file says so. "Several builds use" would fit.
- keep.json, keep-battlemage-band: "for everyone who hits with a weapon". It raises physical damage only, so it does nothing for a weapon turned to one element.
- bosses.json, Midir: the resist list leaves out strike, thrust and magic at 40%.
- build-blade-of-gwyn.md gives the Sunlight Straight Sword 460 at +10; recomputed 475.
- lint.mjs: the steps of 29-irithyll-1 add up to 96 minutes, est says 90 (appeared during this check).
