# Convenience mods, libraries and settings

Read 2026-12-31, for Steam build 83031. Nothing here was tested in the game. `[24]`, `[722]` and so on are Nexus pages, https://www.nexusmods.com/subnautica/mods/<id>; "posts", "bugs" and "files" name the tab. Bug replies didn't load without signing in, so only titles, versions, dates and reply counts were read. "Player report" is one person's word.

Story and creature mods are in `mods-story.md`. Files and install order are in `mod-downloads.md`.

## Risk summary

| ID | Mod | Verdict | Why |
|---|---|---|---|
| MR-K1 | Tweaks and Fixes, Quick Slots Plus, Pinup | Good | Current, actively maintained, public source |
| MR-K2 | EasyCraft | Usable with care | Very widely used, but open reports of lost materials and a stuck fabricator (MR-E5) |
| MR-K3 | AutoSortLockersSN | Usable | 1.0.9 appears to fix the forgotten filters (MR-L5) |
| MR-K4 | Resource Monitor | Bases only | Cyclops physics bug (MR-R5) |
| MR-K5 | Drillable Scan | Uncertain | One player on build 83031 says it does nothing, a later one says it works (MR-V2) |
| MR-K6 | Cyclops Docking Mod (Continued) | **Riskiest of the set** | Several open reports of the hatch or docking breaking after a reload (MR-C4) |

## Conflicts inside the approved set

| ID | Mods | Problem | Fix |
|---|---|---|---|
| MR-K7 | EasyCraft + Cyclops Docking | A player says the docking hatch becomes a plain vertical connector if its materials come from lockers | Carry every material in the inventory when building it. [2799] posts |
| MR-K8 | EasyCraft + Resource Monitor | The monitor doesn't refresh when EasyCraft takes items (2026-06-09) | Don't trust the count right after crafting. [2531] bugs |
| MR-K9 | Tweaks and Fixes + Cyclops Docking | Labels on the Cyclops's big lockers are blank; the author can't fix it | Live with it. [722] posts |
| MR-K10 | Quick Slots Plus + The Prototype | Both use D-pad left | Rebind The Prototype's locator |
| MR-K11 | AutoSortLockers + De-Extinction | New fish aren't sorted correctly | Use a normal locker for them. [640] posts |
| MR-K12 | Tweaks and Fixes + Aggressive Fauna | The predator aggression slider in Tweaks and Fixes is ignored | Use Aggressive Fauna's settings |
| MR-K13 | Pinup + EasyCraft | No conflict: Pinup 2.7.0 added support, so it counts materials EasyCraft can reach | None. [2749] changelog |

No approved mod names another approved mod as incompatible. Mods outside the set that are named as incompatible: MoreIngots (EasyCraft); MoreQuickSlots, Slot Extender and seaglide upgrade mods (Quick Slots Plus); Slot Extender (Resource Monitor); storage-info mods (Tweaks and Fixes); TrueBaseColorizer (Cyclops Docking).

---

## Tweaks and Fixes (722)

| ID | Fact | Evidence |
|---|---|---|
| MR-T1 | 4.23.1, 2026-12-27. Needs Nautilus and the BepInEx pack. Public source: https://github.com/qqqbbb/Tweaks-and-Fixes | [722] files |
| MR-T2 | Two places for settings: the in-game mod options, and `BepInEx\config\TweaksAndFixes\ConfigToEdit.cfg`, created on the first run | [722] page; code |
| MR-T3 | Gameplay sliders ship at vanilla values, so difficulty doesn't change unless you change it | Code |
| MR-T4 | 4.21.2 fixed the clash with The Prototype 2.0.0+; 4.22.0 fixed the Cyclops upgrade fabricator | [722] changelog |
| MR-T5 | Open bugs: flares lighting themselves or soft-locking after a reload when stored (4.19.3, June 2026); clipping in the Cyclops with the collision fix on (off by default); Seamoth arm mods | [722] bugs |
| MR-T6 | Controller buttons: transfer all items RT, transfer identical items LT. Previous and next PDA tab are Q and E with no controller default found | Code |

