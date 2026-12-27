# Device compatibility: Dark Souls II: Scholar of the First Sin (app 335300), Steam Deck

Researched 2026-12-26. Nothing is tested on the owner's Deck, so each setup step stays `verify` until it is. PC install: build 9527516 (DATA).

## Recommendation

- Install from Steam on the Deck, unmodded, default Proton. It is Deck Verified. Keep 60 Hz, game settings as shipped.
- Fix only what appears: cutscene not playing (GE-Proton), black screen (set resolution).
- Lighting Engine off by default; expect roughly 30-35 fps with it on an LCD Deck (one report).

## 1. Ratings

| Source | Result |
|---|---|
| Valve https://store.steampowered.com/saleaction/ajaxgetdeckappcompatibilityreport?nAppID=335300 | **Verified**: default controller config works, matching glyphs, legible text, performs well by default. Not supported: cross-platform cloud saves, external controller as primary player |
| ProtonDB https://www.protondb.com/app/335300 | **Platinum**, 294 reports (17 filtered to Deck, mostly 2-5 years old) |
| Store categories | Full controller support; Steam Cloud **not** listed |

## 2. Running unmodded

**Proton**
- Deck reports: "works perfectly out of the box" (2 months old, Proton 10.0-3).
- Intro/prerendered video can fail (WMV codecs). Fix reported with GE-Proton (Deck, July 2023, https://steamcommunity.com/app/335300/discussions/0/3810657379779622040/). Desktop Linux reports of freezing in the intro with Proton 10 or 11, fixed by GE-Proton. Others see nothing wrong. Keep "shader pre-caching" on.
- One older Deck report: main menu black with sound, GE did not help.
- A Nov 2026 Proton Experimental fix is for Steam Frame, not the Deck.

**First launch black screen (sound only)**
- Reports: set resolution to 1280x800 in Desktop Mode, then return (ProtonDB Deck); or switch Fullscreen to Window (https://steamcommunity.com/app/335300/discussions/0/4294817121633845284/, 9-10 Mar 2024); on OLED one suggestion is 60 Hz. None is confirmed twice.

**Resolution and 16:10**
- Game is 16:9. On 1280x800, fullscreen shows a centred 16:9 picture with bars top and bottom (PCGamingWiki; FPS Unlock page; Deck report "no 16:10"). Picking 1280x800 does not remove them. Deck report: runs at 720p, 60 fps, max settings.
- Bars removal needs a mod (mods.md: FPS Unlock `FixAspect`, Any Aspect Ratio) or an exe tool (Flawless Widescreen, Windows).

**Frame rate, refresh, performance**
- Cap is 60 fps. On OLED at 90 Hz fullscreen stays at 60 (FPS Unlock page): set the Deck to 60 Hz.
- Several Deck reports: steady 60 at max settings. Battery: about 4 h default at 60 fps (LCD); 2.5-3.5 h with 7-8 W TDP and a 40 fps cap (old reports).
- **Do not lower the cap below 60 until tested.** The game steps its world a fixed 1/60 per frame (FPS Unlock author), so 40/45 fps could run in slow motion (INFERRED). Deck reports used 40/45 caps without mentioning it. Unresolved.
- Low/off shadows make fire effects drop the game to 30 fps (PCGamingWiki): keep shadows Low or higher.

**Weapon durability at 60 fps**
- Original bug: wear tied to frame rate, doubled at 60 fps. FromSoftware patched hits on corpses and friendly characters in 2015 (https://kotaku.com/long-ignored-dark-souls-2-glitch-is-finally-getting-fix-1698512244 and the Aug 2015 coverage).
- Conflict: DS2Fix (May 2015) and the FrameUnlimiter author say SotFS can still apply wear twice on some hits even unmodded; FPS Unlock treats stock 60 fps as the baseline. Unresolved. The guide should teach repair at bonfires and a backup weapon rather than a fix.

**Controls**
- Deadzone: large axial deadzone snaps sticks toward 8 directions (PCGamingWiki, Center Deadzone Mod). Steam Input workaround (PCGamingWiki, per stick): deadzone shape Cross, inner 10, anti-deadzone 13-16. Older desktop instructions; untested on Deck. Some Deck players use community layouts ("The Dankest Controller").
- Mouse: default bindings cause input lag (single vs double click) and camera acceleration issues; not relevant with Deck sticks. Do not bind trackpad as mouse for the camera without testing (INFERRED).
- Docked: an external keyboard can be detected as a controller (ProtonDB, desktop Linux).
- Valve: external controller as primary player unsupported.
- Back buttons are free for Roll/Sprint or F1 (Lighting Engine); R4 is reserved for the guide switcher.

**Text:** Valve says legible; several Deck reports from 2021-2024 tick "difficult to read text".

**Audio:** crackling in intro/Majula reported on some desktop Linux; minor.

## 3. Online and offline

- Servers: FromSoftware took DS2 and DS3 online services down 30 Oct 2026 (security) and restored them 11 Nov 2026 (https://beebom.com/dark-souls-2-and-3-online-servers-finally-back-after-shutdown/, secondary reporting, no official text read).
- Unmodded game is fully playable offline. To force it, set the Steam client offline or turn Wi-Fi off before launch (ProtonDB). The title screen tries to connect and may show a prompt.
- Any mod: offline only (mods.md).

## 4. Save and Steam Cloud

- Windows: `%APPDATA%\DarkSoulsII\<user-id>\DS2SOFS0000.sl2`; settings `%APPDATA%\DarkSoulsII\GraphicsConfig_SOFS.xml` (DATA, PCGamingWiki).
- Deck (INFERRED from the Proton prefix): `/home/deck/.local/share/Steam/steamapps/compatdata/335300/pfx/drive_c/users/steamuser/AppData/Roaming/DarkSoulsII/<user-id>/`. microSD installs keep `compatdata` in that library.
- **No Steam Cloud** (store categories; several Deck reports; no `userdata/*/335300` cloud record on the owner's PC, DATA). PC progress does not reach the Deck. Back up the save folder by copy; the guide starts a new game anyway. Do not copy the PC save: it has been used with Seeker of Fire.
- Uninstalling the game or deleting the prefix loses the only copy.

## 5. Suspend, switching apps, quitting

- **No DS2-specific report** of suspend/resume on Deck. General Deck reports: controller input lost after wake in some games. Advice: quit to title (saves) before sleeping.
- Online, the connection drops on suspend (INFERRED); irrelevant offline.
- Switching to the guide: Gaming Mode freeze via R4 is **untested** with this game. Desktop Mode focus loss behaviour unknown; PCGamingWiki says muting in background is not built in. The game has no pause (INFERRED, series): switch only at a safe spot.
- Quit through the menu (Quit Game). Mod Engine with network block can crash on quit (Clean Launch page).

## 6. Clean, unmodded Deck install

- **Steam's download is enough.** A fresh Deck install holds only Valve's depot (depot 335301, DATA from appmanifest); no mod files. Do not copy the PC folder, use "Local Network Game Transfer" from the modded PC, or move its microSD library (INFERRED: transfer can carry the added files).
- The owner's PC `Game` folder is modded (DATA, read only). Mod additions: `dinput8.dll`, `modengine.ini`, `SeekerOfFire_2\`, `dxgi.dll`, `ds2le_atmosphere_presets\`, `ds2le_user_settings.ini`, `tex_override\`, `tex_dump\`, `userconfig.properties`, `DS2LE.log`, `DirectXHook.log`, extra `shader\addon_*` folders. **LE also replaced game files** in `shader\` (`FeShader_SM5`, `Filter_SM5`, `FlverShader_SM5_1`, `SfxShader_SM5`, dated with `dxgi.dll`), so deleting the added files does not make that copy vanilla.
- If a Deck install ever gets files copied over: delete the list above, then Properties > Installed Files > Verify integrity; or uninstall, delete the leftover folder, reinstall.
- Check: `Game` has no `dinput8.dll` and no `dxgi.dll`; launch options empty.

## 7. Mods through Proton

Launch options (Properties > General). Add only what is installed; one list, semicolon separated. Put mod files in `.../common/Dark Souls II Scholar of the First Sin/Game/` from Desktop Mode.

| Setup | Launch options |
|---|---|
| Unmodded | empty |
| Mod Engine (overhaul) | `WINEDLLOVERRIDES="dinput8=n,b" %command%` (SoF2 sticky; Clean Launch page; a Deck user also needed a Protontricks `dinput8` override in 2022, https://steamcommunity.com/app/335300/discussions/0/5053621389092954113/) |
| Lighting Engine | `WINEDLLOVERRIDES="dxgi=n,b" %command%` (ProtonDB desktop reports use `dxgi,d3d11,nvngx_dlss`; others need nothing) |
| Overhaul + LE | `WINEDLLOVERRIDES="dinput8,dxgi=n,b" %command%` (INFERRED combination) |
| FPS Unlock added | add `xinput1_3` to the list (mod page) |

Lighting Engine on Deck:
1. Copy raster 0.9.50.1 into `Game` (back up `shader` first).
2. Use the shipped Deck ini (flip model off, FSR on, UI 80% or 100%), renamed `ds2le_user_settings.ini`.
3. Game video High, anti-aliasing off; no supersampling; 1280x800.
4. Map a back button other than R4 to F1.
5. If black screen: try renaming `dxgi.dll` to `d3d11.dll` (desktop reports; override name changes to `d3d11`), or stop forcing a compatibility tool (mod FAQ), or disable the Steam overlay.
6. Off again: remove `dxgi.dll` and LE folders, clear launch options, Verify integrity to restore shaders.

Performance: raster on LCD about 30-35 fps in Majula (ResetEra, Aug 2024, older build). **No OLED report, no current-version Deck report.**

The Deck Verified rating covers the unmodded game only.

## 8. Planned `00-setup` steps

1. Install from Steam on the Deck; no launch options; no copying from the PC.
2. Set refresh to 60 Hz, start; if video or screen fails, apply section 2 fixes.
3. Check controller and glyphs; apply deadzone layout only if diagonals feel snapped.
4. Keep shadows Low or higher; frame limit at 60.
5. Start offline if wanted; new game; back up the save folder after the first session.
6. Quit via menu before sleep.
7. App switching per the guide-authoring wording; R4 freeze untested.
8. Lighting Engine (`when` toggle): section 7.

## Open (no report found or unverified)

Suspend/resume; R4 freeze and Desktop focus loss; OLED behaviour (unmodded and LE); current LE performance on Deck; whether caps below 60 slow the game; durability double wear at stock 60; deadzone layout on Deck; Deck save path; whether modded and vanilla characters in one save cause trouble.

Not reachable: PCGamingWiki with WebFetch (read in the built-in browser; its yes/no table icons did not come through as text).
