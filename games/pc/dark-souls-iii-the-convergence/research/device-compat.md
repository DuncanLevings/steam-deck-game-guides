# Device compatibility: The Convergence 2.2.1 on Steam Deck

Researched 2026-12-31. **Nothing here was tested on the owner's Deck.** Every Deck step stays `verify` until it is. Marks: DATA (owner's PC files, read only), WEB, CODE (mod loader source), INFERRED. Base-game findings (Proton, sleep, achievements, controls) are in `games/pc/dark-souls-iii/research/device-compat.md`; only differences are repeated.

## 0. Recommendation

| | Route A (recommended) | Route B (fallback, or to fit more extras) |
|---|---|---|
| Loader | Mod Engine 1, the files already on the owner's PC | me3 (v0.14.0, 22 Dec 2026) |
| Game exe | 1.15.0 | 1.15.0 first; 1.15.2 needs extra DLLs |
| Why | Same as the owner's PC install; both Deck videos use it | Separate save by name, nothing added to the mod's loader slot, extras load as `natives` |
| Weak point | One `dinput8.dll` slot; alternate save file name unverified | No Deck report with this mod; one Windows report of crashes |

## 1. Game version

| Fact | Source |
|---|---|
| Steam ships 1.15.2. The mod (Feb 2022) predates it | WEB; INFERRED |
| The owner's `DarkSoulsIII.exe` is **1.15.0.0**, although Steam installed the current build that day (buildid 10167187, 10 Apr 2024): the exe was swapped | DATA |
| Convergence's `dinput8.dll` carries an error text saying it was built for App Version 1.15 and supports no other | DATA |
| The mod's installer ("Convergence Downloader") leaves 1.15 installed | WEB, Crux page (Aug 2024); second-hand |
| Players: 1.15.0 required, not 1.15.1 or later (Steam threads, 2026) | WEB https://steamcommunity.com/app/374320/discussions/0/688620395580092114/ ; .../596282871323370908/ |
| 1.15.2 can be made to work with HoodiePatcher for 1.15.2 (N/1933, 1.2.0.0, 25 Feb 2025, "tested with The Convergence"), but users report crashes on loading in; DS3 Havok Crash Helper (N/2068, v1, 27 Sep 2025) targets that crash, for Convergence on 1.15.2 only | WEB, Nexus pages and posts |
| One user says the developers warned that the newer exe may cause bugs | WEB, Steam thread .../591810592556451111/ (Jul 2025); not confirmed |

`N/<id>` = `https://www.nexusmods.com/darksouls3/mods/<id>`.

