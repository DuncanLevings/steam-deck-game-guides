# Systems

Sources: S005, S006, S014 (Hard-mode walkthrough), disc data. This is the handbook outline. The handbook must teach each one from zero.

| ID | System | Opens | What matters |
|---|---|---|---|
| SYS-01 | Four parts, three armies | From the start | Part 1: Micaiah's Dawn Brigade. Part 2: Elincia, the villagers, Geoffrey. Part 3: Ike's mercenaries, with Micaiah's and Elincia's side maps. Part 4: three mixed groups, then one tower team. Each army keeps its own convoy, gold and Bonus EXP while apart (per-chapter details in the stage files) |
| SYS-02 | Tiers and promotion | L10+ with an item, or L20 then 100 EXP | Beorc have three tiers. Master Seal: tier 1 to 2. Master Crown: 2 to 3. Holy Crown: Mist only. Reaching L21 promotes without an item in the US version. Micaiah, Sothe and Ike promote only through the story |
| SYS-03 | Laguz | 1-5 onward | Levels go to 40, no promotion. Gauge fills and drains; an untransformed laguz is nearly helpless. Olivi Grass, Laguz Stone and Laguz Gem fill it. Wildheart keeps them half-transformed. Royals stay transformed |
| SYS-04 | Satori Sign and mastery skills | Part 4 | Beorc learn theirs at tier 3; laguz need a Satori Sign |
| SYS-05 | Skills and capacity | Base, 1-4 onward | Each class has a capacity (15 to 60 in the data). Removing a skill turns it into a scroll. A character's own starting skill costs 0 until it's removed; that discount is lost for good. In Part 2 the skill menu is closed on both difficulties (S014, the wiki and the Normal playthrough) |
| SYS-06 | Bonus EXP | Base | Always raises exactly three stats, and prefers nothing: capped stats are skipped, so it is best on a unit with several capped stats. Normal cost for a full level: 50 x level + 50, where tier 2 counts +20, tier 3 counts +40 and laguz levels count x1.5. Hard doubles the cost and halves the income |
| SYS-07 | Buddy supports | Base | Anyone can pair with anyone, one partner each. 50 points a level. Points: deployed together (about 15), starting a turn side by side, healing, carrying, shoving. Bonus within 3 tiles, sum of both affinities, times 1, 2 or 3. **Earth gives +7.5 avoid a level: two Earth units at A gain 45 avoid** |
| SYS-08 | Bond supports | Fixed | +5 or +10 critical and dodge when adjacent. 45 pairs in the data, plus Path of Radiance A supports |
| SYS-09 | Affinity per character | Status screen | In the data for every unit. Earth: Ike, Ena, Oscar, Volug, Caineghis, Tanith, Zihark, Nolan, Fiona, Lucia, Renning |
| SYS-10 | Weapon triangle | Easy and Normal | Swords > axes > lances > swords; fire > wind > thunder > fire; anima > light > dark > anima. **Off on Hard** |
| SYS-11 | Height | Maps with ledges and stairs | Attacker above: +50 hit, +2 damage. Below: -50 hit. Riders can't climb ledges. The strongest safe position on Hard |
| SYS-12 | Biorhythm | Always | Up to +/-10 hit, avoid and skill chance; +/-20 when searching for hidden items. Herons change it |
| SYS-13 | Heron songs | With a heron | Vigor gives another action. Untransformed / transformed targets: Rafiel 4 / 4, Leanne 2 / 2, Reyson 1 / 4. More songs at levels 15, 30 and 40 |
| SYS-14 | Shops, bargains, forge | Base, 1-4 onward | Bargains are one-off. Forging can take a Coin, which draws one of 12 cards (`data.md` DAT-13). Shop lists for all three difficulties are decoded |
| SYS-15 | Shove, Smite, Rescue, Canto | Always | Rescue if the carrier's weight minus 2 is at least the other's weight. Mounted units can't be carried. No Shove for riders |
| SYS-16 | Hidden items | 4-Prologue onward mainly | End a move on the exact tile. Chance = Skill + 60 for thieves + biorhythm. The Japanese "search again" bug was removed from the US version, so S014's trick of repeating a search in one turn does not apply. A failed search leaves the spot open for another unit or a later turn |
| SYS-17 | Stealing | Thieves | Needs more attack speed than the target and Strength above the item's weight. Equipped or locked items can't be taken |
| SYS-18 | Doubling, damage, critical | Always | Double at 4 more attack speed. Effective weapons triple weapon might. Critical triples damage |
| SYS-19 | Weapon ranks | Always | E to SS; thresholds 1, 31, 71, 121, 181, 251, 331. SS weapons need SS rank |
| SYS-20 | Terrain, fog, ledges, doors | By map | In the stage files |
| SYS-21 | Difficulty rules | Hard | `difficulty.md` |
| SYS-22 | Saves | Base, preparations, mid-map | Battle Save (Normal) can be reloaded; Suspend (Hard) is deleted when loaded. Clear Data is saved after the epilogue and started again with Continue |
| SYS-23 | Second playthrough | Clear Data | `difficulty.md` DIF-06 to DIF-07 |
| SYS-24 | Transfer | New game | `transfer.md` |
| SYS-25 | Fluids and pitfalls, lava, laguz-only maps | By map | In the stage files |

**Exploit check.** Nothing above is a bug. S014's repeated treasure search is one, was fixed in this version, and is not used.
