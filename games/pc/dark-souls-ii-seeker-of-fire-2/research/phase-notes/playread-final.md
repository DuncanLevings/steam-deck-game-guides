# Final play-order read of the rewritten parts (2026-12-30)

Read in full: phases 02 to 06, 11 to 14, 21, 22, 26, 28 to 30, 38, 48 to 52, 67 to 73, 80 to 82, plus both video notes. Nothing was played. "Walked" means a route on the decoded map models.

## Fixes

| Step | Problem | Evidence | Fix |
|---|---|---|---|
| 69-r2-wharf-straid | **Dead end.** The ship's side leads to McDuff's Workshop, but the ladder to Straid's short way is on the far side of the cracked wall, and that wall is whole again in a new playthrough. McDuff's door needs the Bastille Key | Breakable wall 10161045 (type 370, same script family as the Forest wall 10101300) at (-87,-0.5,597), between the bonfire (-87,-1,601) and the foot of the stairs (-87,-0.5,592). Ladder at (-92,7.6,560), above the stairs. Walked: The Tower Apart to the ladder, level, no drop. 70-r2-bastille-demon already says the barrel must be pushed again | Starts at The Tower Apart. Phase intro changed. Fallback kept |
| 81-r2-shulva-water | Said a fire-throwing invader waits before the guards' fight | The Jester's trigger zone is at (5,-38,-90), at Sanctum Outskirts, across the lake and past the guards | Threat and plan line removed |
| 81-r2-shulva-water | Left out the second button, which opens the door to the bonfire | 50-shulva-2-spikes | Line added, links to the two steps of the first playthrough. Bow added to the intro |
| 50-shulva-2-sentinels, -dance | Didn't mention the boss mist | See below | Mist named. Magerold's sign added: summon body 714 is tied to the guards' event |
| 49-shulva-1-key, 81-r2-shulva-key | The Aged Feather returns to the last bonfire you rested at, but the step only said "light" | handbook 04 | "and rest"; way back over the bridge spelled out |
| 49-shulva-1-key | Someone who skipped the optional chests meets the priestess unwarned | 49-shulva-1-chests | One sentence |
| 05-forest-3-dragoncrest | Offered the Aged Feather, which comes in Part 46 | 46-aerie | Homeward Bone only |
| 04-forest-2-locked-wing | Fallback wanted the Silvercat Ring before it can be bought | 06-town-1-cat | Says to wait for Part 6 if it wasn't the gift |
| 29-freja-dust-burn | Can't be finished if the chest wasn't reachable | 29-freja-dust fallback | Fallback line, done line |
| 68-r2-start-giant | Two ladders in the yard, not said which | Ladders at (51,-16,-217) and (61,-17,-227) | "not the one to the bonfire" |
| builds moonlight-knight, sorcerer (2) | Great Soul Arrow linked to the wrong tower step | Tick is on 13-bastille-2-straid | Links |

## The mists in the Sunken City

| Object | Place now | Owner | Meaning for the steps |
|---|---|---|---|
| 50350603 | (-70,-42,-84), edge of the lake | Ruin Sentinels (flag 535000091, same as boss event 5030020) | Entrance to their fight. The walk from Hidden Sanctum Chamber goes straight through it. Crossed only in 50-shulva-2-sentinels |
| 50350604 | (-14,20,49), past the key in the cave | Ruin Sentinels too, their other mist | Row type is that of an exit mist, so probably can't be passed (INFERRED). Off the path to the key |
| 50350608 | (-83,-44,-53) | Not a boss: plain mist row, its flag is not used in the script | No floor near it on the models, below the lake floor. Parked there. No step meets it |
| 50350600, 50350610 | unchanged | Elana | - |
| 50350609 | unchanged | Sinh | - |

Sanctum Outskirts lies across the lake, behind the guards. Sanctum Interior is on another branch, reached by the lift and the drops. No step crosses a boss mist before its fight and no fight is missing.

## Checked, no change

- Order, bonfires and keys: Iron Key, Soldier Key, Antiquated Key, Bastille Key, Tower Key, Eternal Sanctum Key, Dragon Stone, Branches, Lockstones, Ascetics, wedges and fragments (38 and 52 add up to 11).
- Video: 03 and 04 (part 3), 12 and 13 (parts 13 and 14), Cathedral up to the Ring of Restoration (part 12), Shulva entry and key before door (GM3). The drowned hall is on no video.
- `ends` match everywhere; estimates of the read parts are within 5 minutes of the phase and never over 90.

## Open

- Whether the wall by the workshop is whole again in the second playthrough: from the files and the unmodded rule that shortcuts close.
- Outside this read: the steps of 00-setup add up to 85 minutes against 50, 37 to 92, 54 to 93 (both phases say 90).
