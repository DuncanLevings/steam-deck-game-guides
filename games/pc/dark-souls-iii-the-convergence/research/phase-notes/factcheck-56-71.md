# Fact-check, phases 56 to 71 and handbook 14 to 16
DATA = decoded files of the mod, compared with the unmodded game.

## Fixed
| Step | Was wrong | Evidence | Fix |
|---|---|---|---|
| 56-ariandel-3-boss | Thrusts and slashes named as the best types | bossres npc 607100: fire -10, thrust and lightning 0, slash and magic 10, standard, strike and dark 30 | Fire best, thrusts and lightning in full, slashes and magic lose a tenth |
| 57 intro | "Two weapons and a ring" | The steps give three weapons | Three |
| 58-dreg-1-lily | "Throws lightning" | CharaInit 32800: Gold Leaf Wand, Crystal Sage's Rapier, Flash, Twisted Sphere of Light | Light sorceries and a rapier |
| 59-dreg-2-posi | "Heavy physical blows" | CharaInit 21940: Stone Carthus Shotel, Gravel Spray, Boulder Heave, Stifled Flame | Curved sword and earth magic |
| 60-ringed-1-bridge-loot | Two crystal lizards "along it and under it" | Lizards of m51: only one near the bridge, on the path below it (-445,-32,-427) | One lizard, on the lower path |
| 60-ringed-1-frayed-blade | Jester Prod called a magic user, name not hidden | CharaInit 33900: a Returning Axe, no spells | Throwing axe, name in a spoiler |
| 61-ringed-2-altar | Side of the entrance unknown (verify) | Door 5101615, event 20005610: area "one-way door OPEN" at -491.4, "CLOSE" at -489.9. Opens from the passage where the White Preacher Head lies. Altar and the 2 Twinkling are in the room under the bonfire room | Way written, verify removed |
| 61-ringed-2-paired | Doubt about the knight's place (verify) | Entity 5100240 (lot 62600230, 100%, once) moved from the church forecourt (-389,-61,-376) to the swamp side (-493,-116,-359), 19 m from the Dragonhead Greatshield. None left in the forecourt | Verify removed |
| 62-midir-trade | Sent the player back to the Church of Filianore and the egg, neither reached yet in the new order | Phase order | Go on to the church in the next part |
| 63-euclus-ready | "A knight with two greatswords may stand here" | Same entity as above | Points to the step of Part 61 |
| 64-gael-fragment | Tree inside or behind the ruin unknown (verify) | Map pieces of m51_01: two long walls, a half circle of walls (58 to 65, 112 to 123) round the fragment (67,119). Shira starts at the other end (93,129) | Inside, in the rounded end. Verify removed |
| 68-farm-1-sages | Other way to the altar than in 08 and 64 | 08-settlement-3-courtyard, 64-gael-divine-blade | Undead Settlement, upper lift |
| 68-farm-1-spears | Monument "next to the bonfire" | See 61-ringed-2-altar | In the room right below it |
| handbook 15 | "The dark figure behind the arena" | Event 14105815: a prompt 5 m from the bonfire | A dark glow a few steps from it |
| handbook 15 | 88 hours | Sum of the estimates of phases 00 to 71: 89 h | 89 |

## Checked and right
- All prices of 56 to 68 against the shop data. Sums: 65 388,000; 66 80,000; 67 85,000; 68 315 tokens and 156,150 souls, 27 goods.
- Loot of the painting, the Dreg Heap and the city, lot by lot. No gates changed in m45 and m50; in m51 one new door (the altar's).
- The painter is in the attic once the library stair is down, she was talked to, and the player has been on the floor under the chapel (events 14505710 to 14505712). That has happened by 57.
- Order of 62 before 63: ring, shrine, arena and slab are all reached from Ringed Inner Wall and Shared Grave, both lit by then. Shira's slab comes before the egg.
- Handbook 16: every list number against coverage.json. All hb: and step: links of the block have a target.

## Outside this block
- 51-shrine-4-bonfire says 12 bone shards with one in "the shrine's own tower"; 16-collections and the coverage have 11 with a source.
- 86-r2-kiln and missables.md still say the dark figure is "behind the arena".
- Handbook 11: Ludleth leaves when you travel to the Kiln (event 14005110), not at the last cinder.

## Not checkable
- How often a soul drops from a statue's boss, how hard each fight feels, and whether single walls and ledges can be walked as written.
