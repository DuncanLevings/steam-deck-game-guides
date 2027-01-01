# Fact-check: phases 13 to 25, handbook 06 to 10

Evidence: decoded placement, shop, spell, lot, event and resistance data (tools folder), the map-part lists of both versions, and the finished unmodded guide for places where both maps put the same item on the same spot.

## Fixed

| Where | Was wrong | Evidence | Fix |
|---|---|---|---|
| 18-cathedral-2-estus | Placed the shard outside the chapel, at the unmodded spot | This version has it at -260,-206,-596: the old bonfire spot at the altar, 3 m from Gael | Title, place and lines rewritten |
| 18-cathedral-2-flame | Way in marked `verify` | Flame and sleeping lizard lie between side door 3501488 (sunk, so open) and grated door 3501462 below the lift | Route written, `verify` removed |
| 17-cathedral-1-lift | No warning that the way from the lift to the chapel passes the sleeping lizard | Same positions | Warning and way back added |
| 18-cathedral-2-bow | No mention of the robed men beside the bow | Devout Bombers and a patrol 1 to 22 m away | Line added |
| 24-shrine-2-tomes | List left out the Sage's Scroll (12 makes handing it in optional) and the Blessed Lightning Tome (found in 10, no hand-in step); both would be lost at the next playthrough | phases 10 to 23, spell needs | Orbeck and Edyrem added |
| 20-farron-1-twinblades | Route marked `verify` | Armour and swords lie exactly where the unmodded game has them; its guide has the route | Hallway on the left, then drop; `verify` removed |
| 15-wolnir-nether | Promised a false wall | No numbered false wall within 30 m: the only new one is by the pillar hall. Ring is on the bonfire's floor level, on the side away from the gate | Title, area end and lines reworded; `verify` kept, narrowed |
| 15-wolnir, first area | `ends` text | Follows the new title | Changed |
| 19-deacons-boss | Promised Sirris's sign without its condition | Sign event in m35 waits for flag 70000008 | Condition added |
| 20-farron-1-hut | "Nobody has written up how she fights" | Brief | Neutral wording |
| 23-watchers-sceptre | "Along the side" gave no side | Sceptre 32 m right of the doors, same height; unmodded sign position confirms the handedness | Right side named, guard mentioned; `verify` kept |
| 25-patches-shard | Nothing said to burn the shard | 25 has no other burn line | Line added |
| 20-farron-1-golden-scroll | "Its door is unguarded" | Two Lycanthropes stand at the entrance, 10 m from the Twinblades on the same floor | Warning added |
| 20-farron-1-buckler | No enemies named | Hunters stand 7 to 20 m from the buckler | Warning added |
| Handbook 10 | Basilisks in the Catacombs | All 15 of that map stand in the Demon Ruins and Chaos Citadel | Removed |
| Handbook 08 | Rejuvenation Potion implied one reagent | Recipe takes two | Corrected |
| Handbook 09 | Beheaded Knight: fire listed as a good choice | An effect on him cuts fire 25%, physical and lightning 35% | Fire removed, note added |
| Handbook 09 | Lilianne listed before the Vessel | The Vessel is fought first | Rows swapped |
| Handbook 09 | Five fights resist both dark and magic | The demon pair does too (20% each) | Six |
| Handbook 09 | No row for the Frigid Wyvern, though 38-anor-londo-wyvern links here | bosses.json | Row added |

## Verifies left

- 15-wolnir-nether: whether anything hides the ring.
- 15-wolnir-boss: what the animation at half health changes.
- 19-deacons-talisman: the whole walk by lever and bridge. The spot is the platform where the unmodded Patches stood.
- 20-farron-1-buckler: unmodded soul item on the same spot, 21 m from the Golden Falcon Shield, but no written route. Seven hunters stand around it.
- 20-farron-1-holy-tome: depth of the mud.
- 22-farron-3-bow: no ladder or lift to the tower top in the object list.
- 23-watchers-sceptre: the path only; the side is settled.
- 25-patches-serpent: the body lies about 2 m above the walkway floor, 10 m from the unmodded ring chest.

## For others

- research/to-confirm.md: drop 18-cathedral-2-flame and 20-farron-1-twinblades, update the texts of 15-wolnir-nether.
