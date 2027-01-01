# Story stages

Vanilla game, Steam build 83031, Survival. Accessed 2026-12-31. Source IDs (`WS01`-`WS12`) are in `walkthrough-manifest.md`. `DATA` means the decoded files in `source-notes/data` (`tables.txt`, `places.txt`, `il/`), summarised in `data.md` and `locations.md`. Those tables outrank written sources for the facts they hold.

**Coordinates** are x, y, z as shown by the F1 overlay: x east, y height (negative = below the surface), z north. WS02's coordinates probably come from WS09, so they count as one source. DATA and WS03 are separate.

**Time.** Delays are game seconds. One game day is 1,200 s (20 minutes) [WS09]. Sleeping moves game time on, so it also moves these timers on.

**Labels.** *Conflict* = sources disagree. *One source* = no second source found. Nothing here has been checked in play.

## Order at a glance

| Stage | What | Needed for the ending? |
|---|---|---|
| 1 | Lifepod 5, repairs, radio | Yes |
| 2 | Aurora explodes, radiation suit | Yes |
| 3 | Lifepods | No, but they give signals and blueprints |
| 4 | Aurora interior | Yes: the rocket blueprint is in the Captain's Quarters |
| 5 | Floating Island, Jellyshroom Cave, Deep Grand Reef | No for the story, yes for three achievements |
| 6 | Sunbeam | No |
| 7 | Enforcement Platform | Yes, at the end, to switch the gun off |
| 8 | Caches | No |
| 9 | Lost River, Disease Research Facility | The Lost River is the road down; the facility has an achievement |
| 10 | Lava zones, Thermal Plant | Yes: blue tablet |
| 11 | Primary Containment Facility, cure | Yes |
| 12 | Gun off, rocket, launch | Yes |

## 1. Start

| ID | Fact | Evidence |
|---|---|---|
| STG-001 | Lifepod 5 lands at a random spot in the Safe Shallows | WS09 Lifepod_5, WS01 |
| STG-002 | Repair the pod's secondary systems and its radio with the Repair Tool. The tool's cave sulfur comes from Crashfish nests | WS01, WS09 |
| STG-003 | The pod's medkit maker makes one kit every 10 minutes | WS09 Lifepod_5 (one source) |
| STG-004 | First tools: Scanner, Repair Tool, Fins, tank, knife | WS01, WS02, WS03, WS04 |
| STG-005 | Crafting the Standard tank unlocks the High Capacity tank; crafting that unlocks the Rebreather | DATA tables |

## 2. Aurora explosion

| ID | Fact | Evidence |
|---|---|---|
| STG-010 | **Conflict on timing.** DATA: the warning clock is a random 2.3 to 4 x 1,200 s, so the ship explodes about 46 to 80 minutes into the save. WS09: warnings on days 1, 2 and 3, explosion on day 4. The two agree only at the long end. Use DATA, and follow the PDA warnings, not a day count | `CrashedShipExploder::SetExplodeTime` (DATA-8); WS09 Aurora |
| STG-011 | Stay away from the ship during the blast. Being close can kill | WS09 (one source) |
| STG-012 | Nobody can enter the ship before the blast | WS09, WS02 |
| STG-013 | The Radiation Suit blueprint unlocks 40 s after the last warning | DATA `UnlockRadiationSuit`; WS02 agrees it comes with the explosion |
| STG-014 | Repairing the Drive Room's 11 breaches ends the leak. Radiation clears after about 3 game days | WS09 Aurora; repair itself in WS01, WS03, WS04 |

## 3. Radio messages

The radio must be repaired. A message starts its follow-ups only when it is **played**, so play messages promptly. Where two triggers are listed, the first one met sends the message.

