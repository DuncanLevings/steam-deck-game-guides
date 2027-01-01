# Valheim on the Steam Deck, with mods

Researched 2026-12-31 for Steam 1.0.32 (build 27032906), solo, controller, BepInEx, loadout B (`mods.md`) plus `RandyKnapp-EpicLoot`. Nothing here has been tested on the Deck.

**Labels:** Code = read from the owner's 1.0.32 Windows install (`assembly_valheim.dll`, `assembly_utils.dll`, `Splatform.dll`; the Linux build's code was not read). Confirmed = official or the author's own page. Reported = community or third party. Judgement = this document's conclusion. Unknown = not settled. Source IDs are listed at the end.

## Recommendation

- **Force Proton**, not the native Linux build (judgement).
- **Install by hand** from zips into the game folder, and use one Steam launch option.
- Play from Gaming Mode through the normal Valheim library entry. No mod manager needs to run.

Why Proton:

- The mods' Windows path is the common one. On Linux and Vulkan, some modded items, creatures and effects have drawn pink; the Community Patch moved its fix for that into a separate "Community Patch Extras" package in 0.53.0, which loadout B does not include [S12]. Therzie's mods state that they work on native Linux [S13].
- The native BepInEx start script has broken twice over Steam launch changes (2024 to 2026) [S08, S09].
- It is the same Windows build the guide's game data was read from.

Costs: one Deck report says Proton stutters and runs slightly worse than native [S05]. Valve's verification was passed by whatever it tested; the report does not name the build [S03].

## 1. Native or Proton

| Point | Status | Evidence |
|---|---|---|
| Native Linux build exists, and 1.0 shipped on Linux | Reported | S05 ("Native" badge), S06 (2026-09-10) |
| With nothing forced, the Deck installs the native build | Judgement: S05's badge and Steam's normal handling of a Linux build. Not confirmed for this Deck | S05 |
| Deck Verified: default controls, glyphs, text size and default performance all pass | Confirmed (read 2026-12-31) | S03 |
| SteamOS compatibility (non-Deck category): "startup functional", one tier below Verified | Confirmed | S03 |
| ProtonDB: Platinum, 363 reports, strong confidence (all devices) | Reported | S04 |
| Which build is better on 1.0 | Unknown. No 1.0-dated comparison found. Deck reports on S05 are 9 months old or older | S05 |
| A Proton version recommendation for 1.0 | None found | |

Use the newest numbered stable Proton that Steam offers; try Proton Experimental only if it fails (judgement).

## 2. Graphics, frame rate, battery

| Point | Status | Source |
|---|---|---|
| 1.0 on Deck: Performance preset, motion blur off, 3D resolution 800p holds about 60 FPS in most play and combat; autosaves and area changes dip into the 40s with a short hitch. No large base tested; build not stated | Reported, 2026-09-09 | S14 |
| Update of 2026-02-02: Performance mode reaches 60 FPS on Deck, presets tuned for battery, native resolution on first start, new cheaper SSAO "Low" | Reported summary of patch notes | S15 |
| Large bases: CPU-bound drops to 15 to 30 FPS, lighting and terrain work named as costs | Reported, 4 to 5 years old, before many optimisations | S05 |
| Mid-size base: 30 FPS stable with draw distance and vegetation high | Reported, about 4 years old | S05 |
| Battery 1.5 to 3 hours | Reported, about 4 years old. No 1.0 figure | S05 |

**Starting settings (judgement):** Performance preset, motion blur off, 40 FPS cap with 40 Hz refresh (loadout B adds creatures, locations and loot effects). Raise to 60 if it holds. At a large base, lower in this order: point light shadows, number of point lights, draw distance, distant shadows, vegetation.

Late-game and large-base performance with this loadout: **unknown**.

**Known problems (reported):**

- Native build with Steam Input on: ghost joystick input, seen docked with a wireless pad (about 9 months old) [S05]. Fix used: disable Steam Input, or use Proton.
- Older reports of a crash at the title screen on newer Proton versions (about 3 years old) [S05].

## 3. Running BepInEx

Package: `denikson-BepInExPack_Valheim` 5.4.2360 (BepInEx 5.4.23.6, Doorstop 4.6.0) [S07].

