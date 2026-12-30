# Recheck of directions read from the map files

Two jobs. Method: a walker over the real models (true model of every placed object, only floors that face up, no drops through solid floor, ladders by model, headroom checked), run on the mod's own placements. Then each door, wall and gate the mod moved was compared with the steps of both playthroughs. Nothing here has been played.

## Serious

- **Forest, the way to Soldiers' Rest (03, 04, 68).** The breakable wall that stands beside Cardinal Tower in the unmodded game (object 10101300, model o10_2249, with a broken state) is placed a second time in the doorway between the small room and the fallen tree (58,-11,-211). An explosive barrel stands beside it on the tree side (59,-11,-213). A solid copy closes the old hole by the tower. So the small room has no way out to the tree until the barrel is set off from the tree side. The open way is the mist (10100631), stairs, dark corridor, doors 10100405 and 10100406, the building with Emit Shock, the yard, and an added ladder (61,-17,-227) to the bonfire. This also fits the video (part 3, 13:32: a new bonfire with a loop back to an earlier one). Steps rewritten; the Pharros reading of 10101300 was wrong. The Bloodbite Ring's stone face is another object (10101610) and has not moved.
- **Lost Bastille, the locked rooms (12, 69).** Two doors have new places. The Antiquated Key door (10160400) moved from the well yard to (-112.5,3.9,585), upstairs above the big room. A Bastille Key door (10160453) moved to (-145.2,0.7,578.2), between the crossbow room and the big room. So the old way (well yard, ladder, crossbow room, big room) stops at a door whose key comes one part later, in both playthroughs. The mod's own way: an added ladder on the wall at the top of the slope above McDuff's Workshop (-91.9,7.6,560.4), a small room, a passage to the Scimitar chest, the Antiquated Key door, and a ladder down into the big room with Havel's Ring and the caged lift. Walked on the models from end to end. Video part 14 agrees (31:45: the Antiquated Key door "leads down the same ladder", then Havel's Ring, Replenishment, Straid). Both steps rewritten.
- **Lost Bastille, McDuff (12).** The Bastille Key door 10160444 moved to the doorway beside the workshop bonfire (-83,-0.5,599.4). A copy without a lock stands in his old door at the foot of the stairs (-86.9,-0.5,592). Video parts 13 and 14 show McDuff and his chests reached long before the Bastille Key, so the copy opens. The step now sends the player to that door, with the key as fallback.
- **Archdrake Mace and Shield (12).** The wall that the barrels blew open (o16_9020) lost its event number. The side room looks sealed. Taken out of the step; nothing on the checklist is in there.

## Doors without a lock row

The mod often puts a plain copy of a door (object number 0, or a decoration number) where a locked door used to stand. No file says whether such a copy opens. For it: the McDuff case above, and a copy that stands right in front of the Lower Residential bonfire in Eleum Loyce. Against it: nothing. Doors that matter and rest on this carry a flag or a second way: Dark Assault's room (28), the Bone Dust chest (29), McDuff (12), the well yard (12).

## Job 1: directions read from the map files

| Step | Result | Change |
|---|---|---|
| 03-forest-1-soldiers-rest | Wrong | Rewritten, flagged, fallback |
| 04-forest-2-locked-wing | Wrong reason, right place | Rewritten: the player already came through in Part 3 |
| 05-forest-3-dragoncrest | Holds. Two real added ladders whose tops match the two upper floors. Inside of the tower partly missing from the meshes | None |
| 06-town-1-pit | Holds (heights) | None, already flagged |
| 09-heide-upper-corridor | "Square hall" was wrong: stairs with a landing, then the lower gallery. Left and right hold | Line 3 and 4 |
| 10-wharf-ship | Nothing moved between ship, lift and bonfire. Lift ride itself not walkable for the tool | None |
| 12-bastille-1-shard | Holds, both ladders, 58 m | None |
| 22-cathedral-low | Way in holds (warp script 11004). Inside was wrong: both chests stand on a raised walk 5 m above the floor, reached by two slopes | Lines 1 to 3 |
| 30-grave-of-saints-spear | Holds. The rim runs through past a low wall with a gap | None |
| 34-amana-1-woods | Holds, 28 m from the chest to the warp zone, uphill, left | None |
| 35-amana-2-door | Holds, already flagged | None |
| 38-alonne-memory | Holds. The sword is on the upper floor, about two thirds along, not halfway | Line 6 |
| 54-eleum-1-enter, 82-r2-eleum-1-enter | Hold (warp object by the far wall, open front gate) | None |
| 54-eleum-1-spear | Holds, level walk of 96 m along the wall | None |
| 66-throne-ready | Holds, left and down, then one slope | None |
| 71-r2-copse-way | Gap: the stairs between the lower and the upper gallery were left out | Line 3 |
| 73-r2-tseldora-shortcut, moonlight-knight-door | Hold, dead end 10 m past the Dark Hail corpse | None |
| moonlight-knight-road | Holds through the Rat King's room | None |
| moonlight-knight-jump | Heights hold, already flagged | None |
| dark-swordsman-lizard | Holds, 39 m, uphill, bends left | None |

## Job 2: doors, gates, mists and walls the mod changed

Checked by comparing object places and event rows, then by testing whether the bonfires and pick-ups of each map are still joined.

| Map | Change | Steps |
|---|---|---|
| Majula | House Key door moved, still between house and cellar. Lockstone body now in a shed with a plain door | 02 and 06 corrected |
| Forest | Breakable wall copied to the small room's exit; Soldier Key door gone, mist there; king's gate open; Iron Key door by Cardinal Tower; pit door open | 03, 04, 68 corrected |
| Bastille | See above. Contraption by the crossbow room and door 10160452 gone. New shut door by the ship: the lift is the way, as written | 12, 69 corrected. 13, 14, 15, 70 have the key first |
| Wharf | Copies of plain wooden doors; hit them | None needed |
| Heide | Boss mists, three levers and two gates moved or gone; no part cut off | None needed |
| Copse, Purgatory | Mist and lever gone, one mist moved; Lockaway Key door same | None needed |
| Harvest Valley, Earthen Peak | Mists moved or gone, no part cut off | None needed |
| Shaded Woods | Fang Key door same. Shrine of Winter: one half of the gate open, the other moved, same script | None needed |
| Doors of Pharros | Stone faces and one door moved; the Brightbug alcove now wants a Lockstone | 26 corrected |
| Tseldora | Brightstone Key locks gone; Den Key door by the den; one lock-free door moved to the zip line side; two copies without a lock | 28 and 29 flagged |
| Gutter | Forgotten Key door same, one mist open | None needed |
| Iron Keep | One door and the Lockstone wall at Belfry Sol open, levers and mists moved | None needed |
| Aldia's Keep | Both Aldia Key doors gone | None needed |
| Castle, Amana, Crypt | King's Ring door and King's Passage same, one lever moved 11 m, Amana's two big doors open, the hollow-only door now shuts the round hall | 35 already flagged |
| Brume Tower | Heavy Iron Key gate gone, its lever by the front. Three plain doors, no lock, on the cursed stairs near the Fire Clutch Ring; Tower Key doors same | None needed |
| Eleum Loyce | Front gate and Garrison Ward gate open. Many plain panels, none across the route except the copy before Lower Residential | None needed |
| Sunken City | Reported apart, not edited | - |

## Limits

- Nothing was played. The Memory of the Old Iron King's neighbours and map 40_03 could not be run whole.
- A block is only seen when a place is cut off completely. A door on one side of a loop can hide.
- Inner floors of the Forest's ruined tower and lifts are missing from the walk; there the object heights were used.