| ID | Message | Trigger | Gives | Evidence |
|---|---|---|---|---|
| STG-020 | First relay message | 120 s after entering the Safe Shallows; hear it once the radio works | Starts the timers for STG-021, 022 and 030 | DATA, WS09 Radio |
| STG-021 | Lifepod 3 | 600 s after playing STG-020 | Signal -35, -20, 409 | DATA, WS09 |
| STG-022 | Lifepod 17 | 120 s after making a Seaglide, or 7,200 s after playing STG-020 | Signal -516, -93, -56 | DATA, WS09 |
| STG-023 | Lifepod 6 | 120 s after making a Habitat Builder | Databank clue only, no marker | DATA, WS09 |
| STG-024 | Lifepod 19 | 120 s after making a Mobile Vehicle Bay | Signal -808, -297, -874 | DATA, WS09 |
| STG-025 | Lifepod 12 | 120 s after making a Laser Cutter, or 50,000 s after the start | Signal 1117, -269, 568 | DATA, WS09 |
| STG-026 | Lifepod 4 | 21,600 s (6 h) after the start, or 60 s after a 120 s stay in the Bulb Zone. **Conflict:** WS09 says 7 h | Databank clue only | DATA over WS09 |
| STG-027 | Lifepod 7 | 36,000 s (10 h) after the start, or 30 s after reaching the Aurora's Prawn Suit Bay | Databank clue only | DATA, WS09 |
| STG-028 | Lifepod 13 | On entering the Grand Reef, or 45 s after building a Nuclear Reactor | Signal -925, -182, 507 | DATA, WS09 |
| STG-029 | Lifepod 2 | 600 s after entering the Deep Grand Reef, or on building a Thermal Plant | Signal -480, -501, 1324 | DATA, WS09 |
| STG-030 | Sunbeam (four messages) | The first is due 2,400 s after playing STG-020. Playing the **fourth** starts the 40-minute countdown | Landing site marker | DATA `RadioSunbeamStart`; WS01, WS02, WS04, WS09 |
| STG-031 | Warper message 1 | On entering the Mountains, or 120 s after building a Prawn Suit | Story only | DATA, WS09 |
| STG-032 | Warper message 2 | 1,800 s after entering the Deep Grand Reef | Story only | DATA, WS09 |
| STG-033 | Alien message | On entering the Lost River's bone field | Story only | DATA, WS09 |
| STG-034 | Captain's Quarters code | 5,000 s after entering the Enforcement Platform's inner rooms, or 600 s after entering the Disease Research Facility. **Conflict:** WS09 says 5 days; 5,000 s is about 4.2 days | Code 2679 in the databank | DATA over WS09 |

STG-035 (settled from DATA): message 1 is due 2,400 s after playing STG-020; message 2 comes 600 s after playing message 1; messages 3 and 4 each come 2,400 s after playing the one before. Playing message 4 starts the 2,400 s countdown. Playing each at once, the whole chain takes 10,200 s (170 minutes) of game time from the first relay message. WS02's day numbers (9, 13, 19, 21) reflect that writer's own pace. [`StoryGoalCustomEventHandler` sunbeamGoals]

STG-036: the Sea Emperor's three telepathic calls are not radio messages. The first comes 3,600 s after the gun refuses the player, or 1,200 s after 10 s in the Disease Research Facility. The second comes 10 s after getting a blue tablet, or 1,200 s after reaching the Lava Castle chamber. The third comes in the Lava Lakes. [DATA; WS09 Sea_Emperor_Leviathan]

### Lifepods

Positions are DATA (`locations.md`). WS09 and WS02 agree within about 15 m.

