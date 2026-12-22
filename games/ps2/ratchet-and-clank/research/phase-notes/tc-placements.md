# To-confirm batch: placements and decomp (2026-12-21)

Evidence: the owner's disc, unpacked per level (`source-notes/data/levels/level_NN/gameplay_ntsc.bin`), and the OpenRAC decomp (`source-notes/tools/rac1-decomp`, US v1.00). Level numbers match the decomp's overlay folders (`src/overlays/lNN_*`: 01 Novalis, 03 Kerwan, 05 Rilgar, 06 Blarg = Nebula G34, 07 Umbris, 08 Batalia, 10 Orxon, 13 Gemlik).

Gameplay-file fields used (beyond `mob.cjs`): moby record +0x04 = mission slot, +0x08 = spawn flags, +0x0c = save id, +0x10/+0x14 = bolts before/after the mission, +0x58 = pvar index. Pvar table at header +0x54 (8-byte offset/size entries), pvar data at +0x58. Cuboids at header +0x60 (count, 12 pad bytes, 0x80-byte records: three half-axis vectors, centre at +0x30). Paths at header +0x70 (count, offset table at +0x10, data at +0x1B0). The +0x04 = mission reading is confirmed by `level_gameplay_loading.c:1066-1137`, which reads mission, flags, uid, bolts, bolts2 in that order and stores `save_id = uid`, `mission = mission`. Scratch readers: `scratchpad/tc/gp.cjs`, `path.cjs`, `cr.cjs`, `rc.cjs` (not committed).

## Shared rule: what returns on a revisit

