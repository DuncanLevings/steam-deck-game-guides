# Story and creature mods

Read 2026-12-31, for Steam build 83031. Nothing here was tested in the game.

**How to read this file**

- Coordinates are `x, y, z`: x is east, z is north, y is height, so depth is about −y. Rounded to whole metres.
- `[P:path]` is a file in https://github.com/Indigocoder1/PrototypeSub at commit `307e40f` (2026-12-30, the 2.1.1 code). `[K:path]` is a file in https://github.com/32Kallies/SubnauticaMods (last commit read 2026-12-29).
- `[2461]`, `[1455]` and so on are Nexus pages, https://www.nexusmods.com/subnautica/mods/<id>. "Posts", "bugs" and "files" name the tab. The bug replies would not load without signing in, so only titles, versions and reply counts were read.
- "Player report" is one person's word. "Code" means the mod's own source.
- Versions, sizes and install folders are in `mod-downloads.md`. Settings are repeated in the combined table in `mods-convenience.md`.

## Conflicts and overlaps in the approved set

| ID | Finding | What to do | Evidence |
|---|---|---|---|
| MR-X1 | The Prototype 2.0.0+ and The Silence both want a new save. The Prototype cannot carry an older save over | Install everything, set the options, then start one new game | [2461] sticky and changelog; [1455] page |
| MR-X2 | The Silence's signal, about 800, −650, 3200, is only about 180 m from The Prototype's story-end point at 858, −800, 3116 | The Prototype's lock runs only after its final ping exists (MR-P45). Do The Silence before downloading the last vessel upgrade, or go there in another vehicle | [1455] posts for the signal; code [P:PrototypeSubMod/PrototypeStory/ProtoStoryLocker.cs], [P:PrototypeSubMod/Plugin.cs] |
| MR-X3 | The Prototype has explicit support for The Silence: when the leviathan grabs the Prototype, a Cyclops-only leak effect is replaced so it can't fail | The leviathan can probably grab the vessel. Treat it as able to | Code [P:PrototypeSubMod/Patches/SilenceCyclopsGrab_Patches.cs] |
| MR-X4 | Aggressive Fauna changes the shared targeting, chase and bite code, so it also affects De-Extinction, Bloop and Blaza creatures. The Silence has no public code; it is presumably affected too | Expect the extreme shipped values (MR-A2) on every modded leviathan | Code [K:AggressiveFauna] |
| MR-X5 | Tweaks and Fixes ignores its own predator aggression slider while Aggressive Fauna is installed | Set aggression in Aggressive Fauna only | Code, qqqbbb/Tweaks-and-Fixes |
| MR-X6 | Tweaks and Fixes clashed with The Prototype 2.0.0+ until 4.21.2 | Use 4.23.1 | [722] changelog; [2461] bugs |
| MR-X7 | Some spawns sit beside The Prototype's sites (table below) | Warn in the route | Code, both mods |
| MR-X8 | A player says AutoSortLockers doesn't sort De-Extinction fish correctly | Keep those fish in a normal locker | [640] posts, 2026-09-23 |
| MR-X9 | The Prototype's locator toggle defaults to D-pad left, which is also Quick Slots Plus's previous-slot button | Rebind the locator | Code, both mods |

**Modded creatures near The Prototype's sites** (distances calculated from the two mods' coordinates):

| Prototype site | Creature | Distance |
|---|---|---|
| Ion reactor facility −558, −463, 1497 | Gulper at −573, −448, 1311 | about 190 m south |
| Ion reactor facility | Deep Bloop at −188, −233, 1540 | about 440 m east and much shallower: it is on the way from the gun island |
| Floating Island constructor −663, 1, −1088 | Gulper at −717, −100, −1088 | about 115 m, underwater |
| Void drop −1590, −562, −288 (20 s, unavoidable) | Grand Bloop at −1987, −454, −220 | about 420 m |
| Blood Kelp Trench | Blaza at −946, −315, −537 and Gulper at −970, −216, −509 | 106 m from each other |
| Behind the Aurora, on the way to the defense site | Deep Bloop at 1260, −65, −715 | about 700 m from the moonpool constructor at 834, −465, −1141 |

---

# The Prototype Expansion (2461)

## Facts

| ID | Fact | Evidence |
|---|---|---|
| MR-P1 | Version 2.1.1, 2026-12-30 | [2461] files |
| MR-P2 | The code requires Nautilus 1.0.0.49+, Sub Library 1.7.6+, Terrain Patcher 1.2.2+ and **Suit Library 2.0.0+**. The page still says Suit Library 1.1.8+, which is out of date. Epic Structure Loader is also required | Code [P:PrototypeSubMod/Plugin.cs]; [2461] page |
| MR-P3 | Works on the 2025 game: 1.0.6 (2025-08-16) moved to it, and players finished 2.x in September to December 2026. Nobody was seen naming build 83031 | [2461] changelog and posts |
| MR-P4 | One option: repair-bot pathfinding quality, Disabled / Low / High, default **Low**. Needs a restart. The changelog says turning it down saves about 35 MB of memory | Code; [2461] changelog 2.0.5 |
| MR-P5 | Three rebindable buttons under "The Prototype Sub": tether to sub (V, D-pad down), tether to marker (X, D-pad up), locator on or off (P, D-pad left) | Code |
| MR-P6 | Other controls reuse the game's buttons. Blink: hold Sprint in water. Suit almanite production: the alternate-tool button while hovering in the inventory | Code [P:PrototypeSubMod/Factors/Blink/Blink.cs], [P:PrototypeSubMod/PrecursorWearables/PrecursorSuitManager.cs] |
| MR-P7 | It changes one base recipe: the third Neptune rocket stage needs 2 Reactor Rods instead of the Cyclops Shield Generator. The Cyclops upgrade is no longer needed for the rocket | Code |
| MR-P8 | Lifepod 3's PDA is replaced with a different log | Code [P:PrototypeSubMod/Registration/PDAMessageRegisterer.cs] |
| MR-P9 | Saving is blocked during the warp-core sequence, near the story-end point and during the transmission | Code [P:PrototypeSubMod/Facilities/Interceptor/InterceptorReactorSequenceManager.cs], [P:PrototypeSubMod/PrototypeStory/ProtoStoryLocker.cs] |