| ID | Pod | Biome | Position | Contents | Dangers |
|---|---|---|---|---|---|
| STG-040 | 3 | Kelp Forest | -33, -23, 410 | Compass data box, crew log; Seaglide fragments nearby (WS09) | Stalkers |
| STG-041 | 17 | Grassy Plateaus | -516, -99, -56 | Crew log; Seamoth fragment nearby (WS09) | Sand Sharks; a Jellyshroom Cave entrance is close |
| STG-042 | 6 | Grassy Plateaus | 363, -117, 310 | Ultra Glide Fins data box, two crew logs | No marker. WS01: from Lifepod 3 go about 325 m east-south-east |
| STG-043 | 4 | Crash Zone, floating upside down | 713, 0, 161 | Creature Decoy data box, crew log | Radiation until STG-014, Reapers |
| STG-044 | 12 | Bulb Zone | 1117, -272, 566 | Repulsion Cannon data box, Danby's crew log | Bonesharks, Ampeels |
| STG-045 | 19 | Deep Sparse Reef | -809, -299, -872 | Ultra High Capacity Tank data box, Keen's crew log and voicelog | Depth |
| STG-046 | 7 | Crag Field | -56, -183, -1039 | Crew log; doll, toy car, gray cap and microscope (WS09) | - |
| STG-047 | 13 | North-west Mushroom Forest | -926, -185, 508 | Ultra Glide Fins data box, Khasar's voicelog | - |
| STG-048 | 2 | Northern Blood Kelp | -480, -501, 1323 | Cyclops Depth Module MK1 data box, Yu's voicelog | Depth 500 m, Crabsquid, Ghost Leviathan above |

STG-049: Keen's logs at Lifepod 19 add the Aurora Rendezvous signal, on the Floating Island beach at -707, 2, -1097. [DATA, WS09]

## 4. Inside the Aurora

**Bring:** full Radiation Suit, Repair Tool, Laser Cutter, Propulsion Cannon, food, water, medkits. A fire extinguisher is found inside. [WS01, WS02, WS04, WS08, WS09]

| ID | Fact | Evidence |
|---|---|---|
| STG-060 | The way in is the torn bow, near 1155, 8, 86 | DATA `AuroraEntry`; WS01, WS08 |
| STG-061 | Reapers patrol around the ship. Stay near the surface and close to the hull | WS01, WS09. WS09 counts nine; positions in `locations.md` |
| STG-062 | Two entrances: a lower doorway blocked by crates, on the laboratory side, and an upper ramp with fire, to the main corridor | WS08, WS09 |
| STG-063 | **Door codes:** Cargo Bay **1454**, Cabin 1 **1869**, Laboratory **6483**, Captain's Quarters **2679** | WS04, WS08, WS09; 6483 also in the game text (DATA) |
| STG-064 | The Captain's Quarters code works before the radio message arrives | WS01, WS03, WS05 |
| STG-065 | **Conflict:** crates block the way to the Cargo Bay. WS09 says they can be jumped; a comment on WS08 says that was patched. Bring the Propulsion Cannon | WS08, WS09 |

STG-066, room order with PDA positions (DATA; WS08 and WS09 for contents):

1. **Administration**, 977, 39, 83 and 952, 41, 114. "Notes to self" holds 1454. Also the ship launch terminal, the engineering drone log and a poster.
2. **Cargo Bay** (1454), 955, 11, 3. Alterra Corp. profile.
3. **Seamoth Bay** (repair the door panel), 907, -1, 15. VR Suite log, two Seamoth fragments, Seamoth Depth Module MK1.
4. **Drive Room**, 862, 0, 11. 11 breaches to repair, Bleeders in the water, Cyclops Engine Efficiency Module.
5. **Locker Room** (laser cut). Auxiliary Mission Orders 952, -4, -23. "Sweet Offer" 952, -2, -35 holds 1869.
6. **Prawn Suit Bay** (repair the door panel), 994, 4, -17. Four Prawn Suit fragments, a Storage Module. Starts Lifepod 7's message.
7. **Living Quarters.** Alms Pamphlet 967, 10, -47; Relationship Contract 951, 11, -51; Today's Menu 987, 10, -49; Cabin 1 (1869), 964, 11, -62, with a PDA, blue cap and toy; a poster in Cabin 6.
8. **Captain's Quarters** (2679). Captain's Log 971, 11, -70. The terminal at 975, 10, -77 unlocks the **Neptune launch platform**. Aurora miniature and a poster.
9. **Black box**, 1041, -11, -3, through flooded pipes below the Prawn Suit Bay.
10. **Laboratory** (laser cut, then 6483), 1033, -8, 32. "Lab Access" 1034, -8, 16; Strader VI PDA; safety instructions 1030, -9, 36; the Repulsion Cannon terminal (WS08, WS09).

