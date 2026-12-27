# Mods

Dark Souls II: Scholar of the First Sin (Steam 335300), solo, offline, Steam Deck. Read on 2026-12-26 from Nexus Mods pages (built-in browser; WebFetch gets 403). Nothing was downloaded or tested. Versions and dates are the page's "version" and "last updated". URL = `https://www.nexusmods.com/darksouls2/mods/<id>`. "Unknown" = the page read did not say. All claims are WEB (mod page) unless marked DATA (owner's install), INFERRED or another site.

## Ranked shortlist: main guide (display-only toggles)

Nothing here changes items, enemies or route (judged from page text, not files). None is verified on the owner's Deck.

| # | Mod (id) | Why | Cost and risk |
|---|---|---|---|
| 1 | DS2 Lighting Engine, raster (1146). Already chosen: **off by default** | New lighting and shadows | Heavy on a Deck: one LCD report of 30-35 fps in Majula |
| 2 | DS2 Double Click Fix (1238) | Only if keyboard/mouse is ever used; irrelevant on Deck buttons | Tiny DLL, patches 1 byte in memory |
| 3 | Clean Launch (1848) | Skips logos and the online connect wait; fixes a quit crash with Mod Engine's network block | New (2 Dec 2026), AI-assisted, offline only, its Deck line needs Mod Engine |
| 4 | UI and icon textures: DS3 HD Icons Expanded (1174), Smooth UI (1293), Modern UI (1216) | Sharper icons, HUD and fonts on 7" | Need a texture loader: Lighting Engine, or its separate "DS Texoverride 0.2" file without the lighting. Never both. Deck effect unknown |
| 5 | Display Soul Values (1820) | Soul item names show their value | 13 Dec 2026, 0 endorsements, AI disclosure, DLL name may collide (unknown) |
| 6 | DS2 FPS Unlock (1740) | Fills 16:10 (`FixAspect`, with `FPSUnlock=false` leaves the frame rate alone), skips intro | New (Sept 2026), single author, AI-generated tag. Changes game code in memory |
| - | Better Descriptions (1639), v1.14, 26 Dec 2026 | Explanatory item text | The guide already explains items; community text may be wrong for mods |

Suggestion for the owner: offer 1 (already decided), 4 and 6 as toggles; skip the rest unless wanted.

Not display-only, so not toggles without the owner asking (they change difficulty, economy or completion): durability mods, bonfire respec/repair (1824), recover-souls/quality-of-life cheats, restored timed-exclusive weapons (1093, adds 7 weapons), Vanilla Restoration (866).

## Ranked shortlist: overhauls (each needs its own guide)

Already chosen: **Seeker of Fire 2** and **Bearer of the Curse Edition**. Others, ranked by upkeep, use and fit; all replace route data.

| # | Mod (id) | Version, date | Changes | Requirements, notes |
|---|---|---|---|---|
| 1 | Firelink Edition (1498) | 1.0.4, 8 Jun 2026 | Visuals, lighting, items, enemy placement, progression, new armour/weapons/miracles; fixed high Agility | Newer, smaller audience (131 endorsements) |
| 2 | Mad Warrior Edition (1509) | 6.6.1, 26 Dec 2026 | Combat and magic overhaul, 3 weapon classes, 100+ weapons, 60+ spells, cut content, loot passives | Offline only; very actively changing, so a guide would go stale |
| 3 | SOTFS Ascended (883) | 18.9, 15 Oct 2026 | Enemies, bosses, weapon skills, set effects, spells; author calls it extremely hard | UXM unpack and patch (modifies the install) |
| 4 | Augur of Darkness (850) | 1.3.7, 26 Oct 2019 | Enemies, bonfires, items, shortcuts across the base game; popular (2.2k) | Old; LE compatible in raster with SoF-style `Filter` delete (LE page). Its predecessor Second Sin (759) is discontinued |
| 5 | The Old Chaos (870) | 1.28, 25 Nov 2024 | Some progression, bosses, NPC shops, animation speeds | UXM optional |
| 6 | Tales of Drangleic (920) | 2.0, 3 May 2021 | Rebalance and decoration, lighter overhaul by Aoi Yozora | Finished; superseded in practice by the author's later mods (INFERRED) |
| 7 | Project Scholar (864) | 1.13, 20 Feb 2020 | Starting classes, item swaps, bosses drop uniques, 4 bonfires | UXM recommended |
| - | Modern Dark Souls 2 Experience (1327) | 1.20.0, 26 May 2026 | QoL overhaul: animations, durability, Adaptability, classes, lock-on | Not a route rewrite (INFERRED), but changes values; would need a version note, not only a toggle |
| - | Randomizer (1317) | 3.7.1, 19 Dec 2026 | Random enemies, items, shops | A guide cannot route it |