## Known bugs

| ID | Problem | Fix or caution | Evidence |
|---|---|---|---|
| MR-P10 | Endless loading screen | Current BepInEx pack, Nautilus and Terrain Patcher | [2461] sticky; posts 2026-12-26 |
| MR-P11 | Rock blocking the ion reactor facility | Terrain Patcher is missing or installed wrongly | [2461] sticky |
| MR-P12 | World fails to load after quitting to the menu during the warp-core sequence | Quit to desktop first | [2461] sticky |
| MR-P13 | Vessel jumps into terrain | Console command `unstuckprototype`. Using the console blocks achievements (MOD-2 in `mods.md`), so only as a last resort | [2461] sticky |
| MR-P14 | Warp core or other areas vanish from a save | One player traced it to the Subnautica Autosave mod with "Save All Files" off. That mod isn't in the approved set. Lost areas don't come back | [2461] posts 2026-12-26 |
| MR-P15 | Open reports with no answer seen: the ending scene not playing after the code is entered (2.1.0, 2026-12-14); mod not loading, unloaded terrain and doubled objects (2.1.0); no upgrade terminal, clouds hiding the vessel's displays (2.0.5) | Keep an in-game save before the ending. 2.0.4 fixed an ending failure with the "PDA Pause" option on, so leave PDA Pause off as well | [2461] bugs page 1 and changelog |
| MR-P16 | A September 2026 player calls the mod's state easy to break and advises saving often | Save at every numbered stage below | [2461] posts |

## Materials and recipes

All made at an **Alien Constructor** unless noted. Evidence: code [P:PrototypeSubMod/Recipes/Normal].

**MR-P17, base materials**

- **Almanite block:** dropped by Warpers. On the sea floor in the Grand Reef and Deep Grand Reef (most common), Sea Treader's Path and Blood Kelp Trench. 32 lie around the gun island near 433, −124, 1278 and 13 around the ion reactor facility. The Ion Dive Suit makes one every 600 s. The first pickup unlocks charged almanite.
- **Charged almanite:** 1 almanite block. The first one unlocks the ion cube recipe.
- **Ion cube:** 2 charged almanite. **Ion cube matrix:** 3 ion cubes. **Ion prism:** 2 matrices.
- **Almanite framework:** 1 charged almanite, 2 lithium, 1 magnetite.

**MR-P18, the vessel and its key tablets**

| Item | Recipe |
|---|---|
| Prototype vessel (build terminal) | 5 frameworks, 1 advanced wiring kit, 3 enameled glass, 1 matrix, 1 computer chip |
| Rebuild after losing it | 1 advanced wiring kit, 1 matrix |
| Ion tablet | 1 charged almanite, 2 ion cubes |
| Interceptor tablet | 1 charged almanite, 2 magnetite |
| Defense tablet | 1 charged almanite, 2 rubies |
| Administrative tablet | 1 charged almanite, 2 ion prisms |

**MR-P19, vessel upgrades**

| Upgrade | Recipe | Where the blueprint is |
|---|---|---|
| Fins 1 to 4 | 1 framework each, plus ion / interceptor / defense / administrative tablet | Fin 1 comes with the vessel |
| Relays 1 to 4 | 1: charged almanite, copper wire. 2: 2 charged almanite, computer chip. 3: framework, advanced wiring kit. 4: 2 frameworks, reactor rod | Relay 1 comes with the vessel. Later fins and relays unlock from the installation buttons, apparently one after another (MR-P50) |
| Overclock | charged almanite, wiring kit, 5 cave sulfur | Ion reactor −552, −492, 1613 |
| Ion Generator | ion prism, polyaniline, advanced wiring kit | Ion reactor −520, −492, 1613 |
| Hydrodynamic Ventilation | copper wire, wiring kit, 2 gold | Ion reactor −544, −470, 1578 |
| Emergency Warp | ion prism, advanced wiring kit, 3 copper wire | Interceptor island, about 564, 99, 1752 |
| Archway Override | power cell, computer chip, wiring kit, ghost weed seed | Interceptor island, about 530, 126, 1734 |
| Light Distortion Field | computer chip, voxel shrub seed, enameled glass | Defense 749, −466, −1263 |
| Ion Barrier | matrix, ruby, synthetic fibers, rouge cradle seed | Defense 672, −472, −1447 |
| Stasis Pulse | 2 magnetite, bulb bush sample, charged almanite, wiring kit | Defense 713, −492, −1431 |
| Depth Optimizers | 2 frameworks, computer chip, 3 deep shrooms, administrative tablet | Administrative −1049, −425, −1225 |
| Maintenance Bots | 4 charged almanite, wiring kit, 3 lubricant, welder | Administrative −1112, −425, −1270 |
| Lateral Thrusters | same as Emergency Warp | Unlock spot not traced |
| Docking teleporter override | same as Archway Override | Unlock spot not traced |

