# Mod survey: Definitive Edition

From each mod's own Nexus page, read 2026-12-23. Nothing installed or checked against game files yet. The owner hasn't chosen.

| Mod | Changes, by its own page | Fit |
|---|---|---|
| [Unofficial Patch, vendors and laboratory](https://www.nexusmods.com/deadisland/mods/40) | By its page: restores laboratory loot and vendor stock. The files only partly support that (data.md D9 to D11) | Recommended once its files are checked |
| [Essential Fix](https://www.nexusmods.com/deadisland/mods/29) | Removes blur, bloom and depth of field; field of view 62.5 to 75; recoil fix; more responsive movement | Recommended |
| [Unofficial DIDE Patch](https://www.nexusmods.com/deadisland/mods/34) | Weapons and quest XP scale with level, more XP, loot and money, cheaper repairs, stronger firearms | Rebalance; proposed after the reception check below |
| [Definitive Movement Overhaul](https://www.nexusmods.com/deadisland/mods/48) | Snappier movement, higher jumps, field of view 85. Replaces `Data0.pak` | Alternative to Essential Fix |
| [Dead World](https://www.nexusmods.com/deadisland/mods/73) | Combat, loot, enemies and skill trees overhauled. New save required | Would need its own guide pack |
| [Dead Island Rebirth](https://www.nexusmods.com/deadisland/mods/106) | Full overhaul, level cap 100. Marked alpha | Would need its own guide pack |

## To check when the install finishes

- Checked 2026-12-23: the laboratory file is present, the prison one is missing, vendor stock is unresolved (data.md D9 to D11)
- Which files each chosen mod replaces, and whether the two recommended ones conflict
- One Punch Mode disables achievements (game text, data.md D5); the route must keep it off

## Reception check (2026-12-23)

Owner's rule, 2026-12-23: a mod may make the game easier only if it makes it more fun, and an overhaul must be well received. Endorsements and unique downloads are from each Nexus page. The ratio is a rough signal only. Comments are the newest page of each Posts tab.

| Mod | Endorsed / unique downloads | What players report | Verdict |
|---|---|---|---|
| Unofficial DIDE Patch (34) | 107 / 2,054 (5.2%) | $0 loot bug, which the author says was fixed 2026-10-12. Overpowered shotguns, which the author said were fixed in April 2026 | Proposed |
| [Skills Leveling and Gameplay Overhaul](https://www.nexusmods.com/deadisland/mods/7) | 520 / 8,111 (6.4%) | Its own page warns of glitches: invisibility from a skill, bugged loot past level 60. Last updated 2019 | No: bugs |
| I Am Legion (52) | 133 / 3,182 (4.2%) | Warm praise, but several say its launcher starts Riptide instead. A Linux question has no answer on the page read. Harsher AI and denser hordes | Best-liked large overhaul; no for the Deck |
| Dead Island Rebirth (106) | 43 / 1,320 (3.3%) | "Really fun" for some. Others report one-shot thrown weapons, zero-damage weapons and out-of-place music. Marked alpha | No: unfinished |
| Dead World (73) | 152 / 5,904 (2.6%) | Liked skill trees. Two players say achievements stop working; broken weapon mods fixed only by another user | No: achievements |

Discussion outside Nexus: one search found none for Dead World or Rebirth.

### Load order to check

- Players say mod 40 changes `Data2.pak` and mod 34 `Data0.pak`, so those two should coexist
- Essential Fix (29) also changes field of view and movement. The author of mod 34 says field of view sits in a file that mod edits, so the two may overwrite each other. Compare the files before the guide supports both
- Downloads go in `source-notes/mods/` (private). Nexus needs the owner's login

## Files checked (2026-12-23)

Downloads read against build 1837542 with `source-notes/tools/mods.py` and `merge.py`. SHA-256 starts: mod 29 `bc11e0cd`, mod 34 `c9f03a57`, mod 40 `66cf30e5`.

- **M1 Mod 40, vendors and laboratory (`Data2.pak`):** adds two files and changes nothing else: `act4a.loot`, the loot list of the final roof only, and `data/shops.scr`
- **M2 Mod 34, DIDE Patch (`Data0.pak`), weapons:** the 18 weapons that stopped at level 24 now go to 60. The two weapons that started at level 10 now start at 30 and 40
- **M3 Mod 34, loot colours:** orange weight in default loot goes from 0 to 5 (of 120), and in level 3 locked chests from 2 to 30 (of 100)
- **M4 Mod 34, XP:** adds a quest XP bonus of 0.175 per level, up to 8.0 by level 49. Read as a multiplier, that is about 2.6 times at level 10 and 9 times from level 49. XP needed per level is unchanged. To be confirmed in play
- **M5 Mod 34, guns and repairs:** shotgun and revolver critical bonuses, exact revolver aim, repair price factor 0.5
- **M6 Mod 29, Essential Fix (`Data3.pak`):** effects off, field of view 75, no firearm recoil, movement settings
- **M7 The one clash:** mods 29 and 34 both replace `default_levels.xml`. `Data3` is reported to load over `Data0`, which would undo M5 but not M2 to M4. No single setting is changed by both
- **M8 Merged file:** `source-notes/mods/merged/Data3.pak` is Essential Fix plus the six M5 settings. Checked setting by setting; not tested in the game. Private use only, never committed or shared
- **M9 Install set, in the game's `DI` folder:** mod 34 `Data0.pak`, mod 40 `Data2.pak`, merged `Data3.pak`. Back up the original `Data0.pak` and `Data2.pak` first
- **M10 Vendor stock:** the file mod 40 adds matches the shipped lists almost exactly. The only stock change seen is small ammo in one list (slot value 2 instead of 0). If the game already reads the shipped lists, this half of the mod changes very little