STG-067: only the Captain's Quarters terminal is needed to finish the story, and the breaches only to end the radiation. [WS01, WS09]

## 5. Degasi bases

Each base has an achievement tied to one log. Collect every log and the question of which one stops mattering.

| ID | Base | Position | Need | Contents |
|---|---|---|---|---|
| STG-070 | Floating Island | Main base -752, 15, -1109; two hilltop observatories -802, 78, -1044 and -709, 76, -1161 | Nothing special | Paul #1, Bart #3, Voice #1 to #4. Multipurpose Room, Observatory, Spotlight and growbed scans, Ultra Glide Fins data box, **purple tablet**, food plants. Stasis Rifle fragments (WS03) |
| STG-071 | Jellyshroom Cave | Main base 111, -264, -373; breadcrumb log -540, -251, -83 | About 270 m of depth | Maida's log, Bart #1 and #2, Paul #2, Voice #5 and #6, Ultra High Capacity Tank data box, Water Filtration Machine scan, magnetite |
| STG-072 | Deep Grand Reef | -642, -509, -944 | More than 500 m of depth | Voice #7 to #9, Paul #3, Swim Charge Fins and Cyclops Shield Generator data boxes, Alien Containment scan, **orange tablet**, **Cuddlefish egg** |

| ID | Fact | Evidence |
|---|---|---|
| STG-073 | Achievement log, base 1: the PDA on the main base desk. **Conflict:** WS06 names Voice Log #2, WS07 names the same title but points to an observatory. Take all six | DATA `IslandsPDABase1Desk` |
| STG-074 | Achievement log, base 2: Bart #2 in the observatory | DATA `JellyPDAObservatory`; WS06 |
| STG-075 | Achievement log, base 3: second log of the set | DATA `DeepPDA2` |
| STG-076 | Voice #3, outside at -749, 14, -1179, adds the Jellyshroom signal. A locker PDA at base 2 adds the Deep Grand Reef signal (-647, -508, -948) | DATA, WS09 |
| STG-077 | Jellyshroom entrances: -725, -105, 0; -495, -90, 15; -360, -110, -225; 130, -95, -390; 250, -100, 290. WS07 lists four of them | DATA, WS07 |
| STG-078 | WS02 prints base 2 with z = +359. That is a sign error: it is about -360 | DATA, WS09 |
| STG-079 | Dangers: Crabsnakes and Drooping Stingers in the cave; Crabsquid at base 3, whose pulse shuts vehicles down | WS01, WS07, WS09 |
| STG-080 | Base 3's upper hatch can refuse to open. Saving and reloading fixes it | WS09 (one source) |

## 6. Sunbeam

| ID | Fact | Evidence |
|---|---|---|
| STG-090 | Landing site: the beach by the gun on Mountain Island, about 387, 4, 1113. The game counts you as there within 120 m of 341, 22, 1055 (DATA) | WS09, WS01, WS02 |
| STG-091 | Playing message 4 starts 2,400 s. The gun aims at 2,370 s, and the game checks at the end whether the player is at the site | DATA; WS01, WS04, WS09 |
| STG-092 | Be on the beach at least 90 s before the end | WS09 (one source) |
| STG-093 | Being elsewhere only changes the PDA line. No achievement, item or blueprint depends on it | DATA `SunbeamCheckPlayerRange`; WS09 |
| STG-094 | If the gun is off, the Sunbeam gets a cancel message instead of landing. Switching it off also removes an unplayed message 4 | DATA `StoryGoalCustomEventHandler`; WS09 |
| STG-095 | Switching the gun off during the countdown is reported as buggy. Don't route it | WS09 (one source) |

## 7. Quarantine Enforcement Platform (Mountain Island)

