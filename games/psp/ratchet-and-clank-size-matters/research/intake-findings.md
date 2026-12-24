# Size Matters intake findings (researched 2026-12-23)

Owner image: `sm.iso`, 961,282,048 bytes, SHA-256 `2ccf1168c532759dce531845505bd341776453531404f3d231f3b42b3cfec7ab`.
From the local image (private reader `source-notes/tools/iso9660.py`, `sfo.py`): `UMD_DATA.BIN` `UCUS-98633`; `PSP_GAME/PARAM.SFO` DISC_ID `UCUS98633`, **DISC_VERSION 1.01**, PSP_SYSTEM_VER 2.82, title "Ratchet & Clank: Size Matters". The SFO has **no APP_VER key**. The disc carries a firmware 2.82 updater (`SYSDIR/UPDATE`), which PPSSPP ignores.
RetroAchievements hash computed locally (rcheevos `rc_hash_psp`: MD5 of PARAM.SFO then SYSDIR/EBOOT.BIN): `47b8d6b11e3a0eb1a011038ecac61bcf`.
Nothing here has been run.

"(summary)" means the fact comes from a search summary and the page was not read directly: treat it as unconfirmed.

## 1. Edition and RetroAchievements

| Fact | Source |
|---|---|
| USA PSP release 2007-02-13 (High Impact Games). PS2 port 2008-03-11 (NTSC-U `SCUS-97615`). PS4/PS5 emulated release 2024-07-16. | https://ratchetandclank.fandom.com/wiki/Ratchet_%26_Clank:_Size_Matters |
| PPSSPP's report site lists the owner's build as `UCUS98633_1.01` (USA 1.01). Other builds: EU 1.00 `UCES00420`, JP `UCJS10052`, KR, and a USA public beta `UCUS98695`. | https://report.ppsspp.org/game/UCUS98633_1.01 |
| RA PSP game id **3162** (summary). | https://retroachievements.org/game/3162 (403, Cloudflare) |
| **The PSP set may currently have no published achievements**: a summary says the game page shows none and a player comment says they were demoted to unofficial until a developer fixes them; another comment says a maintainer is working to restore it (summary, undated). | same; https://retroachievements.org/game/2758 |
| A separate RA set exists for the PS2 port, game 19108: 105 achievements, 715 points (summary). It does not apply to the PSP disc. | https://retroachievements.org/game/19108 |
| Hash support for the owner's file is **not confirmed**: the hashes page is blocked and a web search for the hash finds nothing. | https://retroachievements.org/game/3162/hashes |

Paste files P01 (game page) and P02 (hashes page) settle both. The owner ticks achievements by hand and does not rely on RA.

## 2. Runtime on the Steam Deck

### PPSSPP (PSP original, proposed)

| Fact | Source |
|---|---|
| PPSSPP's `compat.ini` carries two automatic fixes for `UCUS98633`: `DeswizzleDepth` (smoke effects, #15859) and `ForceLowerResolutionForEffectsOff` ("Ratchet & Clank looks terrible" with it). Applied automatically. | https://github.com/hrydgard/ppsspp/blob/master/assets/compat.ini |
| Bloom renders pixelated and too bright above native resolution (open issue covering this game, Secret Agent Clank and Jak: Lost Frontier). Software rendering was fixed 2026-11-25; the hardware-renderer bloom remains open. | https://github.com/hrydgard/ppsspp/issues/19370 |
| Movement drops to walking speed on diagonals after a half-tilt (EU build, Linux). Fix in standalone PPSSPP: calibrate the stick and enable **Circular stick input** (Settings → Controls). Still open for the libretro core. | https://github.com/hrydgard/ppsspp/issues/15491 |
| Loud buzzing on first load of a new area (EU build, 1.14.4): closed 2024-05-22. | https://github.com/hrydgard/ppsspp/issues/17125 |
| "Skip buffer effects" breaks the game (Android, 2016): closed, but leave that setting off. | https://github.com/hrydgard/ppsspp/issues/8976 |
| Ad hoc crash/freeze (1.10.1): closed. Multiplayer is out of scope anyway. | https://github.com/hrydgard/ppsspp/issues/13104 |
| Compatibility reports for the owner's build are mostly low-end Android and mixed (Perfect to Doesn't Boot); one Windows report (1.19.2, Intel HD 4600) is Perfect. **No Linux or Steam Deck report.** | https://report.ppsspp.org/game/UCUS98633_1.01 |
| No Steam Deck performance report or video for the PSP version was found. The Deck Wizard clip in the placeholder links shows the **PS2 port**, not the PSP game. | web search 2026-12-23; https://www.youtube.com/watch?v=50bhPanuJVg&t=233s |
| Frame rate target of the PSP original: not established. Reviews call it smooth. | https://ratchetandclank.fandom.com/wiki/Ratchet_%26_Clank:_Size_Matters |

