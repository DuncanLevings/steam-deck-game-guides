# Device compatibility: Secret Agent Clank on the Steam Deck

Runtime (intake): **standalone PPSSPP**, owner's disc image PSP USA `UCUS-98697`, DISC_VERSION 1.01. Written 2026-12-24. The setup is the Size Matters one (`../../ratchet-and-clank-size-matters/research/device-compat.md`, cited below as **SM**); only what differs was researched. Everything is `verified: false` until the owner runs it on the Deck. **No Linux or Steam Deck report of this game was found** (PPSSPP report site page 1 of 3, web search 2026-12-24).

"(summary)" marks a claim seen only in a search-result summary. "Disc text" means the decoded English text bank (`source-notes/data/tables/text_en.txt`, number = string ID).

## Carried over from Size Matters unchanged

Standalone install (not the libretro core), no BIOS, Vulkan, Skip buffer effects off, calibrated stick with **Circular stick input**, right stick left/right bound to L/R, L4 → Escape, R4 never bound, save-state/rewind/speed lockdown and its menu paths, "never touch the pause screen's Save/Load State buttons", and reset = the game's quit to title or PPSSPP's **Reset** (the PSP has no soft-reset combo). Sources are in SM.

## PPSSPP facts for this disc

| Topic | Finding | Source |
|---|---|---|
| Automatic fix | `compat.ini` lists `UCUS98697` only under `DeswizzleDepth` (comment: particle effects, #21079). No setting needed. Unlike Size Matters, there is **no** `ForceLowerResolutionForEffectsOff` entry | [compat.ini](https://github.com/hrydgard/ppsspp/blob/master/assets/compat.ini) |
| Particle glitch | Particles drew chopped up where they overlapped characters; closed 2026-01-05 with the fix above. Needs a PPSSPP build newer than that | [#21079](https://github.com/hrydgard/ppsspp/issues/21079) |
| Bloom | Overbright or pixelated above 1x; issue still open. Software renderer reported fixed 2026-11-25 | [#19370](https://github.com/hrydgard/ppsspp/issues/19370) |
| Bloom fix pending | An effects-detection change that names this game's bloom is **open, not merged**, milestone 2.1. Latest release is 2.0.2 (2026-12-22) | [#23201](https://github.com/hrydgard/ppsspp/pull/23201), [releases](https://github.com/hrydgard/ppsspp/releases) |
| Crashes and hangs | First-level crash on Windows (1.11.3): closed 2022, not reproduced by others in the comments read. A hang after making a save state: fixed 2016 (states are banned anyway) | [#14431](https://github.com/hrydgard/ppsspp/issues/14431), [#8459](https://github.com/hrydgard/ppsspp/issues/8459) |
| Speed | A 2020 slowdown report was a low-end phone. A 2015 report has 85-95% speed in the Rionosis gondola section on a GT 620 | [#13113](https://github.com/hrydgard/ppsspp/issues/13113), [forum tid=3396](https://forums.ppsspp.org/showthread.php?tid=3396) |
| Old rendering faults | 2013-2015 reports of invisible character, flicker and black screens, mostly tied to non-buffered rendering or old versions | [forum tid=3396](https://forums.ppsspp.org/showthread.php?tid=3396) |
| Compatibility reports | `UCUS98697_1.01`, first 50: mostly Android, mixed. Desktop: several Perfect (1.10.3, 1.13.2), one Doesn't Boot (Intel UHD, 1.11.3). No Linux or Deck entry | [report.ppsspp.org](https://report.ppsspp.org/game/UCUS98697_1.01) |

**Plan:** as SM, **1x PSP render resolution**, and re-check 19370 / 23201 when the owner installs: a 2.1 build may allow a higher resolution.

## Controls and camera

| Topic | Finding | Source |
|---|---|---|
| Camera | The shoulder buttons rotate the camera left and right only (summary), so the right stick → L/R mapping still makes sense | [GameSpot review](https://gamespot.com/reviews/secret-agent-clank-review/1900-6192860/) (summary; page returned 403), [review listing](https://everygamegoing.com/larticle/secret-agent-clank-psp/72043) (summary) |
| Strafing | D-pad moves Clank without changing his facing (disc text 3035). The game has a **Strafe Controls** / **Analog Strafe** option that can swap strafing onto the stick (disc text 450, 2137, 2003). Keep the default until the on-device check shows what it does to L/R | disc text; review advice (summary) |
| In-game options | **CAMERA & CONTROLS**: Camera Left/Right (Normal / Inverted), Camera Type (includes Passive), Camera Behavior, first-person axes, Control Layout | disc text 321-333, 381-389 |
| Stealth takedowns | Start behind an idle enemy, then "press the buttons that flash on screen" | disc text 518 |
| Rhythm sections | The game has rhythm sections with a Rhythm Bonus and a "Perfect Tango" skill point. A player note says to time off the moving cursor on the right of the screen, not the music | disc text 575, 4052; [RetroAchievements 2758](https://retroachievements.org/game/2758) (summary; page returned 403) |
| Other modes | Gadgebot puzzles (switch bot, group command wheel, stack, bite), snowboarding with a time limit, Qwark and Ratchet arena sections | disc text 3046-3052, 4624; [Wikipedia](https://en.wikipedia.org/wiki/Secret_Agent_Clank) |

## Input latency

No report of latency problems specific to this game was found. The rhythm sections and button prompts are the parts at risk. PPSSPP's graphics documentation names two settings ([ppsspp.org/docs/settings/graphics](https://www.ppsspp.org/docs/settings/graphics/)):

- **Buffer graphics commands:** a smaller value lowers latency, at some cost in performance.
- **Low latency display** (Vulkan): latency close to VSync off without tearing; turn off if frame pacing suffers.

Exact menu names on the Deck's version are unconfirmed.

## Saves

| Topic | Finding | Source |
|---|---|---|
| Format | PSP save data through the system utility: disc text has Memory Stick save and autosave messages, and the boot file names its own ID. Files land in PPSSPP's `PSP/SAVEDATA` (SM) | disc text 733-835; `SYSDIR/BOOT.BIN` |
| Autosave | Saves "automatically at certain points"; after a save error it is off until a manual save from the options menu | disc text 741-748, 823 |
| Size Matters bonus | The game scans the Memory Stick for a **Size Matters save** and unlocks extra skins (needed for 100% skins). The boot file holds `UCUS98633`, so it expects the USA save. It works when both games share one PPSSPP memory stick | disc text 829-838; `SYSDIR/BOOT.BIN` |
| Memory Stick toggle | PPSSPP's "Memory Stick inserted" option has no effect on this game. No impact on normal play | [#11452](https://github.com/hrydgard/ppsspp/issues/11452) |
| Hardcore | Saves nothing; excluded | disc text 489; intake |

## Not reached

RetroAchievements, GameSpot and GameFAQs pages returned 403 and were not retried. No PSP manual was found.

## Proposed 00-setup plan

- Use the same PPSSPP install as Size Matters (Discover / Flathub), updated to the latest stable release; add the disc image and a Steam shortcut.
- Graphics: Vulkan, 1x PSP rendering resolution, Skip buffer effects off.
- Controls: calibrate the stick, enable Circular stick input; bind right stick left → L and right → R, keeping the bumpers; L4 → Escape; leave R4 to the guide.
- Lockdown: Rewind Snapshot Interval off, Auto load savestate off, savestate slot backups off, clear every save-state, rewind, fast-forward and speed binding.
- (Owner excluded the Size Matters skins at the gate, 2026-12-24: no SM-save step.)
- In game: check CAMERA & CONTROLS direction; keep default strafe controls.
- Saves: manual save before one-chance sections; separate files for Story and Challenge Mode. Exit by saving, then PPSSPP's Exit.

## Open (confirm on device)

- Full speed at 1x with Vulkan, including the Rionosis gondola; bloom and particle appearance.
- Rhythm and takedown prompt timing; whether the latency settings are needed.
- Right-stick L/R direction, and what Analog Strafe / Strafe Controls changes.
- (Skin scan check dropped: the owner excluded the Size Matters skins.)
- Number of save files; when autosave fires; whether starting Challenge Mode overwrites the file.
- Exact setting names in the installed PPSSPP version; Steam shortcut launch options; R4 switching; sleep and wake.