### Proton (recommended)

1. In Steam, Valheim > Properties > Compatibility: force a Proton version. Let Steam download the Windows files.
2. Start it once without mods, then quit.
3. In Desktop Mode, open the game folder (Manage > Browse local files).
4. Copy the **contents** of the zip's `BepInExPack_Valheim` folder into the game folder, so that `winhttp.dll`, `doorstop_config.ini` and `BepInEx/` sit beside `valheim.exe`.
5. Copy each mod's files into `BepInEx/plugins/` (one subfolder per mod), following that mod's own readme for anything that goes in `config` or `patchers`.
6. Properties > General > Launch options:

   `WINEDLLOVERRIDES="winhttp=n,b" %command%`

   The r2modman wiki writes it as `"winhttp.dll=n,b"` [S10]. The alternative is adding a `winhttp` library override with Protontricks and winecfg [S11].
7. Start the game. Check that `BepInEx/LogOutput.log` is new and lists every mod.

The files can be prepared on the PC and copied over (USB drive or network). The launch option applies in Gaming Mode as well.

### Native Linux (fallback)

1. Same copy steps; the pack's Linux files are in the same folder.
2. `chmod u+x start_game_bepinex.sh` in the game folder [S07].
3. Launch option: `./start_game_bepinex.sh %command%` [S07].
4. Check `BepInEx/LogOutput.log`; on Linux there is no console window [S07].

