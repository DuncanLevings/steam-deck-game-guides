# Systems — numbers from the installed game (build 83031)

Status: first pass, 2026-12-31. "Code" is `Assembly-CSharp.dll`; "prefab" is the object's own bundle. Not yet compared with a written source. Mods can change any of this (`mods.md`).

## Survival

| ID | Fact | Evidence |
|---|---|---|
| SYS-1 | Food falls from 100 to 0 in 2,520 s (42 min) and water in 1,800 s (30 min) of game time | Code, `Survival::UpdateStats` |
| SYS-2 | A new game starts at 50.5 food and 90.5 water | Code, `Survival::ResetStats` |
| SYS-3 | The game contains a depth-damage routine for the player, but nothing calls it: depth alone doesn't hurt you | Code, `Player::CrushDamageUpdate` has no caller |

| ID | Fact | Evidence |
|---|---|---|
| SYS-22 | Oxygen use per second: 1 down to 100 m, 1.5 from 100 to 200 m, 2 below 200 m. With the Rebreather, inside a base or vehicle, always 1 | Code, `Player::GetBreathPeriod`, `GetOxygenPerBreath`, `GetDepthClass` |
| SYS-23 | Tanks add 30 (Standard), 90 (High Capacity), 90 (Lightweight High Capacity) and 180 (Ultra High Capacity) | Tank prefabs |

## Vehicles

| ID | Vehicle | Health | Safe depth, no module | Past it |
|---|---|---|---|---|
| SYS-4 | Seamoth | 200 | 200 m | 20 damage every 3 s |
| SYS-5 | Prawn Suit | 600 | 900 m | 10 damage every 3 s |

| SYS-27 | Cyclops | 1,500 | 500 m | 20 damage every 3 s |

SYS-28, depth with one module fitted. Modules don't stack: only the best one counts.

| Vehicle | MK1 | MK2 | MK3 |
|---|---|---|---|
| Seamoth | 300 m | 500 m | 900 m |
| Prawn Suit | 1,300 m | 1,700 m | - |
| Cyclops | 900 m | 1,300 m | 1,700 m |

[`SeaMoth::OnUpgradeModuleChange`, `Exosuit::.cctor`, `SubRoot::.cctor`, `CrushDamage` prefabs]

SYS-29: Cyclops speeds are 4.68, 6.27 and 7.3, noise 55, 70 and 100, power use 0.075, 0.165 and 0.33 for the three engine settings. Silent running has no timer: it charges power every 5 s until switched off (corrected 2026-12-31, `CyclopsSilentRunningAbilityButton`). [`CyclopsMotorMode`, `CyclopsNoiseManager` in the Cyclops scene]

## Creatures

Health, basic bite and special damage from each prefab.

| ID | Creature | Health | Bite | Special |
|---|---|---|---|---|
| SYS-6 | Reaper Leviathan | 5,000 | 80 | 220 to a Cyclops |
| SYS-7 | Ghost Leviathan | 8,000 | 85 | 250 to a Cyclops |
| SYS-8 | Ghost Leviathan, juvenile | 8,000 | 55 | not read |
| SYS-9 | Sea Dragon Leviathan | 5,000 | 300 | swipe 70, shove 250 |
| SYS-10 | Ampeel | 3,000 | 30 | electric 15 every 2 s; 50 to a Cyclops |
| SYS-11 | Crabsquid | 500 | 40 | - |
| SYS-12 | Stalker | 300 | 20 | - |
| SYS-13 | Crabsnake | 300 | 20 | grab adds 15; 35 to a Seamoth |
| SYS-14 | Sand Shark | 250 | 30 | - |
| SYS-15 | Bone Shark | 200 | 30 | - |
| SYS-16 | Lava Lizard | 200 | 30 | - |
| SYS-17 | Warper | 100 | 30 | - |

## Power

| ID | Source | Output | Stores | Evidence |
|---|---|---|---|---|
| SYS-18 | Solar panel | falls with depth, none below 250 m | 75 | prefab |
| SYS-19 | Thermal plant | rises with heat above 25 °C | 250 | prefab; `ThermalPlant::AddPower` |
| SYS-20 | Bioreactor | up to 0.83 per second | 500 | `BaseBioReactor::Update` |
| SYS-21 | Nuclear reactor | up to 4.17 per second; 20,000 per rod | 2,500 | `BaseNuclearReactor` |

## Eggs

| ID | Hatches in | Eggs | Evidence |
|---|---|---|---|
| SYS-24 | 1 game day (20 min) | Crashfish, Cuddlefish, Mesmer, Rabbit Ray, Spadefish | egg prefabs; `CreatureEgg::GetHatchDuration` (1,200 s per day) |
| SYS-25 | 1.5 game days (30 min) | Ampeel, Boneshark, Crabsnake, Crabsquid, Gasopod, Jellyray, Lava Lizard, Sand Shark, Stalker | same |

SYS-26: those 14 match the written list (`stages.md` STG-186), which gave 1 to 3 days. Reefback eggs take 3 days in the data, but the written source says they can't be taken.

## Radiation and the explosion (decoded 2026-12-31)

| Fact | Value | Source |
|---|---|---|
| Centre of the zone | 774, -31, -85 | `LeakingRadiation` in `aurora.unity` |
| Radius | starts 675, grows 0.1 m/s to 950, fades 0.25 m/s once sealed | same object |
| Damage | 4 every 3 s | `DamagePlayerInRadius` on it |
| Cap from the distance tracker | 1000, so none | `PlayerDistanceTracker` on it |
| Exempt | only the Prawn Suit, or all three suit pieces | `DamageSystem.CalculateDamage`, `RadiatePlayerInRange.Radiate` |
| Explosion | 2,000 damage falling to 0 at 500 m from 764, -70, -139 | `CrashedShipExploder.Update` |

Read from the files, not tested in play.

## Hull strength (decoded 2026-12-31)

Base starts at 10 (`BaseHullStrength.OnPostRebuildGeometry`). Values in handbook 07 come from `Base.CellHullStrength` and `Base.FaceHullStrength`. `Base.ApplyDepthScaling` multiplies negative values only, by 1 + (depth - 100) / 1000. Scanner room range 300 m, up to 500 m with upgrades (`MapRoomFunctionality.UpdateScanRangeAndInterval`).
