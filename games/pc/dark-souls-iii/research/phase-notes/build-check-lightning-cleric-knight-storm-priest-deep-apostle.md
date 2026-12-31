# Build check: lightning-cleric-knight, storm-priest, deep-apostle

2026-12-31. Checked by script against Magic, Bullet, AtkParam_Pc, ShopLineupParam, CharaInitParam, EquipParamProtector, boss absorptions and events, then the phases. Not play-tested.

## Fixed: serious
| Build | Finding | Evidence | Fix |
|---|---|---|---|
| Both Clerics | A Cleric starts with Heal and Force. Skipping them at Irina stops her light path | Event 14005721 (m40) needs the stock flags of all ten of her rows, Heal 73101610 and Force 73101670 included | Line in the play block and loot 2: buy both anyway |
| All three | Load left out the rings and passed 70% | Rings 0.3 to 1.5 each. Cleric-knight at 9 Vitality: 15.5 + 18.7 + 2.7 = 36.9 of 34.3. Storm priest: 32.0 + 2.2 = 34.2 of 32.9. Apostle: 32.2 + 2.1 to 3.0 of 33.6 | "Rings included". Brigand with two maces, Sellsword with one. Storm priest: Sellsword, Nameless Knight only without the shield. Cleric-knight's Nameless Knight only with the Prisoner's Chain (40.8 of 42.6 with Ring of Favor) |
| Storm priest | Stake step sat right after the worm, before the next bonfire | 25-lake-1-want lights Demon Ruins | Moved after it |

## Fixed: small
- All: Stray Demon (19) missing. Fire and lightning do little, strike or dark works (19-farron-2-demon; his absorptions weren't found).
- Apostle: the class starts with the Great Swamp Ring (CharaInitParam 3007), not mentioned. Second copy in 12-woods-crab.
- Apostle: Dark Edge's early price wasn't given in levels. 18,000 with Black Flame is about one level at 54 (formula: 17,500).
- Apostle: three steps didn't say how to get to Firelink from the ledge, the lake and the shrine below the lift.
- Apostle, storm priest: "the dark swordsman" and "the sturdier faith plan" now carry the builds' real titles.
- Storm priest: a boss name outside a spoiler; "both Lightning Gems for the infusion list" (one is enough); spell comparisons marked as our numbers.
- Cleric-knight: a second Lightning Gem isn't needed for 49, as the mace counts. Price of the chime's +6 and +10 added. Vordt added to the later playthroughs.
- Clerics: "three times the health" is true of the first bosses only (3.4, 3.1, 2.9, then 2.4 to 1.8). Same wording as the other builds now.

## Confirmed
- All 28 bracket totals, from the class starts, match level-pace.md. Pyromancer rows start from 11/12/10/8/12/9/14/14/7 at level 8.
- Miracles: Lightning Spear 19 (the Settlement entry shares lot and flag 3300580 with it), Stake 25, Dorhys' Gnawing 27, Lightning Blade 31, Wrath 32, Lifehunt Scythe 36, Soothing Sunlight 37, Pillars 44, Lightning Storm 47, Lightning Arrow 60, Sunlight Spear 72, Great Lightning Spear 86. Faith, slots and focus fit every bracket.
- No build buys a dark miracle from Irina or gives her a dark book, so her path (once Heal and Force are bought) and Eygon's sign stay open. Karla gets both books in 31.
- Gems and coals: Raw 03 then Lightning 29 with the Giant's Coal (35). Deep 14 with the Sage's Coal (18), Dark 22 with the Profaned Coal (31), Lightning 46 or 59 in 60, Dark 39, 52 or 58 in 62. 49 keeps one of every kind or has it done already.
- Twinkling Titanite 22 by the end of 41 = staff +3 (7) and chime +4 (15).
- Attack ratings and boss lists, recomputed: Dragonslayer Armour fire 330, lightning 221; Nameless King 337, 198; Midir lightning 201, fire 153, dark 110; Gael 293, 264, 196.
- Spell base damage in the three notes. The spear's 145 part flies; its 115 part lives 0.1 s at the hand.

## Open
- Whether both spear parts land at arm's length. If so, 260 for 23 focus beats the stake's 235 for 34.
- Catalyst power (staff, chime, talisman) stays INFERRED and was not recomputed. So does the scaling of physical miracles.
- Halflight's absorptions, Midir's head, the Stray Demon's absorptions.

## Shared files, not changed
- 10-shrine-1-miracles: "A Cleric already has it" invites a Cleric to skip Heal. He must buy it from Irina. The same goes for Force in 17-shrine-tower-spells. 50-spells-1-irina catches it only through "nothing else is left on her shelf".
- level-pace.md: the next level costs about 14,500 at level 50 by its own formula, not 11,000 (that is level 43).
