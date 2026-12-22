# Up Your Arsenal intake findings (researched 2026-12-22)

Owner disc: NTSC-U `SCUS_973.53`, VER 1.00, image SHA-256 `d2bb15c7...8c42444`.
Nothing here has been run on the Deck.

Source short names:
- `OR` = https://github.com/OpenRAC/OpenRAC (branch `develop`, head `be8429f9`); primary home https://git.openrac.dev/OpenRAC/OpenRAC
- `REL` = https://github.com/OpenRAC/OpenRAC/releases/tag/launcher-v1.2.0

## 1. OpenRAC support

| Fact | Source |
|---|---|
| `rac3-decomp` exists (GPL-3.0, GitHub mirror of git.openrac.dev). One tree builds PAL v1.00 (primary) and NTSC-U v1.00. | https://github.com/OpenRAC/rac3-decomp |
| openrac.dev reports 100% code matched (PAL figure; data match is not stated). | https://openrac.dev/llms-full.txt |
| A port exists for both discs: `port/game/rac3-pal`, `rac3-ntsc`, shared `rac3`. | https://github.com/OpenRAC/OpenRAC/tree/develop/port/game |
| The project README still lists Up Your Arsenal as **in progress**, not "playable now". | https://github.com/OpenRAC/OpenRAC/blob/develop/README.md |
| **Stable launcher 1.2.0 (the latest stable) does not offer it**: its release notes head the section "in-progress, not available yet" and describe a development build only. | REL |
| The launcher README on `develop` calls it **playable in early access**, PAL and NTSC-U, built into the Windows, Linux, macOS and Android builds. The player runs "Build the game from your disc" (several minutes, a few GB of memory), again after each update that changes the kit. | https://github.com/OpenRAC/OpenRAC/blob/develop/launcher/README.md |
| Play carries a warning: early port, some 2D effects and HUD pieces missing or wrong, **mods do not load**, keep a copy of the memory card folder. | https://github.com/OpenRAC/OpenRAC/blob/develop/launcher/actions.json (`rac3/ntsc` → `play`) |
| PAL port: "early port, playable in parts". New game or save loads a level, with HUD, pause menu, saving, sound, movies. **No source says the story can be finished start to finish.** | https://github.com/OpenRAC/OpenRAC/blob/develop/port/game/rac3-pal/README.md |
| NTSC-U port "runs as far as PAL does"; its "What is left" still lists pause and in-level menus, HUD and other levels on NTSC-U as not walked by the automated check. | https://github.com/OpenRAC/OpenRAC/blob/develop/port/game/rac3-ntsc/README.md |
| Listed gaps: some screen effects, unchecked HUDs on the arena and multiplayer maps, a reported blue rectangle at Holostar, no menu music in the front end, no mod hooks. | rac3-pal README, "What is missing" |
| A PAL playtest (merged 2026-12-21) fixed Start-button soft locks and crashes on Marcadia and Tyhrranosis, among many others; it says the playtest is still going. | https://git.openrac.dev/OpenRAC/OpenRAC/pulls/1417 (text read from the commit message on the GitHub mirror) |
| Disc versions: only NTSC-U v1.00 (`SCUS_973.53`) and PAL v1.00 (`SCES_524.56`). Greatest Hits pressings are not supported. | https://github.com/OpenRAC/OpenRAC/blob/develop/baserom/README.md |
| **The owner's disc matches**: listed NTSC-U image SHA-256 is `d2bb15c7c5b2205db868713fc0362c2b10e87751ca5bcc4e96c1e244a8c42444`, size 4,379,377,664. The boot ELF SHA-1 read from the owner's ISO (`601012bb...`) also matches. | https://github.com/OpenRAC/OpenRAC/blob/develop/games/rac3/game.json |
| Linux: `ship` includes linux; dev releases carry an x86-64 AppImage. | game.json; https://git.openrac.dev/OpenRAC/OpenRAC/releases (newest seen `launcher-dev-1.2.1-dev.1037600`, 2026-12-22, marked prerelease) |

Uncertain: whether the stable 1.2.0 app shows Up Your Arsenal at all with developer tools on; whether the story is completable; Deck performance (no report found). Early-port state changes daily, so re-check before writing `00-setup`.

## 2. OpenRAC mods for rac3

- **None.** The catalogue's 66 entries declare only `rac1` (44) and `rac2` (33). https://openrac.dev/mods.json
- So no NG++-style, difficulty, Steam Deck Pack or QoL mod, and Play says mods do not load into this port (actions.json above). The Difficulty mod and NG++ are not rac3 mods.
- Built into the port rather than mods: keyboard and mouse, a Video page for wider pictures, widescreen and multiplayer fixes. https://github.com/OpenRAC/OpenRAC/blob/develop/port/game/rac3/differences.json
- Model Swap Framework imports UYA skins **into Going Commando**; it is not a UYA mod. https://openrac.dev/mods/rac2-model-swap-framework

## 3. PCSX2 (fallback, and the only route with a finished game)

