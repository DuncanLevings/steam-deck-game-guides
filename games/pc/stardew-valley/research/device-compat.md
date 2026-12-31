# Device compatibility: Steam Deck, Stardew Valley 1.6.15

Read 2026-12-30. Nothing here has been tested on the Deck. "Code" means the 1.6.15 IL in `source-notes/data/il/`.

## Short answer

- **Use the native Linux build**, with or without SMAPI. Don't force Proton.
- The clock stops by itself when the game loses focus, in single-player, if one option stays on (it's on by default).
- The game saves **only after sleeping**. Closing it at any other time loses the day.
- Leave **R4** unbound in Steam Input.

## Rating and runtime

| ID | Fact | Evidence |
|---|---|---|
| DEV-1 | Deck **Verified**. Controls, button icons, text size and performance all passed. The test was on build 8043676 (1.5.6), February 2022, so it doesn't cover 1.6 | data: Valve Deck report |
| DEV-2 | ProtonDB: platinum, 401 reports, strong confidence, score 0.96 | data: ProtonDB summary JSON |
| DEV-3 | Valve's app record recommends the **native** runtime, and the public branch has a Linux depot (413153) | data: Steam app record |
| DEV-4 | The game has its own check for running on a Deck | code `SteamHelper::IsRunningOnSteamDeck` |
| DEV-5 | Fall back to Proton Experimental only if the native build freezes. Older Steam threads describe this fix | 1 source, search summary only |

**Native or Proton with SMAPI:** native. Its installer needs no Steam launch option, and the save sync rule covers it (DEV-20). Under Proton you install the Windows SMAPI and must set a launch option, or achievements and the overlay don't work (MOD-2 in `mods.md`).

## Installing SMAPI on the Deck

**Native (recommended)**

1. In the game's Steam properties, check that no Proton version is forced. Run the game once, then close it.
2. In Desktop Mode, download the SMAPI installer from smapi.io and extract it.
3. Right-click `install on Linux.sh` and choose **Run in Konsole**. Follow the prompts.
4. Put mods in the `Mods` folder inside the game folder. Press **Play** in Steam as usual.

| ID | Fact | Evidence |
|---|---|---|
| DEV-6 | The steps above | 1 source: stardewmodding.wiki.gg (edited 2025-09-13); the installer's readme agrees on the no-launch-option part |
| DEV-7 | In Gaming Mode, SMAPI's terminal window can cover the game | 1 source: GamingOnLinux (updated 2023-04-17) |
| DEV-8 | The current launcher script reads `SMAPI_NO_TERMINAL`, `SMAPI_USE_CURRENT_SHELL` and `SMAPI_PREFER_TERMINAL_NAME`. So `SMAPI_NO_TERMINAL=true %command%` should hide the window. **Not tested** | code: SMAPI `unix-launcher.sh` |
| DEV-9 | The SMAPI install must match the runtime. After switching between native and Proton, install it again | 2 sources: svVe guide; Steam thread, January 2025 |
| DEV-10 | SMAPI 4.5.0's Linux installer was broken; 4.5.1 fixed it. Use 4.5.2 or later | 1 source: SMAPI release notes |
| DEV-11 | One Deck player's installer did nothing on 1.6.14 with SMAPI 4.1.x. The thread has no fix | 1 source: forum 34315 |
| DEV-12 | Linux file names are case-sensitive, which can trip mods made on Windows. SMAPI turns on case-insensitive paths by default on Linux to cover this | code: SMAPI `SMAPI.config.json` |

**Proton:** install the Windows SMAPI into the game folder and set the launch option to `"<game folder>\StardewModdingAPI.exe" %command%`.

**Mod managers on Linux:** Stardrop (runs on Linux) and Amethyst (the svVe collection author's pick for the Deck). See `mods.md`.

## Saves

| ID | Fact | Evidence |
|---|---|---|
| DEV-20 | Steam Cloud covers `StardewValley/Saves`. Its Windows path (`AppData/Roaming`) maps to `.config` on Linux, so Windows and native Linux share saves. Quota: 1 GB, 1,000 files | data: Steam app record |
| DEV-21 | Native save folder: `~/.config/StardewValley/Saves/` | data + code `Program::GetSavesFolder` |
| DEV-22 | Proton save folder: `~/.local/share/Steam/steamapps/compatdata/413150/pfx/drive_c/users/steamuser/AppData/Roaming/StardewValley/Saves/` | Inferred from DEV-20 and Proton's usual layout |
| DEV-23 | A native save and a Proton save on the same Deck are separate files. Cloud should carry one to the other, but don't rely on it: copy the save folder before switching | Inferred |
| DEV-24 | `startup_preferences` and `default_options` sit outside `Saves`, so they don't sync | data + code |
| DEV-25 | UI scale and zoom are stored in the save, so a PC's settings arrive with it. One player's Deck interface was too large after a sync; setting 80% on the PC and syncing again fixed it | code; 1 source: forum 41975, May 2025 |
| DEV-26 | Some players say Cloud doesn't work with modded Proton. A likely cause is starting SMAPI as a non-Steam game | 1 source, search summary only |

### When the game saves

| ID | Fact | Evidence |
|---|---|---|
| DEV-30 | The save runs at the end of the day, after the level-up and shipping screens. There's no other save in normal play | code `Game1::showEndOfNightStuff`, `SaveGameMenu`, `ShippingMenu` |
| DEV-31 | It writes a temporary file, keeps the last save as `_old`, then swaps them. Loading tries the save, then `_old`, then the temporary file | code `SaveGame::TryReadSaveFileWithFallback` |
| DEV-32 | Closing at any other time loses everything since that morning, and nothing older | follows from DEV-30 |

**Safe quit:** go to bed, wait until you're standing in the farmhouse the next morning, then quit from the menu. Give Steam a moment to finish syncing before you power off or move to another device.

## Focus loss, R4 and sleep

| ID | Fact | Evidence |
|---|---|---|
| DEV-40 | **Pause When Game Window Is Inactive** is on by default | code `Options::setToDefaults` |
| DEV-41 | With it on, single-player stops completely when the window isn't in front: clock, monsters and fishing | code `Game1::_update` |
| DEV-42 | The Steam overlay counts as "not in front", so it pauses the game too | code `get_IsActiveNoOverlay` |
| DEV-43 | Overnight processing and saving run before that check, so they carry on in the background | code |
| DEV-44 | Multiplayer doesn't pause this way | code |
| DEV-45 | A frozen game doesn't lose hours when it resumes. The clock counts game time, and the engine limits catch-up to about half a second | code `UpdateGameClock`, `GameRunner::Initialize`; the half-second limit is the MonoGame 3.8.1 default |
| DEV-46 | The clock also stops in most menus and in events and festivals. **It runs during the fishing minigame** | code `Game1::shouldTimePass` |
| DEV-47 | No current report was found on sleep and wake, good or bad | searched, nothing found |

### Draft facts for `00-setup-app-switching`

Follow the four-part order in `guide-authoring.md`. The game-specific parts:

- **Best time to press R4:** standing still, or with the menu open (**B** or **Start**).
- **Avoid:** a fish on the line, the middle of a fight, and the "Saving" screen after sleeping.
- **Desktop Mode:** this game pauses itself when it loses focus. In the game's options, keep **Pause When Game Window Is Inactive** on.
- **Never use Exit Game to switch.** It loses the whole day.
- **Before the Deck sleeps:** open the menu. For a long break, go to bed in the game first and wait for morning.
- **If it comes back frozen or silent:** press R4 twice, then try opening the menu. If that fails, close the game and replay from that morning.
- **`verify` only:** the R4 freeze with the native build, sleep and wake, and the Desktop Mode focus pause.

## Display

| ID | Fact | Evidence |
|---|---|---|
| DEV-50 | Zoom runs 75–200% and UI scale 75–150%, in 5% steps. They're separate settings | code `Options` |
| DEV-51 | UI scale starts equal to zoom | code |
| DEV-52 | Valve's 2022 test found no small-text problem at 1280×800 | data: Valve Deck report |
| DEV-53 | Web guides disagree: some suggest zoom of 85–100%, others 125–150% | search summaries only |

**Suggested start (Budget):** UI scale 100–110%, zoom 85–100%. Raise the UI scale if dialogue is hard to read. Lower it if menus get cut off.

## Performance and battery

| ID | Fact | Evidence |
|---|---|---|
| DEV-60 | One guide suggests a 40 Hz screen, a 40 FPS cap and a 7 W limit. It *expects* 6–7 hours on the LCD and 7–8 or more on the OLED, against 4–5 hours at 60 FPS uncapped. These aren't measurements | 1 source: switchbladegaming.com, 2026 |
| DEV-61 | No measured 1.6 frame rate was found | searched, nothing found |

The game updates at a fixed rate, so test the fishing minigame before keeping a 40 FPS cap.

## Controls

| Button | Action | Evidence |
|---|---|---|
| A | Talk, check, place, confirm | code `Game1::UpdateControlInput` |
| X | Use the held tool | code |
| B or Start | Open the menu; back | code |
| Y | Crafting page | code |
| Back (View) | Journal; also skips a skippable scene | code |
| LB / RB | Previous / next toolbar row | code |
| LT / RT | Previous / next toolbar slot | code `Game1::pressSwitchToolButton` |

LT and RT swap if **Invert Toolbar Scroll Direction** is on.

| ID | Fact | Evidence |
|---|---|---|
| DEV-70 | **Gamepad Mode** offers Auto-detect, Force On and Force Off. It's stored outside the save | code |
| DEV-71 | **Never choose Force Off.** It disables the controls, and one player needed a USB keyboard to undo it | 1 source: Steam thread, November 2023 to November 2024 |
| DEV-72 | **Use Controller-Style Menus** is on by default. Off gives a free cursor | code |
| DEV-73 | **Controller Placement Tile Indicator** is on by default. It marks the tile you'll act on | code |
| DEV-74 | **Slingshot Fire Mode** offers hold-and-release (default) or pull back | code |
| DEV-75 | **Item Stowing** is off by default | code |
| DEV-76 | Text boxes open Steam's on-screen keyboard | code `SteamUtils::ShowGamepadTextInput` |
| DEV-77 | Early 1.6 froze with some external wireless pads and Steam Input. Built-in Deck controls weren't affected | 1 source: forum 28623, March–May 2024 |

**R4:** whether the official Steam Input layout binds it is **unconfirmed**. The game itself has no paddle binding. In Steam's controller settings, check that R4 is empty, and check any community layout before using it. L4, L5 and R5 are free, which makes them good spots for mod hotkeys.

## Open

- What the default layout does with R4. It needs a look on the Deck.
- `SMAPI_NO_TERMINAL=true %command%` in Gaming Mode.
- The R4 freeze with the native build, and sleep and wake.
- The smallest comfortable text size on the Deck.
- Whether 1.7 changes any of this. It's unreleased and reportedly due in 2027 (1 source, search summary: gosugamers.net news 79474).

## Sources

All read 2026-12-30.

- Steam app record: `https://api.steamcmd.net/v1/info/413150`
- Valve Deck compatibility report for app 413150, and ProtonDB's summary JSON for the same app
- SMAPI source, readme and release notes: `https://github.com/Pathoschild/SMAPI` (Pathoschild; 4.5.2)
- `https://stardewmodding.wiki.gg` SMAPI install page (edited 2025-09-13)
- `https://jenna-juffuffles.gitbook.io/svve` (JennaJuffuffles; reviewed 2026-10-02; 1.6.15 and later)
- GamingOnLinux, SMAPI on the Deck (updated 2023-04-17)
- `https://forums.stardewvalley.net` threads 34315, 41975, 28623
- `https://steamcommunity.com/app/413150/discussions/` threads 3955910352555937064, 4290314847487599322
- switchbladegaming.com, Stardew Valley Steam Deck guide (Michael R., 2026)
- `docs/agents/guide-authoring.md`, `deck/README.md` for the R4 switcher

Refused or missing: stardewvalleywiki.com and nexusmods.com (blocked, not opened); smapi.io/install redirects to the blocked wiki; the thecpuguide.com page returns 404.

## Streaming from the PC (owner, 2026-12-30)

The modded game runs on Windows and is streamed to the Deck, so the native Linux advice above applies only to playing on the Deck itself. Not researched yet: streaming app settings, controller layout through the stream, text size, and whether bringing up the guide pauses the PC game (expected not to).