Not guide candidates: Seamless Co-op (1468, 0.0.8, 15 Nov 2026; co-op, not needed), Balanced DS3 Combat (1235), Player Enhancements (1026; ports Seeker of Fire mechanics), Jsaws movesets (954), Guaranteed Item Drops (1115), Mostly Honest Merchants (1319), infinite-material and cheat packs.

## DS2 Lighting Engine (1146), in detail

Ganaboy (RageVitamins engine work). https://www.nexusmods.com/darksouls2/mods/1146, page updated 28 Sept 2026. Also listed by PCGamingWiki.

**Changes:** shaders, lighting and fog only ("no gameplay changes"): dynamic shadows, volumetric fog, ambient occlusion, new materials, added distant scenery and grass meshes, TAA, DLSS/FSR, HDR, in-game menu on **F1**. No route change.

**Files (Files tab)**

| File | Version | Date | Size | Use |
|---|---|---|---|---|
| DS2 Lighting Engine V_0_9_50_1 (raster, main) | 0.9.50.1 | 18 Jun 2025 | 169.4 MB | **The one for the Deck** |
| DS2LE PathTracing V_0_1_1 (main) | listed 0.1.2 | 13 May 2026 | 490.1 MB | Needs ray-tracing GPU and Windows 11 per page; not for the Deck |
| V 0_9_51 Beta19 (optional) | 19 | 28 Sept 2026 | 159.4 MB | Raster beta for some presets |
| DS Texoverride 0.2 (optional) | 0.2 | 6 Jul 2024 | 2.6 MB | Texture loading without lighting. Black screen if added on top of LE |
| Env Textures (optional) | 0.21 | 18 Mar 2024 | 106.4 MB | Extra textures |

**Install:** back up `Game\shader`; copy `shader`, `ds2le_atmosphere_presets`, `dxgi.dll` and other DLLs into `Game`. Set in-game video to High, anti-aliasing off if LE's AA is used. It overwrites game shader files, so removal needs Steam "Verify integrity" or the backup (DATA: on the owner's PC the four `*_SM5*.bnd` shader files that are newer than the rest carry the same 15 Mar 2024 date as `dxgi.dll`).

**Requirements (raster):** GTX 1050 Ti for 1080p60 with volumetric fog; legacy GPUs turn fog off (`shaders/addon_config/settings.ini`, `vol_fog_render_mode = 0`).

**Deck and Linux evidence**

| Source | Says |
|---|---|
| Mod FAQ (sticky, Posts tab) | On Deck, turn the flip-model swapchain **off** (fps drop). Two ready `ds2le_user_settings.ini` files ship for Deck/touch: flip model off, FSR on, UI 100% or 80% (FAQ names build 0.9.3.4) |
| Same FAQ | Linux: if it does not start, disable "Force the use of a specific compatibility tool". Ties to Valve's default Proton; one user's fix is not given |
| Same FAQ | Steam/GeForce overlays can flicker; page lists Steam overlay as "some users report it working", ReShade/Special K as crashing |
| ResetEra p.3, 12 Aug 2024 https://www.resetera.com/threads/df-dark-souls-2-lighting-engine-mod-modernising-and-enhancing-an-overlooked-classic.950421/page-3 | LCD Deck: about 30-35 fps in Majula, unstable frame times; another user started at ~34 fps with supersampling on, used FSR and a back button for F1; one did not reach 60 |
| ProtonDB (all-device view) | Raster runs "as on Windows"; path tracing about 20 fps worse (desktop). One 780M report: hard crashes in Lost Bastille, gone after removing LE. One 6700 XT GE-Proton report: slight performance problems; toggle FSR in F1 each launch |
| Mod page credits | A tester is credited for path tracing on Steam Deck; no numbers published |
| Posts, Dec 2026 | Several desktop users fix a black screen by renaming `dxgi.dll` to `d3d11.dll` |

No Deck OLED benchmark and no current-version Deck report found.

**Conflicts:** other shadow/visual mods, ReShade, Special K, Nvidia Smooth Motion, Medal. With overhauls: raster only, and delete the overhaul's `Filter` folder (LE, SoF2 and BotC pages agree). Another mod using `dxgi.dll` must be renamed or chained. FPS Unlock together with LE: one user got a black screen, another fixed it by turning the Steam overlay off.