**Getting the 1.15.0 exe (owner's own copy only):**
1. Copy `DarkSoulsIII.exe` from the PC install. SHA-256 `f6469c974f3a3aff48d08b7ef0807ababf544c9d828784b7f7be0c6b7d51328b` (starts `f6469c97`). Its Windows signature check reports a hash mismatch, so where it first came from cannot be proven (DATA).
2. Or patch the Deck's own 1.15.2 exe with DS3 Downpatcher (N/1876, BPS patch, has a way back). Not tried.
3. **Do not** use the ready-made exe links (MediaFire, Google Drive) in the Deck videos: unknown files from strangers.
- Keep the 1.15.2 exe as a backup. Steam "Verify integrity" restores it (INFERRED).

**Shared install warning:** the unmodded guide expects 1.15.2 and no `dinput8.dll`. Both guides use one game folder, so switching means swapping the exe and Convergence's loader files (INFERRED).

## 2. What to install

### Files (manual zip "The Convergence 2.2.1", 3.7 GB, 20 Feb 2022, N/672 optional files)

| Item | Goes in | Note |
|---|---|---|
| `dinput8.dll` (Mod Engine 1) | `Game` | 345,088 bytes on the PC (DATA) |
| `modengine.ini` | `Game` | see below |
| `HoodiePatcher.dll`, `HoodiePatcher.ini` | `Game` | required: raises the animation-object limit (`MaximumHkobjects=16384`) (DATA) |
| folder `The Convergence` (3.8 GB, about 1,550 files) | `Game` | action, chr, event, map, menu, msg, mtd, obj, param, parts, script, sfx, sound (DATA) |
| `DarkSoulsIII.exe` 1.15.0 | `Game` | section 1 |

- Both DLCs required, or it crashes (WEB, mod page).
- The main file on Nexus is a 14.8 MB Windows installer (v1.0.2, Jul 2021). Skip it on the Deck: use the manual zip or copy the PC files (INFERRED).
- Copying from the PC: take only the items above plus the exe. Take no save, no `modenginecrash.log`.
- **Do not add "Low System Requirements Add-On"** (2.0 GB, v1.0, 20 Jun 2021): it predates 2.0 and would likely overwrite 2.2.1 files (INFERRED; contents not readable).

### `modengine.ini` (owner's copy, DATA)

| Key | PC value | Set on Deck |
|---|---|---|
| `blockNetworkAccess` | 1 | keep 1 |
| `useAlternateSaveFile` | **0** | **1** |
| `loadLooseParams` | 1 | keep 1 (without it the mod's stats do not load) |
| `useModOverrideDirectory`, `modOverrideDirectory` | 1, `\The Convergence` | keep |
| `chainDInput8DLLPath` | `\HoodiePatcher.dll` | keep |

`HoodiePatcher.ini` (DATA): `DifficultyLevel=0` (its difficulty module is off; leave it, the guide assumes the mod's own balance). `ChainloadDinput8dll="\debug.dll"` points at a file that does not exist: a free chain slot.

### Route A launch option

`WINEDLLOVERRIDES="dinput8=n,b" %command%` (the videos write `dinput8.dll=n,b`; same thing).

### Route B (me3)

Install as in the unmodded `00-setup` (installer script, non-Steam game `/home/deck/.local/bin/me3`). Profile, not tested:

```
profileVersion = "v1"
savefile = "Convergence.sl2"
start_online = false

[[supports]]
game = "ds3"

[[packages]]
path = '/home/deck/ds3mods/Convergence'

[[natives]]
path = '/home/deck/ds3mods/HoodiePatcher.dll'
```

- The package is the **contents** of `The Convergence` (no `dinput8.dll` inside it or in `Game` from Convergence) (WEB, Steam threads).
- me3 detects `gameparam*.parambnd.dcx` in a DS3 package and turns loose params on by itself (CODE, `crates/mod-host/src/asset_hooks.rs`, main, read 31 Dec 2026). No ini switch needed.
- HoodiePatcher as a me3 native: INFERRED. On 1.15.2 use N/1933's DLL and add N/2068's DLL.
- If it crashes at start, try `mem_patch = false` (WEB, one unconfirmed tip) or `--no-mem-patch`.

### Mod Engine 2

Works on desktop with this mod (several Windows write-ups, Steam thread .../596267825340899261/, Feb 2025). Set `loose_params = true`: a copy-paste config in that thread has `false`, which would drop the mod's stats (INFERRED). Archived since Jul 2024 and needs extra Proton launch variables. No reason to prefer it on the Deck.

## 3. Player reports

| Who, date | Setup | Result |
|---|---|---|
| Deck Madness, 23 Mar 2026, https://www.youtube.com/watch?v=EdnfVMJCTlI | Deck LCD, SteamOS 3.7.19, Proton 10.0-4, SDWEAK 1.11, Mod Engine 1, 1.15 exe | Runs; combat, bosses, exploration shown. Frame rate below |
| MaliceSpeedwagon, 18 Dec 2023, https://www.youtube.com/watch?v=6TWYMRwbhH0 | Stock SteamOS, Mod Engine 1, 1.15 exe | Install tutorial; no figures in the text |
| jeefy.dev, 18 Dec 2025, https://jeefy.dev/post/2025-12-18-ds3-mods-flatpak/ | Desktop Linux (Flatpak), me3, with Seamless Co-op; versions not stated | Works after moving to a shorter library path |

**"Path too long":** symptom on Linux is that the camera moves but the character cannot walk. Cause given: very long Proton/Steam path. Fix: a Steam library with a shorter path (jeefy). The Deck's internal drive path is shorter than Flatpak's; an SD card path was not checked (INFERRED).

## 4. First launch and checks

1. Unmodded first: install, create a character, load into the world, quit. The mod FAQ says new modded characters get corrupted when the mod goes onto a game never played (N/672 article 133). Leave that character alone.
2. Set Launch Setting to Play Offline.
3. Add the files. Set game language to **English** (FAQ: otherwise names can show as placeholders).
4. Launch.

| Check | Means it is active |
|---|---|
| Title screen shows The Convergence logo and its own menu music | mod files load (WEB; DATA: `menu/05_001_title_logo.gfx`, `02_title.tpf`) |
| A bonfire offers Level Up, Allot Estus and Alchemy Crafting | events and scripts load (WEB, wiki New Mechanics) |
| FP refills slowly by itself | **params** load (passive regen, WEB wiki) |
| New character, both creation and loading in, no crash | exe and HoodiePatcher match |

If startup names missing `msvcp140` or `vcruntime140` DLLs, that is a runtime gap in the prefix (FAQ, Windows; unlikely under Proton, INFERRED).

## 5. Save safety

- Saves: `.../steamapps/compatdata/374320/pfx/drive_c/users/steamuser/AppData/Roaming/DarkSoulsIII/<id>/` (INFERRED). No Steam Cloud.
- The owner's PC has only `DS30000.sl2` (12 Apr 2024), written with `useAlternateSaveFile=0`: that is a Convergence save in the vanilla file (DATA). Never load it unmodded.
- Route A: `useAlternateSaveFile=1`. The alternate file's name was not found (not in the DLL's readable text, no page). Check: after the first session a second save file should exist and `DS30000.sl2` should keep its old time.
- Route B: `savefile = "Convergence.sl2"`. If that file is absent, me3 **copies** the existing save into it (WEB, https://me3.help/en/latest/configuration-reference/). Vanilla file stays untouched; make a new character in the copy.
- **Never load a modded save unmodded, above all online.** Stay offline: mod items and changed params are detected by the anti-cheat and soft-ban the account (mod page, Mod Engine ini comments). Keep `blockNetworkAccess=1` or `start_online = false`, **and** Play Offline in game. Seamless Co-op and private servers are out of scope.
- Do not follow the FAQ's "go online" step.

## 6. Performance, bugs, releases

### Frame rate (Deck LCD, Deck Madness video, read from its overlay at seven points)

| Time in video | 0:20 | 1:00 | 1:40 | 3:00 | 4:00 | 5:00 | 6:10 |
|---|---|---|---|---|---|---|---|
| FPS | 53 | 34 | 36 | 45 | 36 | 28 | 50 |

- GPU-bound (mostly 89-99 %), VRAM 3.0-3.9 GB. In-game graphics settings not noted; SDWEAK was on, so stock may be lower.
- Suggest: start Low/Medium at 1280x800, cap **40** in SteamOS, 30 if it dips (INFERRED). OLED: no data.
- Desktop users call the mod heavier than vanilla (N/1468 page).

### Crashes and bugs that matter solo

| Issue | Source | Guide action |
|---|---|---|
| Several higher-tier spells can crash the game inside the Profaned Capitol labyrinth | WEB, wiki Progression | warn there |
| Smouldering Lake to Catacombs needs firebombs after a reload or teleport; Capitol to Irithyll Dungeon needs a teleport | WEB, same | route check |
| Crashes entering Smouldering Lake and Untended Graves (one user, 26 May 2025, no reply) | Steam .../596276031230314893/ | unknown cause |
| Crash on loading in on 1.15.2 | N/2068 | avoid by using 1.15.0 |
| Summons unreliable; Green Separation Crystal resets them | WEB, mod FAQ (undated) | handbook |
| Greirat's quest removed; he sells everything once rescued | WEB, mod FAQ (undated, check against data) | missables |
| Weapon and spell number displays can mislead | mod FAQ | handbook |
| Screen fills with UI sprites | mod FAQ, calls it a vanilla bug | restart |

### Releases

**2.2.1 (20 Feb 2022) is still the newest**: Nexus files and articles show no later version or hotfix on 31 Dec 2026. 2.2.1 itself fixed a Yorshka's Tower crash and Ludleth menu bugs (article 194). FAQ on updating a save: start new (not needed here).

## 7. Extra mods (owner: on by default if they work)

Overlap is against the mod's folder (DATA): `param/drawparam` (104 files), `param/gameparam/gameparam_dlc2`, `param/stayparam`, `menu`, `msg`, `event`, `script`, `map`.

| Extra | Version, date | File overlap | Route A | Route B | Default |
|---|---|---|---|---|---|
| Any Aspect Ratio (N/2509) | 1 / repo 1.2.0, Dec 2026 | none (`dinput8.dll`, `DS3_ARFix.asi`, `.ini`) | `dinput8` taken. Untested idea: rename its DLL to `debug.dll` (HoodiePatcher's chain slot) with the `.asi` beside it | its `dinput8.dll` in `Game`, as in the unmodded guide | **On**, after a test; support for 1.15.0 not stated |
| DS3 Pause (N/2439) | 1.1, 16 Nov 2026 | none | `dinput8` taken; `DS3 Pause.exe` alone is hard to start beside the game on Deck | its `dinput8.dll` as a `[[natives]]` entry, exe beside it (its page shows this for ME2) | **Off**: page says 1.15.2; untested on Deck and 1.15.0 |
| Improved Post-Processing (N/2160) | 1.1, 6 May 2026 | **drawparam `.gparam`: replaces the mod's lighting and weather** (INFERRED from its change list; file list unreadable). A different bloom-removal mod blacks the screen with Convergence (N/529 post, Oct 2022) | - | - | **Off** |
| Max Drop Rate (N/2126) | 1.0, 6 Dec 2025 | `Data0.bdt`, which the game ignores while the mod's loose params load (CODE for me3; same switch in ME1, INFERRED). Built on vanilla drops anyway | does nothing | does nothing | **Off** |
| Freeze Fix (N/2453) | 1.1, Nov 2026 | none | `dinput8`; 1.15.2 only | 1.15.2 only | **Off** |
| darksouls3-mod (intro skip) | 2026 | none (`d3dcompiler_43.dll`) | would not clash; built for 1.15.2 | me3 skips logos itself | Off |
| Other mods that ship params or events (More Options At Bonfire N/1837, infinite respec, randomisers, other overhauls) | | would replace or collide with the mod's params or events (INFERRED) | | | Off |

So: **only Any Aspect Ratio is a sensible default**, and only if it passes a test.

### Add-ons made for The Convergence (Nexus keyword search, 21 results, 31 Dec 2026)

| Add-on | Version, date | Changes | Default? |
|---|---|---|---|
| Performance (N/1468), darkarchan | 3.2.1, 19 Sep 2022 | replaces `map`, `param`, `sfx` (delete original map folder); removes dynamic shadows; changes some boss HP; optional ReShade | **Off** (changes data the guide is built on). A post, 29 Nov 2026, says summons stop working. Owner's choice if frame rate is unbearable |
| Adjustments and Additions (N/1304) | 1.34, 1 Dec 2024 | large rebalance, new bosses, keys, routes; page says made for 2.1 | No |
| Crux tweaks (N/1678) | 1.0.2, 19 Aug 2024 | rebalance, boss movesets; 1.15 only | No |
| Spell upgrade like Cinders (N/1840) | Aug 2024 | new spells and upgrade system | No |
| Better alchemist (N/1355) | Feb 2022 | starting class, a ring | No |
| Slower Passive FP Regen (N/1883) | 1.0, 29 Oct 2024 | harder; replaces gameparam | No |
| No Fall Damage (N/2251) | 1.0, 23 May 2026 | easier; replaces gameparam | No |
| True Cinders and Convergence easy mode (N/1812) | May 2024 | easier | No |
| Guard to Sword Art (N/1619) | Apr 2023 | guard animation | No |
| Convergence-DMC (N/2433) | 1, 11 Nov 2026 | merge with DMC weapons; breaks weapon arts; "some suspicious files" | No |
| Enhanced Blood patch for 2.2 (N/1062) | Aug 2021 | blood effect, but ships gameparam: would undo 2.2.1 fixes | No |
| Lighting (N/1593) | Mar 2023 | lighting; needs UXM unpack | No |
| ReShades: Ocarina (N/2451, 24 Nov 2026), Abby's (N/1841, Aug 2024) | | looks only, costs frames | No |
| High Lord Wolnir armour (N/1274) | Dec 2021 | for vanilla, not an add-on | No |
| Translations: JP (N/1627), KR (N/2395), PT (N/2095), RU (N/1909), ES (N/2106) | 2023-2026 | text | Not needed (English) |

**No item or progress tracker made for this mod was found.** The vanilla map/quest tracker (N/2452) would be wrong here.

## 8. Quit, sleep, controls

| Topic | Finding |
|---|---|
| Soft reset | None in DS3. Menu > System > Quit Game, wait for the title screen. No mod change found (INFERRED) |
| Sleep/resume | No Convergence-specific report. Quit to title before sleeping (INFERRED) |
| R4 guide switching | untested; no pause, switch at a bonfire (INFERRED) |
| Controls | No new buttons or combos: the wiki's New Mechanics page adds bonfire menu entries and boss statues only. Default Gamepad layout. New movesets and many weapon arts still use the normal buttons (INFERRED). Deck video plays on the pad |
| Overlay | ReShade add-ons not used, so no DLL clash with the Steam overlay |

## 9. Open items

| Unknown | Tried |
|---|---|
| Any of this on the owner's Deck; OLED frame rate | two Deck videos; no ProtonDB-style text reports for the mod |
| Frame rate on stock SteamOS by area; suspend/resume | searches; only one video with figures |
| Mod Engine 1 alternate save file name | DLL strings, Nexus Mod Engine page, two web searches |
| me3 + Convergence on a Deck, on 1.15.0 | searches; only a desktop Linux blog and Windows threads that disagree |
| Any Aspect Ratio and DS3 Pause on 1.15.0 and with this mod | their pages, README; no report |
| Improved Post-Processing's exact files | Nexus file preview would not load |
| Developers' own words on 1.15.2 | Nexus page has no posts tab; wiki changelog page empty; Discord not read (login) |
| Contents of the Low System Requirements add-on | file preview would not load |

## 10. Planned `00-setup` steps (route A)

1. Install from Steam with both DLCs; make a vanilla character, load, quit; set Play Offline.
2. Back up the 1.15.2 exe; put in the 1.15.0 exe; check the title screen says 1.15.
3. Copy the mod files; set `useAlternateSaveFile=1`; add the launch option.
4. Launch; run the checks in section 4; check which save file changed.
5. Graphics and frame cap.
6. Optional: Any Aspect Ratio test.
7. Quit-to-title and sleep habit; R4 switching.
