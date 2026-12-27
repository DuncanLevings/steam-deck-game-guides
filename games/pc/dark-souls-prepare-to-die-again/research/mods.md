# Mods with Prepare to Die Again 9.4.2

Researched 2026-12-26. Nothing downloaded or tested. Base descriptions: `../../dark-souls-prepare-to-die-edition/research/mods.md`.

Author: not compatible with any other gameplay mod; graphics and texture mods are generally fine. Nexus 1372 posts, 2020-11-28 and 2025-05-06. https://www.nexusmods.com/darksouls/mods/1372?tab=posts

PTDA replaces (DATA, archive listing): `menu\menu.drb`, `menu.tpf`, `menu_0.tpf`, `menu_1.tpf`, `menu_4.tpf`, `menu_local.tpf` (ENGLISH, GERMAN), English and German `item.msgbnd` and `menu.msgbnd`, `movWW\frpg_title.wmv`. No `font`, no `dinput8.dll`.

| Mod | Verdict | Why |
|---|---|---|
| DSfix 2.4 | **Use**, resolution only (AA off, `ssaoStrength 0`, `unlockFPS 0`), add before unpacking | No file overlap. Loads through `dinput8.dll` beside the wrapper's `d3d9.dll`. The wrapper's page does not list DSfix as tested; user reports conflict (device-compat) |
| High-Res UI and Subtitle Fonts | **Use** | Texture override; PTDA ships no font files (inference) |
| Highly Visible Health Bars | **Try, check** | Texture override matches a specific texture; if PTDA changed it in `menu_*.tpf`, the override silently does nothing (inference) |
| Steam Deck button prompts | **Try, check** | Same; PTDA replaces menu and localised menu textures |
| DS1 FPS Unlock | **Leave off** | Patches game code, as the wrapper does (both have bonfire or ladder fixes), and brings its own `dxvk_d3d9.dll` for Direct3D. No report of the pair. https://github.com/zofrea1/DS1-FPS-Unlock-PTDE-Remastered |
| Start screen crash fix | **Do not add** | Replaces the same `frpg_title.wmv` |
| Dark Souls Overhaul (Nexus 1474) | **Do not add** | Already bundled, same file names |
| Daughters of Ash, other overhauls, randomizers, starting-class mods, rebalances | **No** | Author's statement; same params and files |

- A texture or DSfix mod is removable without reinstalling.
- No report of any of these add-ons with PTDA on Deck or Linux.