**Ban risk:** page says it touches shaders only and does not trigger anti-cheat, but gives no guarantee. Use offline.

## Fixes (frame rate, durability, controls)

| Mod (id) | Version, date | Changes | Notes, risk |
|---|---|---|---|
| DS2 FPS Unlock, zofrea (1740); source https://github.com/zofrea1/DS2-FPS-Unlock-Vanilla-Scholar (MIT) | 1.3.0, 9 Nov 2026 | Unlocks fps with jump, animation, cloth and **durability** corrected to 60 fps behaviour; fills 16:10 ("Vert+"); skips intro | `xinput1_3.dll` beside the exe; Deck `WINEDLLOVERRIDES="xinput1_3=n,b" %command%` (the `dinput8` name does not work under Proton, though one user reports it working with three mods). `FPSLimit` in the ini with the Deck limiter off. 1.1.0 left the controller dead on Proton; fixed. Online ban risk unknown |
| DS2FrameUnlimiter, emoose (1242) | 0.4.3, 25 Jan 2026 | Uncaps fps without speed-up | Self-described beta; durability can still degrade faster as fps rises; same `xinput1_3.dll` name, so not both |
| DS2Fix64 (647) | 0.5.1, 7 May 2015 | Double durability damage at 60 fps, +14 item crash | Predates later patches; page quotes a publisher softban warning. Not recommended (INFERRED: stale) |
| Increased Durability, Dziggy (910) | 2.1.0, 22 Oct 2022 | 2x-10x durability | Needs Load Loose Param Files; gameplay change |
| DS2 Durability Scale (1860) | 1.1.3, 10 Dec 2026 | DLL; any durability multiplier | Gameplay change, AI disclosure |
| Center Deadzone Mod (1200) | 1.0, 13 Nov 2023 | Replaces the 8-way axial deadzone with a 36% radial one | Patches `DarkSoulsII.exe` with a tool (Windows; on the Deck, running it is untested). Author reports no softbans. A "No Deadzone" variant relies on Steam Input |
| Double Click Fix (1238) | 1.0.3.0, 1 Mar 2024 | Forces "disable double clicking" at start | Mouse only |
| Mouse Lag fixer (1352), DS2MouseLagFix (148) | 1.0, 25 Dec 2024; 1.1, 31 May 2014 | Mouse input delay | Mouse only; 1352 patches the exe; 148 is old |
| Any Aspect Ratio (1903), https://github.com/TLin-Y/SteamAnyAspectRatioMods | 1, 25 Dec 2026 | 16:10 without bars, HUD at edges; Deck line `dinput8=n,b` | One day old, offline only, uses `dinput8.dll`, so clashes with Mod Engine |

## Interface, prompts, fonts