| ID | Fact | Evidence |
|---|---|---|
| STG-100 | Main door 385, 3, 1112. It takes a **purple tablet** | DATA `locations.md`; WS01, WS02, WS09 |
| STG-101 | The gun control room door, 402, -74, 1097, takes another. DATA lists slots at both doors and at the lift (449, -94, 1220). Written sources say **two** tablets are enough. An underwater moonpool also leads in | DATA, WS01, WS09 |
| STG-102 | Purple tablets nearby: a scannable broken one before the main door, one above the entrance, two in the mountain caves, one underwater near the arch platform, one inside before the control room. WS09 counts eight in all with the Floating Island one, and DATA places exactly those eight plus the broken one; positions in `locations.md` | DATA; WS09 Purple_Tablet; WS03 agrees on two outside and one inside |
| STG-103 | A tablet can be made from 1 ion cube and 2 diamonds after a scan | DATA tables, WS09 |
| STG-104 | Inside: 3 ion cubes, data terminals at 432, 3, 1193 and 474, -4, 1224, two relics to scan, and the control terminal at 362, -71, 1082 | DATA, WS03, WS09 |
| STG-105 | Using the control terminal while infected is refused. That refusal sends the hint, and databank entry, about the other alien sites | DATA `PrecursorDisableGunTerminal`; WS09. See MIS-01 |
| STG-106 | The achievement comes on entering the inner rooms, not from the terminal | DATA |
| STG-107 | Arches: 347, 60, 888 on the mountain links to the Floating Island and needs an ion cube. An arch in the facility links to the Lava Castle and opens from the far side | WS09 |
| STG-108 | A Reaper patrols the water east of the island | WS09; DATA positions 477, -136, 991 and 1073, -223, 1213 |

## 8. Alien caches (optional)

| ID | Cache | Door | Tablet | Gives |
|---|---|---|---|---|
| STG-110 | Deep Sparse Reef | -881, -312, -799 | Purple | 6 ion cubes, databank data |
| STG-111 | Northern Blood Kelp | -608, -563, 1479 | Purple | Databank data |
| STG-112 | Dunes sinkhole | -1251, -401, 1100 | Purple | Databank data |
| STG-113 | Lost River laboratory cache | -1108, -689, -663 | **Orange, its only use** | 3 ion cubes, Cuddlefish egg, Fauna Reproductive Data. Crabsquid outside |

[DATA for doors and terminals; WS09 Sanctuary_Caches, Orange_Tablet, Lost_River_Laboratory_Cache. The Blood Kelp and Dunes tabs of WS09 were not opened, so check their loot in DATA.]

## 9. Lost River and Disease Research Facility

| ID | Fact | Evidence |
|---|---|---|
| STG-120 | Entrances the game marks: Blood Kelp Trench (-1220, -610, -325 and -1137, -613, -446), Northern Blood Kelp (-705, -565, 1090), and the corridor between the Bulb Zone and Mountains (1166, -410, 889). Written guides add the Deep Grand Reef. **Conflict:** WS02 counts three, WS05 and WS06 four | DATA; WS01, WS02, WS03, WS05, WS06 |
| STG-121 | WS01 recommends the Bulb Zone corridor for a Cyclops, about 350 m north of Lifepod 12 | WS01 (one source) |
| STG-122 | Juvenile Ghost Leviathans: -779, -687, -261; 243, -833, 744; -885, -591, 861 | DATA; WS01, WS09 |
| STG-123 | The brine hurts the player, not vehicles | WS09 (one source) |
| STG-124 | Resources first found here: nickel, crystalline sulfur | WS01, WS02, WS03 |
| STG-125 | Tree Cove, a quiet place for a base or a parked Cyclops: -812, -924, 378 | WS03 coordinates; WS01 agrees it is safe |
| STG-126 | Disease Research Facility: about -264, -811, 281. The achievement fires within 30 m | DATA `FindPrecursorLostRiverFacility`; WS01, WS09 |
| STG-127 | Its data room (-279, -802, 293) takes **1 purple tablet**. The building is flooded | DATA, WS09 |
| STG-128 | Contents: ion cubes, a Sea Dragon egg to scan, a Warper and its parts to scan. **Conflict:** WS02 counts 2 ion cubes, WS01 counts 3 | WS01, WS02, WS09 |
| STG-129 | Read the last terminal (-286, -816, 298), then **self-scan before the cure** for the infection report | DATA; WS01. See MIS-02 |

