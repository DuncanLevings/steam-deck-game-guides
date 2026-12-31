# Device compatibility: Subnautica on Steam Deck

Scope: Steam app 264710, build 83031 (October 2025). Not Subnautica 2 or Below Zero. Researched 2026-12-31. Nothing here has been tested on the owner's Deck, so all of it is `verify` for the guide.

"Current" means 2025 or later; "old" means earlier and predating the August 2025 input rework. "Code" means the installed build's `Assembly-CSharp.dll` IL (`data.md`).

## Verdict and runtime

| ID | Claim | Source, date | Age |
|---|---|---|---|
| DV-1 | Valve rates it Deck Verified: default controls work, glyphs match, text legible, default settings performant. External controllers are not supported for the primary player. SteamOS rating: starts fine, same external-controller note | [Valve report](https://store.steampowered.com/saleaction/ajaxgetdeckappcompatibilityreport?nAppID=264710&l=english), read 2026-12-31 | Current rating; granted March 2023 ([news](https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=264710&count=8&maxlength=0&feeds=steam_community_announcements)) |
| DV-2 | ProtonDB: Platinum overall, 657 reports, trend Platinum | [summary](https://www.protondb.com/api/v1/reports/summaries/264710.json), 2026-12-31 | Current |
| DV-3 | No Linux build (Windows and macOS only), so the Deck runs it through Proton | [Steam store data](https://store.steampowered.com/api/appdetails?appids=264710&filters=categories,linux_requirements,platforms,controller_support), 2026-12-31 | Current |

## ProtonDB Deck reports

Source: [ProtonDB, Deck filter](https://www.protondb.com/app/264710?device=steamDeck), 20 reports, read 2026-12-31. The page gives relative ages only.

| ID | Age shown | Proton | Report |
|---|---|---|---|
| DV-4 | 7 to 8 months | not shown | One says text is hard to read; one says it runs very well (current) |
| DV-5 | 1 year | not shown | Runs well, good controls; one reports 45 fps on highest settings with spikes to 20-30, never below 15; another slight spikes, eased by Medium (current, late 2025) |
| DV-6 | 1 year | GE-Proton10-4 | Stable 60 fps almost always at Medium, 960x600, GPU fixed 1300 MHz, TDP limit off; R4 mapped to A |
| DV-7 | 2 years | Proton 9.0-3 | Works out of the box; others report about 60 fps, or advise a 30 fps cap with Low graphics (old) |
| DV-8 | 3 to 5 years | not shown | 25-60 fps; Medium near 60; 40 fps cap popular. Old problems: gamepad off until enabled in options, swapped triggers, a Prawn Suit stuck in the floor (not Deck-specific) |

No report found that states Proton 10 or 11 with a stock (non-GE) build for this game. Proton choice: start with Steam's default; try Proton 9.0 or GE only if something breaks (advice, not a sourced finding).

## Performance and settings

| ID | Claim | Source, date |
|---|---|---|
| DV-9 | Old settings: 1152x720, Water High, FXAA, motion blur low, ambient occlusion medium, screen-space reflections off; TDP 8 W, GPU 1100 MHz, 40 fps at 40 Hz; 2.5-3 h battery. Loading new areas causes dips and pop-in | [SteamDeckHQ](https://steamdeckhq.com/game-reviews/subnautica/), 2022-09-04 |
| DV-10 | The "Detail" setting can be changed only from the main menu | ProtonDB report about 4 years old (above) |
| DV-11 | One Deck owner saw about 40 fps fall to 20 or lower; another poster suggested a large base or many loaded areas. Cause not established | [Steam thread](https://steamcommunity.com/app/264710/discussions/0/3790380616234745672), undated, old |
| DV-12 | Handheld UI scale has its own setting, default 1.4 | Code, `MiscSettings` |

Suggested starting point (inference from DV-5 to DV-9): Medium, 40 fps at 40 Hz; drop to 30 fps and Low if a large base stutters. **No measured late-game large-base figure on a Deck was found, and nothing on frame rate with the chosen mods.**

## Controls

Default gamepad bindings from code (`GameInputSystem` defaults, current build). Accept and cancel can be swapped by an option.

| ID | Action | Button |
|---|---|---|
| DV-13 | Move / look | Left / right stick |
| | Left hand (interact) | A or LT |
| | Right hand (use tool) | RT |
| | Exit / back | B |
| | Jump | Y |
| | Reload | X |
| | Sprint | L3 |
| | Move up / move down | LB / RB as written in the code; check in game |
| | Photo | R3 |
| | Alt tool | D-pad up |
| | Deconstruct | D-pad down |
| | Previous / next quick slot | D-pad left / right |
| | PDA | View |
| | Menu | Menu (Start) |

- DV-14: The August 2025 patch moved to Unity's new input system, reworked input options and improved controller support and icons ([patch notes](https://unknownworlds.com/news/subnautica-2025-patch), 2025-08-12). Layout advice older than that may be wrong.
- DV-15: **R4.** The game's default bindings name no back button (code). A Steam Input layout can bind R4 (DV-6 did, to A), so `00-setup` must have the player check R4 is unbound in the active layout. Mods' own bindings are unchecked, Quick Slots Plus included.
- DV-16: **On-screen keyboard.** The game calls Steam's gamepad text input only when Steam reports Big Picture mode (code: `PlatformServicesSteam::GetSupportsVirtualKeyboard`; added March 2023). Expected to appear in Gaming Mode; otherwise, and for mod text boxes, use Steam + X. Untested for beacon names, signs and lockers.

## Mods under Proton (BepInEx and Nautilus)

| ID | Claim | Source, date |
|---|---|---|
| DV-17 | Tobey's BepInEx pack supports SteamOS. On the Deck, install from Desktop Mode, extract into the game folder, run once, and play in either mode afterwards | [readme](https://github.com/toebeann/BepInEx.Subnautica), read 2026-12-31 (undated) |
| DV-18 | Launch option: `WINEDLLOVERRIDES="winhttp=n,b" %command%`. Always launch through Steam, not the .exe | same readme |
| DV-19 | Alternative to the launch option: add a `winhttp` override in the game's winecfg through protontricks (from Discover on the Deck) | [BepInEx docs](https://docs.bepinex.dev/articles/advanced/proton_wine.html), undated |
| DV-20 | An independent Linux write-up used the same launch option with Proton-GE 9.10 on the 2022 game. Its QModManager steps do not apply to this build | [hyperlogos](https://hyperlogos.org/node/10732), undated, old |

- The readme links a wiki that was not read. **No Deck or Proton report was found for build 83031 with Nautilus, or for any of the chosen mods.**

## Saves

| ID | Claim | Source, date |
|---|---|---|
| DV-21 | Steam saves are inside the game folder, `SNAppData/SavedGames`, not in the Proton prefix (code: `PlatformServicesSteam::InitializeAsync`). On the Deck's internal drive: `~/.local/share/Steam/steamapps/common/Subnautica/SNAppData/SavedGames`; on a microSD card, under that library instead | Code; [Hoard](https://hoard.services/guides/subnautica-save-location), updated 2026-12-28 |
| DV-22 | Each save is its own `SlotNNNN` folder; uninstalling may leave them behind | [Steam thread](https://steamcommunity.com/app/264710/discussions/0/4939856028570805836), undated |
| DV-23 | Steam Cloud is supported (added December 2022) | [store data](https://store.steampowered.com/api/appdetails?appids=264710&filters=categories,linux_requirements,platforms,controller_support); [patch news](https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=264710&count=8&maxlength=0&feeds=steam_community_announcements), 2022-12-13 |
| DV-24 | The developer told players with mods on old branches to remove them to protect saves (legacy branches, not this build) | same news feed, 2025-10-03 |

- **Cloud with mods:** no source found. BepInEx, the plugins and `BepInEx/config` are game-folder files a user adds, so do not assume Cloud copies them; install mods on each machine and back up `SavedGames` before adding or updating one (inference). Cloud's exact file rules were not readable (SteamDB blocked).
- **How saving works:** manual Save in the pause menu. The game blocks it during the intro, rocket launch, cinematics and the Sunbeam sequence, when the player cannot save, or while already saving (code: `IngameMenu::GetAllowSaving`). Old Steam threads report no autosave and lost progress after crashes; not rechecked in code.

## Switching, focus and sleep

| ID | Claim | Source |
|---|---|---|
| DV-25 | "Run in Background" is an option, on by default. With it off, losing focus freezes game time and pauses all audio | Code: `MiscSettings`, `ApplicationFocus::UpdateState` |
| DV-26 | Opening the pause menu freezes game time | Code: `IngameMenu::OnSelect` |

- Desktop Mode does not pause the game for the guide. With Run in Background on, the world keeps running, so open the pause menu first or turn the option off.
- **Sleep/resume and being frozen by the switcher: no Subnautica report found.** Advice until tested: save and open the pause menu before sleep; if audio or input is dead on return, restart the game.

## Streaming fallback

Steam Remote Play or Sunshine plus Moonlight from the Windows PC, where the mods are installed on the PC. The store lists "Remote Play on TV". **No report of streaming this game, modded or not, was found**, and Steam Input glyphs and the keyboard while streaming are unchecked.

## Blocked pages (not worked around)

- https://www.pcgamingwiki.com/wiki/Subnautica (403)
- https://www.nexusmods.com/subnautica/mods/1108 (403)
- https://steamdb.info/app/264710/ufs/ (403)

## Gaps

Late-game large-base and modded frame rate on a Deck; sleep and freeze behaviour; Cloud with mods; keyboard in practice; default Steam Input template's paddle bindings; mod keybinds; the BepInEx wiki.
