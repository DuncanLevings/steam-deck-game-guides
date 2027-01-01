# Mod download list

Checked 2026-12-31 on each file page. All 19 zips are in `mods/`: nine from the authors' GitHub releases, ten added from Nexus by the owner. Nexus needs a free account to download. Versions move quickly here: several files are from the last two days, so take the newest main file, but never one marked legacy, 2023 or pre-2025.

- `Game` is the folder with `Subnautica.exe`. All mods end up under `Game/BepInEx/plugins`.
- Nexus link: https://www.nexusmods.com/subnautica/mods/<id>?tab=files
- **MR-W1** Two zip layouts are used. "Merge" means the zip holds a `plugins` folder: extract it inside `Game/BepInEx`. "Folder" means the zip holds the mod's own folder: put that folder in `Game/BepInEx/plugins`. Look inside each zip before extracting; layouts marked * weren't stated on the page.

## Order

| ID | # | Mod | Id | File to take | Version, date | Size | Needs | Install |
|---|---|---|---|---|---|---|---|---|
| MR-W2 | 1 | Tobey's BepInEx Pack | 1108 | Main file, **not** LEGACY | 5.4.23-pack.3.1.1, 2026-05-26 | 3.7 MB | None | Extract into `Game`. Set the launch option, run once, quit |
| MR-W3 | 2 | Nautilus | 1262 | Current Subnautica (stable) file, not March 2023 | 1.0.0-pre.57, 2026-11-26 | 454 KB | 1 | Merge |
| MR-W4 | 3 | Terrain Patcher | https://github.com/Esper89/Subnautica-TerrainPatcher/releases | `TerrainPatcher.zip` | 1.3.1, 2026-10-07 | 90 KB | 1 | Folder `TerrainPatcher` |
| MR-W5 | 4 | ECC Library 2.0 | 1457 | Main file, **not** "Pre 2025 Patch" | 2.3.2, 2026-12-30 | 1.3 MB | 1, 2 (pre.57) | Merge |
| MR-W6 | 5 | Epic Structure Loader | 1666 | Epic Structure Loader | 1.0.2, 2025-04-18 | 12 KB | 1, 2 | Merge |
| MR-W7 | 6 | Sub Library | 1903 | Sub Library 1.7.13 | 1.7.13, 2026-12-30 | 38 KB | 1, 2 | Folder `SubLibrary` |
| MR-W8 | 7 | Suit Library (BepInEx) | 1381 | SuitLib 2.1.0, not the example JSON files | 2.1.0, 2026-12-30 | 32 KB | 1, 2 | Folder* |
| MR-W9 | 8 | The Prototype Expansion | 2461 | Prototype Sub 2.1.1 | 2.1.1, 2026-12-30 | 714.8 MB | 1, 2, 3, 5, 6 (1.7.6+), 7 (2.0.0+) | Folder `PrototypeSubMod`; leave its `TerrainPatches` folder inside |
| MR-W10 | 9 | The Silence | 1455 | The Silence - V2.1.0 (2025 patch fix) | 2.1.0, 2025-08-16 | 51.1 MB | 1, 2, 3 (1.2.2+), 4 (2.2.0+) | Folder* |
| MR-W11 | 10 | De-Extinction 2.0 | 640 | De-Extinction 2.0 - New Creature | 2.4.1, 2026-12-29 | 51.2 MB | 1, 2 (pre.57), 4 (2.3.1+) | Merge |
| MR-W12 | 11 | Bloop and Blaza Leviathans | 1604 | Bloop and Blaza | 1.1.3, 2026-11-28 | 34.8 MB | 1, 2, 4 | Merge |
| MR-W13 | 12 | Aggressive Fauna BepInEx | 1309 | Main file | 1.0.0, 2023-07-17 | 9.0 MB | 1, 2 | Merge |
| MR-W14 | 13 | Tweaks and Fixes | 722 | Tweaks and fixes | 4.23.1, 2026-12-27 | 249 KB | 1, 2 | Folder `TweaksAndFixes` |
| MR-W15 | 14 | Quick Slots Plus | 984 | Quick Slots Plus (BepInEx) | 4.0.2, 2026-12-20 | 104 KB | 1, 2 | Folder `QuickSlotsPlus` |
| MR-W16 | 15 | EasyCraft | 24 | EasyCraft | 1.1.6, 2025-08-15 | 14 KB | 1 | Folder `EasyCraft` |
| MR-W17 | 16 | Pinup | 2749 | Pinup | 2.8.0, 2026-06-01 | 574 KB | 1, 2 | Folder* |
| MR-W18 | 17 | AutoSortLockersSN | 1504 | AutosortLockers(2025), **not** 2023 | 1.0.9, 2026-11-01 | 2.3 MB | 1, 2 | Extract into `plugins` |
| MR-W19 | 18 | Resource Monitor | 2531 | Resource Monitor(2025 Build), **not** the 2023 file, although that one has a later date | 1.0.0.0c, 2025-09-03 | 369 KB | 1, 2 | Extract into `plugins` |
| MR-W20 | 19 | Drillable Scan | 2857 | Drillable Scan | 3.0.0, 2025-12-11 | 3 KB | 1, 2 (page; the code uses only 1) | Folder `DrillableScan` |

