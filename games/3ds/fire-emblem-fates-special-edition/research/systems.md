# Systems

How the game works, for three Lunatic Classic campaigns played offline.

**Sources.** `code` = the cartridge's decompiled program, with the address read. `data` = decoded tables (`data.md`). S010 wiki, S011 Thonky, S012 Serenes Forest, S015 the mod's notes, S016 the Conquest Lunatic Classic playthrough. (inf.) = our inference.

**The mod.** Abyssal Bloodline changes data files only (DAT-02). Every rule marked `code` is therefore the same with it. The **Mod** column names what differs; "same" means the table was compared or the rule is code.

**OPEN** = not proved. All open items are listed at the end.

## Battle

| ID | System | Facts | Mod | Source |
|---|---|---|---|---|
| SYS-01 | Hit | Weapon hit + class hit + (Skill x 3 + Luck) / 2 + weapon rank hit, then triangle, skills and stance bonus. Minus the target's avoid | same | code 532dc4, 348ff0 |
| SYS-02 | Avoid | (Speed x 3 + Luck) / 2 + class + item + terrain. Never below 0 | same | code 533524, 3491f8 |
| SYS-03 | Shown hit against true hit | One roll. Up to 50 shown is true. Above 50 the real chance is higher: 75 shown is about 85, 90 is about 97. Applies to enemies too | same | code 3a3588, 3a361c |
| SYS-04 | Critical | (Skill - 4) / 2 + weapon + class, minus the target's dodge (Luck / 2 + class + item). The class part is halved for enemies. Damage x3, or x4 with "extra damage on critical" weapons | same | code 52b9bc, 5345e0, 347c3c |
| SYS-05 | Damage | Strength or Magic + might (with forging) + rank bonus + triangle, minus Defence or Resistance. An effective weapon counts its might three times | same | code 349880, 534188 |
| SYS-06 | Follow-up | Own Speed + weapon modifier must beat the enemy's Speed + weapon modifier by **5 or more**. Weight does not exist. Wary Fighter on either side cancels it for both | same | code 52e134, 530834, 5259d4 |
| SYS-07 | Triangle | Swords and tomes beat axes and bows. Axes and bows beat lances and daggers. Lances and daggers beat swords and tomes. Katanas, naginatas, clubs, shurikens, yumis and scrolls count as their Nohrian type | same | code 3475bc, data |
| SYS-08 | Triangle size | Set by the **advantaged** unit's rank: S +2 damage / +20 hit, A +1 / +15, B +1 / +10, C 0 / +10, D and E 0 / +5. The other side loses the same amount. "Dual" weapons reverse and double it. Stones and staves stay outside | same | data |
| SYS-09 | Ranks | Weapon experience: D 21, C 51, B 96, A 161, S 251 | same | data |
| SYS-10 | Rank bonus, damage / hit | C, B, A, S. Swords, daggers: 1/0, 2/0, 3/0, 4/5. Lances, bows, tomes: 1/0, 1/5, 2/5, 3/10. Axes: 0/5, 0/10, 1/10, 2/15 | same | data |
| SYS-11 | Durability | Weapons, tomes and stones never break. **Staves and rods do** (SYS-14) | same | data (`uses` 0 on all weapons) |

### Weapon penalties

The number after "speed" only counts for follow-ups, not avoid.

| ID | Family | Trade-off |
|---|---|---|
| SYS-12a | Bronze, Brass | Dodge up, but no criticals and no attack skills |
| SYS-12b | Steel | Own speed -3 |
| SYS-12c | Silver | Dodge -5. After a fight the user loses 2 Strength (Magic for tomes) and 2 Skill, back at 1 a turn |
| SYS-12d | Brave | Two hits when **attacking** only. Defence and Resistance -4 while equipped |
| SYS-12e | Javelin, Hand Axe, Kodachi, Throwing Club | Range 1-2. No criticals, attack skills or follow-up, and enemies follow up as if you had 5 less speed |
| SYS-12f | Spear, Tomahawk, Wakizashi, Battering Club | Range **2 only** (item data; corrected 2026-12-25). No follow-up, and the same 5 speed weakness. Criticals and skills work |
| SYS-12g | Raider | Own speed +3 |
| SYS-12h | Pursuer, Excalibur, Chakram | Own speed +5, but -5 against enemy follow-ups, and Defence and Resistance cut by up to 5 |
| SYS-12i | Venge | Double might when countering |
| SYS-12j | Katana / naginata / shuriken / yumi | While equipped: Speed +1 and Defence, Resistance -1 / Defence, Resistance +1 / Speed +2 / Resistance +2 |
| SYS-12k | Daggers and shurikens | A hit lowers the target's stats, recovering 1 a turn. Good for softening a boss |