Display names for the vanilla seeds and samples come from the pack's decoded `lang.json`.

**MR-P20, wearable and hand items**

| Item | Recipe | Blueprint |
|---|---|---|
| Ion Dive Suit | 2 charged almanite, synthetic fibers, ion tablet | Number puzzle −200, −91, 336 |
| Propulsion Gloves | propulsion cannon, charged almanite, 2 magnetite | Defense 748, −468, −1338 |
| Blink Factor | polyaniline, 2 magnetite, particle transmitter | Number puzzle −238, −91, 338 |
| Tether Factor | dark energy stabilizer, beacon, charged almanite | Bearing puzzle 1247, −276, 696 |
| Locator Factor | charged almanite, lithium, copper wire | Gun island 472, −5, 1194 |
| Color Factor | redwort seed, blue palm seed, creepvine sample, charged almanite | Administrative outpost −119, −76, −192 |
| Biomechanics Factor | almanite block, lubricant, benzene | Interceptor island 501, 100, 1788 |
| Phase Gate Constructor ×2 | stabilizer, almanite core, particle transmitter, ion prism | Bearing puzzle 1302, −278, 616 |
| Dark Energy Stabilizer | interceptor tablet, 3 magnetite, 2 lead | One lies on the island at 556, 103, 1747 |
| Almanite Core | 3 frameworks, 3 nickel | |
| Particle Transmitter | ion tablet, 2 gold, 5 pipes | |
| Photon Decoy ×2 | charged almanite, cave sulfur | Lasts 5 minutes |
| Transmission Device | particle transmitter, 3 charged almanite, administrative tablet | Ion reactor secret room −533, −472, 1641 |
| Hoverfish Plush (normal fabricator) | 2 fiber mesh | Carry one Hoverfish for 1,000 s without dropping it |

- **MR-P21** The Ion Dive Suit holds 4 factors and 100 ion charge, protects like the Reinforced Dive Suit and adds 25 °C of heat tolerance. It can't be taken off with factors in it. Tether to sub costs 30 charge (press twice within 3 s), tether to marker 10; range 1,000 m. The locator sounds about every 7 s within 300 m of a site. Code [P:PrototypeSubMod/Prefabs/PrecursorSuit.cs], factor classes.
- **MR-P22** Charge source values for the vessel: almanite block 1, charged almanite 4, ion cube 5, ion tablet 6, matrix 8, ion prism 10. Code.
- **MR-P23** The vessel starts with a 600 m crush depth. Each fin pair adds depth and speed (the databank says about 175 m a pair, up to 4). Depth Optimizers set the limit to 9,000 m, deeper than any place in the game. Vehicles dock under the fins; players confirm Seamoth and Prawn Suit. Emergency Warp spends all power and returns to the build point. Archway Override lasts 120 s. Code; localisation file; [2461] posts.

**MR-P24, Alien Constructors** (also make the vanilla purple, orange and blue tablets)

| Place | Coordinates |
|---|---|
| Gun island | 410, −87, 1144 |
| Near the number puzzle | −217, −91, 330 |
| Near the bearing puzzle | 1247, −278, 616 |
| Safe Shallows (in code; not in the main placement list) | −125, −79, −167 |
| Floating Island | −663, 1, −1088 |
| Ion reactor facility | −557, −471, 1560 and −536, −493, 1653 |
| Interceptor island | 533, 125, 1733 |
| Defense | 834, −465, −1141; 682, −479, −1363; 777, −465, −1308 |
| Administrative entrance | −1174, −445, −1182 |
| West, near the administrative site | −1120, −688, −690 |
| Lost River | −241, −797, 302 |
| Inactive Lava Zone | −55, −1212, 103 |
| Lava Castle or Lava Lakes | 270, −1438, −355 |

## Walkthrough in story order

Main evidence for this section: the story goals in [P:PrototypeSubMod/Registration], the four scenes in [P:PrototypeSubAssets/Assets/Scenes/Runtime] and the placement files in [P:PrototypeSubAssets/Assets/Structures].

### 1. The gun island

- **MR-P25** Enter the outer rooms of the alien gun building; a warning plays after 20 s. The build terminal is at 449, −92, 1169, above a moonpool at 465, −110, 1217. The first use gives the vessel blueprint and starts the radio timers. No vanilla story condition was found in the trigger code, but the way in follows the gun building's own doors.
- Collect: almanite outside, a framework at 428, −92, 1136 and the Locator Factor blueprint at 472, −5, 1194.
- **MR-P26** Radio 1 comes 500 s after that first use and points to the number puzzle. Radio 2 comes 1,000 s after radio 1 and points to the bearing puzzle.

### 2. Build the vessel

- **MR-P27** Building it unlocks Fin 1 and Relay 1. After about 150 s a databank entry describes the other sites:
  - ion reactor facility: about 1 km west-north-west of the gun, 460 m deep; go there first
  - warp core: 700 m deep
  - defense facility: 480 m deep, south of the Aurora's thrusters
  - administrative facility: scrambled for now
- **MR-P28** Findings are banked at the vessel's upgrade screen in the gun island terminal. **Come back and download after every site.** Later steps check the download, not the pickup. Code [P:PrototypeSubMod/SubTerminal/NewUpgradesScreen.cs].

### 3. Number puzzle, −242, −72, 296

