# Device compatibility: Fates Special Edition on Steam Deck

Azahar itself was researched for Ocarina of Time 3D: [shared findings](../../zelda-ocarina-of-time-3d/research/device-compat.md). They apply here unless noted. Nothing is tested on the owner's Deck yet.

| ID | Finding | Source |
|---|---|---|
| DC-01 | The owner's `.3ds` and DLC `.cia` are unencrypted and can be used as they are | DAT-01, DAT-03 |
| DC-02 | Players finished the game start to finish on Azahar with the OpenGL renderer; rated Great in one report, Okay in others | S020, S021 |
| DC-03 | **Leave "Disable Right Eye Rendering" off.** It breaks many effects and is linked to problem reports. One player on Android found the opposite: it cured a black screen at Chapter 1 | S020, S024 |
| DC-04 | **Leave async shader compilation off.** It causes heavy flicker and missing sprites | S025 |
| DC-05 | Sound can break up when changing class, and **the Private Quarters can lock up** after a few visits in one session. Save before every visit | S020, S021 |
| DC-06 | **Mod risk.** On Azahar 2127.1.1 (Windows) the game stalled at startup whenever the mod folder existed, even empty. Reported 2026-12-18, still open. The same author reports that 2126.1 loads such mods. Not confirmed on Linux or without that user's texture pack | S022, S023 |
| DC-07 | Some players get a crash in the first fights that turning battle animations off avoids. Reported on Android | S026 |
| DC-08 | The English DLC loads in the English Special Edition; a reported failure was the Japanese version with the wrong region setting | S027 |
| DC-09 | The mod goes in `load/mods/0004000000179800/romfs` in Azahar's user folder | S022 |
| DC-10 | Soft reset: L + R + Start or Select. To be proved in setup | series habit, inferred |

## Setup plan for `00-setup`

1. Original game: current stable Azahar, OpenGL, both options above off.
2. Mod: a separate, pinned Azahar 2126.1 with its own user folder. Test the title screen before starting a file.
3. Speed and stability test: the opening battles, the choice in Chapter 6, one Private Quarters visit, a save, a soft reset and a reload.

## Haiku, a PC version of this one game

| ID | Finding | Source |
|---|---|---|
| DC-20 | Haiku turns the owner's own unencrypted US Special Edition file into a Windows program. It needs the same `.3ds` and `.cia` the owner already has, and contains no game files. Version 1.4.4, 2026-12-05 | S030 |
| DC-21 | One screen by design: the lower screen slides in only when it's needed. This suits the Deck better than any two-screen layout | S030 |
| DC-22 | Mods made of game files go in its `mods` folder and switch on and off in a menu. It should take Abyssal Bloodline (inferred; no test found) | S030 |
| DC-23 | DLC is supported. One open report has wrong DLC maps loading; the author could not repeat it | S030, S031 |
| DC-24 | The four hero battles open without an amiibo | S030 |
| DC-25 | **It runs on a Deck through Proton, but 3D battles are slow.** Players in November report about 10 to 15 frames a second in battle scenes. A fork's own measurements give 81 to 99 percent of full speed. The map itself is smooth. Turning battle scenes off avoids most of it (inferred) | S031, S032 |
| DC-26 | A Linux fork made for the Deck reports 25 to 30 frames a second in battle. It has no download: it must be built from source | S032 |
| DC-27 | Setup on the Deck needed version 1.4.2 or later, and takes 10 to 30 minutes on a PC. It can be done on a Windows PC and copied over (inferred) | S030, S031 |
| DC-28 | It has save states, turn rewind and cheats. All are off by default. **The guide must keep them off** | S030 |
| DC-29 | It is about five weeks old. Several faults were fixed since, among them one that blocked Revelation Chapter 7 on the Japanese version | S031 |

No source was found that finishes a whole campaign on Haiku.