**MR-T7, changes that matter to the route even at default settings** (code and [722] page):

- Fiber mesh can be unlocked by scanning creepvine.
- Prawn Suit drill can harvest plants.
- Hull Reinforcement protects from all physical damage: 30, 20, then 10% per module. It also protects the Seamoth from brine.
- A destroyed vehicle drops its contents.
- Data boxes don't show their blueprint name in the world, but the "Hints" option (on) puts it back.
- Lockers can be named; base lights can be switched off.
- The Cyclops can overheat and catch fire whenever the engine is on.
- Creepvine seed clusters are edible (5 food, 10 water).
- Tutorial messages are **off**. Turn them on for a first playthrough.
- Dead creatures are removed when a save loads.
- Leviathans and other large creatures listed in the file don't respawn.
- Stalkers can take tools, beacons and **alien tablets** left loose. Don't leave a tablet on the ground.

**MR-T8, unsettled:** the notes say wild creepvine fruit respawns, while the default text of "Fruit growth time" (0) says it doesn't. Test before relying on either.

---

## EasyCraft (24)

| ID | Fact | Evidence |
|---|---|---|
| MR-E1 | 1.1.6, 2025-08-15, built for the 2025 game. Needs only the BepInEx pack. Closed source | [24] files |
| MR-E2 | Pulls ingredients from storage when crafting: fabricators, Modification Station, scanner room fabricator, Mobile Vehicle Bay, Habitat Builder | [24] page |
| MR-E3 | Settings, visible only inside a loaded game: storage mode (Inside = the same base or Cyclops; InRange = 100 m), AutoCraft (makes missing parts too), and where surplus goes. Defaults read from the 1.1.6 code on 2026-12-31: see MR-G16 to G17b | [24] page, posts |
| MR-E4 | A small locker whose label ends in `*` is ignored. `easycraft.json` can block recipes from AutoCraft | [24] page |
| MR-E5 | Open on 1.1.6: breaks the Habitat Builder (2026-06-25); AutoCraft not working (2026-06-19); crafted gear equips itself and jams the fabricator (2026-05-24); some settings unreachable (2026-05-10); chained crafts losing materials; one "bricked my save" post without detail (2026-05-20) | [24] bugs, posts |
| MR-E6 | "Not enough power" can show in bases using unusual power sources | [24] page |
| MR-E7 | Effect on the guide: carrying lists get shorter at a base. Never assume it for The Prototype's Alien Constructors; that pairing isn't documented | |

---

## AutoSortLockersSN (1504)

| ID | Fact | Evidence |
|---|---|---|
| MR-L1 | 1.0.9, 2026-11-01, file "AutosortLockers(2025)". Needs Nautilus and the BepInEx pack | [1504] files |
| MR-L2 | Builds: Autosorter, Autosort Receptacle, Standing Receptacle, Vehicle Unloader (Auto Transfer Link). Unlocked with the Modification Station. They sit under Interior Modules | [1504] page; older public code |
| MR-L3 | Put items in the Autosorter; it sends each to a receptacle in the same base whose filter fits | [1504] page |
| MR-L4 | Controller, tested on Xbox by the author: A opens colour or label, B switches the sorter on or off | [1504] page |
| MR-L5 | 1.0.8 forgot filters after a reload (8 replies) and one save wouldn't load (2025-11-18). 1.0.9 says it fixes filters; two later comments agree | [1504] bugs, changelog, posts |
| MR-L6 | Recipes are JSON files in the mod's Assets folder. The page example is 2 ruby, 2 titanium, 1 computer chip; Easy Build makes each cost 2 titanium | [1504] page |

