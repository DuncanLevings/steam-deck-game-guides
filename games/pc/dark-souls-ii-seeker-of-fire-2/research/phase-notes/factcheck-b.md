# Fact-check, block b (phases 11 to 21)

Evidence: `find.mjs map`, `list.mjs full`, `spawndiff.mjs`, `objdiff.mjs`, enemies.json and map objects compared with the unmodded game by position. Enemy names marked (I) are inferred from the unmodded walkthrough of the same spot.

## Fixed
| Step | Wrong | Evidence | Fix |
|---|---|---|---|
| 11-town-2-pack | Read as if Melentia sold Torches for 4,000 | Shop: Lockstone 4,000, stock 3; no Torch | Reworded |
| 12-bastille-1-chest | Prisoners below the window explode | 1270 (ordinary hollows) stand there; the exploding type is 1250 | Reworded |
| 12-bastille-1-barrel | One jailer | Two (3020), plus a royal swordsman | Added |
| 12-bastille-1-yard | No jailer | 3020 at -136,-1,615 | Added |
| 12-bastille-1-well | A shadow may ambush you | 123004 is not placed in the mod | Removed |
| 12-bastille-1-shard | Hidden wall "close to the lift", hunter forms on entering | Wall 10162323 at -119,23,576, chest -114,23,572, hunter -109,23,577 | Far end of the floor; hunter by the chest |
| 13-bastille-2-key | Key first sought from the ladder room | Hidden wall 10162317 at -165,7,557, key 4 behind it, effigy chest and one 1250 prisoner in the same strip; it is the left wall at the stair top in the unmodded walkthrough. The ladder room's wall (-160,7,536) is at the other end | Rewritten, verify removed |
| 13-bastille-2-way | "About five" swordsmen | Fewer on this path | "Several" |
| 13-bastille-2-quarters | Exploding prisoner in the passage | 1270 there now | Reworded; Titanite Shard added |
| 13-bastille-2-tower | A swordsman behind the hidden walls | 152011 at -135,16,610 gone | Removed |
| 14-belfry-luna-bell | Four fighters | Five at roof height, one with 1,680 health | Reworded |
| 15-sinners-rise-water | Vague line about the unmodded game | Five 1550 in the lower cells, two 1250 above | Reworded |
| 16-copse-1-ruin | Lifegem and Poison Moss on a ledge under the roof | Corpse 10236080 moved to -242,28,42, at the old bonfire's place | Moved to the fallen tree; Titanite Shard added |
| 19-harvest-valley-gate | Two sorceresses on the ramp | One, and a hammer worker (I) | Fixed |
| 19-harvest-valley-hail | No warning of two sorceresses by the lizards | 316001 at -570,44,429 and -577,44,424 | Added |
| 19-harvest-valley-pit | Three Large Shards, one Effigy | Four and two | Fixed |
| 20-earthen-peak-flame-weapon | No enemies named | 1390 and two 1240 there | Added |
| 20-earthen-peak-burn, -pate; 21-mytha-climb | Spear guards | 3120 is gone from this map: sickle workers 1390 (I), a sorceress, or puppets 1240 | Fixed |
| 20-earthen-peak-spells | No enemy at Sacred Oath or the greataxe; claws "beside" the chest | 139001 at -552,77,509, 316001 at -568,71,513; claws 13 away, taken first on video | Added |

## Verify flags
- 13-bastille-2-key: settled (above).
- 12-bastille-1-shard: kept, narrower. Tried objects, spawns, video notes, one web search. Only the walk from the lift is open.

## Conflict settled
- Garrulous Miser: the talk script gives lot 1704000 on flag 102174, which the unmodded research ties to the longest ladder. endgame.md's "20,000 souls" is not supported by the script.

## Not checkable from the files
- Pots, traps, jumps, drop routes and boss moves: unmodded walkthrough and video only.
- Summon signs: placed bodies only. Whether the roaming hunters leave when you do.
- Skeleton Lords fight that won't end: no cause found.
- Numeric enemies have no names in the files.