If it starts unmodded or crashes: update the pack (5.4.2330 rewrote the script for Steam's argument changes) [S07, S08]; reports from 2024 also used "Legacy runtime 1.0" under Compatibility, or `-compat-force-slr off` [S09]. A Steam library path with spaces broke the r2modman wrapper [S09].

### Mod managers

| Option | Status |
|---|---|
| r2modman, Flatpak | Its changelog says Flatpak builds can run in Game Mode (3.2.12) [S16]. Its wiki still says r2modman does not work in Game Mode [S10] |
| r2modman Steam Deck launch | Reported (June to November 2026): create a profile, start modded once from r2modman, then copy its launch arguments into Steam. One user had to reapply this three times. The Linux issue is still open [S09] |
| r2modman with Proton | A known bug can treat a Proton game as native; a `.forceproton` file in the game folder or a manual copy of the profile avoids it [S10] |
| Gale | Supports native Valheim through its profile's start script, `./<script> %command%`, or "Direct" launch [S17]. Nothing found on Gaming Mode |

**Best supported in late 2026 (judgement):** there is no official statement. The path with the fewest moving parts is Proton plus a manual copy. r2modman is the usual manager, with an open Linux launch issue.

## 4. Version pinning and game updates

- A hand install has no updater, so mod files stay as copied until someone replaces them (inference). Keep the exact zips in the pack's git-ignored `mods/` folder.
- A manager keeps versions too, unless "update all" is pressed (inference).
- Steam updates the game itself. There is no permanent "never update". Set Properties > Updates to update only on launch, and look for an update before starting (owner to confirm the wording on the Deck). Offline play delays updates (inference).
- After any game update, **before loading the guide world:** back up saves, start to the main menu, check `LogOutput.log` for errors, and wait for mod updates if a content mod or EquipmentAndQuickSlots fails. Loading a world with a content or slot mod missing can delete items (`mods.md`).
- A Proton switch or Steam file verification may restore or leave mod files (unknown). Recheck the log afterwards.
- Whether Steam still offers a beta branch holding 1.0.32 after a later update: unknown.

## 5. Saves

### Where

| Build | Local saves | Status |
|---|---|---|
| Native | `~/.config/unity3d/IronGate/Valheim/` (`worlds_local`, `characters_local`) | Reported, page dated 2026-09-25, for 1.0.15 [S18] |
| Proton | `~/.local/share/Steam/steamapps/compatdata/892970/pfx/drive_c/users/steamuser/AppData/LocalLow/IronGate/Valheim/` | Reported [S19]; follows the standard layout. A card install may keep `compatdata` on the card (unknown) |
| Steam Cloud | `~/.local/share/Steam/userdata/<account>/892970/remote/` (`worlds`, `characters`) | Reported [S18] |

- Each character and world is either Cloud or local. **Judgement:** pick one build before creating the guide character and world. Local saves do not move between the two folders by themselves. Cloud saves are expected to follow (inference, untested).
- A world in 1.0 is a folder of `_main.*` and `.chunk` files, not a `.db`/`.fwl` pair [S18]. Copy the whole folder.

### The game's own backups (code, S01; names S18)

- Automatic backups are named `<name>_backup_auto-<date>`. The settings slider defaults to 4.
- Code defaults for the spacing are 2 hours (short) and 12 hours (long).
- A character's previous save is also kept as `<name>.fch.old` [S18].
- Backups here are for data safety only, never to undo an outcome (`intake.md`).

### When the game saves (code, S01)

| Trigger | Detail |
|---|---|
| Autosave | Every 30 minutes, with a warning 30 seconds before |
| Sleeping | Character and world; skipped if a save happened just before |
| **Save** button in the pause menu | Character and world, then a 60 second cooldown |
| Log out or quit from the menu | Saves |
| Application closed | A quit handler saves. Whether Steam's "Exit Game" gives it time on Deck is unknown: always quit from the game's menu |

With low disk space the autosave and sleep save are put off.

## 6. Pause, suspend, focus

- **Solo pause:** yes. Opening the pause menu (Start) stops game time when you host alone with no one connected [S01]. The inventory, map, crafting panels and console do not pause.
- **Suspend and resume:** the game has suspend handling, but it is wired to a platform feature that the Steam build does not supply, so it does nothing here [S01]. Sleep and wake behaviour on the Deck: **unknown**, no 2026 report found. Before sleeping the Deck, press Save or quit.
- **Losing focus:** the setting "Reduce background usage" is off by default; when on, an unfocused game is capped at 30 FPS [S01]. Whether the game keeps simulating when unfocused is expected but unchecked, so in Desktop Mode pause with Start before opening the guide.
- **Frozen by the R4 plugin:** **unknown** for Valheim. Solo play has no connection to time out (judgement). Test it.

## 7. Controller, R4, console

### Default layout (code, S01: "Default" layout; two alternatives exist in settings)

| Input | Action |
|---|---|
| RT / RB | Attack, place / secondary attack, remove |
| LT | Block; LT + B dodges |
| LB | Run; alternate placement |
| A | Use; build menu |
| B | Jump, dodge |
| X | Sit |
| Y | Inventory |
| D-pad left, right / up | Move along the hotbar / use item |
| D-pad down | Forsaken power |
| L3 | Crouch; toggle auto pickup |
| R3 | Hide weapon; radial menu |
| Start / Select (View) | Pause menu / map |

### R4

The game reads no back-button input [S01]. Steam's default gamepad layout is expected to leave R4 empty (owner to confirm). Community layouts may use it; one binds it to the shield [S05]. Stay on the official layout, or remove any R4 binding.

### Console and the achievement bypass

1. Settings > Gameplay > **Enable console**. The `-console` launch option does the same and is **not needed** [S01].
   If you want it anyway under Proton: `WINEDLLOVERRIDES="winhttp=n,b" %command% -console`
2. In a world with the character, hold **LT + LB** and press **Start** [S01].
3. Open the on-screen keyboard (Steam + X) and enter `yesiuseddevcommandsbutiwantmyachievementsanyway 1`. It needs no `devcommands` first [S01]. D-pad right autocompletes; A sends.
4. It should answer that cheat bypass is true. B closes the console.

The console's own controller help lists pressing both sticks to show or hide it; the code path read here is LT + LB + Start. Try the latter first.

### Loadout controller problems

| Mod | Point | Source |
|---|---|---|
| EpicLoot 0.16.4 | Author: still some gamepad issues, especially with other inventory mods. Has gamepad support for the enchanting table and merchant | S20 |
| EquipmentAndQuickSlots 3.2.3 | Quick slots on LB + D-pad. With a slot filled, its combo takes that D-pad press from the game: LB is Run, so running + D-pad down uses a quick slot, not the Forsaken power. On the "Alternative 1" layout LB is also the alt key. 3.1.3 fixed inventory navigation | S21 |
| EpicLoot with EquipmentAndQuickSlots and Quick Stack | No 2026 report naming this trio found. Old clash (2023) was reported fixed | S22 |
| Quick Stack 1.4.16 | Has controller support and hints (`mods.md`) | |
| PlantEasily | Gamepad supported (`mods.md`) | |
| Gizmo, VNEI | Keyboard controls by default; may need back buttons other than R4, or a trackpad menu (`mods.md`) | |
| Therzie mods, More World Locations, MissingPieces, PlantEverything, MultiCraft | See `mods.md`; no new controller fault found | |

## Sources disagree

| Topic | Conflict |
|---|---|
| r2modman in Game Mode | Wiki: does not work [S10]. Changelog and store page: Flatpak runs there [S16] |
| Native or Proton | Older players found native runs well; one found Proton slightly slower [S05]. Mod shader and launch-script faults are on the native side [S08, S12] |
| Frame target | 60 FPS reported for 1.0 [S14]; 30 to 45 in older reports [S05] |
| Console on a pad | Code: LT + LB + Start [S01]. In-console help: both sticks |

## Only the owner can confirm on the Deck

1. Proton forced, version 1.0.32 shown, no mods: performance and controls; R4 unbound.
2. Mods installed: log lists all of them; no pink objects; main menu shows the modded text.
3. EpicLoot enchanting, EquipmentAndQuickSlots slots and Quick Stack together on the pad, on a throwaway world.
4. R4 switching in Gaming Mode: the game comes back with sound and input; Desktop Mode pause.
5. Sleep and wake from the pause menu.
6. Console opens and accepts the bypass command.
7. Save folder found and backed up; then create the guide character and world.
8. Battery and frame rate at the first real base, and again late game.

## Sources

All read 2026-12-31.

- S01 Owner's install, Steam build 27032906, version 1.0.32 (code read with Mono.Cecil)
- S03 https://store.steampowered.com/saleaction/ajaxgetdeckappcompatibilityreport?nAppID=892970
- S04 https://www.protondb.com/api/v1/reports/summaries/892970.json
- S05 https://www.protondb.com/app/892970?device=steamDeck (29 Deck reports, newest about 9 months old; read in the browser pane, first 14,000 characters)
- S06 https://linuxgameconsortium.com/valheim-1-0-brings-the-deep-north-to-linux/ (2026-09-10)
- S07 https://thunderstore.io/c/valheim/p/denikson/BepInExPack_Valheim/ and `/changelog/`
- S08 https://github.com/BepInEx/BepInEx/issues/1032 (2025-01 to 2025-09)
- S09 https://github.com/ebkr/r2modmanPlus/issues/1534 (2024-11 to 2026-11)
- S10 https://github.com/ebkr/r2modmanPlus/wiki/Modding-on-a-Steam-Deck-and-Linux (undated)
- S11 https://docs.bepinex.dev/articles/advanced/proton_wine.html (undated)
- S12 https://thunderstore.io/c/valheim/p/MidnightMods/ValheimCommunityPatch/changelog/ (0.52.0, 0.53.0)
- S13 Therzie readme and changelogs captured for `mods.md` (Warfare 2.0.4: native Linux, Vulkan)
- S14 https://gamingonsteam.com/2026/09/09/valheim-1-0-on-steam-deck-getting-a-stable-60fps
- S15 https://www.gamingonlinux.com/2026/02/valheim-gets-a-big-birthday-update-with-optimizations-steam-deck-upgrades-and-new-content/
- S16 https://thunderstore.io/c/valheim/p/ebkr/r2modman/changelog/
- S17 https://github.com/Kesomannen/gale/wiki/faq
- S18 https://thevalheim.wiki/guides/save-file-location (2026-09-25, 1.0.15)
- S19 https://hoard.services/guides/valheim-save-location (search summary)
- S20 https://thunderstore.io/c/valheim/p/RandyKnapp/EpicLoot/ (0.16.4)
- S21 EquipmentAndQuickSlots readme and changelog captured for `mods.md` (3.2.3)
- S22 https://github.com/RandyKnapp/ValheimMods/issues/552 (search summary)
