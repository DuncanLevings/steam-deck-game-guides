# Mods — Megabonk

Surveyed 2026-12-30: Nexus (129 mods) and Thunderstore (145 packages) sorted by downloads, endorsements and last update, then the pages and comments of the candidates. Download counts are from that day. The owner is fine with popular mods that change balance and picks at the research gate.

## What the mod scene looks like

- MOD-01: the most-downloaded mods are toggles, cheat menus, pickup automation, co-op and custom characters. Most were last updated between September and December 2025, before 1.0.69.
- MOD-02: no balance overhaul is both widely used and current. The two broad ones from 2026 (Project Bonkers, MoreShopUpgrades) have about 1,100 and 250 downloads.
- MOD-03: there are two loaders, MelonLoader and BepInEx 6 IL2CPP. Mod authors advise against running both, so the chosen mods must share one.

## Candidates that change play

| Mod | Changes | Loader | Tested on 1.0.69 | Downloads | Notes |
|---|---|---|---|---|---|
| Project Bonkers 1.2 (Nexus 183, Oct 2026) | 31 tomes, 37 items, elemental weapon forms, Endless Mode, save and continue, extra slots, reward pool control, many conveniences; parts can be switched off | MelonLoader 0.7.3 (official); BepInEx (experimental) | Not stated; released well after 1.0.69 | 1,121 | Author tests mainly on Windows. Includes cheat tools |
| Tome and Weapon Slot Expansion (Thunderstore, MochiFlow, late 2026) | 2 more weapon and 2 more tome slots, 125 Silver each, refundable; optional XP boost | BepInEx 6 be.788 | Yes, stated | 1.1K | Needs MochiFlow Mods. Single-slot challenges keep their limit |
| MoreShopUpgrades 1.0 (Nexus 184, Sep 2026) | 12 shop upgrades, 4 more slots of each kind, manual fire (on by default), linear keys | BepInEx 6 be.755 | Yes, stated | 255 | Weapons stop firing on their own unless manual fire is turned off. Refund slots before removing |
| Omegabonk 0.1.6 (Nexus 16, Dec 2025) | More slots, refreshes, banishes, skips; camera and minimap | MelonLoader | No, 1.0.49 | 8,208 | Several players kept the extra slots after removing it; selling them in the shop is reported to fix it. In the owner's PC install (older copy) |
| Toggle Everything 0.3.1 (Nexus 5, Oct 2025) | Every weapon, tome and item can be switched off once Toggler is bought | MelonLoader; separate BepInEx port | Not stated | 35,213 | Most popular mod. Greater Toggler Control (Nexus 215, Dec 2026) is a newer take |
| Slower Stage Timer, Better Banishes and Skips (Nexus, 2025) | Slower timer; stronger banish and skip | not checked | Not stated | 10.6K, 6.1K | Old |

Left out as cheats: BonkAdder, BonkMenu, Bonkers (DuskIdle), UnlockEverything, item spawners, save editors. Left out as another way to play: co-op mods, custom characters.

## Effects on this guide

- MOD-04 (code): the game looks for MelonLoader and BepInEx only when uploading a leaderboard score (`Leaderboards::UploadScore`, `Sus::CheckMods`). No achievement code calls that check.
- MOD-05 (1 source): a player using mods reports finding at most 14 charge shrines and missing the Chaos Tome quest. They posted this on both Project Bonkers and MoreShopUpgrades, so the cause is unknown.
- MOD-06: extra tomes and items dilute the reward pool. That works against the quests that need one tome at a high level, unless the additions are switched off.
- MOD-07: extra slots make every tier and most challenges easier, so targets set for vanilla still hold.
- MOD-08 (files): the owner's PC install holds MelonLoader and three mods from 2025-09-30: Omegabonk, MegabonkShowBossArrow, MegabonkToggleEverything. Whether they load on 1.0.69 is untested. The old save may carry extra slots. The Deck installs its own copy, so the files don't reach it.

## Second survey: additions and quality of life (2026-12-30)

The owner wants mods that add options or convenience, not overhauls. Source: the full Thunderstore list (170 packages) and the pages of 14 mods [S5], plus Nexus 16 and 184 [S4]. The current build dates from 2026-02-02 to 02-04 (Steam build info), so a mod last updated before that was made for an older build.

**Approved by the owner 2026-12-30. All use BepInEx 6 IL2CPP, so they can share an install.** No combination has been tested.

| Mod | Adds | Updated | Tested on 1.0.69 | Guide support |
|---|---|---|---|---|
| MoreShopUpgrades 1.4.2 | 12 shop upgrades, up to 6 + 6 slots, +10% Silver per level, flat 10% per key, toggle everything, chest skip, stage timer controls | 2026-10-24 | Stated | Main mod, with variants and its own handbook topic |
| Tome and Weapon Slot Expansion 1.1.0 | 2 + 2 slots, 125 Silver each, optional XP boost | 2026-12-03 | Stated | Lighter alternative. Not together with MoreShopUpgrades |
| SpawnTracker 0.6.0 | Chests, shrines, Moai and Shady Guys left on the stage | 2026-12-23 | "Current version" | Helps the two every-shrine quests |
| Quest Tracker 1.3.2 | Up to 3 pinned quests with live progress and timers | 2026-10-23 | Not stated | Its shortcuts are keyboard keys, so pin quests by double-click or bind keys on the Deck |

- MOD-09: MoreShopUpgrades turns **manual fire on by default**. Set `Enabled = false` under `[ManualFire]` in `com.megabonkmods.morepots.cfg`, or AFK-style play and every build in this guide breaks. Its other upgrades keep their levels in the mod's own file; the extra slots sit in the game save and must be refunded before removal.
- MOD-10: both slot mods change the same limits and both end at 6 + 6. Neither page mentions the other, so the pack marks them as conflicting. MoreShopUpgrades ships its slots as a separate file (MoreSlots.dll).
- MOD-11: loader versions differ. MoreShopUpgrades was built on be.755, Slot Expansion on be.788, and the current pack is 6.0.794.
- MOD-12: Omegabonk is not proposed. It needs the other loader, requires game 1.0.49 and was last updated 2025-12-25. Slots come from the mods above. Its wider minimap and boss arrow exist for BepInEx (MegabonkBetterMinimap 2025-10, AlwaysShowBossArrow 2026-01), but both predate the current build. Extra Refresh, Skip and Banish levels have no replacement in the set.
- MOD-13: other current convenience mods, not tracked by the guide because no step depends on them: LoadoutPresets and UnlocksSearch (2026-02), ModMenu (2026-10, edits mod settings in game), LetMeZOOM (2026-12).
- MOD-14: Megabonk Community Patch (2026-09) gives every character starting items and changes several items, so it is an overhaul. BonkQoL (2026-12-28, 123 downloads) is too new to judge.
- MOD-15 (open): whether Slow Timer also slows the run clock used by the time-limit quests. Read the mod's file once supplied.

## Earlier recommendation (superseded)

1. Quests, challenges and skins: vanilla route, with Tome and Weapon Slot Expansion as an optional supported mod.
2. Project Bonkers as a second supported setup for play after 100%, with its own handbook topic (Endless Mode, new tomes and items).
3. Not Omegabonk: older build, same main feature, and it leaves changes in the save.

## Open

- Running either loader on the Deck: see device-compat.md.
- Whether the slot mod changes the two slot achievements or the "all slots" purchases. Check its files if chosen.
- The files of a chosen mod must be supplied by the owner (Nexus needs a login) before its content is documented.
