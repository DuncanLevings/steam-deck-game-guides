# build-check: silent-blade

Checked 2027-01-01 by an agent that did not write the build. Calculated from the tables, nothing played.

## Serious, fixed
| Finding | Evidence | Fix |
|---|---|---|
| Six notes told the player to stab enemies that have no back | ThrowParam matches the enemy's model. Models read from the map files: Evangelist champion c1231, Carthus champion c1181, fire witches c5240, gargoyle champion c2190 (only a critical after a break), Ringed City armour c3160, rekindled Watcher c3041. None has a 30400 row | Notes for 14, 18, 31, 36, 60, 70 and 74 rewritten with resin and thrust advice |
| The Iklwa was advised without resin on the Carthus champion | NpcParam 118115: thrust 45, lightning 45, dark 47, fire 22, magic 5 | Pale Pine Resin |
| Yhorm: "use the sword" against the step, which says one charge, then your own weapon | 37-yhorm-boss, 80-r2-dungeon-boss, 89-r3-lords-2-giant; 260 attack unupgraded | One charge, then Gold or Human Pine. The sword is there in playthroughs 2 and 3. No use in the rekindled fight (no collapse there), and that note never promised it |

## Small, fixed
- Blades "strongest stab in the game": stealth.md itself names equals. Now "one of the strongest".
- Iklwa stab "a fifth weaker": at Dex 32 it is 705 (+6) against 810 (+4), a tenth or so. A fifth only at the end.
- Swap to the blades at +3, not +1 (+1 gives 698).
- Buying two or three coins after Wolnir costs 6 to 9 shards, which aren't there beside Iklwa +3. Now one or two at most.
- Bloodoath Rapier needs 10 Faith, the build has 8.
- Late play block said Midir cuts everything. Lightning isn't cut.
- Softer wording: jailers, prison hall, priests, reach of the spear. Claymore fallback removed.
- stealth.md: list of bodies without a throw row, champions' cuts, when the blades overtake the spear.

## Checked and right
- All ten level totals. Assassin stats and gear, gift (3 Alchemy Reagents). Load far under 70%.
- Stealth Potion: 50 souls and 2 reagents, recipe open at once; sight -50, sound 0.5, 30 s. Insignia carries the Slumbering Dragoncrest effect (sound 0). Obscuring Ring sight -50. Shadow set 10/20/10/10.
- Altar prices, coin chance 10%.
- Coins: 12 lie in the areas up to part 15, about 16 up to part 40, so 10 after Wolnir is realistic with the badge.
- Twinkling Titanite: about 17 by part 24, 14 needed.
- Iklwa: +3 by part 13, +5 or +6 at 24, slabs for Iklwa +10 and blades +5 by part 51 (six found). Blades +10 need Greirat's stones: 69,000 souls and Remains.
- Sharp Gem from 06-settlement-1-bridge, Farron Coal 1,000 souls. Sharp leads the other gems on the Iklwa from about Dexterity 30.
- Boss advice against bosses.json and NpcParam for all three playthroughs, apart from the lines above.
- Backstab rows exist for: winged knight, jailers, both kinds of priest, Vilhelm, Ledo and Creighton (player body), Lilianne, Friede (parts 1 and 3), Abyss Watchers, ordinary deacons.

## Open
- "No row = no stab" is inferred. Nobody has tested it.
- Whether hiding effects add up; what the Hornet Ring adds (the backstab rows are the same with and without it).
- The whole Shadow set by part 53 depends on drops (35 coins).
- build-silent-blade.md not edited.

## Added after the check (by the writer, not rechecked)
- Places of the Bloody Coins up to part 15 in loot blocks 1 to 3, from the treasure positions in the map files. They are distances to named items, not walked routes.