**MR-W22** No further libraries: the chain ends at the BepInEx pack and Nautilus. Optional extras mentioned by mod pages and left out: Vortex or Mod Manager, BepInEx Tweaks (Pinup), Visible Locker Interior (AutoSortLockers).

## Before the first save

1. **MR-W23** Steam Deck launch option, from the BepInEx pack page: `WINEDLLOVERRIDES="winhttp=n,b" %command%`. Don't set it on Windows, because the game won't start there.
2. Install 1 and 2, start the game from Steam, and check that a BepInEx loading screen appears.
3. Install the rest with the game closed. Start once so the config files appear.
4. Set the options in `mods-convenience.md` → Combined settings. The Bloop, Blaza, De-Extinction and Aggressive Fauna options matter before exploring.
5. Restart, then start a **new** save. The Prototype needs one and The Silence strongly advises it.

**If loading never finishes:** update the BepInEx pack, Nautilus and Terrain Patcher first ([2461] sticky, [1455] sticky). The log is `Game/BepInEx/LogOutput.log`.

Evidence: the Files and Description tab of each Nexus page above, GitHub release pages for 2, 3 and 6, and each mod's plugin declaration where source is public.

## Saved in the pack (`mods/`, git-ignored)

| ID | Folder | From |
|---|---|---|
| MR-W2 | `1-loader` | GitHub toebeann/BepInEx.Subnautica |
| MR-W3 | `2-libraries` | GitHub SubnauticaModding/Nautilus |
| MR-W4 | `2-libraries` | GitHub Esper89 |
| MR-W5 | `2-libraries` | GitHub LeeTwentyThree/ECCLibrary |
| MR-W7 | `2-libraries` | GitHub Indigocoder1/SubLibrary |
| MR-W8 | `2-libraries` | GitHub Indigocoder1/Indigocoder_SubnauticaMods |
| MR-W9 | `3-story-and-creatures` | GitHub Indigocoder1/PrototypeSub |
| MR-W13 | `3-story-and-creatures` | GitHub 32Kallies/SubnauticaMods |
| MR-W15 | `4-convenience` | GitHub celvro/QuickSlotsPlus. This zip holds `BepInEx/plugins`: extract it into `Game` |

The other ten (MR-W6, W10, W11, W12, W14, W16 to W20) came from Nexus and are in the same folders. All ten pass a zip test.

## Real zip layouts (read from the zips, 2026-12-31; they win over the Install column)

| First folder | Extract into | Zips |
|---|---|---|
| `BepInEx` | Game folder | BepInEx pack, Quick Slots Plus, Tweaks and Fixes |
| `plugins` | `BepInEx` | Nautilus, ECC Library, Epic Structure Loader, Bloop and Blaza, De-Extinction, Aggressive Fauna, Pinup |
| Own folder | `BepInEx/plugins` | Terrain Patcher, Sub Library, Suit Library, The Prototype, The Silence, AutoSortLockers, Drillable Scan, EasyCraft, Resource Monitor |