**Deck performance is unknown**, but a 2007 PSP game is light for PPSSPP on the Deck. Proposed: standalone PPSSPP (not the libretro core, because of #15491), Vulkan, a moderate render resolution, Circular stick input on. Choose the resolution after checking the bloom (#19370).

### OpenRAC and the decomp

| Fact | Source |
|---|---|
| OpenRAC has `rac5-sm-decomp`: a matching decompilation of the **PS2 port** (NTSC-U `SCUS_976.15` v1.00, PAL `SCES_550.19` tracked), 99.24% of code matched (5,099,792 of 5,139,008 bytes), maintained by one person. **No PSP target.** | https://github.com/OpenRAC/rac5-sm-decomp ; https://openrac.dev/llms-full.txt |
| OpenRAC README: Size Matters is "in progress". `games/rac5/README.md`: "The port does not build this game yet." No playable build on any system. | https://github.com/OpenRAC/OpenRAC/blob/develop/README.md ; https://github.com/OpenRAC/OpenRAC/blob/develop/games/rac5/README.md |
| No OpenRAC mod targets rac5 (catalogue entries are rac1 and rac2 only). | https://openrac.dev/mods.json |

**Conclusion: OpenRAC is not an option.** The decomp is useful for game logic (same game, same engine family), but its tables come from a PS2 disc the owner does not have.

### PS2 port (`SCUS-97615`) as an alternative

| Fact | Source |
|---|---|
| Same content as the PSP game, per a Sony statement (summary). | https://siliconera.com/?p=10180 (403) |
| Multiplayer reduced to 2-player offline, no online; smaller maps, no Deathmatch. | https://ratchetandclank.fandom.com/wiki/Ratchet_%26_Clank:_Size_Matters |
| Reviews: Metacritic PSP 85 vs PS2 62. The PS2 port was criticised for its camera on the right stick and for visuals that upscale badly ("jagged and blocky"). | same |
| PCSX2 GameIndex `SCUS-97615`: no compat rating; four bloom fixes (`recommendedBlendingLevel: 4`, `autoFlush: 2`, `halfPixelOffset: 5`, `nativeScaling: 2`). No patch file in pcsx2_patches (no widescreen or 60 FPS patch). | https://github.com/PCSX2/pcsx2/blob/master/bin/resources/GameIndex.yaml ; https://github.com/PCSX2/pcsx2_patches |
| The "Size Matters Update" fan patch (already in `game.json`) targets the PS2 port only: repo README, one release `update4` (2026-05-18, `Update.1.03.zip`). Its rebalance (damage, fire rate, movement) changes intended gameplay. | https://github.com/usernamecipher/size-matters-update ; https://www.reddit.com/r/RatchetAndClank/comments/1tgok1n/ (not read) |

**Why the PSP original is the better choice:** it is the owner's disc and the version the game was designed for; the PS2 port is the weaker-reviewed conversion with the camera complaints and cut multiplayer; PCSX2 needs bloom fixes and has no enhancement patches either; the only PS2-specific advantage (the decomp, the rebalance mod) does not outweigh playing a disc the owner has not supplied.

### Controls and camera

| Fact | Source |
|---|---|
| The game's camera is turned with **L and R** (the Vita plugin keeps "the original L/R camera buttons"). | https://github.com/Rafitalocotron/RatchetSizeMatters-RemasteredControls |
| PPSSPP Control Mapping can bind any PSP button to a host stick direction, so the Deck's right stick left/right can drive L/R. That gives a digital (fixed-speed, horizontal only) camera, not analog. | https://forums.ppsspp.org/showthread.php?tid=26199 (summary) |
| A true analog right-stick camera plugin exists, "Remastered Controls" (MIT, updated 2026-09-19), but only for **PS Vita via Adrenaline/Epinephrine**, USA `UCUS-98633` only; it works through a Vita-side plugin plus a PSP-memory shim. Not usable in PPSSPP. First-person camera unsupported. | https://github.com/Rafitalocotron/RatchetSizeMatters-RemasteredControls ; https://www.gamebrew.org/wiki/Ratchet_%26_Clank:_Size_Matters_-_Remastered_Controls |
| No CWCheat for right-stick camera, 60 FPS or widescreen for this game was found. | web search 2026-12-23 |

Whether L/R rotate the camera in all modes or also strafe is to be checked in the walkthroughs and on device.

## 3. Mods and patches

| Mod | What it changes | Kind | Source |
|---|---|---|---|
| HD texture pack (PPSSPP texture replacement), in `game.json` | Replacement textures. Scope, author, game id and PPSSPP version **unknown**: Reddit is blocked and no other page for it was found. (A speedrun.com "HD texture pack" found by search is for a different game id, UCUS98641.) | Cosmetic | https://www.reddit.com/r/RatchetAndClank/comments/1j1c997/ (blocked; P07) |
| Size Matters Update, in `game.json` | Damage, fire rate and movement rebalance | Intended-game change, **PS2 port only**: does not apply to the PSP target | https://github.com/usernamecipher/size-matters-update |
| Remastered Controls | Analog right-stick camera | Control change, **Vita only** | see §2 |
| Widescreen / 60 FPS | None found for PSP. (The PSP screen is already 16:9, 480×272.) | | web search 2026-12-23 |
| Translations | None needed: the owner's disc is the English USA release. | | |

## 4. Difficulty and New Game Plus

| Fact | Source |
|---|---|
| **No difficulty setting.** The wiki's Difficulty page lists only a Hardcore Mode for Size Matters. | https://ratchetandclank.fandom.com/wiki/Difficulty |
| **Hardcore Mode**: unlocked at 24 skill points; starts a new save with manual saving disabled. Sources conflict on death: the Difficulty page says you respawn at the start of the planet; the game page says permanent death restarts the game. | https://ratchetandclank.fandom.com/wiki/Difficulty ; https://ratchetandclank.fandom.com/wiki/Ratchet_%26_Clank:_Size_Matters |
| **Challenge Mode** is offered after the credits (or warp back to before Otto Destruct). "A harder version of the game, with tougher enemies"; enemies have more health and deal more damage. Weapons, armour and bolts carry over. | https://en.wikipedia.org/wiki/Ratchet_%26_Clank:_Size_Matters ; https://ratchetandclank.fandom.com/wiki/Challenge_mode |
| Challenge Mode: bolt multiplier up to ×12 (36 kills without being hit); Titan (V5) versions of V4 weapons from a Gadgetron vendor, upgradable to V8; nanotech cap 50 → 75; RYNO for 9,999,000 bolts; more Slim Cognito mods; Giant Clank sections get more enemies and higher skill point scores. | https://ratchetandclank.fandom.com/wiki/Challenge_mode |
| **Hyperborean** armour appears in the first Challenge Mode; **Chameleon** armour only in a **second** Challenge Mode (third playthrough). | same |
| Some skill points have higher thresholds in Challenge Mode (e.g. a Giant Clank score) (summary). | https://www.gamerevolution.com/?p=38143 |

**Max difficulty, proposed:** there is no menu, so "max" is Challenge Mode, and the 100% needs two Challenge Mode playthroughs anyway (Chameleon armour). Hardcore Mode is excluded: the owner never plays optional Hardcore modes, and it also conflicts with save discipline.

## 5. 100% scope

| Item | Finding | Source |
|---|---|---|
| Titanium bolts | 20. Buy skins; all 20 also award the Dan Johnson skin (multiplayer). | https://ratchetandclank.fandom.com/wiki/Special_bolts ; Wikipedia |
| Skill points | 25. Unlock cheats; 24 unlock Hardcore Mode. | Wikipedia |
| Armour | 7 sets × 4 pieces (helmet, torso, hands, feet in the level code), mixable into 13 combinations. Found in levels and races, not bought. Two sets are Challenge Mode only (Hyperborean CM1, Chameleon CM2). | Fandom game page; Challenge mode page; `LEVEL_01.PRX` strings |
| Weapons | 13 in single player; V4 normally, Titan V5–V8 in Challenge Mode (RYNO excepted). Slim Cognito mods for most weapons. | Fandom game page |
| Gadgets | 6 (Heli-Pack, Hypershot, Gravity Boots owned; Grind Boots, PDA; Sprout-O-Matic and Polarizer from the story) plus the Shrink Ray. | same |
| Nanotech | 50, then 75 in Challenge Mode. | same |
| Clank sections | Clank Challenges (vehicle combat, a ball sport, Gadge-Bot command), two Giant Clank space sections, Inside Clank. | same |
| Skyboard races | Two occasions; rewards include bolts, gadgets and armour pieces. | same; Wikipedia |
| Skins | Bought with titanium bolts. Count and which are multiplayer-only: **open** (Fandom has no skins page). | |
| RetroAchievements | PSP set 3162 may be unpublished (§1). PS2 set 19108 does not apply. | |
| PlayStation trophies | Exist only for the PS4/PS5 release; not part of the PSP game. | https://www.exophase.com/game/ratchet-clank-size-matters-psn/trophies/ (403) |
| Online / ad hoc multiplayer | **Skip.** Up to 4 players online on PSP; servers shut down. Whether any single-player unlock needs multiplayer: none seen. | Fandom game page |
| Hardcore Mode | **Skip** (owner rule). | |

## 6. Game data

| Fact | Source |
|---|---|
| Plain ISO9660, 1,361 files. `PSP_GAME/SYSDIR/EBOOT.BIN` (404,128 bytes) is **encrypted** (`~PSP` header). `SYSDIR/BOOT.BIN` (403,789 bytes) is a **plain MIPS ELF**, almost certainly the unencrypted copy of the executable. | local image |
| `USRDIR/BIN`: `FRONTEND.PRX` and 20 level modules (`LEVEL_01`–`10`, `15`–`24`), all **plain ELF** (unencrypted) with class names readable (`ArmorPickup`, `TitaniumBolt`, `Skyboard 1 - lev 22`). | local image |
| `USRDIR/CODE/HUD/DATA`: `LOCALDAT.BIN` (`LOC_DATA` header) holds readable English text (Titanium Bolt, armour sets, skill points, Skyboard challenge); `SKILLPOINTS.PAK`, `CHEATS.PAK`, `MISSIONS.PAK`, `CLANKCHALLENGE.PAK`, `MODVENDOR.PAK` use a `PAKK` container. | local image |
| Also: `ETC/GLOBALWAD/DATA/{GLOBAL,SINGLEPLAYER,MULTIPLAYER}.WAD`, `ART` (models `.GDE`, textures `.GIM`), `CLIPS` (61 `.PMF` videos), `STREAMING` (1,095 `.AT3` audio, five language folders), `MODULES` (`RCPM.PRX`, network modules). | local image |
| The PS2 decomp (`rac5-sm-decomp`) documents the PS2 port's boot ELF symbols and level `.REL` format; the PSP build is a different compile, so it guides structure, not offsets. | https://github.com/OpenRAC/rac5-sm-decomp |

**Readable: yes.** No decryption needed for the level code, the unencrypted `BOOT.BIN` or the text bank. Stage 2 can decode skill point, cheat, mission, vendor and armour data from the owner's disc. Nothing was downloaded.

## 7. Walkthrough sources

| Source | Notes | Source URL |
|---|---|---|
| snkupo, Guide and Walkthrough (GameFAQs 47316) | Full walkthrough (summary) | https://gamefaqs.gamespot.com/psp/932613-ratchet-and-clank-size-matters/faqs/47316 |
| mdawgig, Guide and Walkthrough (53153) | Second walkthrough (summary) | https://gamefaqs.gamespot.com/psp/932613-ratchet-and-clank-size-matters/faqs/53153 |
| rata1, Guide and Walkthrough (60539) | Has a skill point section (summary). Fallback for source 2 | https://gamefaqs.gamespot.com/psp/932613-ratchet-and-clank-size-matters/faqs/60539 |
| Ratchet12345, Titanium Bolt / Skill Point / Armour guide v2.18 (49523, id unconfirmed) | 100% collectibles (summary) | https://gamefaqs.gamespot.com/psp/932613-ratchet-and-clank-size-matters/faqs/49523 |
| cadman13, Skill Point FAQ (2008) | (summary) | https://gamefaqs.gamespot.com/psp/932613-ratchet-and-clank-size-matters/faqs |
| bestatgames, Weapon FAQ (52122) | Weapons (summary) | https://gamefaqs.gamespot.com/psp/932613-ratchet-and-clank-size-matters/faqs/52122 |
| Neoseeker skill point FAQ | (summary; Neoseeker blocks agents) | https://www.neoseeker.com/ratchet-and-clank-size-matters/faqs/160259-ratchet-and-clank-sm-skill-point.html |
| StrategyWiki walkthrough (planet pages from Pokitaru) | Cloudflare-blocked in the built-in browser | https://strategywiki.org/wiki/Ratchet_%26_Clank:_Size_Matters |
| Ratchet & Clank Wiki (Fandom) | Readable in the built-in browser. Lead pages: "Size Matters titanium bolt locations", Challenge mode, Difficulty | https://ratchetandclank.fandom.com/wiki/Ratchet_%26_Clank:_Size_Matters |
| PSNProfiles trophy guide (PS4/PS5 release) | 403; same game, emulated; useful as a 100% roadmap cross-check | https://psnprofiles.com/guide/20028-ratchet-clank-size-matters-trophy-guide |

Paste files P03–P06 cover the four GameFAQs guides (`relay/requests.md`).

## Blocked and not worked around

RetroAchievements (403 and Cloudflare in the built-in browser), GameFAQs (403, Cloudflare), StrategyWiki (Cloudflare), Exophase, PSNProfiles, Siliconera (403), Reddit (fetch refused). Fandom reads in the built-in browser.

## Intake implications

- Runtime: **standalone PPSSPP**, PSP original USA v1.01. `game.json` already says so. Drop the PS2 "alternate edition" wording, or keep it only as a note.
- Remove or keep-as-note the "Size Matters Update" mod: it cannot apply to the PSP target.
- Ask the owner: whether he has tested the game on the Deck; whether to use the HD texture pack (needs paste P07); whether to bind the right stick to L/R for the camera; confirm max = story then two Challenge Mode runs, Hardcore excluded; whether a dead RA set changes anything (it shouldn't, given manual ticking); cover image.
