# Mods: Stage 1 survey

Survey date 2026-12-30, for Steam build 83031.

## Coverage and limits

- Nexus lists 2,383 mods. Read as listing pages: the top 60 by endorsements, the top 60 uploaded in the last three years, the top 20 of the last year, the 20 most recently updated, and the top 20 to 40 in Adventure, Environment, Gameplay, Creatures, Vehicles, Buildables and Interface.
- Not swept: Crafting, Items, Audio, Visuals, Utilities and Miscellaneous by category.
- Also read: Thunderstore's full list (116 live packages, nearly all from 2022 and for the old branch), the modding wiki's index and 20 of its pages, and GitHub.
- Mod pages read in full or in part: 604, 722, 1455, 1495, 1721, 1734, 1750, 1820, 2461. Everything else is described from its listing line, so treat it as a lead.
- Nothing has been tested in the game. "Current" means updated after the August 2025 game update, not proven on build 83031.

## Facts that shape the choice

| ID | Fact | Evidence |
|---|---|---|
| MOD-1 | Two mod ecosystems exist. Current: BepInEx plus Nautilus. Old "legacy" Steam branch: QModManager plus SMLHelper. They don't mix | Nexus 201, 1495; Nautilus releases |
| MOD-2 | The game blocks achievements only after console use or in modes with Creative-type options. The unlock code has no mod check | code `GameAchievements::Unlock`, `GameModeUtils::AllowsAchievements` |
| MOD-3 | Under Proton, BepInEx needs the launch option `WINEDLLOVERRIDES="winhttp=n,b" %command%` | BepInEx pack instructions, via search summary; reread before writing 00-setup |
| MOD-4 | Nautilus 1.0.0-pre.57 (2026-11-26) and the BepInEx pack 5.4.23-pack.3.1.1 (2026-05-26) are current | GitHub releases |

## Mods that change the story or the route

| Mod | Nexus | Version, updated | What it does | Fit |
|---|---|---|---|---|
| The Prototype Expansion | 2461 | 2.1.1, 2026-12-30 | Extra Architect storyline, new facilities, an upgradable submarine. Adds to the original story; wants a new save | Recommended |
| The Silence | 1455 | 2.1.0, 2025-08-16 | A void area with one leviathan and a signal to reach | Recommended |
| De-Extinction 2.0 | 640 | December 2026 | 20 creatures from cut or concept art | Recommended |
| The Red Plague | 1820 | 2.4.1, 2026-12-19 | Replaces the story with a body-horror one. Acts 1 and 2 of 5 are out. Conflicts named by its page: Advanced Inventory, Architects' Library, Crater Generators Expansion, structure mods | Declined by the owner, 2026-12-31 |
| Sea to Sea | GitHub ReikaKalseki/SeaToSea | v154, 2026-10-31 | Rebuilds progression and adds biomes. Author's site: legacy branch only | Declined by the owner, 2026-12-31 |
| Deathrun Remade | 1495 | 1.1.3, 2025-08-13 | Unbreathable air, the bends, sinking lifepod, personal crush depth, lethal Aurora blast. Configurable; locked once a run starts | Declined by the owner, 2026-12-31 |
| Deeper Waters | 1750 | 0.5, 2026-01-07 | 13 biomes in the void. Its materials are required by some base recipes; its page warns of conflicts | Optional, unfinished |
| Rising Waters | 1734 | 0.3, 2026-01-05 | Creature variants, changed biomes and recipes. Its page says it probably clashes with other structure mods | Optional, unfinished |
| Remnants of Life | 1721 | 1.0, 2024-08-30 | Void biome, ores, bases, changed recipes. Predates the 2025 update; needs a patch beside The Prototype | Not recommended |
| Return of the Ancients | demo only | Not read | Gargantuan Leviathan demo without story content | Wait |
| Call of the Void | shards only | Unreleased | The Silence and the Hydra submarine are its released parts | Wait |
| Socknautica, FCS Alterra Hub | | | No current-branch release found; SockFauna (2346) ports Socknautica's creatures | Not recommended |
| Tale of Two Waters | GitHub | 0.1.1, 2026-12-06 | Below Zero's map inside Subnautica. Its readme says not playable yet | Wait |

## Vehicles

| Mod | Nexus | Notes |
|---|---|---|
| Beluga | 1748 | Giant submarine |
| Hydra | 1912 | Fast exploration submarine, part of Call of the Void |
| Atrama, Odyssey, Abyss, Cricket, Crush Drone, Blossom | 858, 871, 1449, 1473, 1654, 1977 | By the Vehicle Framework author |
| Echelon, Archon | 2153, 2509 | Fighter; mobile command centre |
| Phantom, Chameleon, Mantis | 1503, 1598, 1458 | Armoured; cloaking; Architect-made |
| Wraith II, Eureka | 2934, 1567 | Aircraft |
| Alterra Sea Voyager | 604 | Cargo ship. Its page warns of physics bugs that can't be fixed |
| Chrysalis | 4675 | Mobile base, uploaded 2026-12-26 |