- **MR-P29** Opens only after the gun island terminal has been used. The symbols are base-9 digits, 0 to 8. Put the panels in order from 0 to 8, left to right. Four floor terminals each show the sum of two values as a hint. The layout is random on every load.
- 0 is a plain cross; strokes are added up to the full grid for 8. The guide should draw its own chart from `ProtoNumbersEncy.png`.
- Reward: Ion Dive Suit and Blink Factor. The symbol entry arrives 15 s later. Two survivor PDAs: −207, −90, 350 and −206, −87, 313.

### 4. Bearing puzzle, 1222, −305, 529

- **MR-P30** Teleporting rooms. Each symbol is a compass bearing: 0 is north, 8 is south, and each step is 22.5° (2 is 45°, 4 is 90°, 6 is 135°). The symbol's left or right half says west or east. Cycle each one to match its room. Random on every load.
- Reward: Tether Factor and the phase gate blueprint. A defense tablet lies in the cave at 1215, −310, 529.

### 5. Ion Reactor Testing Facility, −558, −463, 1497

- **MR-P31** Staying within 300 m of −530, −465, 1530 for 3 s gives the ion tablet blueprint 16 s later. The tablet opens the gate at −536, −490, 1594.
- **Bring a Welder.** Repair four breaches: −539, −489, 1614; −517, −490, 1622; −554, −470, 1599; and one at about −556, −491, 1624.
- All four repaired: the defense facility and the warp core become active. This is the gate for stages 6 and 7.
- Take: Overclock, Ion Generator and Hydrodynamic Ventilation blueprints; the audit log at −544, −470, 1551; an ion prism at −509, −481, 1599; ion cubes near −530, −497, 1582.
- Teleporter at −536, −489, 1667, powered at −536, −490, 1647. It links to the defense facility.
- Go back to the terminal and download.

### 6. Warp core and interceptor island, 547, −709, 955