- Vanilla already shows Deck-matching glyphs (Valve's Deck report), so prompt mods are optional: Steam Deck and GameCube button prompts (1399, v2, 31 Mar 2025, 1 endorsement; install method unknown; its note says L3 jump in unpatched SoF2/BotC needs care with remaps).
- DS3 HD Icons Expanded (1174, 2.0, 13 Feb 2025), Smooth UI (1293, 2.5, 26 Jan 2026), Modern UI (1216, 3.0, 23 Mar 2024; needs LE, set to editor mode and 4K textures): all via `Game\tex_override`.
- DS2 UI Renewal (1264), Clean UI (119, 2014, 4.2k), fonts: Font HD Upscale (DS2LE, 1267), Smooth UI 4K HD font (1268). Not read in detail.

## Visuals besides LE

| Mod (id) | Version, date | Notes |
|---|---|---|
| Scholar of the Second Sin textures (1160) | 0.85, 28 Jul 2026 | 14.9 GB, needs LE, AI disclosure; too heavy for the Deck (INFERRED) |
| Dark Souls II Restoration (1689) | 0.55, 9 Sept 2026 | Edits models for specular maps, shadows, tonemapping; alternative to LE; replaces model files, so overhaul clashes (INFERRED) |
| GEM, ENB and ReShade presets | 2014-2017 era | Extra injectors; crash with LE |
| Texture Renewal Project (AnemoiaWorks) | 2024 | 4096 upscales; heavy |

## Loaders and tools

- **Mod Engine** (Katalash, 2019 build; DATA: `Game\dinput8.dll` + `modengine.ini`): loads an override folder without editing archives (`modOverrideDirectory`), and `blockNetworkAccess=1` keeps the game offline. Each overhaul ships its own copy, so **one overhaul per install**. Quitting with the network block can crash (Clean Launch page).
- **UXM Selective Unpack** (https://github.com/Nordgaren/UXM-Selective-Unpack): unpacks and patches the exe; several older overhauls need it. Keep it off a vanilla install.
- **Load Loose Param Files** (Dziggy): merges param mods.
- **Blue Acolyte** (998, 2.07, 28 May 2026): online anti-cheat/QoL; only for online play.
- **Trainers, noted only:** DS2S META, Cheat Engine tables, Cheat Menu (1856), Shopping Mod (917), Ultimate CT (911). The guide does not use them.
- **Restored content:** Restore Timed-Exclusive Content (1093, 1.0.0, 2022, 7 weapon skins), Vanilla Restoration Project (866, 0.1, 2020, abandoned per PCGamingWiki), Dragon's House (1225). Not offered for the main guide.

## Offline and ban risk (all mods)

Treat every mod as offline only. SoF2: online play with it bans (author). BotC: ships offline; going online risks softban. Bandai Namco has softbanned for injected tools (DS2Fix page quote). Unmodded online is unaffected. Remove mod files and verify game files before going online. Back up the save before any mod: modded and vanilla share `DS2SOFS0000.sl2` unless a mod renames it (INFERRED; SoF2's sticky renames only the Seamless save).

## Seeker of Fire 2 and Bearer of the Curse Edition

| | Seeker of Fire 2 (978) | Bearer of the Curse Edition (1328) |
|---|---|---|
| Author | Aoi Yozora | Aoi Yozora, Fromsoftserve |
| Current | **2.1.6**, 29 Oct 2026 (385 KB patch) on top of base **2.1.5**, 8 Oct 2026 (998.3 MB) | **1.5.1**, 7 Nov 2026 (756.3 MB full file) |
| Choose | Main **or** Seamless build, not both. Offline play: main | One main file |
| Install | Extract `SeekerOfFire_2`, `modengine.ini`, `dinput8.dll` into `Game`; then the 2.1.6 update over it | Extract `BoTC_Edition`, `modengine.ini`, `dinput8.dll` into `Game` |
| Offline | Set `blockNetworkAccess=1` (optional "Offline Mode" file does it) | Ships offline per description; the file note says to set it to 1. Check the ini |
| Settings | Textures High and high-quality character models, or crash/freeze. Jump moved to L3 (rebind, or rolling breaks) | Same |
| With LE | Raster; delete the mod's `Filter` folder | Same |
| Conflicts | Map, moveset, enemy, item and some texture mods | Same |
| Options | Vanilla Enemy Speed; Faster Player and Boss Speed; Original Lighting Filters; Restore Sprint to Jump; Fast Credits | Challenge and Game Modifiers (1.0.2, Dec 2024, older than 1.5); Brighter Lighting Filters; Restore Sprint to Jump; Fast Credits |
| Deck | Sticky: `WINEDLLOVERRIDES="dinput8=n,b" %command%` | Same line (INFERRED); one ProtonDB report ran it at default settings |
| Change lists | Page "Changelogs" (to 2.1.6); description | Page "Changelogs" (to 1.5.1); description's long feature list |
| Item data, guides | Nexus articles tab: spell, shield, weapon, ring and other location lists, Oct 2023 (2.0 era, "not perfectly accurate"); 6 articles. A community Reddit collection is linked from the sticky (https://www.reddit.com/r/DarkSouls2/s/NEqGhDavlQ, not opened) | **No walkthrough, wiki or location list found.** Nexus Posts/Forum tabs only; companion mods 1367 (minor fixes), 1388 (movesets), 1443 |

Owner's PC copy of SoF2 is from March 2024, so older than 2.1 (DATA: install dates; exact version unknown). Both guides will have to lean on the mod files as primary evidence.

The author's 2.0 description says he is retiring from modding, yet files were updated through Nov 2026. Expect slow or no further support.

## Sources and gaps

- Listings read: Nexus DS2 mods by endorsements (pages 1-2), UI and Gameplay categories, recently updated, keyword searches (fix, button prompts, restored, durability, font, HUD, overhaul). 1,427 mods exist; the long tail was not read.
- Not read: mod file contents, GitHub release dates, the Reddit collection, PCGamingWiki icon states, YouTube playthroughs.