## 10. Lava zones and Thermal Plant

| ID | Fact | Evidence |
|---|---|---|
| STG-140 | Need: a Prawn Suit with depth upgrades, or a Cyclops with Depth Module MK2 or better. The Reinforced Dive Suit helps with heat | WS01, WS02, WS03, WS09 |
| STG-141 | The Thermal Plant is inside the Lava Castle, around -64, -1227, 107. WS01 describes north and south entrances at about 1,180 m; WS03 gives a hole at -75, -1180, 10 | DATA, WS01, WS03 |
| STG-142 | **2 purple tablets:** one for the **blue tablet** room (-64, -1227, 107), one for the ion battery and ion power cell room (-64, -1212, 119) | DATA, WS01, WS09 |
| STG-143 | It also has an ion cube deposit and the arch to the Enforcement Platform | WS09 |
| STG-144 | Kyanite is found here. A Prawn Suit Drill Arm mines the large deposits | WS01, WS02, WS03 |
| STG-145 | Sea Dragons: -85, -1106, -115 and 68, -1164, 304 here; 123, -1403, -101 in the Lava Lakes | DATA |
| STG-146 | Warpers pull the player out of vehicles, but not out of a Cyclops. Lava Larvae drain power; remove them | WS01, WS09 |

## 11. Primary Containment Facility and the cure

| ID | Fact | Evidence |
|---|---|---|
| STG-150 | Two ways down to the Lava Lakes: about -300, -1270, -150 and 90, -1240, 360. WS07 gives -288, -1290, -96 for the first | WS06, WS07, WS09 |
| STG-151 | Main door 219, -1453, -272 takes a **blue tablet**. The moonpool door, 276, -1438, -367, takes a **second**. Make it from 2 kyanite and 1 ion cube after scanning the first | DATA; WS01, WS09 |
| STG-152 | Inside: an ion cube deposit that grows back about 2 minutes after it is emptied, 10 relics to scan, Egg Lab, Pipe Room, Dissection Lab, and terminals at 166, -1442, -386; 246, -1431, -311; 349, -1443, -292 | WS09, DATA |
| STG-153 | Four arches, one ion cube each, lead to the Bulb Zone, Crag Field, Lost River Ghost Forest and Mushroom Forest: the hatching plants | WS01, WS09 |
| STG-154 | The achievement fires on entering the Aquarium through the moonpool | DATA `Prison_Aquarium`; WS01 |
| STG-155 | Put an ion cube in the terminal beside the incubator. Then a second in the arch terminal at 243, -1590, -307: that one starts the 25 s wait for the recipe (corrected 2026-12-31, tables.txt) | DATA `UnlockHatchingEnzymes`; WS01, WS09 |
| STG-156 | Recipe: Ghost Weed seed, Eye Stalk seed, Bulb Bush sample, Fungal Sample, Sea Crown seed, one each. **Sea Crown grows only in the Aquarium** | DATA, WS01, WS09 |
| STG-157 | Make it at a Fabricator, insert it, follow the young out through the arch, then touch the enzyme orb and **let the animation finish**. That is the cure and its achievement | WS01, WS09 |
| STG-158 | After the cure, Warpers no longer attack | WS01, WS09 Warper |

STG-159, infection stages, first condition met [DATA, WS09 Warper]:

1. 200 s in the Kelp Forest or Grassy Plateaus.
2. The Aurora or the Mountains.
3. The Enforcement Platform's inner rooms, or the Lost River.
4. The research facility's last terminal, or the Inactive Lava Zone. Warpers hit harder at each stage.

## 12. Gun and rocket