- **MR-P32** The core stands at 512, −740, 921. Before the repairs it only says to return later. The area gives radiation: wear the Ion Dive Suit or a Radiation Suit.
- **MR-P33** After the repairs the core sends out pulses. Touching one starts the sequence. **Save before approaching:** saving stops until it ends.
- You land on a hidden island. Everything needed to leave is there: two charged almanite (531, 126, 1735 and 546, 102, 1753), seven magnetite in the same area, the constructor at 533, 125, 1733, and fruit.
  1. Use both upgrade terminals: Emergency Warp and Archway Override. They are at about 564, 99, 1752 and 530, 126, 1734 (converted from island-relative positions and the island's own placement).
  2. Take the Dark Energy Stabilizer at 556, 103, 1747, the matrices at 555, 106, 1728 and 544, 102, 1750, and the ion prism at 556, 106, 1728. Read the terminal at 501, 100, 1788 for the Biomechanics Factor.
  3. The interceptor tablet blueprint arrives 10 s after the second upgrade. Craft it, use it on the lock at about 552, 102, 1745, and enter the teleporter at about 543, 108, 1739.
- **MR-P34** The teleporter drops you in the open void at −1590, −562, −288 for 20 s. Oxygen isn't used. Then you return to where you touched the pulse.
- **MR-P35** The island can be reached again later through the vessel's archway, so items left behind aren't lost. Code [P:PrototypeSubMod/Teleporter/ProtoTeleporterManager.cs].
- Go back to the terminal and download.

### 7. Defensive Technologies Research Facility, 689, −483, −1404

- **MR-P36** The moonpool near 819, −463, −1115 opens only if you arrive **in the Prototype** and the reactor is repaired.
- Go in through the tunnel (water gate at 674, −483, −1370).
- **MR-P37** Two locks: 699, −466, −1314 (teleporter gates) and 748, −466, −1366 (observation room). Both take a **defense tablet**. Two lie at 721, −464, −1308 and 684, −479, −1359, and an ion tablet at 721, −464, −1321. The cloak control is past the observation lock, so use the tablets found here first.
- Turn off the cloak at 748, −464, −1382. The defense tablet blueprint arrives 7 s later.
- Take: Light Distortion, Ion Barrier, Stasis Pulse and Propulsion Gloves blueprints; matrices at 804, −466, −1307 and 671, −470, −1443; prisms at 721, −455, −1476 and 676, −469, −1439; an almanite core at 697, −479, −1484; Or-Ion's logs at 723, −456, −1485.
- The large ion cube deposit here is decoration (author, [2461] posts 2026-11-15).
- **MR-P38** Go back to the terminal and download. Once the engine, archway and defense sets are **all** downloaded, the administrative tablet blueprint arrives and the last site is revealed, south-west of the gun. Code [P:PrototypeSubMod/SubTerminal/NewUpgradesScreen.cs].

### 8. Administrative Facility, −1182, −443, −1146

- **MR-P39** Three locks. Entrance at −1165, −446, −1183: administrative tablet. Wyrm controls at −1075, −425, −1243: administrative tablet; one lies at −1043, −435, −1269. Observation door at −1105, −436, −1193: **defense tablet, bring one**. Whether a used tablet is returned wasn't checked.
- An ion cube at −1068, −438, −1239 restores the lights and the teleporter (−1078, −434, −1246). It links to a shallow outpost at −107, −75, −186, where the Color Factor blueprint is.
- Take: Depth Optimizers and Maintenance Bots blueprints; staff logs −1084, −435, −1223; Or-Ion data −1105, −435, −1220; journal −1061, −436, −1285; matrices near −1030, −436, −1266; prisms at −1024, −436, −1276, −898, −380, −1280, −1005, −282, −1147 and −1265, −357, −1276.
- **MR-P40** Wyrm terminal at −1019, −411, −1204. **Using it wakes the wyrms for good**, and they can then surface at random (code chance 0.02 per check) in the Dunes, Blood Kelp, Grand Reef, Mountains, Sea Treader's Path, Sparse Reef and Inactive Lava Zone. The ending needs it.

### 9. Calibration run

- **MR-P41** Radio 3 comes 1,000 s after the wyrm terminal, if radio 2 has already played. It marks the start at −2720, −390, 420. Stay in the Prototype. Reach each point within 30 m:

| Point | Coordinates | From the last point |
|---|---|---|
| 1 | −3220, −390, 1286 | north-west 330°, 1,000 m |
| 2 | −2720, −390, 1286 | east, 500 m |
| 3 | −2470, −390, 853 | south-south-east 150°, 500 m |
| 4 | −3470, −390, 853 | west, 1,000 m |
| 5 | −3220, −390, 420 | south-south-east 150°, 500 m |

- It restarts if you touch a wrong point, go more than 600 m from the centre, or lose the vessel. Radio 3 and the databank give bearings, not coordinates.
- **MR-P42** The first wyrm fight happens here. It rams (200 damage), darts past, and fires a charged laser. The Ion Barrier reflects the laser. Bring Ion Barrier, Maintenance Bots and full power. Code [P:PrototypeSubMod/Facilities/Hull/WyrmActions].

### 10. Transmission Device

- **MR-P43** About 1,000 s after the wyrm terminal, a scream from the ion reactor facility is followed by a marker. The secret door there is now open: Transmission Device blueprint at −533, −472, 1641 and a radio at −534, −469, 1645.
- Radio 4 comes 500 s after both the calibration and this blueprint. Its puzzle reads: from the marker at −1000, −350, −1600 go south 1,650 m, to 750 m deep. The site centre is −1000, −850, −3250.

### 11. Two endings

- **MR-P44, transmission (good) ending.** Load the device in the vessel's launch bay, sail to the site, deploy it, and put in an ion cube or a matrix. Enter the six symbols in the PDA tab while at the site. The answer isn't random; only the starting symbols are:

| Node | Value |
|---|---|
| Bottom right | 1 |
| Top left | 2 |
| Top right | 3 |
| Right | 4 |
| Left | 5 |
| Bottom left | 6 |

  This is the order of the calibration run. Sources: [P:PrototypeSubAssets/Assets/Prefabs/NonScenePrefabs/TransmissionDevice/ProtoTransmissionTab.prefab]. The values are positions in the tab's six-symbol list. That symbol 1 is the digit 1 from the number puzzle was confirmed on 2026-12-31 from `TransmissionDeviceNumber.prefab` and the symbol sheet.
- **MR-P45, dead zone (bad) ending.** When all four upgrade sets, including the administrative one, are downloaded **and** the wyrm terminal has been used, the terminal places a final marker at 858, −800, 3116 and **saves the game by itself**. Within 1,000 m in the Prototype, saving is blocked. At 150 m the controls lock and the ending runs for about 70 s to the credits.
- **MR-P46** Both endings run credits and then load the main menu, so neither ends the save: load the last in-game save and carry on. Save in the normal way just before deploying the device, and again just outside the 1,000 m no-save zone. Code [P:PrototypeSubMod/Credits/ProtoCreditsManager.cs]. Not tested in play.

### 12. Collectibles

- **MR-P47** Databank groups: upgrades, terminal data, scanned objects, alien clues, and three Aurora survivor logs. Full list with keys: [P:PrototypeSubMod/Registration/EncyEntryRegisterer.cs].
- Dead wyrms to scan: grassy plateaus −436, −90, −405 and sparse reef −762, −254, −786. The sparse reef scan adds a marker at −1147, −445, −1110, close to the administrative site.

## Not settled from the source

| ID | Open point | Tried |
|---|---|---|
| MR-P48 | Whether tablets are used up in the mod's locks | Lock behaviour not traced |
| MR-P50 | What unlocks Lateral Thrusters and the docking override, and the exact trigger for fins and relays 2 to 4 | No terminal in the scenes gives them; the fin and relay buttons hold an unlock call wired inside the vessel prefab |
| MR-P51 | Exact depth gained per fin, wyrm laser damage | Set in prefabs; not extracted |
| MR-P52 | Whether the open ending-scene bug still exists in 2.1.1 | Changelog doesn't mention it |

---

# The Silence (1455)

| ID | Fact | Evidence |
|---|---|---|
| MR-S1 | Version 2.1.0, 2025-08-16, labelled as the 2025 patch fix. The game log shows 1.0.0; that is normal | [1455] files, posts |
| MR-S2 | Needs ECC Library 2.2.0+, Nautilus pre.43+ and Terrain Patcher **1.2.2+**. An older Terrain Patcher freezes the loading screen | [1455] page, sticky |
| MR-S3 | No settings, key bindings or new recipes were found | [1455] page, posts |
| MR-S4 | A new save is strongly advised. Old saves can miss the terrain, the signal and the new fish | [1455] page, posts |
| MR-S5 | An unidentified signal is on the map from the start. A player puts it near 800, −650, 3200: in the void, north of the map | [1455] posts |
| MR-S6 | One Silence Leviathan patrols around −100, −658, 2701, says a community modder | [1455] posts |
| MR-S7 | It hunts by sound. A developer says it can't hear a Cyclops in slow speed with silent running. Players say it attacks only when you are in a vehicle, and can destroy one in a single grab | [1455] posts |
| MR-S8 | It can be killed, but one player gives 100,000 health. Avoid it | [1455] posts |
| MR-S9 | Content: void islands, the leviathan, Void Boomerangs (edible) and an alien terminal at the signal with a blueprint teaser that can't be built. Nothing follows the terminal | [1455] page, posts |
| MR-S10 | Player reports, 2025-10 to 2026-10: leviathan didn't spawn; signal vanished; terminal's blueprint missing; leviathan followed someone back to the Safe Shallows in Creative | [1455] posts |
| MR-S11 | A March 2026 player says it works on the current game. Build 83031 isn't named | [1455] posts |

**Suggested visit:** a Cyclops on silent running and slow speed, or on foot from one parked well short. Read the terminal, scan the new life, leave. Do it before The Prototype's last download (MR-X2).

**Not settled:** exact databank entries, scan times, the leviathan's damage and the exact terminal position. The mod's code isn't public and no page listed them.

---

# De-Extinction 2.0 (640)

| ID | Fact | Evidence |
|---|---|---|
| MR-D1 | Version 2.4.1, 2026-12-29. Needs Nautilus **1.0.0.57** and ECC Library **2.3.1+** | [640] files; code [K:DeExtinction] |
| MR-D2 | One on/off spawn switch for each creature and egg, all **on**. A change needs a restart and affects only areas not yet visited | Code; [640] page |
| MR-D3 | It also edits base spawns: no Bonesharks in the Underwater Islands; more bloom plankton in several caves; white cave crawlers in the Deep Grand Reef and Sea Treader caves | Code |
| MR-D4 | Before 2.4.1 the Gulper couldn't grab vehicles. It can now, so older advice that it is weak against vehicles is out of date | [640] changelog |
| MR-D5 | Open reports: nothing spawning, and a Gulper in the Safe Shallows (both 2.3.0, December 2026); Clown Pinchers misbehaving near a Cyclops (June 2026); frame drops (2.1.0). Twisteels passing through blood kelp walls won't be fixed | [640] bugs |
| MR-D6 | No key bindings, no buildables. Small fish can be cooked and cured like vanilla fish | Code |

## Small creatures

Harmless. Food values are food / water.

| ID | Creature | Where | Scan | Raw | Cooked |
|---|---|---|---|---|---|
| MR-D7 | Filtorb | Mountains, Dunes, Grand Reef and Deep Grand Reef, Safe Shallows cave walls, Grassy Plateaus. Can't be picked up while closed | 3 s | 2 / 0 | 7 / 22 |
| MR-D8 | Floral Filtorb | Kelp Forest; Lost River ghost tree | 3 s | 2 / 0 | 12 / 19 |
| MR-D9 | Axetail | Grand Reef, Bulb Zone, Sea Treader's Path, Grassy Plateaus, Jellyshroom Cave floor | 3 s | 12 / −7 | 20 / 13 |
| MR-D10 | Jelly Spinner | Blood Kelp, Underwater Islands, Lost River | 1 s | 2 / −2 | 7 / 8 |
| MR-D11 | Ribbon Ray (2×1 slots) | Mushroom Forest, Sparse Reef, Safe Shallows shell tunnels | 2 s | 12 / −6 | 36 / 7 |
| MR-D12 | Trianglefish | Safe Shallows, Sparse Reef, Bulb Zone, Crash Zone sand | 2 s | 7 / −5 | 22 / 3 |
| MR-D13 | Amber Clown Pincher | Mushroom Forest, Underwater Islands, Sparse Reef | 2 s | 16 / −3 | 30 / 9 |
| MR-D14 | Citrine Clown Pincher | Sparse Reef, Dunes, Mountains | 2 s | 16 / −3 | 30 / 9 |
| MR-D15 | Emerald Clown Pincher | Sparse Reef, Kelp Forest | 2 s | 16 / −3 | 30 / 9 |
| MR-D16 | Ruby Clown Pincher | Inactive Lava Zone, Lava Lakes | 2 s | 16 / −3 | 30 / 9 |
| MR-D17 | Sapphire Clown Pincher | Grand Reef, Lost River corridor, Dunes, Crag Field | 2 s | 16 / −3 | 30 / 9 |

## Large creatures

| ID | Creature | Where | Scan | Danger | Egg |
|---|---|---|---|---|---|
| MR-D18 | Grand Glider | Grand Reef, Mountains, Crag Field, Mesas; schools of 6 to 9 | 4 s | None | Grand Reef and Mountains caves, Mesa tops, Crag Field |
| MR-D19 | Stellar Thalassacean | Bulb Zone, Dunes | 8 s | None; flees | Bulb Zone and Dunes cave floors |
| MR-D20 | Jasper Thalassacean | Lost River | 8 s | None; flees | Lost River lake floors, Bones Field caves |
| MR-D21 | Glacial Thalassacean | Grand Reef | 8 s | None; flees | Grand Reef cave floor |
| MR-D22 | Twisteel (entry: Elder Twisteel) | Underwater Islands, Blood Kelp, Bulb Zone grass | 8 s | **High:** bites for 30, attacks you and your vehicle; a killing bite has its own scene. 250 health | Underwater Islands caves, Blood Kelp grass |
| MR-D23 | Pyrambassis | Underwater Islands valley, Deep Grand Reef, Blood Kelp Trench, Bulb Zone grass | 6 s | **Low:** acid cloud within 7 m, 6 damage every 1.3 s; harmless to vehicles | Same areas |
| MR-D24 | Dragonfly | Bird. In the air 30 to 100 m up around the Aurora, Mountains and Floating Island | 4 s | None | None |
| MR-D25 | Gulper Leviathan | Fixed spots below | 8 s | **Lethal** (MR-D28) | Fixed spots below |
| MR-D26 | Gulper baby | 364, −10, 1172; 1135, −364, 900; −711, −12, −1071; −690, −3, −948 | 3 s | Minor | |

**MR-D27, Gulper Leviathans (7).** They don't respawn: 1169, −370, 903; 1400, −348, 1281; −72, −300, 867; −265, −287, 1118; −717, −100, −1088 (Floating Island); −573, −448, 1311 (Lifepod 2 and the ion reactor facility); −970, −216, −509 (Blood Kelp Trench).

**MR-D28, Gulper danger.** 5,000 health. Touching the mouth kills a swimmer outright. It notices vehicles within 30 m and holds a Seamoth or Prawn Suit for 6 to 7 s at 16 damage a second; electric or poison damage makes it let go, so fit Seamoth Perimeter Defense (see MR-A6 first). It bites a Cyclops for 50.

**MR-D29, Gulper eggs:** −702, −1, −963; −715, −1, −952; −696, −1, −1069; −728, 0, −1086; −832, −2, −966 (all Floating Island) and 393, −10, 1187 (gun island).

**MR-D30, entries with no way to earn them.** The juvenile Twisteel (entry "Twisteel") and the juvenile Gulper have databank entries but no spawn in this game; the code places them only in Below Zero. The eggs don't give them either: a Twisteel egg hatches the adult and a Gulper egg hatches the baby. Leave both out of the 100% list. Code [K:DeExtinction/CreaturePrefabManager.cs], [K:DeExtinction/CreatureSpawns-Subnautica.cs].

**MR-D31** Biome lists come from the code's spawn tables, which give biomes but not depths. Take each depth range from the pack's own `locations.md`.

---

# Bloop and Blaza Leviathans (1604)

| ID | Fact | Evidence |
|---|---|---|
| MR-B1 | Version 1.1.3, 2026-11-28. Needs the BepInEx pack, Nautilus and ECC Library 2.0+. Current ECC (2.3.x) still ships the old library ID this mod looks for | [1604] files, page; code [K:BloopAndBlaza], ECC Library source |
| MR-B2 | The author says it works on the 2025 patch with current libraries. Build 83031 isn't named | [1604] sticky 2025-08-14 |
| MR-B3 | Options, all needing a restart: blaza spawns **on**; shallow or early-game bloops **off**; deep bloops **on**. Set them **before exploring**: existing creatures aren't changed. Grand Bloops have no switch | Code; [1604] page |
| MR-B4 | None of them respawn once killed. No items, recipes or key bindings | Code |
| MR-B5 | 1.1.3 moved and thinned the spawns, so older location lists are wrong | [1604] changelog |

## Locations

| ID | Creature | Coordinates | Biome | Option |
|---|---|---|---|---|
| MR-B6 | Blaza | −946, −315, −537 | Blood Kelp Trench | Blaza |
| MR-B7 | Blaza | −1144, −200, 1147 | Dunes | Blaza |
| MR-B8 | Blaza | −523, −782, 144 | Lost River | Blaza |
| MR-B9 | Blaza | −718, −1127, 123 and −50, −1150, −255 | Inactive Lava Zone | Blaza |
| MR-B10 | Bloop | 650, −70, 390 | Mushroom Forest | Deep |
| MR-B11 | Deep Bloop | −1650, −60, −690 | Void, west | Deep |
| MR-B12 | Deep Bloop | 1260, −65, −715 | Behind the Aurora | Deep |
| MR-B13 | Deep Bloop | −188, −233, 1540 | Northern Blood Kelp | Deep |
| MR-B14 | Bloop ×4 | 280, −60, 205; −460, −60, 540; −574, −60, −120; 130, −60, −850 | Shallow areas near the start | Early, off |
| MR-B15 | Grand Bloop | 1450, −370, −1370 and −1987, −454, −220 | Void | Always |

**Note MR-B10:** the Mushroom Forest Bloop is only 70 m down and belongs to the "deep" option, so it exists with the default settings.

## Danger and scans

| ID | Creature | Health | Attacks | Scan |
|---|---|---|---|---|
| MR-B16 | Blaza | 5,000 | Bites for 75, a Cyclops for 300. Holds a Seamoth or Prawn Suit 4 to 5 s at 23 damage a second, at most every 10 s. Electric or poison damage frees it. Notices vehicles within 25 m | 6 s |
| MR-B17 | Bloop | 5,000 | Sucks you in for 5 s, then swallows: a swimmer dies, and any Seamoth or Prawn Suit is destroyed with its pilot 1.5 s later. Hits a Cyclops for 200. Sees 70 m | 6 s |
| MR-B18 | Deep Bloop | 10,000 | As the Bloop, sees 200 m | 6 s |
| MR-B19 | Grand Bloop | 10,000 | As the Deep Bloop, three times the size | 7.8 s |

- **MR-B20** Four databank entries, all under Leviathans.
- **MR-B21** Nothing was found that frees a swallowed vehicle. Keep out of the pull: distance is the only defence. Code.
- **MR-B22** Early game: with the defaults, the threats to a new player are the Mushroom Forest Bloop and the one behind the Aurora. **Recommendation:** leave early bloops off. The four sit in ordinary starting areas and kill at once.

---

# Aggressive Fauna BepInEx (1309)

| ID | Fact | Evidence |
|---|---|---|
| MR-A1 | Version 1.0.0, 2023-07-17. Needs Nautilus and the BepInEx pack. The author said it works on the latest version on 2025-10-29 | [1309] files, posts |
| MR-A2 | **The shipped values are far from vanilla.** The default marks on the sliders show vanilla (1× or 100%), but a fresh install starts with the values below | Code [K:AggressiveFauna] |
| MR-A3 | No source recommends slider values, so none are recommended here | [1309] page, posts |

| Setting | Fresh install | Range | Vanilla |
|---|---|---|---|
| Changes apply during the day | On | | Off |
| Changes apply at night | On | | Off |
| Aggression warnings | On | | Off |
| Aggression music | Off | | Off |
| Detection radius | 5× | 1 to 5 | 1× |
| Detection through terrain | On | | Off |
| Detection through bases | On | | Off |
| Player prioritisation | 5× | 1 to 5 | 1× |
| Aggression multiplier | 10× | 1 to 10 | 1× |
| Attack duration | 3× | 1 to 20 | 1× |
| Attack charge velocity | 2× | 1 to 3 | 1× |
| Remember target time | 3× | 1 to 20 | 1× |
| Attack cooldown | 30% | 0 to 100% | 100% |
| Bite cooldown | 30% | 0 to 100% | 100% |
| No fleeing | On | | Off |
| No fear of electricity | On | | Off |
| Ignore befriending | On | | Off |
| Attack unoccupied vehicles | On | | Off |
| Everything bites vehicles | On | | Off |
| Everything bites subs | On | | Off |
| Field of view | 3× | 1 to 4 | 1× |

- **MR-A4** The longer range and sight through terrain work only on targets deeper than 5 m. It doesn't target you inside alien bases. Code.
- **MR-A5** Warnings and music play only when exactly one of day and night is switched on. Code.
- **MR-A6** "No fear of electricity" stops creatures fleeing Perimeter Defense. The Gulper and Blaza release on damage is separate code, so a grabbed vehicle should still be freed. Not confirmed in play.
- **MR-A7** "Ignore befriending" also stops holding a Peeper from distracting predators. Code.
- **MR-A8** Vehicles: parked Seamoths, Prawn Suits and the Cyclops become targets. Dock or enclose them. Code.
- **MR-A9** Early game reports: a Reaper followed a player to the Safe Shallows and pinned the lifepod; Stalkers swarmed the lifepod; a Reaper attacked a Seamoth through a mountain. [1309] posts.
- **MR-A10** With the 5× radius, a Deep Bloop's 200 m sight could reach far beyond its area. This follows from the code of both mods; nobody was found reporting it.
- **MR-A11** Night only (day off, night on) is a built-in milder mode, and the only one that uses the mod's warnings. Restart after changing settings, as the author advises.
- **MR-A12** Not compatible with DeathRun, which isn't in the set. [1309] page.


## Read from the mod files, 2026-12-31

Read as data with `source-notes/tools/ildump`; no mod code was run. These win over the rows above.

| ID | Fact | Evidence |
|---|---|---|
| MR-Z1 | The Silence's signal and terminal: **-50, -681, 3221**, not 800, -650, 3200. That is about 920 m from The Prototype's end point (858, -800, 3116), not 180 m, but still inside its 1,000 m no-save zone. Corrects MR-X2 and MR-S5 | `PrefabPatcher::.cctor` |
| MR-Z2 | The leviathan spawns at -100, -658, 2701 and keeps within a 250 m leash. The signal is about 520 m north of it. Health 100,000. Confirms MR-S6 and S8 | `SilenceUtil::.cctor`, `Silence::CreateTemplate` |
| MR-Z3 | It **kills a swimming player outright** (scene, then `Kill` after 1.2 s). A grab destroys a Seamoth or Prawn Suit. A grab does 500 damage to a Cyclops, which has 1,500 | `SilenceMeleeAttack`, `SilenceSmallVehicleGrab`, `SilenceCyclopsGrab` |
| MR-Z4 | It hears you up to 300 m. Volume doubles in a powered vehicle or on a Seaglide; inside a Cyclops you make none yourself. A Cyclops at 30% noise or less is silent to it. Corrects MR-S7: it does attack swimmers | `PlayerNoiseEmitter`, `CyclopsSilenceNoiseEmitter` |
| MR-Z5 | Databank texts: The Silence (scan), Void boomerang (scan), Precursor Data Terminal (use the terminal). Cooked void boomerang: 18 food, 9 water. Whether the terminal's entry really appears in the databank wasn't checked | `English.json`, `CreaturePatcher::PatchAll` |
| MR-Z6 | The Prototype's locks use the game's own tablet lock, which **removes the tablet**. Settles MR-P48: bring one tablet per lock | `MultipurposeKeyTerminal`, the game's `PrecursorKeyTerminal` |
| MR-Z7 | Lateral Thrusters and the deployables terminal are installed when the vessel is built; nothing to find. Fin set 1 and relay 1 unlock when it is built, and each one installed unlocks the next. Settles most of MR-P50 | `ProtoUpgrade::Start`, `PrototypeSub.prefab` (public source, 2026-07-29), `InstallNewFin`, `InstallRelay` |
| MR-Z8 | Docking needs no unlock: it always counts as installed. Its button shows only with at least one fin set fitted and a vehicle docked. Settles the rest of MR-P50 | `DockingRadialAbility::GetIsInstalled`, `GetShouldShow` |