`level_gameplay_loading.c:1080-1118` decides at each planet load whether a placed moby spawns:
- flags 0: always spawns (no death tracking; `SetDeathBits` returns early for these).
- flags with bit 1 or 2 (enemies): bit 1 = spawns while its mission slot is not done; bit 2 = spawns once it is done (with the second bolt value). Killed enemies still come back (bolts halved if killed before).
- flags 12 (bit 8 set, e.g. many crates): skipped only if broken **this load** (`session_moby_killed`, which lives in the level overlay's data and is fresh on every planet load). So they come back on every visit.
- flags 4 alone: skipped if its saved per-level death bit is set (`level_moby_killed`). Broken once, gone for the playthrough.

`SetDeathBits` (`moby_drops_and_death.c:143-171`) sets both the saved per-level bit and the session bit for every crate break (`crates_and_veldin_ship.c:464`, `:570`) and every tracked kill.

## 01-veldin-novalis-abridged / 16-challenge-start-abridged

- **Answer (trigger geometry, settled)**: The bridge-bombing cutscene belongs to the second bomber jet (class 688, save id 96). Its pvars give trigger cuboid 22 and camera cuboid 23 (`flag170`, `cam174`, `elevator_and_birdbot.c:2735`). Cuboid 22 is a thin invisible wall across the approach to the west bridge: centre (72.3, 189.3), about 12 units wide and 2 deep, corners (66.5,191.2) / (78.1,187.4), height 43-51. It sits about 15 units south-west of the first bridge span (class 709 at 81.2, 203.1, 46.3). The three spans run (81,203) to (91,222). Entering the box once starts the cutscene, which then sets the jet's death bits (`:2764-2765`). On later entries the jet sees its own death bit and deletes itself (`:2736-2749`), so the cutscene plays once per playthrough, and never in a session that has already seen it.
- **Where the chairman is (settled)**: The chairman scene is the Agnogg ship (classes 730 and 790, mission slot 0), `agnogg_ship_front_update` (`rocks_and_sandmouse.c:699-890`). The ship lowers when the hero enters cuboid 42: a 4 x 16 strip at (159.5, 208.4), z 32-48, which is also the checkpoint placement (class 805, save id 306). Then the three Birdbots on its list must die: class 459, save ids 24/25/26, at (178-181, 196-211, z 70). That plays the chairman cutscene (`start_scene(3)`), saves, and lowers the two drawbridge halves (class 746, save ids 508/518, at 173.8, 174.7, 40.8), via `command = 2` (`:870`; `bridge_half_update` at `:905-930`, also lowered whenever mission slot 0 is done).
- **What this means for the route (strong)**: The chairman's ledge (z ≈ 40) is about 72 units north of the landing pad (162, 136, z 60), across the raised drawbridge. The normal route goes west, through the trigger wall at (72, 189), over the west bridge, then back east to (159, 208). The skip never enters the west bridge approach. It crosses the gap at the raised drawbridge instead: the river there has lily-pad mobys at z 39, at (182-195, 161-171). It then climbs the rock face up to the chairman's ledge. This matches the relay (climb the right part of the rock wall, pushing diagonally left into the vine crevice) and the SDA snippet (jumping the river to a rock). **Avoid**: any approach to the west bridge south-west of the first span. Everything stays safe as long as Ratchet never goes near (66-78, 185-193) at bridge height.
- **Heli-Pack**: Novalis is planet 2 and the Heli-Pack is bought on Kerwan, planet 3 (`stages.md` table rows 2-3). A first-visit attempt therefore has no Heli-Pack, and RA commenters report it done (relay F1.1-F1.6). The Challenge Mode retry keeps only weapons and some items (`preserved_item_available_indices`), so it also starts without the Heli-Pack.
- **Unresolved**: the exact jump spot on the rock wall (level collision isn't decoded), and the RA condition. Relay F1.8 shows a freed chairman without the cutscene is not enough, so RA probably needs `start_scene(3)` with the jet's death bit unset. That is RA-side and can only be checked in play.
- **Confidence**: trigger and chairman locations settled (placement plus code). Route shape strong (code plus two independent player reports). Exact climb: to be confirmed while playing.

## 02-kerwan-every-crate

- **Answer (settled count)**: Kerwan has **363 crate mobys** (classes 500-540, the `is_crate_moby` range, `moby_ground_collision.c:2494-2501`): 302 bolt crates (500), 33 ammo crates (511), 17 TNT crates (505; it breaks into explosive-crate debris, `crates_and_veldin_ship.c:641-668`), 11 Nanotech crates (501). There are no metal crates.
- **Across visits (strong)**: Every break sets the saved per-level death bit, so a crate broken on an earlier visit stays recorded as broken. Respawn by flag: 232 bolt crates, 25 ammo and 10 TNT have flags 4 (gone for good once broken). 70 bolt, 4 ammo and 7 TNT have flags 12 (back every visit). The 11 Nanotech and 4 ammo crates have enemy-style flags 3/7 (back on every visit). "At least once" in the set text fits the saved bits, so the set should accumulate across visits. That last step is RA-side and unconfirmed.
- **Easy to miss (placement clusters, 6-unit linkage)**: Most crates come in big stacks: 26 + 26 by the tower gold bolt (166-179, 226-235, z 51), 42 by the second train station (233, 344, z 83), 18 + 11 near the tunnel gold bolt (240-259, 116-124), 13 + 7 on the course's upper platforms (119-132, 193-197, z 88). The loners are the ones to watch:
  - TNT crate at (259, 246, z 34), south-west of Al's shop.
  - Nanotech crate at (238, 253, z 36).
  - Bolt crate under the course platforms at (131, 183, z 54).
  - Bolt crate at (171, 87, z 59), between Helga and the first train.
  - Ammo crate at (202, 196, z 46).
  - Ammo crate at (262, 369, z 88), near the high gold bolt.
  - Pairs at (227, 257, z 36) and (219, 234, z 36) by the taxi street.
- **Confidence**: count settled. Persistence settled for the game's own bits. Whether RA reads those bits is unresolved (RA logic isn't available offline).

## 02-kerwan-hidden-swing

- **Answer (settled)**: Kerwan has only three Swingshot targets: two class 758 and one swinging class 803. Two sit together by Helga's course for the post-purchase demo: (139, 94, z 72) and the swinging one at (138, 105, z 75). The outlier is **class 758, save id 589, at (156, 304, z 68)**. No other moby lies within 40 units of it.
- **Landmarks**: about 60 units west-south-west of the second train station (locomotive 822 at 197, 339, z 80; checkpoint at 202, 343, z 81), and 13 units below the station deck. About 65-75 units north of the tower-gold-bolt crate stacks and taxi (178-180, 235-245, z 50). It hangs above the buildings between those two areas.
- **Unresolved**: which rooftop to swing from (needs collision geometry). To be confirmed while playing.
- **Confidence**: location settled. Approach to be found in play.

## 02-kerwan-flippy

- **Answer (strong, by elimination)**: Kerwan's enemy classes are robot dogs (573, 87 placed), mine layers (578, 5), one Blarg helicopter (631), two spawners (455), and **class 574, a path-walking gunner** (`train_locomotive.c:2166`: walks a path, turns to, chases and shoots its target, jumps). Class 574 is the only soldier-type enemy, so it is the set's "Blarg soldier". 19 are placed. 17 are there on a first visit (flags 1/3), and 2 appear only after mission slot 1 (flags 2).
  - Four ride the first train: (199-270, 85-89, z 60).
  - One rides the helicopter: (260, 195, z 54).
  - The rest:
    - Streets between the vendor and Al's: (220-303, 144-197, z 46-48), 4 placed.
    - By Al's: (265, 244, z 34).
    - East group: (327-337, 281-290, z 48), 3 placed.
    - Near the second station: (217-231, 347-362, z 82), 4 placed, plus (259, 346) and (298, 310).
- **Controls**: R1 is crouch, crouch + direction + Cross flips, and Circle fires (S004 L60-126). The rule text and controls agree. Whether the Pyrocitor keeps firing during a flip is only checkable in play.
- **Confidence**: strong (no other humanoid enemy class on the level). Flip-and-fire to be confirmed while playing.

## 02-kerwan-course-time

- **Answer (partly settled)**: **The game runs no timer on Helga's course.** The only on-screen race clock in the game is the hoverboard one (`race_time_frames` / `race_best_times`, used only by the Rilgar and Kalebo III race code and `freeze.c:500-570`). Kerwan's overlay has no timer, and Helga's update (`taxi_and_mine_layer.c:1311-1460`) only handles talk, checkpoints and head tracking. The 1:08 is RA's own measurement.
- **Unresolved**: where RA starts and stops it (RA logic not readable offline). The course start and end are the game's "go to course start/end" rail-lift points (`taxi_and_mine_layer.c:2021-2024`). Timing it with an external stopwatch from leaving the start platform is the safe reading. To be confirmed while playing.
- **Confidence**: "no in-game timer" settled (absence across all overlay code). Start and stop points unresolved.

## 05-rilgar-umbris-box-breakquist

- **Answer (settled count)**: The race track crates are the ones with the crate pvar `comes_back` set (`include/pvars/crate.h:48`, offset 0xC8). During the race these hide when broken and reappear 30-60 frames later once off-screen (`morphoray_chicken_and_drones.c:2930-2960`). Rilgar has **157 bolt crates (class 500) with `comes_back`**, all inside the race area (x 60-320, y 220-466). It also has 192 TNT crates with `comes_back` on the track. Cross-check: within 8 units of the race paths (paths 34/35/37/39/40/41, 400-800 points, x 61-351, y 220-466) sit 118 bolt crates. There are none between 8 and 32 units, and the other 39 are on sections at a different height. 100 unique bolt crates out of 157 leaves 57 spare.
- **Across visits (strong; needs a play check)**: Each break, the player's or a rival's (rivals are class 717 Skid McMarx; `:2875-2885`), still sets the saved death bit (`crate_drop_bolts` → `SetDeathBits`). 127 of the 157 track bolt crates have flags 4, and the loader skips flag-4 crates once their bit is set (see the shared rule). Only the 30 flag-12 ones are certain to be there on a later Rilgar visit. **So attempt Box Breakquist in the first race session of the first Rilgar visit, before leaving the planet.** Within that visit, broken track crates keep respawning, but RA wants unique boxes anyway. Whether a second visit really shows fewer track crates is to be confirmed while playing. A Challenge Mode playthrough likely resets the per-level bits, but that is not verified.
- **Confidence**: count settled. The one-visit advice is strong code inference.

## 05-rilgar-umbris-ring-of-heroes

- **Answer (doors, settled)**: Umbris has 21 timed floor pads (class 886, `timed_activation_pads_update`, `doors_and_bridges.c:86-238`) in seven groups of three. Each window is 15 seconds (pvar +0x10 = 15). Each group drives one sliding platform or door, whose pvar +0x10 holds the pad's moby index. A gate opens for good once its own mission slot is done: the gate's update sets `target = -1` and slides open with no pads needed (`taxi_platform.c:1466-1467` for classes 1013/1014/1064/1065/1131; door classes 1078/1079 work the same way). Checkpoints set their mission slot when reached (`gold_bolts_and_teleporters.c:1036`). So:
  - Pad groups 6 and 7 (230-259, 203-214, z 48; gates 1013/1014) are permanent after the checkpoint at (264, 184, z 48) (slot 0).
  - Group 13 (268-289, 235-259; gates 1064/1065 at 300, 260) and group 15 (247-270, 278-285, z 52; door 1079 at 250, 289) are permanent after the checkpoint at (249, 306, z 72) (slot 4).
  - Group 20 (280, 360-363, z 74; gate 1131 at 299, 365) is permanent after the checkpoint at (290, 414, z 74) (slot 1).
  - Group 14 (gold bolt 1 building, 332-352, 238-254) records its own slot 6 when solved (`doors_and_bridges.c:202`), so it stays open.
  - Group 19 (279-281, 288-290, z 52; door 1079 at 276, 283, the gold bolt 2 yard exit) has no slot and resets every visit.
  - **After beating Umbris, every pad gate on the main path is already open.** Only the gold-bolt-2 yard's exit buttons need redoing, and they are off the main path.
- **Timer**: There is no in-game timer (same evidence as the Kerwan course). The Snagglebeast is at (278, 451, z 36). Where RA starts the 3:10 is unresolved (to be confirmed while playing; likely from landing, per "reset by loading or changing planets").
- **Not covered**: The water-level pools (class 902/941-962 tiles) have no mission slot, so they reload in their starting state on every visit. Pool groups 0, 2 and 17 start at the high level and groups 1 and 3 at the low level (tile pvar +0x08). The return route still has to handle them.
- **Confidence**: door persistence settled. Timer start unresolved.

## 04-eudora-nebula-g34-gold-bolt-1 (and pre-route: GB-NEB-1 exact cage)

- **Answer (strong on direction; ordinal unresolved)**: GB-NEB-1 is gold bolt save id 515 at (258.7, 373.0, z 146.3), in the second vendor room. The vendor is class 11, save id 585, at (291.5, 365.1, z 142.0). The room floor is at z 142 and its centre is about (283.6, 353). The bolt sits 4.3 above the floor and about 25 units out from the centre, inside a frog cave: 14 frogs (class 827) and a 13-crate stack at (252-255, 366-370) share that floor level.
  - Measured from the room centre, the vendor lies at a bearing of about 57°. The gold-bolt cave lies at about 141-153°. **Standing in the middle facing the vendor, the gold-bolt opening is about a quarter turn to your left.** This assumes the game's usual z-up, counter-clockwise-positive axes.
  - The other upper-ledge pockets found from placements:
    - Bolt crates at (296.4, 339.6, z 146-147), bearing about -50°.
    - TNT + metal crate at (283.6, 370.8, z 147-148), about 90°.
    - Two Alien Snappers at (268.9, 349.6) and (280.6, 337.8), z 146, at about -160° and -100°.
  - Empty cages leave no moby, so the cell count that sources use ("4th from right", "2nd from left") cannot be rebuilt from placements.
- **Confidence**: bolt and vendor positions settled. Bearing strong. Cell ordinal to be confirmed while playing.

## 05-rilgar-umbris-umbris-gold-bolt-2 (and pre-route: GB-UMB-2 pool)

- **Answer (strong)**: GB-UMB-2 is gold bolt save id 456 at (280, 286, z 52), in a walled yard with the reset-each-visit pad group 19 and exit door 1079 (save id 106) at (276, 283). The yard sits **directly below the south rim of the first pool**: water group 0, eight tiles at (248-296, 303-319, z 71.5). Its faucet (class 341, save id 28) is at the west end (245, 308) beside the slot-4 checkpoint (249, 306, z 72). The bolt is under that pool's third tile from the west (280, 303), 17 units south and 20 lower. The other pools are farther east or north:
  - Group 1: (310-326, 311-327).
  - Group 2: (311-343, 327-359).
  - Group 17: (262-310, 325-341).
  - Group 3: (269-301, 357-373).

  So "the first pool" (S001) is right. Sources that say "second pool" count from somewhere else. Next door to the west is the spike-ball room (pads group 15 at 247-270, 278-285, z 52, door 1079 save id 105 at 250, 289), matching S003's "left door / right door".
- **Confidence**: strong (placement geometry; S001 agrees).

## 11-gemlik-oltanis-tang / 23-challenge-batalia-hoven-tang

- **Count (settled)**: Gemlik Base (level 13) has these placed, death-tracked enemies on a first visit (spawn-flag bit 1): **89**.
  - 58 Robosquawkers (class 63).
  - 16 Blarg commandos (class 1262).
  - 9 Blarg turrets (class 29).
  - 6 Blarg cruisers in the sky (class 101).

  Also, 27 more Robosquawkers (flags 2) appear only after their mission slots are done, and 4 bird spawners (class 1885) add birds that are not placements (the "respawning" ones). On a revisit, the flag-3 birds and commandos return. The flag-1 turrets and cruisers return only while their mission slot is still open.
- **Hazards (settled code)**: Chemical tubes are class 1261, "poison vessel" (`qwark_starfighter_and_forcefield.c:2364-2480`); there are 55. A vessel breaks on hits matching mask 0x330001. Bit 1 is the crate-blast flag (TNT blasts hit mobys with flags 1, `crates_and_veldin_ship.c:2899-2910`). When it breaks, it blasts every moby in a sphere growing from radius 10 to 20 with hit flags 0x830001 (`HIT_FROM_HERO`), which enemies accept, and the blast also sets off neighbouring vessels. So the weaponless method is the one S002 L2515-2517 describes: **touch (jump on) a TNT crate next to chemical tubes and stand clear.**
- **The limit (settled)**: Gemlik has only **2 TNT crates**: save id 81 at (544, 442, z 300) and save id 918 at (541, 480, z 302). Only one vessel cluster (7 tubes at 538, 479, z 303) has a TNT crate within 10 units. That cluster's chain reaches about 6 placed enemies at their start points (5 birds, 1 turret). Counting every vessel cluster, only about 20 enemies start within 20 units of any vessel. Birds fly to the player, though, so luring them over tube clusters before the blast raises that number.
- **Unresolved**: Getting 30 needs either lured birds or other weaponless kills, such as enemy fire hitting tubes. Enemy projectile hit flags were not decoded, and which kills RA counts is RA-side. The method and its feasibility can only be confirmed while playing. A Challenge Mode retry (phase 23) reloads the same placements, including both TNT crates if they are flag 12.
- **Confidence**: counts and the mechanism settled. A route to 30 unresolved.

## 14-cleanup-and-bolts-metal-detector

- **Answer (settled)**: Metal Detector deposits are **class 605**: `metal_detector_update` homes on class 605 (`crates_and_veldin_ship.c:1537`, `:1615`). Class 871, the earlier guess, is an unrelated Umbris prop (4 placed). Each deposit holds 50 bolts paid out as 5-bolt pieces (pvar +0x18 = 50). Kalebo III has ten deposits of 10 and Veldin 2 has one.
  - Per planet: Novalis 20, Aridia 21, Kerwan 20, Eudora 20, Rilgar 19, Nebula G34 20, Umbris 20, Batalia 19, Gaspar 20, Orxon 20, Pokitaru 21, Hoven 20, Gemlik 20, Oltanis 20, Quartu 18, Kalebo III 20, Drek's Fleet 20, Veldin 2 20. Veldin 1 has none. **358 in all.**
  - Every planet's deposits form two fields of about 10 within 25 units. Nearest checkpoints:
    - Hoven: 6 from checkpoint 29.
    - Drek's Fleet: 3-5 from checkpoints 531 and 539.
    - Nebula G34: 11 from checkpoint 216.
    - Batalia: 13 from checkpoint 827.
    - Oltanis: 13 from checkpoint 453.
    - Gemlik: 16 from checkpoint 866.
- **Refill (settled)**: Deposits have spawn flags 0, so the loader always spawns them. Digging one calls `DeleteMoby` with no death bits (`:1645`), so **every deposit is back each time the planet is loaded.** The game also counts digs per deposit in `buried_bolt_states`, one nibble per deposit, capped at 15 (`:1419-1440`).
- **100 in one playthrough**: easily reachable without Challenge Mode: five planets' worth of deposits, or the same planet re-entered. Whether RA counts digs or distinct deposits is RA-side. Either way, 358 distinct deposits exist.
- **Confidence**: settled.

## 06-batalia-bolt-thieves

- **Answer (settled)**: Batalia has three class-452 bolt thieves, and the data separates the two that RA counts:
  - **Save id 61, (213, 199, z 36)**: flags 3, bolts 136 (38 after mission slot 0). Beside gold bolt 33 at (214, 204, z 45).
  - **Save id 62, (312, 223, z 37)**: flags 3, bolts 136/38.
  - Save id 64, (217, 279, z 32): flags 0, bolts 0. It has no bolt value and no death tracking (flags 0 makes `SetDeathBits` return early). This is the one that "doesn't drop bolts".

  So "the 2 bolt thieves that drop bolts" are save ids 61 and 62. Both respawn on every visit (flag 3), whether killed or escaped.
- **Confidence**: settled for which two. That RA keys on them is inference from its own wording.

## 19-challenge-nebula-rilgar-taunter / 22-challenge-orxon-pokitaru-taunter

- **Nebula G34 (settled)**: The force fields are class 1035, "beam barrier" (`hangar_door_and_gas_vents.c:122`, `:1116-1260`). The beam is a collision line that hits any moby crossing it with `HIT_FROM_MOBY | 1`, damage 5. That is how a taunted enemy dies walking into it. It drops after 3 hits from the energy-sphere holders it is linked to (class 1038). There are 5 barriers. Placed, death-tracked enemies within 25 units and 6 height of each:
  - Save id 61 at (275, 147, z 138): 0.
  - Save id 84 at (330, 231, z 133): 12 (10 frogs, 2 commandos).
  - Save id 85 at (361, 343, z 142): 19 (17 frogs, 2 Snappers).
  - Save id 86 at (270, 339, z 144): 11 (7 frogs, 4 Snappers).
  - Save id 435 at (203, 198, z 133): 4.

  That is **46** in reach. Nebula G34 alone could cover the 25 if most die in the beams.
- **Orxon (settled count)**: The force fields are class 794. There are 6, five linked to energy-sphere holders (class 1038) and guarded by linked Toxic Crabs (class 1202). Enemies within 25 units:
  - Save id 127 at (247, 248, z 35): 3.
  - Save id 136 at (216, 280, z 35): 4.
  - Save id 155 at (305, 322, z 36): 4.
  - Save id 173 at (304, 273, z 44): 13.
  - Save id 207 at (172, 271, z 42): 14.
  - Save id 252 at (215, 351, z 42): 7.

  That is **45** in reach, mostly crabs (class 1202), plus classes 1196/1199/1068. Whether the 794 field damages walking enemies the way the Nebula beam does was not traced in code: its linked-hitbox code (`platforms_doors_and_bombthrower.c:806-960`) is generic. S001 L1125-1129 and S002 L3904-3906 (the "Hey, Over Here!" skill point) say it does.
- **Unresolved**: Whether barrier deaths count as "Taunter-only kills" is RA-side; to be confirmed while playing.
- **Confidence**: counts settled. The Nebula kill mechanism settled. The Orxon kill mechanism strong (two walkthroughs plus a skill point built on it).
