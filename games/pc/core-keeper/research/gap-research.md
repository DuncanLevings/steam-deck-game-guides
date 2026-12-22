# Gap research — Core Keeper

Read 2026-12-21. Public pages only; no mod or other file was downloaded. Nothing was tested on the Deck.

**Confidence:** High = official or author's own statement. Medium = two or more community sources agree, or one detailed recent one. Low = one report, an old report, or my inference.

## 1. Cake's prehistoric mod pack

| Claim | Confidence | Source |
|---|---|---|
| Author is `meme_king_cake`. Live 2026-11-06; current file `cakesprehistoricpack-0530-wind-klfu.zip`, 9.76 MB, added 2026-12-03; one older version | High | P01 |
| Tagged 1.3.0 and 1.3.1, Client and Server, access type **Asset** (no Script or Elevated Access tag shown) | High | P01 |
| Contents: 3 bosses, 4 enemies, 5 melee, 2 ranged, 2 magic and 1 summon weapon, 3 armour sets, a crown, a potion, a pet, a flying mount, some accessories, 2 plants with recipes | High | P01 |
| New items are spread over early and mid game; the author says there is a boss for each stage | High | P01 |
| Boss 1: a slime carrying a forgotten prince's crown, hunted among slimes. No location or summon stated | High for the theme; summon unknown | P01 |
| Boss 2: Alviols, a sealed winged ram of lightning, in its own arena (built by Misprinted_Zedruu) toward the edge of familiar ground | High for name and arena; position is vague | P01 |
| Boss 3: an ancient fire being that wakes below the magma in the Molten Quarry; the author warns against arriving unprepared | High | P01 |
| A page screenshot shows two crowned blue slimes, each with its own health bar, on reddish-brown cave floor. The name text ends in what looks like "Prince" but is not legible. It may be a split phase or two spawns | Low | P01 |
| Other screenshots, unlabelled: a winged fiery figure over lava, a dark horned beast with orange markings, a blue-berry plant, a green armoured figure with a shield, a blue flame | Low (no captions) | P01 |
| No release notes on the current file. The author has two mods; the other is Little Trike | High | P01, P02 |
| Comments need a login, so none were seen. 6 up, 0 down, 167 subscribers | High | P01 |
| No public source repository, wiki, video or thread found in web searches | Medium | searches |

**New world:** not stated. Inference (Low): a custom arena is a world scene, and scenes are normally placed only in ground not yet generated, so install before creating the guide world.

**Still unknown:** boss health, drops, summon items, exact positions, recipes, gear stats, changelog. Only the mod's own files or play can settle these.

## 2. Steam Deck with mods

### Which build installs by default

- Steam's app data sets the Deck `recommended_runtime` to **native**, so an unforced install should be the Linux build (High for the setting, read through a third-party mirror of Steam's app info, P03). This settles the conflict in `device-compat.md`.
- Deck Verified (category 3) is confirmed (P04). The test stamp in the app data is March 2023, before mods changed much (P03).
- Launch options include "Core Keeper (no mods)" on both builds and "(OpenGL)" on Linux (High, P03).

### Do mods load

| Claim | Confidence | Source |
|---|---|---|
| Patch 1.0.0.14 (2024-10-18) said mod downloads now work under the Steam Linux Runtime, including on the Deck | High, but later reports contradict it | P05 |
| 2026 reports: the native build's mod menu still fails to fetch from mod.io (Deck thread, 2026-09-05; Linux/Deck thread, 2026-03-19) | Medium | P06, P07 |
| Forcing Proton makes mod.io work (2025-12-08). One 2026-09-05 player says Proton ran the game very badly on their Deck | Medium / Low | P07, P06 |
| On the same Deck thread, one player runs all their PC mods (2026-09-10); it does not say which build. Another says some mods fail | Low | P06 |
| Native-build fix for mod.io: a mono config is missing; copying two files the game ships fixes it (see below). Comments report success on Deck, Debian, Ubuntu and CachyOS, and one failure | Medium | P08 |
| The fix mod is tagged 1.2.0.3 and Script (Elevated Access); it may fail to compile from the Workshop | Medium / Low | P08 |
| A player-maintained repository installs mods on Deck by copying them into `CoreKeeper_Data/StreamingAssets/Mods`, config under `~/.config/unity3d/Pugstorm/Core Keeper/Steam/<id>/mods` | Low (undated) | P09 |
| Whether **Steam Workshop** script mods load on the native build | **Unknown.** No direct report either way | |

The manual fix from the mod page (P08). Both files go under `.../Core Keeper/CoreKeeper_Data/MonoBleedingEdge/etc/`; sources are in the game's `StreamingAssets/Patcher`:

- `Patcher/Linux/Core Keeper Patcher_Data/MonoBleedingEdge/etc/config` to `etc/config`.
- `Patcher/Windows/MonoBleedingEdge/etc/mono/4.5/machine.config` to `etc/mono/4.5/machine.config` (create the folder first). Some commenters used the Linux copy of this file instead.

This answers the "exact commands unknown" line in `device-compat.md`. The library path may be `~/.local/share/Steam/` rather than `~/.steam/steam/`.

### Permission prompts

- Mods with "Script (Elevated Access)" can reach user files and the internet. A caution pop-up appears **when subscribing** to one (High, introduced 2023-11-29, P05). No patch note since changes the prompt.
- 1.2.0.5 (2026-03-06) fixed elevated mods not loading; 1.3.1.3 (2026-12-16) blocks mods from downloading files or opening programs (High, P05).

### Known loading failures and fixes

| Failure | Fix or effect | Source |
|---|---|---|
| 1.2.0.5: the game detects some mod startup failures and restarts **without mods** if it can | Check the loaded-mod count before loading the guide world | P05 |
| Missing-mod and unreadable-mod-data warnings (1.3.1.2) | Back out; loading removes objects or loses data | P05 |
| Modded object IDs mixing up when load order changed | Fixed 1.3.0.5 | P05 |
| Workshop mods loading despite "no mods" | Fixed 1.3.0.5 | P05 |
| mod.io "unable to fetch" | Proton, or the config copy above; one player: turn off VPN (2024); another: subscribe on the website first (2025) | P07, P08 |
| Deck will not start, "Failed to load player settings" (2026-10-06), with and without mods, several compatibility tools | No reply | P10 |

Other 2026 Deck bugs: crash after 1 to 2 hours as memory reached about 5 GB, with and without mods; tool area size resetting on tool switch; map shaking with a controller (2026-09-29, one report, Low, P11). Native-build crash when adding content to an existing world through the Content tab (2025-04-11, P12).

### Sleep, overlay, browser switching, pausing

- 1.3.1.2 fixed the hotbar not scrolling and the torch staying equipped after closing the Steam overlay with its close button (High, P05).
- Since 1.0.0.6 audio keeps playing when the window loses focus, except in non-borderless fullscreen (High, P05). This says nothing about whether the simulation stops.
- Solo pause: replies in a February 2024 thread say Esc pauses single player; the poster says it kept running after Esc and alt-tab (Low, P13). Whether the inventory or a lost focus pauses is **unknown**.
- **Sleep/resume:** no report found. **Unknown.**

### Right-stick click and back buttons

- The controller tables read list left-stick click as the quick torch and list **nothing for right-stick click** and no back buttons (Medium, P14).
- Deck players' layouts from about three years ago map "quick torch (R3)" onto R4 (Low, P15). This conflicts with the line above on which stick holds the torch.
- No source shows a game or official-layout default for **R4**. **Unknown**; read the in-game controls screen and the Steam layout on the Deck.

## 3. Metropolis card and the Veil Crux

### Oracle Card "Metropolis"

**Found:** bought from a **vending machine in Forlorn Metropolis** (Sunken Sea) for **3,988 Ancient Coins**. High: four independent sources agree (P16, P17, P18, P19).

- One Japanese article adds that the machine can be mined and carried home with enough mining power (Low, P18).
- Salvaging an Oracle Deck can also return it (P16), which does not help for the first deck.
- A 2024 post says the machines are where the Caveling Scholars are (Low, P20).
- Side finding: the **Wisdom** card comes from the City Sewers scene, and several players report worlds where they found none (2022 to 2025, P20). Check this in the guide world early.

### Legendary Scepter Temple (Chamber of the Veil Crux)

| Claim | Confidence | Source |
|---|---|---|
| A scene in the Desert of Beginnings, about 600 tiles from the Core; about 1,000 in Classic per one source | Medium | P21 |
| Added in 1.3 (2026-09-21). Worlds made earlier need it enabled: world list, "..." on the world, Content tab. Without it the echo map scans and finds nothing | Medium | P22, P23 |
| No boss or story gate to enter is stated by any source read | Medium (absence) | P19, P21, P22 |
| Veil Echo-Map drops from Nimruza; optional, the scene can be found by exploring | Medium | P19, P22, P24 |
| The centre opens with all five scepters on their pedestals; placed scepters cannot be taken back | Medium | P19, P21, P22 |
| Scepters: Pandoric (Rift Statue, 30 Pandorium Bars and 15 Cytoplasm), Runestone (Malugaz; also caveling shaman, city crates, iron chests), Blightbloom (Azeos; also Wilderness chests), Abyssal (sea fishing), Hollowcore (Solarite, golden ancient or cultist chests) | Medium; minor differences between sources | P19, P22, P24 |
| 1.3.0.5 (2026-10-07) fixed overlapping rooms that could stop a pedestal appearing | High | P05 |

