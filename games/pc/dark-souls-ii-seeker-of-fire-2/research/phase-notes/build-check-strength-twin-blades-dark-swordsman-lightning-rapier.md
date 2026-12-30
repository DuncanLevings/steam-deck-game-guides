# Build check: strength, twin-blades, dark-swordsman, lightning-rapier, keep.json

2026-12-27. Checked against the decoded tables, talk scripts and phases. Per-boss sums use bossdps.mjs's method; nothing was played.

## Confirmed
- **Levels:** every bracket and full stat list recounted from the class start. All sums match their level; the tops were compared with level-pace "Plan on".
- **Dark swordsman, Sunset Staff:** Felkin stands at Undead Refuge from phase 16. The gift checks 20 Intelligence and 20 Faith, plus not given yet and him alive (talk_m10_23, NpcInfoParam 7700: 8/8 for the shop). Level 58 for that, 60 for the staff's 22; the plan is 62 at the end of 22. Six Twinkling Titanite for +3: about ten are out by then.
- **Skipping the reset leaves no gift open.** Gates: Carhillion 30 INT, Licia 30 FTH, Felkin 20/20, Cromwell 35 FTH. The build has 30/35 real points at level 124, against 142 planned for 59.
- **Rapier:** the class called Thief here (Bandit in the table) starts with it. The reset numbers of all four builds add up.
- **Targray:** one Boltstone, 4,000, no unlock flag; the shop opens on the next talk after joining, for members only (talk_m10_31, script 7850). A former member is asked back without a Token of Fidelity (flag 200901 is tested before the token).
- **keep.json:** all 15 `where` steps give the item, requirements right.

## Fixed
| Where | Finding | Fix |
|---|---|---|
| keep.json, Dark Sword | "Part of its damage as dark" is false: 280 plain, 0 dark | Reworded |
| keep.json, twin-blades | "Locked wing" needs no key here | "Wing behind the mist" |
| dark-swordsman | Heal needs 12 Faith, the build stays at 10 until the 45 to 60 bracket | Ring of Prayer (class ring) kept on |
| dark-swordsman | Free staff needs 10 INT, text said 8 | Reworded |
| dark-swordsman, 88 to 103 | Spells listed need more than its four places | Says what to take out |
| dark-swordsman, dark stones | One of eleven Aerie lizards drops one, not all. The Pursuer in the Undead Crypt (318031) always does, and a chest there has one | Reworded |
| dark-swordsman | Lightning Sword left out (+250 flat, about 820 against 662 for Great Lightning Spear) | Added as close-range option |
| twin-blades | Boltstone bought in 24, after leaving the covenant: works, but costs a trip and rejoining | New step twin-blades-boltstone in 22; the later step keeps the way back |
| twin-blades | Lightning "a quarter more": +25% on the status page, about +8% at 30% resistance (+6), +4% at +10 | Grants line reworded |
| twin-blades | Hammer +5 "keeps up": about 326 to 384 on neutral bosses. Ruin Sentinels: hammer ahead, 416 to 388. Aldia: blades 382 to 229 | Reworded |
| twin-blades | Big weapon "nearly twice" per swing: about 1.5 times on neutral bosses | Reworded |
| lightning-rapier | Mytha: hammer +3 286, plain Rapier +6 about 248 per hit | Either weapon |
| lightning-rapier | Freja: hammer about half ahead, not a quarter | Reworded |
| lightning-rapier | Ice Rapier "stays behind": its strong attack throws ice with +440 flat magic at x1.44 | Described as worth a try |
| lightning-rapier, dark-swordsman | `verify` on Targray's stone | Removed, settled above |
| strength | Greatsword +10 is about 7% ahead of the crusher on neutral bosses (637 to 593), behind where blunt is best. At +7 it already beats the crusher on Aldia | Said so |

## Bone Crusher against Large Club
At equal level 422 to 397 (+6) and 553 to 528 (+10), same moves: about 5%. Durability 180 to 100, weight 15 to 12. Reaching +6 again costs 7,800 souls and 12 stones. The build now says keeping the club is a fair choice.

## Rapier against Mace
At +10, 28 Faith: Mace 385, Rapier 365 on the status page. Per hit the Mace is ahead on most bosses, by about 10 to 35%; the Rapier wins where stabs are the weakness. The build's warning is right. Swing speed stays unmeasured.

## Open
- Whether ring bonuses meet a spell's needs: true in the unmodded game, not traced here. It matters for Heal with the Ring of Prayer.
- Wear and real strength of the Ice Rapier's shot; Sunlight Blade on an infused weapon; the lizard's tunnel in the Grave of Saints (keeps its verify).
- Equipment load was not recomputed.
