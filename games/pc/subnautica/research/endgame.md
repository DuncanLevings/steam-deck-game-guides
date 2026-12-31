# 100% checklist

Original game, build 83031. Mod content is added from the mod research files.

## Achievements

All 17, with the trigger read from the game (`data.md`, goal tables). None is missable (`missables.md`).

| ID | Achievement (internal name) | Fires when |
|---|---|---|
| END-1 | DiveForTheVeryFirstTime | You first dive |
| END-2 | RepairAuroraReactor | The Aurora's radiation leaks are fixed |
| END-3 | FindPrecursorGun | You enter the Enforcement Platform's inner rooms |
| END-4 | FindPrecursorLavaCastleFacility | You enter the Lava Castle base, or spend 10 s in its chamber |
| END-5 | FindPrecursorLostRiverFacility | You are within 30 m of -264, -811, 281 |
| END-6 | FindPrecursorPrisonFacility | You enter the containment aquarium |
| END-7 | CureInfection | You are cured |
| END-8 | DeployTimeCapsule | The time capsule is launched |
| END-9 | FindDegasiFloatingIslandsBase | You take the main base desk log |
| END-10 | FindDegasiJellyshroomCavesBase | You take the observatory log |
| END-11 | FindDegasiDeepGrandReefBase | You take the second log of the set (DeepPDA2) |
| END-12 | BuildBase | You build a Hatch |
| END-13 | BuildSeamoth | You build a Seamoth |
| END-14 | BuildCyclops | You build a Cyclops |
| END-15 | BuildExosuit | You build a Prawn Suit |
| END-16 | LaunchRocket | You launch the rocket |
| END-17 | HatchCutefish | A Cuddlefish exists outside Alien Containment (`CuteFish::Start` triggers the goal), so release it (`stages.md` STG-185) |

## Collections

| ID | Set | Count | List |
|---|---|---|---|
| END-20 | Databank entries | 294 (29 excluded as never placed) | `databank.md` |
| END-21 | Lifepods | 9, plus the starting pod | `locations.md` |
| END-22 | Degasi bases | 3 areas | `locations.md` |
| END-23 | Wrecks | see the table | `locations.md` |
| END-24 | Data boxes | 53 boxes, 18 blueprints. One of each is enough | `locations.md` |
| END-25 | Alien sites | Enforcement Platform, Disease Research Facility, Alien Thermal Plant, Primary Containment Facility, 4 caches, arches | `locations.md`, `stages.md` |
| END-26 | Eggs | 14 species | `systems.md` |
| END-27 | Fragment blueprints | from `source-notes/data/blueprints.txt` | to be generated as a database |

Blueprints with a recipe but no unlock (dev leftovers and unused items) are excluded. Creator hull plates and the cosmetic items tied to them still need a decision: whether the current build offers them.

## Mod content

| ID | Set | Count | List |
|---|---|---|---|
| END-30 | The Prototype databank entries | 52 registered in code. Which of them can all be earned in one save was not traced | `EncyEntryRegisterer.cs` and prefab files, commit in `mods-story.md` |
| END-31 | The Prototype upgrades, wearables and both endings | see lists | `mods-story.md` MR-P19, P20, P44, P45 |
| END-32 | De-Extinction creatures | 20 to scan. Two more entries have no spawn and are excluded | `mods-story.md` MR-D7 to D26, D30 |
| END-33 | Bloop and Blaza | 4 entries | `mods-story.md` MR-B20 |
| END-34 | The Silence | Signal terminal, leviathan and new life. Exact entries unknown | `mods-story.md` MR-S9 |

Mod content has no achievements.
