# Play-order read: 00-setup to 24-irithyll-gate (2026-12-31)

Read on paper, not played. pack.ts reports no errors for 00 to 24. Setup was read with the three default mods ticked and with none: both ways end at a title screen, and no text in 01 to 24 relies on a mod.

## Serious, fixed
| Step | Problem for the player | Fix |
|---|---|---|
| 00-setup-loader | The launch line needed with the screen mod came after "start the game" | One line shown per setup, before the start |
| 00-setup-controls, -post-processing | Done conditions needed a character that doesn't exist yet | Checked in the title menu; the rest once in play |
| 11-road-start | "If you've lit Road of Sacrifices, travel there", but nothing had told the player to light it | Through the door behind the knight's room, light it (bonfire position in world.json) |
| 07-settlement-2-cage | The step before ends on the ground; the cage ledge is reached from the roofs | Climb back up first |
| 06-settlement-1-birch | Only one white branch named; the ring in 21 needs every item there, two branches included (lots 3100630, 3100660) | "Take everything", two branches |
| 15-altar, 17-rafters, 23-hand-in | Estus Shards of 14 and 17 and the bone shards of 14 and 22 had no hand-in on the next visit | Added |
| 18-farron-1-shop | +4 needs two Large Titanite Shards, which come from giants the guide lets you skip | Condition and sources |
| 18-farron-1-flame2 | Keep Ruins was only lit, but a later Homeward Bone needs a rest there | Rest added |
| 20 and 21, Yoel | Someone who took the fifth gift in 10 finds him gone | "Already had all five? Tick this" |

## Small, fixed
- "Travel to" or "go back" missing: 06 (three), 12-cliffs, 14-descend, 14-estus, 16-walk, 18-start, 19-demon, 22-way-in, 23-hand-in, 24-beast.
- Terms explained at first use: Desktop Mode, View and Menu, hollow, soul item, Estus Flask, Lords, summon sign, phantom, torch slot, kick, strike damage.
- 02: keep some souls for the Fire Gem infusion. 03: nothing needs the first mimic's axe. 04: people settle in the side corridors.
- 06-knight: he can wait until Part 10, not 8. 11-spend: contradicted 10 on the weapon level.
- 10-andre and handbook 06: using your only Fire Gem now still counts for the infusion achievement (as 49 says).
- 12-cliffs: told to use moss the player doesn't have. 14-bident: the invader step is in Part 15.
- 17: list is 60,000 souls, not 61,000; the spells have no Catacombs deadline.
- Summaries of 13 and 23 and the intro of 23 gave away the fights.

## Reported, not changed
- The Deep Battle Axe (mimic, 03) and the Small Leather Shield (Undead Settlement) are in no step and not in coverage.json.
- lint: 00-setup steps add up to 45 without mods. The intro explains 45 plus 30.

## People, checked step by step
- Yoel: 06 (one, two), 10 (three at least), 20, 21 (five). Hollowing 2, 6, 12, 15 fits the deaths described. The 15 is not in the scripts.
- Greirat: 04, 07 (bone, refuse the errand), 10 (first errand), 13 (back), 24 (second errand; needs 17's armour).
- Siegward: 06, 08 (ledge, demon, toast), 15 (front doors move him), 17 (well).
- Patches: 15 (bridge, talk), 17 (tower, forgive, armour, squat).
- Anri and Horace: 11, 16, 22 twice. Horace's place never told.
- Sirris: 11, 19 (after the ashes), 24. No tongue offered.
- Orbeck: 12 (10 Intelligence), two bosses, both scrolls in 20 before the third.

## The player's state after 24
Budgets from level-pace.md, not played.

- **Bonfires:** all on the route from Cemetery of Ash to Central Irithyll. Not the lake.
- **Level and souls:** about 43, purse nearly empty. The nine spells of 21 (22,500) are probably still open, perhaps some of 17's five and Yuria's goods.
- **Flasks:** 10 drinks, bone level +4.
- **Weapon:** main at +4 or +5, a second up to +3. Titanite Shards on sale.
- **Coals:** Farron, Sage's. **Gems:** Raw, Refined, Sharp 2, Heavy 2 to 3, Fire (one may be used), Crystal if 12's optional step was done, Deep, Blessed, Poison, Hollow, Dark.
- **Sigils:** 5, never healed. Yoel dead, Yuria at the shrine. Fire Keeper Soul kept.
- **Pale Tongues:** 3, none offered. **Cinders:** one Lord's.
- **Boss souls held:** none. All traded as in handbook 09.
- **Books:** Orbeck Sage's, Golden; Cornyx Great Swamp, Carthus; Irina Carim. Kept for Karla: Deep, Londor, Grave Warden.
- **Ashes given:** Mortician's, Paladin's, Dreamchaser's, Grave Warden's.
- **Quest items:** Small Doll, Tower Key, giant's branch.
- **Covenants:** Way of Blue, Warrior of Sunlight, Mound-makers, Blue Sentinels, Rosaria's Fingers, Watchdogs of Farron.
- **At Firelink:** Andre, Handmaid, Ludleth, Fire Keeper, Yuria, Irina, Cornyx, Orbeck, Patches, Sirris (comes and goes). Greirat out in Irithyll, home after the lake's boss.
- **Elsewhere:** Siegward free with his armour; Anri heads for Irithyll; Horace alive in Smouldering Lake. Hawkwood and Eygon have left the shrine or will.
- **Optional, maybe skipped:** sword guard (02), right-hand tower (03), Hodrick (08), Crystal Gem (12), robes (16).