| ID | Fact | Evidence |
|---|---|---|
| STG-170 | Return to the control terminal (STG-104) and switch the gun off. This gives its achievement | WS01, WS09 |
| STG-171 | The launch is refused until the gun is off | DATA `LaunchRocket`; WS09 |
| STG-172 | Build the rocket from a Mobile Vehicle Bay in deep open water | WS01, WS05, WS09 |

STG-173, parts [DATA `TechData`; WS01 and WS05 agree]:

| Part | Materials |
|---|---|
| Launch platform | 2 titanium ingots, 4 lead, 1 computer chip |
| Gantry | 1 plasteel ingot, 1 copper wire, 1 lubricant |
| Boosters | 1 plasteel ingot, 3 nickel, 2 aerogel, 1 wiring kit |
| Fuel reserve | 1 plasteel ingot, 4 crystalline sulfur, 4 kyanite, 2 ion power cells |
| Cockpit | 1 plasteel ingot, 1 enameled glass, 1 computer chip, 1 **Cyclops Shield Generator** |

| ID | Fact | Evidence |
|---|---|---|
| STG-174 | The Shield Generator is made at a Cyclops's own fabricator, so the rocket needs a Cyclops | WS01, WS09 |
| STG-175 | Start-up: three switches on the lower deck, two on the upper deck, then the chair | WS01, WS09 |
| STG-176 | The time capsule is optional for the story and required for its achievement. It has six slots, and needs a message, item or screenshot. **Conflict:** WS01 still describes a title field; WS09 says it was removed | WS01, WS09, WS11 |
| STG-177 | A pet Cuddlefish has a farewell once the cockpit is built | WS09 Cuddlefish (one source) |
| STG-178 | Make a normal save before going up. After the credits the save continues from its last point | WS01, WS09, WS11 |

## Side content the route needs

### Cuddlefish

| ID | Egg | Position (DATA) |
|---|---|---|
| STG-180 | Mushroom Forest, north-east | 713, -227, 532 |
| STG-181 | Mushroom Forest, north-west | -867, -150, 600 |
| STG-182 | Dunes sinkhole | -1501, -417, 500 |
| STG-183 | Lost River laboratory cache | -1128, -686, -695 |
| STG-184 | Deep Grand Reef Degasi base | -643, -507, -942 |

STG-185: hatch one in Alien Containment (about 20 minutes, WS09), pick it up and release it **outside** for the achievement [WS05, WS07, WS09]. WS11 adds that you may need to interact with it; minor conflict.

### Other eggs

STG-186: 14 species hatch: Ampeel, Boneshark, Crabsnake, Crabsquid, Crashfish, Cuddlefish, Gasopod, Jellyray, Lava Lizard, Mesmer, Rabbit Ray, Sand Shark, Spadefish, Stalker. Hatching takes 1 or 1.5 game days (DATA, SYS-24 and SYS-25; WS09 says 1 to 3). Knives, punches and both cannons break eggs. Sea Dragon, Sea Emperor, Ghost Leviathan and Reefback eggs can't be taken. [WS09 Eggs, one source; check against DATA loot]

### Wrecks

STG-187: use the generated wreck table in `locations.md`. WS09's wreck list was compared with it: every large wreck matches to within about 60 m, and their data boxes agree except:

| Wreck | WS09 | DATA |
|---|---|---|
| Bulb Zone, 1310, -223, 572 | Alien Containment **and** a second box for the Stillsuit | Settled: DATA has both. The second is placed directly and the first table missed it |

STG-188: the three titleless data terminals are at Grassy Plateaus -664, -96, -9; Underwater Islands -130, -190, 885; Mountains 705, -365, 1200. [WS09; DATA `Story_AuroraConsole1` to `3` in the same wrecks]

### Achievement triggers worth knowing

| ID | Fact | Evidence |
|---|---|---|
| STG-190 | The habitat achievement fires on building a **Hatch**. **Conflict:** WS05 and WS09 say any module | DATA `OnConstructHatch`; WS07 |
| STG-191 | Console commands and Creative-type options block achievements | DATA-2; WS05, WS09 |

## Excluded

WS10's item and wall glitches, and any out-of-bounds entry, are left out.
