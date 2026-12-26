# Mods

Original Prepare to Die Edition (Steam 211420), solo, offline, Steam Deck. Read from Nexus pages on 2026-12-25; nothing was downloaded or tested. "Unknown" means the page read did not say. Few pages mention the Steam Deck; for DSfix on Linux see device-compat.md.

## Suggested set (unmodded content)

For a playthrough without an overhaul. None is tested on a Deck. Judged from the page descriptions, not the files, none changes route, achievements, item locations or enemy behaviour, so none needs its own version guide.

| Mod | Why | Route / achievements / items / enemies |
|---|---|---|
| DSfix 2.4 | Already chosen; sharper picture | No / no / no / no |
| DS1 FPS Unlock (optional) | 60 fps with physics fixes, fills 16:10 | No / no / no / no. Author says slopes and ledges can behave slightly differently |
| High-Res UI and Subtitle Fonts | Readability on 7" | No / no / no / no |
| Highly Visible Health Bars | Readability on 7" | No / no / no / no |
| Steam Deck button prompts | Matching button icons | No / no / no / no |

**Need their own version guide** (they change items, enemies or the route): every overhaul below, Replayer's Convenience Fixes, the randomizers. The New Londo humanity fix changes drops, so it needs at least a version note.

## Shared setup facts

- Install DSfix (and other DLL mods) **before** unpacking; the unpacker's author notes users reporting crashes the other way round.
- Unpacker: UnpackDarkSoulsForModding (UDSFM) v2.0.2, 2017-07-31, https://www.nexusmods.com/darksouls/mods/1304. Patches the game exe and unpacks the archives. Needs 10 GB free and 1 GB RAM, Steam version only, a fresh install is recommended, back up saves first. Some antivirus tools flag it. It is a Windows program; running it for a Deck install is untested.
- The big overhauls each replace game files. Treat them as one per install (inference; only The Scorched Contract's page spells out its conflicts).
- Second unpacker: UXM Selective Unpack, https://github.com/Nordgaren/UXM-Selective-Unpack (also patches the exe). Several newer mod pages name it.
- ProtonDB Steam Deck reports: launch option `WINEDLLOVERRIDES="dinput8=n,b" %command%` loads DSfix; one older report had brief freezes entering areas with DSfix custom textures.
- Proton already runs the game through DXVK (Vulkan). A search summary of a ProtonDB note said Daughters of Ash turns some areas pitch black under Vulkan after Gwynevere is killed. The note was not found on the page: unverified.
- ID correction: **1474 is Dark Souls Overhaul, not Daughters of Ash.** Daughters of Ash is 1524.

## Chosen

### DSfix (Durante) - quality of life
- https://www.nexusmods.com/darksouls/mods/19 - v2.4, last updated 2015-01-27.
- Higher render resolution, better depth of field, SSAO and SMAA, HUD toggle, screenshots, save backups, texture override, optional framerate unlock.
- Install: DSfix files into `DATA` beside DARKSOULS.exe; turn the in-game anti-aliasing off. Uses DINPUT8.dll. No unpacking.
- Forks (newer, none needed): [DSfix v2.5](https://www.nexusmods.com/darksouls/mods/1961) (re-upload 2026-07-14 of Hal47's fork; texture prefetch, alt-tab leak, backup and water fixes). [DSfix 3.0 - Reborn](https://www.nexusmods.com/darksouls/mods/1985) (DDTMBitRework, v6, 2026-11-27; also https://github.com/DDTM-bit/DSfix-3.0---Dark-Souls-PTDE): HUD and menu scaling, durability bars, item sort, map, bonfire softlock fix, controller fix. Needs DirectX June 2010 and two VC++ runtimes, states Windows 10/11 only, tagged AI-generated, some comments report a white screen or no start. Try only if HUD scaling is wanted and 2.4 works first.
- Known issues: sun may render wrong above 720p height; custom HUD settings can misbehave; unlocked framerate can break collision, notably sliding down ladders. No guarantee it runs on every system.

### Daughters of Ash (Grimrukh) - gameplay overhaul
- https://www.nexusmods.com/darksouls/mods/1524 - v1.6.0, page updated 2022-12-19 (that release did not change the PtDE files; last PtDE fix listed is 1.5.3, date unknown).
- New bosses, enemies, NPCs, questlines, weapons, items, changed progression and secrets; more than one playthrough to see everything. A Remastered version exists separately.
- Install: Steam offline, unpack with UDSFM, run InstallDSDoA.exe (do not just copy its data folder; it also edits the exe), then any higher-numbered patch's PTDE folder.
- Conflicts: co-op mostly broken and online items disabled (fine offline). DSfix compatibility: unknown.
- Known issues: the bug tab counts 374 reports; recent comments are split, several describing bugs, possible soft-locks, sparse bonfires and harsh placement. The route would need its own pack.

### Prepare to Die Again - Of Ash and Dust (FTRichter / Lionblade Studio) - gameplay overhaul
- https://www.nexusmods.com/darksouls/mods/1372 - v9.4.2, 2021-02-27. A Remastered version exists separately (darksoulsremastered/mods/292).
- New enemy and bonfire positions, enemies, quests, spells, armour, weapons, rings, events; restored cut content.
- Install: unpack with UDSFM, back up `DATA`, copy the mod's `DATA` contents over it.
- Conflicts: its online is separate from vanilla. DSfix compatibility: unknown.
- Known issues (bug tab, unresolved): a crash involving Solaire; starting gift not loading; starting weapons below stat requirements; some new items without names or descriptions.

## Frame rate (optional)

### DS1 FPS Unlock, PtDE DX9 (zofrea1)
- https://github.com/zofrea1/DS1-FPS-Unlock-PTDE-Remastered - v3.8.0, date unknown. MIT licence.
- Unlocks frame rate and fixes physics, camera, timers, menus and HUD that assume 30 fps; fills 1280x800 without bars. Game data untouched; sets the 4 GB flag on the exe (original saved).
- Steam build only. Files beside DARKSOULS.exe; on Deck add launch option `WINEDLLOVERRIDES="xinput1_3=n,b" %command%` (with DSfix both DLLs must be listed; combined form untested).
- DSfix 2.x and 3.0 supported: set `unlockFPS 0`, leave `presentWidth`/`presentHeight` 0. Using DSfix's picture settings turns its aspect fix off. Overhaul compatibility: unknown.
- Known issues: slopes and lips differ slightly; can stick on a short step edge; cutscenes may still look 30 fps.
- The same author's [Prepare to Co-op](https://www.nexusmods.com/darksouls/mods/1980) is online co-op, not needed.

## Shortlist worth offering

### Small add-ons

| Mod | Kind | Version, date | What and who for | Install, conflicts, issues |
|---|---|---|---|---|
| [High-Res UI and Subtitle Fonts](https://www.nexusmods.com/darksouls/mods/21) (gabdeg) | QoL | 1.21, 2012-10-06 | Sharper text; anyone reading on a 7" screen | DSfix, `enableTextureOverride 1`, .dds into `DATA\dsfix\tex_override`. English and five other languages. Overhaul conflicts unknown |
| [Highly Visible Health Bars](https://www.nexusmods.com/darksouls/mods/40) (ajane) | QoL | 0.3, 2012-09-29 | Clearer enemy health bars, colourblind variant; small-screen readability | DSfix 1.2+ with texture override; one .png in `tex_override` |
| [Xbox 360 HD Interface Icons](https://www.nexusmods.com/darksouls/mods/171) (iwa360) | QoL | v1, 2012-12-21 | Sharper button prompts that match the Deck's A/B/X/Y layout | Install steps and requirements not stated (likely DSfix texture override, unconfirmed) |
| [DS1 Optimization Project](https://www.nexusmods.com/darksouls/mods/1274) (diolator) | QoL (performance) | 1.2, 2017-06-23 | Lighter effect, alpha and specular textures for more fps; anyone seeing drops | DSfix; files into `tex_override`, remove older versions first. Its suggested ini turns AA and SSAO off and unlocks 60 fps, which brings DSfix's ladder/collision risk |
| [Start screen crash fix](https://www.nexusmods.com/darksouls/mods/1811) (Tibi, uploaded by njam) | QoL (bug fix) | 1.0, 2022-01-26 | Only if the game crashes at "press start" with DSfix loaded | Replaces `DATA\movWW\frpg_title.wmv` |
| [Steam Deck button prompts](https://www.nexusmods.com/darksouls/mods/1930) (zerozeroo) | QoL | 0.1, 2025-09-23 | Deck-style prompt icons | DSfix; files into `dsfix\tex_override`. Author has not done a full run with it |
| [Xbox 360 HD Remastered Buttons Prompts](https://www.nexusmods.com/darksouls/mods/1781) (ElTioRata) | QoL | version unknown, 2021-08-16 | Sharper A/B/X/Y icons; alternative to the two other icon sets | Listing read only; install unknown |
| [Great Hollow Collision Fixes](https://www.nexusmods.com/darksouls/mods/1974) (Vortiene) | Bug fix | 1, 2026-09-15 | Moves collision pieces that block the climb | Unpack and patch (UXM), copy into `DATA`. Also inside Replayer's Convenience Fixes |
| [New Londo Humanity Drop Bugfix](https://www.nexusmods.com/darksouls/mods/1927) (treacherousfiend) | Bug fix, changes drops | 1.0.0, 2025-06-16 | Lets kill-count soft humanity work in drained New Londo | Changes area multiplayer settings; offline only. Install steps not read |

### Other overhauls (an alternative to a chosen one, not an addition)

**[Age of Sunlight](https://www.nexusmods.com/darksouls/mods/1743)** (JudgeImpact) - gameplay overhaul, v1.5, 2022-10-18.
- Combat, every weapon, ring and spell rebalanced, perfect guard, moved enemies, items and bonfires, new boss attacks and phases, new gear; also fixes 60 fps ladder falls and bonfire soft-locks. Slightly harder.
- For someone who wants deeper combat and build variety more than new story.
- Needs UDSFM. DSfix compatibility unknown; 3 bug reports (not read). A Remastered version exists.

**[The Scorched Contract](https://www.nexusmods.com/darksouls/mods/1418)** (HotPocketRemix) - gameplay overhaul (challenge), v1.0, 2018-05-27.
- Each boss killed adds a world change or debuff, so boss order becomes a strategy. World starts close to vanilla.
- For a later hard replay by someone who knows the game.
- Needs UDSFM, its own DARKSOULS.exe, fresh install. Incompatible with mods touching items, enemies, their placement or some params. With DSfix: **either** turn texture override off, **or** add its `ds_fix\tex_override` files and drop same-named ones. English only. New sounds ignore the volume sliders. 16 bug reports (not read).

**[Dark Souls Overhaul](https://www.nexusmods.com/darksouls/mods/1474)** (Overhaul Team, SeanPesce) - despite the name, QoL and bug fixes; version 2019.01.06, 2019-01-06.
- Bonfire fix, experimental ladder fix, gesture cancel, durability meters, optional no auto-equip, multi-item use, extra save slots; optional challenge toggles off by default.
- For someone who wants comfort fixes without new content.
- Copy d3d9.dll, DS_Overhaul.dll, d3d9_mod.ini into `DATA`; no unpacking stated. Chains other d3d9 wrappers; DSfix (dinput8) is not named as tested. Final test build, development stopped; some features experimental. Compatibility with the chosen overhauls unknown.

**[Shadow of the Eclipse](https://www.nexusmods.com/darksouls/mods/1845)** (KingBoreHaha) - gameplay overhaul, v3.0.2, 2024-09-08.
- Covenants rebuilt for solo play; weapons, AI, movesets, maps, stats and quests changed.
- Needs UDSFM or UXM. DSfix optional and supported: set `dinput8dllWrapper SOTE_PTDE.dll`. A Remastered version exists. Bug reports not read.

**[Izalith Swamp](https://www.nexusmods.com/darksouls/mods/1876)** (KingBoreHaha) - area expansion, v1.0.2, 2023-11-21.
- Lost Izalith rebuilt from cut content, new enemies and bosses. Needs UDSFM or UXM. Conflicts with overhauls unknown (assume exclusive).

**[Replayer's Convenience Fixes](https://www.nexusmods.com/darksouls/mods/1981)** (Vortiene) - convenience rebalance, v1.2, 2026-11-09.
- Selectable changes: less covenant and drop grind, NPC gear without killing them, unused armour, weapons and three rings added, buffs to weak gear and spells, Great Hollow fix.
- For an offline replay. Needs unpack and patch (UXM). The all-in-one copy overwrites other parameter mods. Few users so far.

## Looked at, left out

- [Bonfire Input Fix](https://www.nexusmods.com/darksouls/mods/1343) (2017.09.07): only needed at unlocked framerate; if used, its winmm or d3dx9_43 build avoids extra DSfix setup. Offer only if 60 fps is turned on.
- [Rekindled](https://www.nexusmods.com/darksouls/mods/1239) (page updated 2019-12-09): rebalance whose author says it is not being actively updated.
- [Lowest Common Denominator HD Textures](https://www.nexusmods.com/darksouls/mods/268) (1.5, 2013): texture polish, little visible gain on a 7" screen; offer if looks matter.
- Dark Souls HD Texture Pack, HD Texture "Overhaul Project", Flora Overhaul, SweetFX: visual weight or post-processing with possible fps cost (not read in full).
- [Input Customizer](https://www.nexusmods.com/darksouls/mods/1273) (v1.1, 2021): needs DSfix chaining; Steam Input likely covers it.
- Mouse Fix, keyboard icon packs: keyboard and mouse only.
- UI III, Dark Souls 2 style HUD, Immersive HUD, other reskins: taste only (list entries only).
- Enemy and Item Randomizers: a fixed route cannot cover shuffled content.
- Connectivity Mod (DSCM): online only.
- Starting-class mods, arcade levelling, damage cheat, The Breath of the Soul: change balance or routing (list entries only).

- [PTDE Remastered](https://www.nexusmods.com/darksouls/mods/1881) (0.55, 2024-03-24): upscaled textures and dynamic shadows; needs DSfix and unpacking. Memory and fps cost for little gain at 7".
- [Estus Walking and Omnidirectional Rolling](https://www.nexusmods.com/darksouls/mods/1995) (v1, 2026-12-15): changes combat; beta, tagged AI-generated, may conflict with dinput8 mods such as DSfix.
- [Gyro Aim](https://www.nexusmods.com/darksouls/mods/1975), Equip Load Percent (1923), Minor Rebalances (1883), The Roll (1895), Way of White (1935): listing entries only; niche or balance changes.
- Boss Rush (Wulf2k): search result only; its notes are quoted as warning it can leave a character's world unfinishable.
- Enhancement Suite (Spet001, GitHub): repository link returned not found.

## Gaps

- DSfix compatibility with Daughters of Ash, Prepare to Die Again and Age of Sunlight is not stated on the pages read.
- Whether UDSFM and InstallDSDoA.exe work against a Deck install is untested.
- Comment threads and bug details were read only in part (Daughters of Ash comments, Prepare to Die Again bug titles).
- An overhaul changes the route, so each needs its own version pack, not a toggle.
- DS1 FPS Unlock with any overhaul, and alongside DSfix on a Deck, is untested.
- The second sweep read category listings and selected pages; search turned up no ModDB listing or recent Reddit thread of PtDE recommendations.