Source: item data and in-game descriptions. **Mod:** many castle-event weapons lose or change their penalty, for example Hinata's Katana and Camilla's Axe no longer cost stats after combat (S015).

### Staves and rods

| ID | Item | Uses | Rank | Range | Price |
|---|---|---|---|---|---|
| SYS-14a | Heal / Bloom Festal | 20 | E | 1 / 1-2 | 500 |
| SYS-14b | Mend / Sun Festal | 15 | D | 1 / 1-2 | 1,000 |
| SYS-14c | Physic / Wane Festal | 5 | C | 1-7 / 1-10 | 3,000 |
| SYS-14d | Recover / Moon Festal | 5 | B | 1 / 1-2 | 3,000 |
| SYS-14e | Fortify / Great Festal | 2 | A | 1-7 / 1-10 | 5,000 |
| SYS-14f | Freeze | 4 | D | 1-7 | 1,800 |
| SYS-14g | Enfeeble | 4 | C | 1-7 | 2,500 |
| SYS-14h | Entrap | 2 | B | 1-7 | 4,200 |
| SYS-14i | Rescue | 2 | E | 1-10 | 3,800 |
| SYS-14j | Silence | 4 | C | 1-10 | 2,400 |
| SYS-14k | Hexing Rod | 3 | B | 1-10 | 3,000 |

Source: data. The mod sells some more cheaply.

## Stances

| ID | System | Facts | Source |
|---|---|---|---|
| SYS-15 | Attack Stance | Allies stand on neighbouring tiles. One neighbour adds a **Dual Strike** at half damage after the lead's first hit, if in weapon range. The lead gains hit, more with higher support. A paired-up lead gets none; a paired-up neighbour can still give one | S010, S012, code 347c3c |
| SYS-16 | Dual Strike limits | Some carry -10 hit and never crit. No attack skills. A brave weapon still strikes twice | code 348ff0, S010 |
| SYS-17 | Guard Stance | Two units on one tile. **Blocks every enemy Dual Strike.** The lead gets stats from the partner's class and support, not from the partner's own stats | S010, S012 |
| SYS-18 | Partner stats | Class bonus, plus the partner's personal bonus: a point each at C, B and A, two at S. Values: `pair` in the class data | S010, data |
| SYS-19 | Guard gauge | Each normal attack made or taken adds 2. At 10 the next non-Dual hit is blocked in full. Loses 1 in a turn without combat. Splitting keeps it. The gauge is visible, so a block can be planned | S010, S012 |
| SYS-20 | Who | Any two of your units, bonus units and prisoners too. **Enemies use both stances by the same rules**, and pair up more on Hard and Lunatic | S010 |
| SYS-21 | Use on Lunatic | Attack Stance kills faster on your turn. Guard Stance is the safe shape for enemy phase, because two enemies side by side otherwise add an extra hit | (inf.) from SYS-15 to 19 |

## Turns and terrain

| ID | System | Facts | Source |
|---|---|---|---|
| SYS-22 | Scheduled reinforcements | Appear at the **end** of the enemy phase and first act one enemy phase later, on Lunatic too. You always get a full turn to answer | DAT-25 |
| SYS-23 | Triggered arrivals | Groups called by stepping into an area, breaking ice or a village appear at once and **do** act in the next enemy phase. Conquest and Birthright have one-off exceptions named in the stage notes | DAT-25, stage notes |
| SYS-24 | Blocking | Only marked waves, mostly from forts and stairs, can be blocked, by standing on the exact arrival tile. Other waves shift to the nearest free tile | DAT-28, S016 |
| SYS-25 | Dragon Veins | Used by Corrin, the Hoshidan and Nohrian royals, Azura, and children of any of them. They carry a crown mark. The DLC item First Blood lets one more unit do it. Some bosses use their own veins | S010, code 3d69a8 |
| SYS-26 | Enemy targeting | On Conquest, enemies ignore a unit they cannot damage, on every difficulty. A wall that is too solid lures nobody | S010, S016 |