So the Crux can be claimed once the last scepter is obtainable. Inference (Low): the Pandorium or Hollowcore requirement sets the earliest point, so it is late game. The temple can be visited before then.

One source (P21) lists Hollowcore under the Shimmering Frontier and another (P24) also names Nimruza for it; check the drop tables in the game data.

## Sources

All read 2026-12-21. "Date" is the page's own date.

| ID | URL | Date | Supports |
|---|---|---|---|
| P01 | https://mod.io/g/corekeeper/m/cakes-prehistoric-mod-pack | live 2026-11-06, file 2026-12-03 | Pack description, tags, screenshots, release notes |
| P02 | https://mod.io/g/corekeeper/u/princeofbrokenglass | 2026-12-03 | Author's other mod |
| P03 | https://api.steamcmd.net/v1/info/1621690 (third-party mirror of Steam app info) | build 27381780 | Deck recommended runtime, launch options |
| P04 | https://store.steampowered.com/saleaction/ajaxgetdeckappcompatibilityreport?nAppID=1621690 | current | Deck Verified |
| P05 | https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=1621690 (developer's Steam announcements) | 2023-11-29 to 2026-12-16 | Patch notes |
| P06 | https://steamcommunity.com/app/1621690/discussions/0/587311122576638836/ | 2026-09-05 to 09-10 | Deck mods, native against Proton |
| P07 | https://steamcommunity.com/app/1621690/discussions/0/4764333047768164827/ (and search result for thread 805720136943142428, 2026-03-19) | 2024-08-29 to 2026-06-15 | mod.io failure and workarounds |
| P08 | https://mod.io/g/corekeeper/m/linux-modio-fix (description and comments) | 2026-02-26 on | Native fix |
| P09 | https://github.com/wren/core-keeper | undated | Manual mod folders |
| P10 | https://steamcommunity.com/app/1621690/discussions/0/588439869536098996/ | 2026-10-06 | Deck start failure |
| P11 | https://steamcommunity.com/app/1621690/discussions/0/588438959484666155/ | 2026-09-29 | Deck bugs |
| P12 | https://steamcommunity.com/app/1621690/discussions/0/830459135855199679/ | 2025-04-11 | Content tab crash, native |
| P13 | https://steamcommunity.com/app/1621690/discussions/0/4210371957568162920/ | 2024-02-10 to 02-12 | Solo pause |
| P14 | https://core-keeper.run-digital.com/en/guide/controls/ | undated | Controller defaults |
| P15 | https://www.protondb.com/app/1621690?device=steamDeck | 1 to 5 years old | Deck layouts, older reports |
| P16 | https://core-keeper.run-digital.com/en/items/oracle-card-city/ | 1.3.1.0 data | Metropolis card |
| P17 | https://www.higuma-game.online/corekeeper-oracle-card/ | updated 2026-06-03 | Metropolis card |
| P18 | https://koukai.net/core-keeper-oracle-cards/ | 2026-10-31 | Metropolis card |
| P19 | https://steamcommunity.com/sharedfiles/filedetails/?id=2886870213 | updated 2026-09-21 | Cards, Veil Crux |
| P20 | https://steamcommunity.com/app/1621690/discussions/search/?q=metropolis+card | 2022 to 2025 | Vending machine, City Sewers |
| P21 | https://core-keeper.run-digital.com/en/guide/echo-maps/ | undated | Temple, pedestals |
| P22 | https://steamcommunity.com/sharedfiles/filedetails/?id=3806336204 | 2026-09-22, comments to 10-03 | Veil Crux route, Content tab |
| P23 | https://steamcommunity.com/app/1621690/discussions/search/?q=veil+crux | 2026-09 to 10 | Echo map finds nothing without the content |
| P24 | https://cozychecklist.com/core-keeper/veil-crux/ | updated 2026-10-20 | Scepters, echo map |

## Blocked or unread

| Page | Result |
|---|---|
| gameskinny.com Oracle Card article | 403; not retried |
| steamdb.info patch notes | 403; not retried (the developer's announcements were read from Steam instead) |
| steamcommunity.com guide 3806336204 | 429 once; read on the one retry |
| steamcommunity.com guide 2804823261 (Deck controller guide) | 429; not retried |
| wikiwiki.jp/core_keeper search | bot check; stopped. Its front page and valuables page loaded and say nothing on either item |
| mod.io comments on Cake's pack | need a login |

Fandom, atma.gg, Exophase, TrueAchievements, GameFAQs, Reddit and PCGamingWiki were not fetched.