## Creatures, world and visuals

Bloop and Blaza (1604), Podshell Leviathan (3173), Ice Dragon (3550), Below Zero Creatures (4343, needs Below Zero installed), Tessopatherio (3014), Aggressive Fauna (1309), More Leviathan Spawns (920), Migrate (1056), Epic Weather (1542), Improved Cragfield (877).

## Convenience

| Job | Pick | Nexus | Effect on challenge |
|---|---|---|---|
| Bug fixes and settings | Tweaks and Fixes | 722 | Low, configurable |
| Map in the PDA | Map | 12 | Medium; spoils |
| Craft from nearby storage | EasyCraft | 24 | Low |
| Sorting lockers | AutoSortLockersSN | 1504 | Low |
| Stock display | Resource Monitor (2025 build) | 2531 | Low |
| More quick slots, with controller support | Quick Slots Plus | 984 | Low |
| Dock the Cyclops to a base | Cyclops Docking Mod (Continued) | 2799 | Low |
| Grid building | SnapBuilder | 427 | None; last updated 2022, check it |
| Pinned recipes | Pinup | 2749 | None |
| Drillable deposits in the scanner room | Drillable Scan | 2857 | Low |
| Stops creatures reaching you through terrain | Solid Terrain | 1140 | None |
| Frame rate | Performance Booster | 389 | None |
| Autosave | Subnautica Autosave | 237 | Low; check it against the save rules |
| More upgrade slots | Slot Extender | 142 | High |
| Vehicle and Cyclops weapons | Laser Cannon and others by senna7608 | 136 | High |
| Item stacking | Mades Redo Inventory Stacking | 3419 | High |

## Deathrun Remade in detail

Source: the mod's own code, https://github.com/tinyhoot/Deathrun-Remade (release 1.1.3), read 2026-12-31. It isn't permadeath. Every rule has its own setting, and settings lock when a run starts. Not checked: whether it works beside The Prototype, The Silence or De-Extinction.

- **Personal crush depth (default preset):** 200 m without a suit, 500 m with the Radiation Suit, 800 m with the Reinforced Dive Suit; deeper needs the mod's own suits (`CrushDepthHandler`).
- **Aurora:** explodes 45 minutes after the warning clock starts and reaches 100 m down; being in a base halves the damage, a vehicle cuts it by a fifth (`ExplosionPatcher`).
- **Start:** random hand-picked place, lifepod sinks and tips over (`Config`).

## Scarier creatures, checked 2026-12-31

- **Bloop and Blaza (1604), added:** 1.1.3, 2026-11-28; 1,108 endorsements. Its author says it works on the 2025 patch with current BepInEx, Nautilus and ECC Library. Three spawn options (blaza, early bloops, deep bloops); set them before exploring a save, then restart. Early bloops are off by default. The November update cut blaza numbers; blazas kill most vehicles quickly. The Bugs tab loaded empty.
- **Aggressive Fauna (1309), added:** 1.0.0, 2023-07-17; 175 endorsements, warm comments through July 2026. Its author confirmed it on the latest version (2025-10-29). Sliders for sight, chase and bite rates, plus a night-only option. It affects every creature, not only leviathans. Players report creatures following them into the shallows.
- **More Leviathan Spawns, left out:** the original (920) is abandoned. The Nautilus version (1557) has 93 endorsements and its author says it works, but it adds permanent leviathans at random picks from a list, so a route can't warn about them.

## How the approved mods change the route

Details and evidence: `mods-story.md` (MR-P, S, D, B, A), `mods-convenience.md` (MR-T, E, L, R, Q, N, V, C, G), `mod-downloads.md` (MR-W).

| When | Change |
|---|---|
| Before the save | Install everything, set the options, then start one new game. The Prototype needs a new save and The Silence strongly advises one |
| Early game | Aggressive Fauna's fresh-install values are extreme (MR-A2), so settings come before the first dive. A Bloop lives in the Mushroom Forest 70 m down (MR-B10) |
| Gun island | The Prototype's build terminal starts its story here (MR-P25), beside the vanilla gun visit |
| Mid game | Number puzzle, bearing puzzle, ion reactor. Warp core and defense open only after the reactor is repaired (MR-P31) |
| Before the last vessel-upgrade download | Visit The Silence's signal, about 180 m from The Prototype's dead-zone ending point (MR-X2) |
| Late game | Administrative facility, calibration run, transmission ending, dead-zone ending. Both endings return to the main menu |
| Rocket | Stage 3 takes 2 Reactor Rods instead of the Cyclops Shield Generator (MR-P7) |
| Everywhere | Scan each modded creature while passing its area. Fixed leviathan positions get warnings (MR-X7) |

Mod names stay out of text shown without the mod (hard rule 15): The Prototype and The Silence become mod-only phases or steps.