## Levels and experience

| ID | System | Facts | Mod | Source |
|---|---|---|---|---|
| SYS-30 | Level cap | 20 for base and advanced classes. 40 for special classes that never promote (Nohr Prince(ss) does promote) | same | code 5242f0 |
| SYS-31 | Promotion | Master Seal at level 10 or more. Restarts at level 1 | same | S012, code |
| SYS-32 | Hidden level | Grows by the old level **plus half the unused levels** at promotion. Promoting at 10 therefore counts as 15 for experience, at 20 as 20 | same | code 3d40c8 |
| SYS-33 | When to promote | Level 10 to 12 on the front line if a map ahead is dangerous: class bases, new weapons and movement come at once. 20 gives more total stats, but the early unit pays 5 phantom levels, not 10. For Conquest, where experience is short, promote carries early and healers when Rescue or offence is needed | same | (inf.) from SYS-31, 32 |
| SYS-34 | Eternal Seal | Only at the level cap of an advanced or special class. Cap +5 each time, repeatable | 5,000 gold, not 12,000 | code, S010, data |
| SYS-35 | Statue | A unit's castle statue adds +1 to its cap at level 1, close allies at level 2, all allies at level 3. Needs 20 / 50 / 100 kills by that unit | same | S010 |
| SYS-36 | Level-ups are fixed | Each unit carries its own random seed. Restarting gives the same gains, so never reset for a level-up. A level with no gain at all is rerolled inside the game | same | code 3d8154, S010 |
| SYS-37 | Experience | Table in `rates.md`. On Lunatic, enemies four or more levels below give almost nothing, and repeated hits on one enemy fade | same | code 36bf98, 52d418, 52e184 |
| SYS-38 | Multipliers | Paragon x2, Nobility x1.2, Future Sight x2 on a trigger. **Void Curse enemies give none** | same | code 36bf98 |

## Classes and seals

| ID | Item | Rule | Source |
|---|---|---|---|
| SYS-40 | Heart Seal | To another class of the unit's own set, same tier, level kept | S012, code 21a8e8 |
| SYS-41 | Partner Seal | To a class of the S-support partner | S012 |
| SYS-42 | Friendship Seal | To a class of the A+ partner. The Avatar has no A+ and uses it with any same-sex A support, family and DLC units excluded | S012, code 21a26c |
| SYS-43 | Which class is lent | The partner's **first** class. If the user already owns it as first class, or it is Nohr Prince(ss), Songstress, Kitsune, Wolfskin or Villager, the partner's second. If that fails as well, the **parallel** class. A partnered Avatar lends the Talent | S012, code 21a614 |
| SYS-44 | Parallel classes | Cavalier and Ninja, Knight and Spear Fighter, Fighter and Oni Savage, Mercenary and Samurai, Outlaw and Archer, Diviner and Dark Mage, Sky Knight and Wyvern Rider. One way: Wolfskin gives Outlaw, Kitsune and Villager give Apothecary, Songstress gives Troubadour | S012 |
| SYS-45 | No parallel | Monk, Shrine Maiden, Apothecary, Troubadour, Nohr Prince(ss): a clash lends nothing | S012 |
| SYS-46 | Cap-40 classes | Moving from an advanced class to a cap-40 class adds 20 to the level shown, and back takes 20 off. The experience level stays the same | code 3d40c8 |
| SYS-47 | DLC class items | Work like Heart Seals and add the class to the unit for good. Classes and skills: `stages-11.md` | S012, data |
| SYS-48 | Offspring Seal | SYS-66 | |

**Mod:** several units have other class sets (for example Heart Seal classes of named recruits), so check the unit's own page before planning a seal (S015).

## Skills