**MR-L7, defaults, from an older public version (1.0.7, https://github.com/silvervirus/AutoSortLockers), not confirmed for 1.0.9:** Easy Build off; debug logs off; unlocked at start off; transfer from other lockers off; transfer to sorter off; sort interval 1 s; show all items off; docked vehicle refresh 10 s; range limit 50; Autosorter 5×6; both receptacles 6×8.

---

## Resource Monitor, 2025 build (2531)

| ID | Fact | Evidence |
|---|---|---|
| MR-R1 | Take the file **"Resource Monitor(2025 Build)" 1.0.0.0c** (2025-09-03). The 2023 file has a later date but is for the old game | [2531] files |
| MR-R2 | Works on build 83031, says a player (2026-05-24) | [2531] posts |
| MR-R3 | Two wall screens in the Habitat Builder's **Miscellaneous** tab, unlocked with the Modification Station. Each needs glass, computer chip and advanced wiring kit: 1 of each for the small one, 2 of each for the large one | [2531] posts; recipe from the author's public repository silvervirus/Updated-Mods-Project, which may differ from the download |
| MR-R4 | `Settings.json` in the mod folder: idle screen on (after 20 s); take items from the screen on; reach 2.5 m. `DontTrackList.txt` hides containers | Same code |
| MR-R5 | **Don't build it in the Cyclops:** the Cyclops can spin out of control (7 replies; the author accepts there are Cyclops problems) | [2531] bugs, 2026-01-30 |
| MR-R6 | Other open reports: items put in containers not saved (2026-05-18, one report, no replies); idle setting ignored; do-not-track list ignored; placement problems (2026-07-20); not working on saves from before the 2025 patch | [2531] bugs |

---

## Quick Slots Plus (984)

| ID | Fact | Evidence |
|---|---|---|
| MR-Q1 | 4.0.2, 2026-12-20. Needs Nautilus pre.46+ and the BepInEx pack. Source: https://github.com/celvro/QuickSlotsPlus | [984] files; code |
| MR-Q2 | Up to 20 quick slots, and an **Item Wheel** made for controllers | [984] page |
| MR-Q3 | Wheel on a controller: hold D-pad right to pick an item, tap D-pad left or right to step, hold D-pad left for the overlay, X to pin | Code |
| MR-Q4 | Keys for slots 6 and up: 6, 7, 8, 9, 0, −, = | Code |
| MR-Q5 | Removing it doesn't harm a save | [984] page |

---

## Pinup (2749)

| ID | Fact | Evidence |
|---|---|---|
| MR-N1 | 2.8.0, 2026-06-01. Needs Nautilus (built with pre.47) and the BepInEx pack. BepInEx Tweaks is optional. Source: https://codeberg.org/call_me_xale/Subnautica-Pinup | [2749] files; code |
| MR-N2 | Any number of pinned recipes, several copies of one, and a total of everything needed. A pin goes away when you craft it | Mod readme |
| MR-N3 | Keyboard only by default: `\` changes the totals style, the backtick key folds the list, arrows or H J K L scroll. The six actions can be bound to a controller. Pinning in menus works on a controller; one tester is credited for it | Code; readme |
| MR-N4 | The Sunbeam countdown covers the pins (2026-07-17) | [2749] bugs |

---

## Drillable Scan (2857)

| ID | Fact | Evidence |
|---|---|---|
| MR-V1 | 3.0.0, 2025-12-11. No settings, no keys. The scanner room lists large deposits separately, marked "(Drillable)" | [2857] page, files |
| MR-V2 | A player on build 83031 saw no new entries (2026-05-24). Another says it works, listing only deposits in range (2026-10-10) | [2857] posts |
| MR-V3 | Kyanite deposits aren't covered, because of how the game tags them | [2857] posts, 2025-12-26 |
| MR-V4 | It only changes how deposits are labelled, so removing it should be harmless | Code |

**Test:** build a scanner room beside a known large deposit and look for the extra entry. If none shows, remove the mod.

---

## Cyclops Docking Mod, Continued (2799) — dropped by the owner, 2026-12-31

| ID | Fact | Evidence |
|---|---|---|
| MR-C1 | Take "Cyclops Docking Mod with Assets" 1.0.1, 2025-11-22 (4.4 MB), not the 58 KB file. Needs Nautilus and BepInEx | [2799] files |
| MR-C2 | Adds one base piece, the Cyclops docking hatch: 3 titanium, lubricant, lead. The docked Cyclops charges from the base, and you can record autopilot routes | [2799] page; recipe from the original's public code |
| MR-C3 | Undock with B, two or more presses on a controller. If stuck, making a new autopilot route forces it | [2799] posts |
| MR-C4 | **Open bugs that affect saves:** hatch becomes a vertical connector after a reload (2 replies, 2026-11-10); Cyclops no longer docked after a restart; routes not saved (both 2026-08-19); can't undock (2026-06-04) | [2799] bugs |
| MR-C5 | Other open reports: falling through the floor, very slow charging, Cyclops drifting, hatch missing from the builder | [2799] bugs, posts |
| MR-C6 | Players also report it working (July and December 2026) | [2799] posts |

**MR-C7, `Config.txt` defaults from the original's public code, not confirmed for this upload:** settings key F7; charge speed 25; automatic docking range 13; manual docking off (key O); simple docking off; autopilot on; signs: size 1, colour 4, background on; ladder tint 0.

**MR-C8, safe use:** build the hatch from your own inventory; save, reload at once and check it is still a docking hatch; undock before quitting; keep nothing irreplaceable only in the Cyclops; take the hatch down before removing the mod.

---

## Libraries

| ID | Library | Current | Needed by | Notes |
|---|---|---|---|---|
| MR-I1 | Tobey's BepInEx Pack (1108) | 5.4.23-pack.3.1.1, 2026-05-26 | All | Supports the Steam Deck. Launch option on the Deck: `WINEDLLOVERRIDES="winhttp=n,b" %command%`. Install in Desktop Mode, start the game from Steam once, quit at the main menu, then add mods. **Settles MOD-3.** [1108] page |
| MR-I2 | Nautilus (1262) | 1.0.0-pre.57, 2026-11-26 | Everything except EasyCraft and Terrain Patcher | Must be **pre.57**: De-Extinction 2.4.1 and ECC Library 2.3.x need exactly that or newer |
| MR-I3 | ECC Library 2.0 (1457) | 2.3.2, 2026-12-30 | Silence, De-Extinction, Bloop and Blaza | Needs Nautilus pre.57. Still carries the old library ID older mods ask for. Not the "Pre 2025 Patch" file |
| MR-I4 | Terrain Patcher (GitHub) | 1.3.1, 2026-10-07 | Prototype, Silence | An old version freezes loading. Its own load order is in `load-order.txt` |
| MR-I5 | Sub Library (1903) | 1.7.13, 2026-12-30 | Prototype | Fixes lag in very large bases; 1.7.12 fixed overly strong creature damage after eating fish stored in the vessel |
| MR-I6 | Suit Library BepInEx (1381) | 2.1.0, 2026-12-30 | Prototype (needs 2.0.0+) | 1.x won't work with Prototype 2.1.x |
| MR-I7 | Epic Structure Loader (1666) | 1.0.2, 2025-04-18 | Prototype | Predates the 2025 patch, but the current Prototype is built on it |

---

## Combined settings

"Recommended" is this project's advice unless a source is named. Change everything before starting the save, then restart the game.

| ID | Mod | Setting | Default | Recommended |
|---|---|---|---|---|
| MR-G1 | Prototype | Repair-bot pathfinding quality | Low | Low; Disabled if the Deck runs short of memory |
| MR-G2 | Prototype | Locator toggle, controller | D-pad left | Rebind to a free button or a Deck back button |
| MR-G3 | Prototype | Tether to sub / marker, controller | D-pad down / up | Keep |
| MR-G4 | Silence | None | | |
| MR-G5 | De-Extinction | A switch per creature and egg | All on | Keep all on: every entry is needed for 100% |
| MR-G6 | Bloop and Blaza | Blaza spawns | On | On |
| MR-G7 | Bloop and Blaza | Shallow, early-game bloops | Off | Off |
| MR-G8 | Bloop and Blaza | Deep bloops | On | On |
| MR-G9 | Aggressive Fauna | 21 settings | See `mods-story.md`, MR-A2 | Approved values in `gate.md` (owner, 2026-12-31) |
| MR-G10 | Tweaks and Fixes | All menu sliders | Vanilla | Leave |
| MR-G11 | Tweaks and Fixes | Tutorial messages | Off | On for a first playthrough |
| MR-G12 | Tweaks and Fixes | Fix collision inside Cyclops | Off | Off (reported clipping) |
| MR-G13 | Tweaks and Fixes | Simplify carry-all UI | Off | Off (reported bugs) |
| MR-G14 | Tweaks and Fixes | Disable gravity for Prawn Suit | Off | On only if the Prawn falls through the ground |
| MR-G15 | Tweaks and Fixes | Press Shift to open console | On | On: it guards against using the console, which blocks achievements |
| MR-G16 | EasyCraft | Use Lockers At Distance | **Range100** (100 m) | Inside |
| MR-G17 | EasyCraft | Auto Craft | **On** | Off, because of the lost-material reports |
| MR-G17b | EasyCraft | Return Surplus To | Inventory | Keep |
| MR-G18 | AutoSortLockers | Easy Build | Off (older code) | Off |
| MR-G19 | AutoSortLockers | Unlocked at start | Off (older code) | Off |
| MR-G20 | Resource Monitor | Idle screen; take items from screen | On; on | Keep |
| MR-G21 | Quick Slots Plus | Quickbar style | Classic Bar | **Item Wheel** on the Deck |
| MR-G22 | Quick Slots Plus | Slot count | 10 | 10 |
| MR-G23 | Quick Slots Plus | Do not add new items to empty slots | On | On |
| MR-G24 | Quick Slots Plus | Equipped item position; size; pop-up time | Bottom right; 88; 2.0 s | Keep |
| MR-G25 | Quick Slots Plus | Wheel: background; stick dead zone; pause game; labels | Blur; 40%; same as PDA; on | Keep; use the plain disc if the frame rate drops |
| MR-G26 | Quick Slots Plus | Hotkey labels; in vehicles; size; offset | On; off; 20; 0, 0 | Labels off with the wheel |
| MR-G27 | Pinup | Recipe totals position | Bottom | Keep |
| MR-G28 | Pinup | Recipe totals style | Missing ingredients | Keep. "Missing raw materials" suits gathering trips |
| MR-G29 | Pinup | Count pinned in totals | On | Keep |
| MR-G30 | Pinup | Show completed sub-components | Off | Keep |
| MR-G31 | Pinup | Auto-remove pins | On | Keep |
| MR-G32 | Pinup | Treat Metal Salvage as raw titanium | On | Keep |
| MR-G33 | Drillable Scan | None | | |
| MR-G34 | Cyclops Docking | See MR-C7 | | Keep |
| MR-G35 | ECC Library | In-place creature rotation fix | On | On |
| MR-G36 | ECC Library | Example shark can spawn | Off | Off: it is a test creature |

### Tweaks and Fixes, in-game menu defaults

Evidence: code, Tweaks-and-Fixes, read at the 2026-12-27 commit. Multipliers are 1 unless listed.

- **MR-T9** Multipliers at 1: Aurora radiation radius, time flow, food loss, water loss, player speed in water and on ground, seaglide, Seamoth, Prawn Suit and Cyclops speed, player and vehicle damage, predator aggression, tool, vehicle and base power use, base hull strength, knife range and damage, crafting and building time, vehicle crush damage, food decay, fish and creature speed, battery charge, Prawn drill damage.
- Night length 6 h. Oxygen per breath 3. Realistic oxygen off.
- Damage randomisation 0 and 0. First aid kit 50. Food heal threshold 150.
- Crush depth 200 with crush damage 0 and progression 0, so personal crush damage is off.
- Cyclops fire chance 50; auto-repair threshold 90. Decoy life 90 s; decoy health 0, meaning it can't be destroyed.
- Unmanned vehicle attacks: default. Raw fish: default; fish water-to-food ratio 0. Eating and medkits underwater allowed.
- Creature flee chance 100; damage threshold for fleeing on; flee by health off. Breeding in containment on.
- Catching fish and breaking outcrops by hand allowed. Impact and damage screen effects on. Stalker tooth chance 50.
- Lifepod power cell maximum 25. New batteries full. Items dropped on death: default. Inventory weight effects 0 in water and on land. Subtitle delay 0.

### Tweaks and Fixes, every config-file setting

MR-T10. Setting names are the mod's own, including its spelling. Generated from `ConfigToEdit.cs` (179 settings).

- **Visual:** Locker door animation = on; Do not slow down particle effects when 'Lightning flashes’ setting is on = off; Grass casts shadow = off; Remove hot metal glow from Aurora debris that is underwater = off.
- **Ui:** Simplify carry-all UI = off; Do not open PDA when alt tabbing out of the game = off; Sunbeam arrival timer shows game time instread of real time = off; Show icon on the UI when a new radio message is received = on; Always show numbers for health, food and water meters in UI = off; Vehicle UI tweaks = on; New storage UI = on; Disable quickslots text = off; Show temperature in Fahrenhiet instead of Celcius = off; Hide beacon icons when you are in your life pod or base = off.
- **Creatures:** Respawn sulfur in sulfur plant when crashfish respawns = off; No yellow cloud particle effect when creature dies = off; Damage modifiers = empty; Blood color = 0.784 1.0 0.157; Silent creatures = empty; Remove cooked fish when loading saved game = off; Stalker losing tooth sound = on; Not respawning creatures = a list, see the file; Not respawning creatures if killed by player = a list, see the file; Creature respawn time = empty; Fix cuddlefish = off; Chance percent to unearth outcrop when seatreader steps = 100; Chance percent to unearth outcrop when seatreader attacks player = 100; Items stalkers can grab = a list, see the file; Stalkers grab tools from player hands = off; Remove dead creatures when loading saved game = on; Remove big particles when slashing creatures with knife = off.
- **Misc:** First aid kit production time multiplier = 1; Check water depth when constructing cyclops or launch platform = on; Need to press shift to open command console = on; Game start warning text = empty; Lava geyser eruption force = 20; Lava geyser eruption interval = 12; Remove rock particles from lava geysers = off; Tutorial messages = off; Hints = on; Fix screen resolution = off; Disable time capsules = off; Can pick up containers with items = off; Silent notification when unlocking blueprint = off.
- **Cyclops:** Fix collision inside cyclops = off; Sunlight affects lighting in cyclops = off; Disable cyclops proximity sensor = off; Cyclops vertical speed modifier = 0; Cyclops backward speed modifier = 0; Play dubsteppy music when cyclops engine is on fire = on; Cyclops HUD always on = off; Screen shakes when exploring Aurora or when taking damage = on; Cyclops sonar = on; Cyclops light intensity multiplier = 1; Cyclops light color = 1 1 1.
- **Player:** Vegan diet = off; Crush damage screen effect = on; Disable clicking sound when walking on metal surface = on; Drop tool in your hands when taking damage = off; Low oxygen onscreen warning = on; Low oxygen audio warning = on; Screen bobbing when swimming = on; Player can drop inventory items anywhere = off; Player breath bubbles particle effect = on; Player breath bubbles sound effect = on; Consistent hunger update time = off; Permanent poison damage percent = 0; Poison food damage percent = 0; Starvation threshold = 0; Dehydration threshold = 0; Food loss multiplier when sprinting = 1; Starvation damage = the game's own value; Player food meter = the game's own value; Fullness threshold = the game's own value; Player water meter = the game's own value; Thirst quenching threshold = the game's own value; Thirst threshold = 0; Hunger threshold = 0.
- **Player movement:** Moving sideways stops automove = on; Seaglide works only when moving forward = off; Player can sprint only when moving forward = off; Player sideward speed modifier = 0; Player backward speed modifier = 0; Player vertical speed modifier = 0; One handed tool walking speed modifier = 0; Two handed tool walking speed modifier = 0; One handed tool swimming speed modifier = 0; Two handed tool swimming speed modifier = 0.
- **Tools:** Thermoblade cooks fish on kill = on; Always spawn things you harvest with knife instead of adding them to inventory = off; Gravtrappable items = a list, see the file; Craft without battery = off; Builder tool placing mode when finished building = on; Propulsion cannon sphere effect = on; Builder tool does not need power when building inside = on; Wierd visual effect on objects being scanned = on; Propulsion cannon grabs any plant = on; Propulsion cannon tweaks = on; Beacon tweaks = on; Flare tweaks = on; Stasis rifle tweaks = on; Seaglide light intensity multiplier = 1; Flare light intensity multiplier = 1; Laser cutter light intensity multiplier = 1; Camera drone light intensity multiplier = 1; Flashlight light intensity multiplier = 1; Camera drone light color = 0.463 0.902 0.902; Seaglide light color = 0.016 1 1; Flashlight light color = 1 1 1; Flare light color = 0.706 0.448 0.431.
- **Fragments:** Do not spawn fragments for unlocked blueprints = off; Unlock prawn suit only by scanning prawn suit = off; Remove fragment crate = off.
- **Base:** Free camera drones for scanner room = on; Sunlight affects lighting in your base = off; Silent nuclear reactor = off; Solar panel max depth = 250; Medical kit fabricator alert sound when first aid kit is ready = on; Moonpool exterior light intensity multiplier = 1; Spotlight light intensity multiplier = 1; Spotlight light color = 0.373 0.463 0.502; Moonpool exterior light color = 0.361 1 1; Filtration machine water time multiplier = 1; Filtration machine salt time multiplier = 1; Battery charging rate multiplier = 1.
- **Items:** Creature decoy does not work when dropped from inventory = off; Item mass = a list, see the file; Unmovable items = empty; Amount of HP restored by first aid kit every second = 100; Eatable food value = CreepvineSeedCluster 5; Eatable water value = CreepvineSeedCluster 10; Eatable health value = empty; Not rechargable batteries = empty; Crafted powercell inherits charge from batteries = off.
- **Pda:** PDA clock = on; Remove fish recipes from blueprints PDA tab = off; Remove water recipes from blueprints PDA tab = off.
- **Life pod:** Life pod items = FilteredWater 2, NutrientBlock 2, Flare 2; Life pod power tweaks = off; Sunlight affects lighting in your life pod = off; Medical kit fabricator in your life pod produces first aid kit = Always.
- **Equipment:** Ground speed equipment = empty; Water speed equipment = empty; Crush depth equipment = ReinforcedDiveSuit 0; Crush damage equipment = ReinforcedDiveSuit 0.
- **Plants:** Fix melons = off; Random plant rotation = on; Real creepvine lights = on; Can replant melon = on; Mushroom damage chance percent = 0; Mushroom damage = 0; Coral Shell Plate gives Table Coral Sample = off; Disable animation for plants inside base = off; Fruit growth time = 0.
- **Vehicles:** Disable gravity for prawn suit = off; Vehicles hurt creatures = on; Fix seamoth movement = on; Seamoth sideward speed modifier = 0; Seamoth backward speed modifier = 0; Seamoth vertical speed modifier = 0; Disable prawn suit sidestep = off; Prawn suit thrusters never overheat = off; Free torpedos = 2; Spawn resources instead of adding them to prawn suit container when drilling = off; Prawn suit light intensity multiplier = 1; Seamoth light intensity multiplier = 1; SeaMoth light color = 0.463 0.902 0.902; Prawn suit light color = 0.463 0.902 0.902; Hull reinforcement protects seamoth from brine damage = on; Hull reinforcement protects prawn suit from brine damage = off; Hull reinforcement protects other vehicles from brine damage = on.
- **Other:** Spawn chance = empty; Disable ion cube fabricator at the Primary containment facility = off.
- **Menu buttons:** Remove credits button from main menu = off; Remove redeem key button from options menu = off; Remove troubleshooting button from options menu = off; Remove unstuck button from pause menu = off; Remove feedback button from pause menu = off; Enable developer button in pause menu = off.
