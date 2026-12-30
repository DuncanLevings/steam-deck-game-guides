# Fact-check, block a (phases 00 to 10)

Started 2026-12-27. Evidence is the decoded 2.1.5 + 2.1.6 data unless noted.

## 00-setup, against the downloaded archives
- Right: 2.1.5 holds `dinput8.dll`, `modengine.ini` and `SeekerOfFire_2` side by side at its top; `modOverrideDirectory="\SeekerOfFire_2"`; `blockNetworkAccess=1`; about 1 GB. 2.1.6 holds `SeekerOfFire_2` and `SeekerOfFire_Seamless`. The folder is named `filter` and is only in 2.1.5. Neither archive has a readme.

## Settled: the road under Majula needs no Branch (08-passage)
Spawn and zone tables of m10_30, both games, one frame of reference:
- Unmodded: the stone hollow (spawn 9000) stands at local 17.6,-56.1,38.6, on the **lower** level at the foot of the stairs, with its zone 6000020 beside it. It closed the stairs.
- Mod: the same spawn and its zone were both moved to 5.8,-50.8,22.2, on the **upper** level, 0.6 from the metal chest (world -14,-62,381 = local 6,-51,22) that now holds the Heide Knight set. The foot of the stairs is empty.
- The video (part 5, 6:50 then 7:29) spends a Branch and picks up the Heide Knight set next. It fits.
- The hollow has 160 health. Step 08-passage-statue is now optional; its id is kept. The Branch is off the kit list; 06-town-1-mansion no longer says the road needs one.
- Lower corridor: five breathers and one enemy that rises from the water (spawn 2500, zone 51000000) near the second metal door; the only knight there is at the lift end. The Lifegem body lies by the second door, not by the stairs. Text corrected.

## 01-betwixt
- **Serious: the second cave needs a Branch, the third mist does not.** The stone hollow (spawn 3500) moved from -116,15,-124 (third mist, fog 10020620) to -134,12,-143, exactly at the second mist (fog 10020615 at -133,12,-144). The Branch action is bound to the spawn, not to a zone. The video finds the third mist open (part 1, 11:07) and gets Combustion and Faraam only later (part 10, 14:13). 01-betwixt-cave-2 now says so and sends the player back with the Branch of 01-betwixt-die. The verify on 01-betwixt-coffin is settled and removed.
- For the coordinator: 01-betwixt-cave-2 would read better after 01-betwixt-die. Not moved.

## 02-majula
- Smith's key verify settled: the body (-55,-2,65) lies 4 from Licia's later spot beside the machine (-52,-2,63).
- Shalquoir no longer lives in the house by the pit, so that house isn't "the cat's" any more.

## 03-forest-1
- **Serious: the door into Cardinal Tower needs the Iron Key.** Event 5000 asks for item 50810000 and is bound to object 10100414. Unmodded, that door stands at 90,-40,-162 beside the first boss. In the mod it stands at 67,2,-183, same angle, in place of the plain double door that led into Cardinal Tower. The plain door (10100407) was sunk to 90,-44,-162. The video fits: Iron Key first (part 2, 22:44), Melentia right after (22:52). New step 03-forest-1-iron-key; the river step now ends at the locked door. Part grows from 85 to 95 minutes.
- Bloodbite Ring verify settled: its chest (94,-14,-208) is in the unmodded Lockstone room (Chloranthy 94,-14,-211, Slab 94,-14,-207). The Broadsword chest is the unmodded Life Ring chest behind the wooden door.

## 04-forest-2
- **The locked wing has no Soldier Key door.** Object 10100416 isn't placed; a mist (10100631) stands at that spot, 54,-9,-199. Text corrected, verify kept and reworded.
- The Heide Knight Sword also needs 11 Strength.

## 05-forest-3
- **The fire pit has no locked door** (see 03). Step now walks through the doorway.
- **Fallen Fortress Ruins:** it is the unmodded Place Unbeknownst (61,-10,-159), behind the king's door at the top of the steps. That door (10100417) was sunk 11 down, so the way is open. The text sent the player down stairs. Corrected, verify removed.
- The second heavy knight (31,-19,-166) stands on the ledge below the Dragoncrest rooms, not on the ground by the scorched cave. His own drop row 1250503 is missing in the tables, but a video got the Heide Lance from him (part 4, 13:45), so the text says "may".
- The Iron Key is taken in Part 3 now; this part returns for the Dull Ember.

## 06-town-1
- **Mansion:** the House Key door (10040410, event 4000) moved from the front (-61,8,-14) to the map room (-80,8,3). Front open, matches the video (part 2, 3:44; part 4, 24:53). The Branch chest (-87,6,-4) is in the map room, not behind the house. Verify settled.
- Shalquoir: all five placements are on the slope at 15..19, 9, 5..15, between the bonfire and Saulden. Verify settled. Cale now stands at 0,6,-9, beside the bonfire.

## 07-pursuer
Nothing wrong found.

## 09-heide
- **Serious: the Princess fights in the round hall itself.** Three mists close all its doors: entrance (-40,-8,250), right way out (-54,-8,275), left way out (-69,-8,252); she stands at -57,-8,258, where the unmodded hall knights stood. So the Knight armour, Licia and Lookout Tower can't be reached from Heide Ruins before she is dead. The video came from the other side, over the passage's lift. Text now sends the player to the boss step first. Verify settled.
- For the coordinator: move 09-heide-boss right after 09-heide-first-steps.

## 10-wharf
- The Moonlight Pub bonfire (-83,-63,508) and Lucatiel are at the house **right** of the first steps (unmodded Bandit Axe house, -95,-61,510), not the left. The 3 Lifegems (-83,-56,468) are still in her old house on the left. Corrected in docks, lucatiel and ridge.
- Way-in and 08-passage-sea verifies settled: the warp table in stages.md gives both ends.

## Outside the block, for the coordinator
- handbook 07-branches line 13: the passage figure doesn't close the road (see the top). It guards the Heide Knight set only. Betwixt's second cave does need a Branch.
- 48-memories-door: the king's door is sunk away and 05-forest-3 already lights that bonfire, so the ring and the door instructions there look out of date.
- 68-r2-start-giant: the way into Cardinal Tower asks for the Iron Key on a second playthrough too, if the bonfire isn't kept.
- 08-passage est (85m) is a little high now that the figure is optional.