| ID | System | Facts | Source |
|---|---|---|---|
| SYS-50 | Slots | 5 equipped. All learned skills stay with the unit and can be swapped between battles. The personal skill needs no slot | S012 |
| SYS-51 | Levels | Base class 1 and 10. Advanced 5 and 15. Special classes 1, 10, 25, 35 | S012, data |
| SYS-52 | Learning | At each level-up the unit learns **one** missing skill, lowest requirement first, from its class and the base class under it. A level 15 unit in a new advanced class needs four level-ups to collect all four | code 524224, 21ac8c |
| SYS-53 | Reclass timing | Changing class alone teaches nothing. So keep levels in hand: a unit at its cap needs an Eternal Seal per five more skills | code, (inf.) |
| SYS-54 | Buying skills | Only from a version of the **same character** (other players' castles, logbook copies). Base price plus 500 for each skill bought before. No help from strangers offline | code 5329e0 |

**Mod:** Dragon Ward triggers on Luck x 1.5, Salvage Blow on Skill, and most bosses resist Lethality (S015).

## Supports

| ID | System | Facts | Source |
|---|---|---|---|
| SYS-55 | Points per fight | Paired partner 3, each neighbour 2, plus 1 for a Dual Strike and 1 for a Dual Guard. Staff or song 2. Six make one support point at the end of the map | S012, code 35af14 |
| SYS-56 | Cap per map | **3 for a unit's best pair, 2 for the second, 1 for the third, nothing for the rest** | S012 |
| SYS-57 | Outside the cap | Seed of Trust (used while paired), castle talk, accessory gift, Private Quarters: 1 point each | S012 |
| SYS-58 | Levels | Fast C 2, B 5, A 9, S 14. Medium 3, 7, 11, 16. A+ takes about 3 more maps (fast) or 4 (medium) | S012 |
| SYS-59 | Limits | One S and one A+ each. The Avatar has S only. **S cannot be undone.** Talk one rank at a time | S012 |
| SYS-60 | Who can marry | Opposite sex pairs with an S line, and any Avatar with almost everyone of the opposite sex. Same sex: Niles with a male Avatar, Rhajat with a female Avatar. Both cost children (SYS-65) | S010, S012 |
| SYS-61 | No supports | Prisoners, Einherjar and guests. Gunter cannot build any in Revelation. DLC Anna: Serenes allows S with a male Avatar, one generic routine stops at A. **OPEN** | S010, S012, code 530d2c |

**Mod:** adds lines for Azura-Camilla, Azura-Shura, Reina-Orochi, Scarlet-Ryoma (S), Scarlet-Hinoka, Scarlet-Silas (S), Silas-Xander, Kaze-Ryoma, Flora-Jakob (S), Sakura-Camilla, Elise-Hinoka, Takumi-Xander, Leo-Ryoma, Ryoma-Fuga and male Kana-Shigure. A few pairs also build faster (S015). Some have no written conversation, so a support-log goal differs with the mod.

## Children

| ID | System | Facts | Source |
|---|---|---|---|
| SYS-62 | Opening | The fixed parent reaches S and Chapter 7 is cleared. Midori also needs Chapter 14 cleared on Birthright | data |
| SYS-63 | Which paralogues | 1 to 6 on every route, 7 to 14 Birthright and Revelation, 15 to 22 Conquest and Revelation. 1 (Mozu) needs no marriage | data |
| SYS-64 | How many children | Up to 13 on Birthright, 13 on Conquest, 21 on Revelation | S010, S011 |
| SYS-65 | Avatar's marriage | Female Corrin has Kana plus the husband's own child. Male Corrin has Kana alone, or Kana **and** Shigure with Azura. Male Corrin with Niles loses Kana and Nina. Female Corrin with Rhajat loses Kana | S010, S011 |
| SYS-66 | Offspring Seal | A child recruited after Chapter 18 or later brings one. It promotes and raises the level to match progress. Level in `rates.md`. Any other class item used first makes it useless | S010, S012, code |
| SYS-67 | Stats | Per stat: (father's lead + mother's lead over the child) / 4, never more than a tenth of the child's base + 2. Worth 1 to 4 points, so not a reason to wait | code 3d8700 |
| SYS-68 | When it is fixed | When the child's unit is created, from the parents as they are then | code 3d4490 |
| SYS-69 | Skills | One from each parent, the one in the **lowest filled slot**, moving up if the child already has it (two skips at most). Put the skill to hand down in slot 5 and save before the paralogue | code 3d69a8 |
| SYS-70 | Classes | The child takes its own first class, one from each parent by SYS-43 | S012 |
| SYS-71 | Best time | Soon after marriage. Enemies grow with story progress (DAT-21), and a child that arrives before Chapter 13 joins at level 10 and grows normally. Waiting past Chapter 18 gives an instantly usable advanced unit but the map is far harder | DAT-21, (inf.) |

## Capture

| ID | System | Facts | Source |
|---|---|---|---|
| SYS-75 | Who | Only Niles (Kidnap) and Orochi (Capture), by personal skill. The captor must land the killing blow. A Prison must be standing with a free cell | S010 |
| SYS-76 | Where | Birthright: Orochi, joins at the end of Chapter 7. Conquest: Niles, Chapter 8 turn 2. Revelation: Orochi in Chapter 11, Niles in Chapter 17 turn 3 | S012 |
| SYS-77 | Prison | From Chapter 8. Level 2 from Chapter 14, level 3 from 20 (Birthright) or 21. Holds 2 / 4 / 6 | data |
| SYS-78 | Not capturable | Story bosses, Faceless, Stoneborn, Vallites, Kitsune, Wolfskin and their advanced forms. On DLC maps nothing, except some captains in Museum Melee | S010 |
| SYS-79 | Persuasion | **Not luck.** Each attempt removes exactly 1 point. A prisoner starts with score / 5 points, at least 1. The score rises with stats above the class base and by 2 per skill, up to 297 | code 48c038, 4988b4, 4eea50 |
| SYS-80 | How often | One attempt uses up the Prison's turn until the castle refreshes it. It comes back after one won battle or six real hours, and never adds up (code 49b7e8, 1b734c) | code 21ddd4 |
| SYS-81 | Bribe | 1 to 3 kinds of food or minerals, amount from the same score. Fixed per prisoner, so restarting does not improve it. Attempts at persuasion cut it in proportion | code 4981d4 |
| SYS-82 | What you get | Skills are kept except enemy-only ones, gear is not. No supports, no children. The only source of Lancers. Captives count as bonus units (SYS-101) | S010 |
| SYS-83 | Worth it | Strong on Conquest, where enemies carry skills your army cannot learn early. **Mod:** the author warns that Birthright and Revelation captives can beat your own units, and did not balance around capture | S015 |

## My Castle, offline

| ID | System | Facts | Mod | Source |
|---|---|---|---|---|
| SYS-85 | Clock | Morning, day, evening, night. Moves on after a battle **or six real hours**. Food returns in the morning, minerals in the evening | same | S010, S012 |
| SYS-86 | Resources | One random food and one random mineral spot, two each on Revelation. Also from talks, floor tiles, Lottery, Arena, and 5 to 1 exchange at the Smithy | same | S012 |
| SYS-87 | Dragon Vein Points | 1 for each battle won. Holds 99. One per building and per upgrade. Statues cost 0 / 3 / 9 | same | S010, S012 |
| SYS-88 | Points in one file | About **38** before the last chapter on Birthright and Conquest (21 chapters, 14 paralogues, 3 invasions), **46** on Revelation. Birthright and Revelation can earn more from challenges. DLC maps pay 1 point each and give support points, too (code 527f98, 527ec8) | same | (inf.) counted from data |
| SYS-89 | Castle recruits | SYS-95. About 6 points a route, so all fit with room for shops | no points | code 451df4 |
| SYS-90 | Mess Hall | One meal a map, +1 or +2 to stats. Half the army until level 3. Meat, beans: Strength. Berries, peaches: Magic. Milk, fish: Speed. Wheat, rice: Defence. Cabbage, radish: Resistance. The cook adds a bonus: Jakob, Peri, Percy and Anna are good; Felicia, Setsuna, Reina, Rinkah, Keaton, Velouria, Arthur and Hinoka are not | same | S010, S012 |
| SYS-91 | Free visits | Lottery once a castle day, free, Arena once a time slot. The Arena stakes resources, not lives. The Hot Spring matters for recruits (SYS-95) | same | S012 |
| SYS-92 | Private Quarters | From Chapter 6. Invites close allies for a support point. **It can lock up on the emulator: save first** (DC-05) | same | S012 |
| SYS-93 | Lilith, accessories, golems, turrets | Matter only in castle battles, so in the three invasions. Accessories also work as support gifts | same | S010 |
| SYS-94 | Floor tiles | Give a tonic, small gold, resources or an odd weapon after battles. Many named weapons come only from here or from other players | **Sold in shops** in small stock | data, S015 |

### Castle recruits

Any **one** of the named buildings is enough, and it must be level 3. They arrive after the next battle.

| ID | Who | Original | With the mod |
|---|---|---|---|
| SYS-95a | The servant who isn't yours (Jakob or Felicia) | After Chapter 15, no building, every route | same |
| SYS-95b | Izana | Birthright after 18, Conquest after 22: Hot Spring | No building. Conquest after 21. On Revelation he is saved and recruited on the maps (`stages-7.md`) |
| SYS-95c | Yukimura | Birthright after 22: a Puppet | No building |
| SYS-95d | Fuga | Revelation after 18: Hot Spring | No building, after 23 |
| SYS-95e | Flora | Conquest after 18, Revelation after 22: Ballista, Launcher or Fire Orb | No building. Revelation after 17 |
| SYS-95f | Extra units | none | Nyx on Birthright, Rinkah on Conquest, Izana on Revelation. Scarlet can survive Revelation if she gained a level before her event |

Source: castle data, code 455610, S012, S015.

### When buildings open

Chapter for level 1 / 2 / 3. Source: data.

| Building | Chapters |
|---|---|
| Armories, Rod Shop, Staff Store | 6 / 13 / 20 |
| Lilith's Temple | 6 / 11 / 16 |
| Records Hall, Private Quarters | 6 / 16 / 24 |
| Travelers' Plaza | 6 / 12 / 18 |
| Lottery, Mess Hall | 7 / 13 / 19 |
| Smithy, Accessory Shop | 8 / 14 / 20 |
| Prison | 8 / 14 / 20, or 21 on Conquest and Revelation |
| Arena | 9 / 15 / 21 |
| Hot Spring | 10 / 14 / 18 |
| Puppets, Golems | 10 / 16 / 22 |
| Einherjar Shop | 11 / 17 / 23 |
| Ballista, Launcher, Fire Orb | 11 / 14 / 18 |

Birthright builds only Hoshidan shops, Conquest only Nohrian, Revelation both.

### Bonuses that need other people

| ID | Bonus | Offline |
|---|---|---|
| SYS-96 | 80 visit rewards and 80 battle rewards | **Not reachable.** They count castles of other players. No route step may need them |
| SYS-97 | **8 path bonuses** | **Reachable at once in this edition.** They count campaigns *owned*, not cleared, and the Special Edition starts at three. 2 Dread Scrolls, 2 Ebon Wings, 2 Dragon Herbs, 2 Boots. Claimed marks sit in the castle data, so each file gets its own set |

Source: data, code 1acd90 (`GetBoughtRouteBonus`, which starts its count at 3 here; rechecked 2026-12-25), 45be70. Which castle screen hands them out was not seen in play; the menu belongs to the bonus lists beside visit and battle bonuses. The mod's author did not balance around them (S015).

### Smithy

Two equal weapons plus minerals make one a step higher: 1, 2, 3, 4, 5, 6, 7 minerals for steps 1 to 7. Level 1 reaches +2, level 2 +4, level 3 +7. +7 takes 128 copies, so +1 to +3 is the practical range. Stones and sacred weapons can't be forged.

| ID | Kind (might / hit / crit) | +1 | +2 | +3 | +4 | +7 |
|---|---|---|---|---|---|---|
| SYS-98a | Original, weapons with critical | 2/0/0 | 4/2/0 | 6/4/1 | 8/6/3 | 11/20/15 |
| SYS-98b | Original, others | 2/0 | 4/2 | 6/5 | 8/9 | 11/30 |
| SYS-98c | Mod, with critical | 1/2/0 | 2/5/2 | 4/5/5 | 6/10/5 | 11/20/15 |
| SYS-98d | Mod, others | 1/3 | 2/8 | 3/15 | 5/20 | 11/30 |

Source: data, S012.

## Money, challenges and invasions

| ID | System | Facts | Mod | Source |
|---|---|---|---|---|
| SYS-99 | Challenges | Birthright and Revelation only, on places already cleared. **The code never places one on Conquest.** At most two new ones after a battle, 20% or less per place, gone after 2 to 4 battles | same | code 3d34f0, S012 |
| SYS-100 | Scouting | Forces a challenge. On Hard and Lunatic it costs **1,000 + 80 x level**, on Normal 200 + 30 x level. Level is the place's own or your progress. A challenge drops a 1,000 gold bag or an item, so on Lunatic scouting buys **experience, not gold** | same | code 53a780, 417208 |
| SYS-101 | Bonus units | Einherjar, bond, guest units and prisoners: 20 in an army, 99 in the Unit Logbook. A full logbook drops the cheapest unlocked entry by itself, so lock the ones you want | same | S010, code |
| SYS-102 | Einherjar Shop | Generic units from 1,500 gold | same | S010, data |
| SYS-103 | Invasions | Three on each route, from Chapters 9, 18 and 27. One time only, with normal experience and permanent deaths. Worth a Dragon Vein Point each | enemies changed | data, S012 |
| SYS-104 | Selling | Each item has its own sell price: seals 500, Silver and Brave weapons a quarter, stat boosters and Arms Scrolls 1,000, Eternal Seal 1,000 | Eternal Seal 1,200 | data |
| SYS-105 | Money per route | Totals in `rates.md` | | |

## Avatar

Base stats 19 HP, 7 Str, 4 Mag, 7 Skl, 6 Spd, 5 Lck, 6 Def, 2 Res (S010). The choice also reaches the Avatar's children.

| ID | Stat | Boon: base, growth | Boon: caps | Bane: base, growth | Bane: caps |
|---|---|---|---|---|---|
| SYS-110a | HP | +3; HP 15, Def 5, Res 5 | small bonus to five stats | -2; HP 10, Def 5, Res 5 | -1 to five stats |
| SYS-110b | Strength | +2; Str 15, Skl 5, Def 5 | +4, two at +2 | -1; Str 10, Skl 5, Def 5 | -3, two at -1 |
| SYS-110c | Magic | +3; Mag 20, Spd 5, Res 5 | same pattern | -2; Mag 15, Spd 5, Res 5 | same pattern |
| SYS-110d | Skill | +3; Skl 25, Str 5, Def 5 | same | -2; Skl 20, Str 5, Def 5 | same |
| SYS-110e | Speed | +2; Spd 15, Skl 5, Lck 5 | same | -1; Spd 10, Skl 5, Lck 5 | same |
| SYS-110f | Luck | +3; Lck 25, Str 5, Mag 5 | same | -2; Lck 20, Str 5, Mag 5 | same |
| SYS-110g | Defence | +1; Def 10, Lck 5, Res 5 | same | -1; Def 10, Lck 5, Res 5 | same |
| SYS-110h | Resistance | +1; Res 10, Mag 5, Spd 5 | same | -1; Res 10, Mag 5, Spd 5 | same |

- **SYS-111 Talent.** Sets the second class and what the Avatar lends to a partner or friend: Cavalier, Knight, Fighter, Mercenary, Outlaw, Samurai, Oni Savage, Spear Fighter, Diviner, Monk or Shrine Maiden, Sky Knight, Archer, Wyvern Rider, Ninja, Dark Mage, Troubadour, Apothecary (S010).
- **SYS-112 Good fits (inf.).** Speed or Strength as boon, because following up decides Lunatic fights and the Yato and Dragonstone are both usable. HP, Luck or Magic as bane when the Avatar fights with swords. Defence as bane is unsafe with "Corrin falls" on every map.

## Files, saves and difficulty

| ID | System | Facts | Source |
|---|---|---|---|
| SYS-115 | Slots | This edition has **nine** save slots, three pages of three | code 1788f0, 214768 |
| SYS-116 | Where to save | After a chapter, in My Castle, and on most preparation screens. Chapter 6 has no preparation screen | data, S010 |
| SYS-117 | During a battle | Classic offers only a **Bookmark**, for a break. The real battle save belongs to Casual and Phoenix. A bookmark is never a retry | game text, code 351868 |
| SYS-118 | Game over | Offers a restart from the last save | game text |
| SYS-119 | Last saves | Original: saving and the castle are switched off before the Endgame on every route, **and before Revelation Chapter 17**. Chapter 27 with the Endgame, and Revelation 16 with 17, are one sitting each: a death in the second costs both. Mod: the lock is removed on all four | DAT-26 |
| SYS-120 | **The Chapter 6 choice** | After Chapter 5 the game offers a normal save, and that file leads into the choice. Saving there also writes one hidden **Branch of Fate** file | code 33eb74, S012 |
| SYS-121 | **Branch of Fate** | A title menu entry that appears once that file exists. It loads the state from before the choice: Avatar, units, items, difficulty and mode of that opening. There is **one** such file. A run that itself started from it does not overwrite it; a new opening from Chapter 1 does | code 43d898, 44307c, 1b6048 |
| SYS-122 | Three campaigns | Play Chapters 1 to 5 **once** with zero losses, save after Chapter 5 in three slots, and start each route from its own copy. Branch of Fate is the backup. For a different Avatar, start a New Game | (inf.) from SYS-115, 120, 121 |
| SYS-123 | Difficulty | Can be lowered from the world map, **never raised**, and it cannot be undone. The classic or casual mode sits on the same screen; whether it can go back up is **OPEN**. Don't open it | game text, S010 |

### What carries between files

| ID | Thing | Carries | Judgement |
|---|---|---|---|
| SYS-125 | Money, items, supports, castle | No | Each route stands alone |
| SYS-126 | Path bonuses | Every file has its own | Intended reward. Allowed. Note it as optional power |
| SYS-127 | Unit Logbook | Yes: registered Avatars, prisoners and Einherjar can be hired in another file for gold | Intended system. Useful late, not needed. Guests have no supports |
| SYS-128 | Skills | A copy of the **same** character sells its skills (SYS-54). Offline that means your own registered Avatar | Intended. Costly |
| SYS-129 | Seen supports | A shared record of reached supports sits in the global data, outside the three files (code 20c6c8) | Useful for a support-log goal |
| SYS-130 | Renown | Does not exist in Fates | |

## Paid DLC, in one table

Details: `stages-11.md`, `stages-12.md`.

| ID | Fact | Source |
|---|---|---|
| SYS-135 | The Dragon's Gate opens after the Chapter 6 choice in all three campaigns | S010 |
| SYS-136 | **On Conquest, own-army DLC maps give no experience, except Boo Camp.** On Birthright and Revelation they do. Fixed-team maps give none anywhere | DLC scripts (`ChapterSetExpMode`), DAT-29 |
| SYS-137 | Own-army maps use your save: a unit lost there on Classic is lost for good | DLC scripts |
| SYS-138 | They scale with story progress, so early visits are the easy ones | DAT-21, DLC data |

## Exploit check

Allowed, because the game offers it: repeating DLC maps, blocking arrival tiles, predicting the guard gauge, Dual Strikes, class changing for skills, logbook units, path bonuses, copying a save file from the title menu.

Not used:

- Moving the system clock to refill the castle. Six real hours or one battle do the same.
- Taking gold, items or statues from faked visits or edited castles.
- Bookmark copies, or any emulator state.
- Resetting for castle floor tiles or lottery prizes. Allowed by the game, but not worth route time.

## OPEN items

| Item | Tried | How to settle |
|---|---|---|
| SETTLED: when the Prison allows the next attempt (SYS-80) | Read the menu check and the attempt itself; the reset was not found | Watch the menu after one battle |
| SETTLED: Dragon Vein Points from DLC maps (SYS-88) | Serenes, wiki; no page says | Note the count before and after one DLC map |
| Anna's top support with a male Avatar (SYS-61) | Code and Serenes disagree | Check her support list in play |
| Changing Classic to Casual and back (SYS-123) | Game text only shows a warning for changes that can't be undone | Not needed; the route never uses it |
| The place where path bonuses are claimed (SYS-97) | Code names the menu, no written page describes it | Look in the castle once it opens |
| Experience modes 2 and 3, which weaken experience | Found in the code; no map script sets them | Likely visits to other castles (inf.). Compare one challenge kill with `rates.md` |
