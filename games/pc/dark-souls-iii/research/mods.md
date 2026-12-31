# Optional mods

Dark Souls III (Steam 374320), solo, offline, Steam Deck. Read 2026-12-31. Nothing was downloaded or tested. **Nexus refuses WebFetch (403)**, so Nexus facts below come from search-result summaries unless a GitHub page is cited; many versions and dates are "unknown". URL `N/<id>` = `https://www.nexusmods.com/darksouls3/mods/<id>`. All claims WEB unless marked DATA/INFERRED.

Clash rule: The Convergence (Mod Engine 1) and Cinders both use `dinput8.dll` (DATA for Convergence; Cinders wiki). A second `dinput8.dll` cannot sit beside it without chaining. Mod Engine has `chainDInput8DLLPath`, already used by HoodiePatcher, which has its own `ChainloadDinput8dll` slot (DATA); chaining a third DLL this way is INFERRED and untested.

## Screen fill / 16:10

| Mod | Version, updated, game | Changes | Route | Convergence / Cinders | Deck evidence | Install |
|---|---|---|---|---|---|---|
| Any Aspect Ratio, N/2509; https://github.com/TLin-Y/SteamAnyAspectRatioMods (`Dark Souls III/README.md`) | 1.2.0, 21 Dec 2026 (repo table; another summary showed 1.1.0); game version not stated | No bars at any ratio, HUD to edges, intro skip, FOV, vignette, borderless, fps limit (default 60). `DS3_ARFix.ini`, default 1280x800. Forces offline | No (display only) | `dinput8.dll`: clashes; chaining unknown | README gives Deck launch option `WINEDLLOVERRIDES="dinput8=n,b" %command%`; no user report read | Extract into `Game`; delete an older `d3d11.dll` |
| AnyAspectRatio Decky plugin (same repo) | 2.5.0 listed as latest | Same fixes managed from Gaming Mode | No | unknown | Lists DS3; little feedback; needs Decky Loader | Developer > install from zip |
| 16x10 UI Fixes, N/1832 | unknown | Repositions UI for 16:10 only; **does not remove bars** | No | Uses ME2/UXM; overhaul UI clash likely (INFERRED) | Page title says Deck compatible | Mod Engine 2 or UXM |
| Keyboard Icons UI and 16x10 Ultimate fix, N/2343 | posted mid-Dec 2026 | Keyboard prompts, optional 16:10 UI and bar fixes | No | unknown (lists Seamless Co-op support) | none | unknown |
| Souls Unsqueezed, https://github.com/Kaldaien/SoulsUnsqueezed | unknown; 2016-era; no releases listed | Aspect ratio and HUD scaling | No | unknown | none | Stale against 1.15.2 (INFERRED) |
| DS3 Ultrawide UI Fix, N/1828 | unknown | 21:9 UI only | No | UXM | none | not relevant |
| Exe hex edit | - | 16:10 resolution | No | patches the exe | one ProtonDB mention | not recommended |

## Frame rate unlock

Little value on a Deck that is near its limit at 60 (device-compat.md). Online use risks a ban; authors and forum users disagree.

| Mod | Version, game | Notes |
|---|---|---|
| DS3DebugFPS, N/614, https://github.com/0dm/DS3DebugFPS | version/date/game unknown | `D3DCompiler_43.dll` + `FPSconfig.ini`; needs windowed mode for borderless; has a sprint-slowdown fix. No Deck mention |
| darksouls3-mod, https://github.com/samuel-cavalcanti/darksouls3-mod (N/2174) | 2026, game 1.15.2 | fps cap, intro skip, window options; `d3dcompiler_43.dll` + `mod_ds3.ini` (no `dinput8` clash); tested on Arch Linux Wine 11, not Deck |
| Dasaav ds3fps | old | author says not safe online; skip |
| Any Aspect Ratio | above | `[Framerate] Limit` |

## Text and UI size

No mod found that enlarges text or HUD for a small screen. Valve rates text legible. Gap; nothing to offer.

## Controller prompts