| Fact | Source |
|---|---|
| GameIndex `SCUS-97353`: compat 5; `EETimingHack`; GS fixes `recommendedBlendingLevel: 3`, `disablePartialInvalidation: 1` (Aquatos not drawing), `halfPixelOffset: 4`, `nativeScaling: 1`, `autoFlush: 2`, `recommendedAccurateAlphaTest: 1`; memory card filters include the RAC1 and Going Commando serials. These apply automatically. | https://github.com/PCSX2/pcsx2/blob/master/bin/resources/GameIndex.yaml |
| The owner's ELF has PCSX2 CRC **45FE0CC4** (computed from the ISO). The matching patch file has a 16:9 widescreen patch only. | https://github.com/PCSX2/pcsx2_patches/blob/main/patches/SCUS-97353_45FE0CC4.pnach |
| The other revision (`49536F3F`) also has a "60 FPS split-screen" patch needing 180% EE overclock. Not for the owner's disc, and not needed for single player. | https://github.com/PCSX2/pcsx2_patches/blob/main/patches/SCUS-97353_49536F3F.pnach |
| Wiki (search summary only, the page returned 403): slowdown with many small enemies; EE cycle rate 130% helps; game is CPU-heavy. | https://wiki.pcsx2.net/Ratchet_%26_Clank:_Up_Your_Arsenal |
| Forum thread on freezes at Daxx and Blackwater City (title and snippet only, fix not read). | https://forums.pcsx2.net/Thread-RATCHET-AND-CLANK-UP-YOUR-ARSENAL-FREEZING-SOLUTION |

No Steam Deck report for this game was found. Performance on the Deck is unknown.

## 4. Difficulty

- No difficulty menu found. The disc's uncompressed English text has no "difficulty" or "hardcore" string, and the port's menu checks mention no difficulty picker (rac3-ntsc README). This is absence of evidence: confirm at New Game. A fan-wiki search summary mentions a "Hardcore" option, which I could not read (402) and believe may be another game in the series. https://ratchetandclank.fandom.com/wiki/Difficulty
- Challenge Mode: the game's own text says it is a new game against tougher enemies, keeping experience, weapons, armour and bolts (owner's disc; no URL, local file `source-notes/data/disc/rc3.iso`).
- It adds Mega weapon purchases and a damage-free bolt multiplier (same disc text). Cap x20: https://psnprofiles.com/trophy/1522-ratchet-clank-3-up-your-arsenal/15-they-never-stop-comin (search summary)
- Weapons reach V8 (V5 own name, then Mega, Giga, Omega); RY3NO has five levels. https://github.com/OpenRAC/OpenRAC/blob/develop/launcher/docs/RAC3_SAVE_FORMAT.md
- Nanotech cap 100, then 200 in Challenge Mode. https://www.playstationtrophies.org/game/ratchet-and-clank-up-your-arsenal-hd-vita/guide/ (search summary; page 403)
- Exact enemy HP and damage multipliers: **unverified** (wiki summary suggested 2.5x). Settle from the game's data.
- No setting above Challenge Mode found.

## 5. 100% scope

| Item | Count | Source |
|---|---|---|
| Titanium Bolts | 40 (5 from vid-comics, some in the Aquatos sewers) | RAC3_SAVE_FORMAT.md (above) |
| Skill Points | 30 | same |
| Weapons | 20 plus OmniWrench (also V1 to V8) | same |
| Armour and skins, weapon mods, gadgets | present in the save format; counts not settled | same |
| Sewer Crystals | 101, need Gravity Boots, turned in to the Plumber | https://strategywiki.org/wiki/Ratchet_&_Clank:_Up_Your_Arsenal/Aquatos (search summary) |
| Qwark vid-comics | 5, with tokens, a health upgrade, a Titanium Bolt and Skill Point each (claim from guide summary) | https://gamefaqs.gamespot.com/ps2/919902-ratchet-and-clank-up-your-arsenal/faqs/34154 (page 403) |
| Annihilation Nation arena, Galactic Ranger missions, VR training | counts **unverified** | derive from game data |
| Online multiplayer | **skip**. Sony-era servers closed (PS2 June 2012). Split-screen/online on OpenRAC is out of scope. | https://en.wikipedia.org/wiki/Ratchet_%26_Clank:_Up_Your_Arsenal |

The OpenRAC launcher's save editor can change bolts, ammo, Titanium Bolts and Skill Points (https://github.com/OpenRAC/OpenRAC/blob/develop/launcher/core/src/save_edit_rac3.rs): lock it out in `00-setup`.

## RetroAchievements

retroachievements.org returned 403 to direct fetch; the following comes from search summaries of its pages, not worked around. The owner does not rely on RA anyway.

| Fact | Source |
|---|---|
| Game id **3073** (PlayStation 2) | https://retroachievements.org/game/3073 |
| Base set **200 achievements, 1,521 points**; bonus subset 42 achievements, 1,520 points | https://retroachievements.org/game/3073?set=8510 |
| Two supported hashes; one is `dc82796c650b59ed625e889d8d0807a9`. **The owner's ELF hashes to exactly that** (MD5 of `SCUS_973.53` plus ELF, computed locally), so v1.00 is supported. | https://retroachievements.org/game/3073/hashes |

## Sites that blocked direct fetch

fandom (402), PCSX2 wiki, RetroAchievements, GameFAQs, PlayStationTrophies, PSNProfiles (403). Do a relay request if their detail is needed.

## Intake implication

PCSX2 is the safe runtime today; OpenRAC rac3 is early access on the development channel only. Owner decision needed.
