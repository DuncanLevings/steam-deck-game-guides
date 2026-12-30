# Check of the late route moves (2026-12-30)

Independent read of 49 to 52 and 80 to 82 after the key, bridge and second-playthrough moves. All ways come from decoded map files. Nothing here was played.

| Step | Problem | Evidence | Fix |
|---|---|---|---|
| 49-shulva-1-ghosts, -wheel, -spikes; 50 from -spear on | Can't be reached without the Eternal Sanctum Key, which the route fetched only in part 51 | Door object 50350400 moved from the chest room's doorway (-72.9,2.1,-50.6) to the archway into the altar room (-76.4,2.1,-42.7), turned 90 degrees. The walk from the first room to the altars passes through it, no other way found. Script still asks for the key. Video GM3: key at 2:18, door at 2:23, guards after | -ghosts now sends the player to 51-shulva-3-door and -key first, then uses the key |
| 51-shulva-3-key | "Ladders from Sanctum Interior to the insect room" don't exist | Added ladders end in the corridor at the top of the broken stairs. The old tool took ladder-named decoration for ladders, gave all the same height and counted ceilings as floor | Way rewritten: open chest room, three ladders, Hitokiri, bridge, Priestess' Chamber |
| 51-shulva-3-key | "Step off the lift halfway, key a few steps in" is wrong | The halfway ledge is 2.8 m below the key's cave: a one-way drop out of it | Now the fog beside the bonfire, second fog, four ladders, cave to its end (continuous walk; the boss fog that closed it is moved off the path) |
| 51-shulva-3-key | Patches missing; Ascetic called "much deeper" than the key | Patches at (-37,32,11); chest (-76,23,93) is before the last ladder | Added; Ascetic is now on the way |
| 51-shulva-3-door | Said the chests need the key | The chest room's doorway is open now | Rewritten, stays optional, comes first |
| 50-shulva-2-spear | "Pass the locked door" | Spear alcove (-89,0,-52) is off the altar room, behind the door | Text, title and `ends` |
| 81-r2-shulva-enter, -roofs, -water | "You don't need the key again" | Same door, same key check | New step 81-r2-shulva-key (18m); Priestess' Chamber gets lit there |
| 81-r2-sanctum-climb | Same missing ladders; Dragon Stone and Interior detour pointless | As above | Now a 4m return to Priestess' Chamber. Part 50m to 32m |
| 81-r2-shulva-enter | Statues said to be in the tree cave | The nearest statue creature is on a ledge outside (-2,28,30) | Reworded |
| 14-crowns, The Sunken City | No word of the key | - | One line added |

Checked and right: the three guards belong to Priestess' Chamber, so an Ascetic there brings them back; they leave the Dragon Stone again; the bridge step in 50; the lift to Sanctum Walk used in 51-shulva-3-orb; order of 81-r2-shulva and 81-r2-sanctum; `ends` and step links.

Open:
- The key steps carry part 51's ids but are played in part 49. Moving them needs new ids and moves -wheel and -spikes to part 50, because 49 is full.
- Whether the door and cave behave in play as in the files. Flagged in 51-shulva-3-key and 81-r2-shulva-key.
- 81-r2-shulva-key is new: ids.lock.json and the search data need the normal content build.

**Afterwards (main session):** the key steps now have ids in part 49 (49-shulva-1-chests, -key), the wheel and spike steps moved to part 50, and the bridge and the guards' trade to part 51. No ids were published before this.