Not needed: vanilla glyphs match the Deck (Valve). Dynamic Key Prompts (N/2379, https://github.com/HappyEntity/Souls-Dynamic-Key-Prompts, 0.1.4 "testing", 1.15.2) shows **keyboard** keys, useless on Deck buttons. A community port covers 1.15.0 only.

## Intro skip

| Mod | Notes |
|---|---|
| Fast Launch (Skip Intro), N/1817 | Replaces the `menu` folder through Mod Engine or UXM (a DS Mod Loader variant also exists); version/date unknown. Under an overhaul its `menu` files would clash (INFERRED) |
| darksouls3-mod / Any Aspect Ratio | built-in option |
| No-Logo (old, uMod archive) | needed updating after patch 1.15.1; skip |

No Deck report for any.

## Lighting and ReShade

| Mod | Version, updated | Notes |
|---|---|---|
| DS3 Lighting Engine (path tracing), N/2514, Ganaboy | released about 25 Dec 2026 (https://wccftech.com/dark-souls-iiis-long-awaited-path-tracing-mod-is-finally-available-delivering-stunning-remake-level-visuals/); about 6 GB installed | Needs hardware ray tracing; tested on Windows and Linux desktops. Far too heavy for the Deck (INFERRED). Plans Mod Engine 2/3 and UXM compatibility |
| ReShade presets: Incandescent N/12, SharpLightingOverhaul N/112 (2016), Ultimate Graphics N/722, YAR N/135, Silken N/167, JorgeGolden N/1628 | mostly years old | Cost frames; no Deck report; DXGI/D3D11 injectors may clash with the screen mod (INFERRED) |

## Quality of life

Nothing display-only worth listing was found beyond the above. Anything changing items, enemies, durability, souls or drops is outside this list (cheats, saves, item givers, online mods excluded).

## Shortlist (all off by default)

Only two are worth offering; neither is verified on the Deck.

| # | Mod | Why | Risk |
|---|---|---|---|
| 1 | Any Aspect Ratio | Fills 1280x800, keeps HUD visible, also skips intros, current, gives a Deck launch option | Young project, `dinput8` clashes with Convergence and Cinders, forces offline |
| 2 | darksouls3-mod (intro skip) | For an owner who keeps 16:9 or an overhaul setup: different DLL name; Linux tested. Do not use with #1 | Small single-author project, not Deck tested; how it sits with overhauls unknown |

Skip: frame unlock, ReShade, path tracing, keyboard prompts. Route impact of both picks: none (judged from descriptions, not files).

## Overhauls since 2024

| Mod | Status at 2026-12-31 |
|---|---|
| The Convergence, N/672 | 2.2.1 current (project state, read 30 Dec 2026); installed on the owner's PC |
| Cinders, N/310 | 2.15, updated Feb 2025, 1.15.2 and 1.15.0 setups (wiki) |
| Archthrones | Demo 15 Mar 2024 (five worlds, 17 bosses); no full release found; not chosen |
| Eclipse, N/2415 | Gameplay overhaul, updated 24 Oct 2026: selectable difficulty, passive reinforcement, fewer bonfires |
| Hollow, N/537 | 3.4.0; 2026 note says it needs the game at 1.15.0 |
| DS3 Lighting Engine | visuals only, see above |
| Champion's Ashes | see mods-sweep.md: v2.8, March 2025, aimed at player fights |

This was not a full sweep: Nexus listings could not be read.

## Checked on Nexus in the browser, 2026-12-31

- **Any Aspect Ratio** (N/2509, version 1, 23 Dec 2026, 80 downloads, no endorsements yet): fills any aspect ratio, default 1280x800, HUD at the screen edges, intro logos skipped, 60 fps limit kept. Author's Deck launch option: `WINEDLLOVERRIDES="dinput8=n,b" %command%`. Forces offline. Its `dinput8.dll` takes the place Mod Engine 1 needs.
- **DS3 FPS Unlock** (zofrea, updated 29 Dec 2026, 69 downloads): claims to fix the timing problems above 60 fps. Same author as the Dark Souls 1 one. Not needed on the Deck's 40 to 60 fps.
- **DS3LightingEngine** (25 Dec 2026, 2.6 GB): path tracing, too heavy for the Deck.
- **Eclipse** (N/2415, version 101, 24 Oct 2026, by the author of Cinders): close to the original game, difficulty choice from Classic to Legendary, boss refights, passive weapon upgrades, class builder, fewer bonfires, deflection, new armour and rings. Runs through me3. A new overhaul with 389 downloads; worth mentioning to the owner as a possible later guide because of its difficulty choice.
- User Interface category, most endorsed: keyboard, PS4 and PS5 icons, minimal HUDs. Nothing that enlarges text.
