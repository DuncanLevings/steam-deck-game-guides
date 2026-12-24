# Deadlocked intake findings (researched 2026-12-23)

Owner disc: NTSC-U `SCUS_974.65`, VER 1.00, VMODE NTSC (SYSTEM.CNF), image 4,356,898,816 bytes, SHA-256 `dda48512e9b7609f69a49146ab239c4ebda7f13cf3d06397f19f6f3ce155a42b`.
From the local image: boot ELF 1,692,216 bytes, SHA-1 `aa91b1c3b9b1a244320c47580b77342ef9856e95`, PCSX2 CRC `9BFBCD42`, RetroAchievements hash `cc1ef0856c25bbd31a5bad7d2c07aca3`.
Nothing here has been run.

"(summary)" means the fact comes from a search summary and the page was not read directly: treat it as unconfirmed.

## 1. OpenRAC

| Fact | Source |
|---|---|
| A decomp exists, `rac4-decomp`, maintained by one person. | https://git.openrac.dev/OpenRAC/rac4-decomp (mirror https://github.com/OpenRAC/rac4-decomp) |
| 46.57% of code matched (NTSC-U). | https://openrac.dev/llms-full.txt |
| That figure is a looser proof than for the other games: nothing is linked yet and many constants are masked. | https://github.com/OpenRAC/OpenRAC/blob/develop/games/rac4/README.md |
| A port exists only as an NTSC-U developer build: the main menu draws and answers the pad, gameplay is not reached. PAL port not built. | https://github.com/OpenRAC/OpenRAC/blob/develop/port/game/rac4-ntsc/README.md |
| Project README: Deadlocked is in progress and not playable. | https://github.com/OpenRAC/OpenRAC/blob/develop/README.md |
| The launcher can read levels for texture and model packs, not play them. | https://github.com/OpenRAC/OpenRAC/blob/develop/launcher/actions.json |
| Accepted discs: NTSC-U v1.00 `SCUS_974.65` and PAL v1.00 `SCES_532.85`. **The owner's image SHA-256, size and ELF SHA-1 match NTSC-U exactly.** | https://github.com/OpenRAC/OpenRAC/blob/develop/games/rac4/game.json |
| The launcher itself has Linux builds (stable 1.2.0 AppImage), but there is no playable Deadlocked build for any system. | https://github.com/OpenRAC/OpenRAC/releases/tag/launcher-v1.2.0 |

**Conclusion: OpenRAC is not an option. PCSX2 is the runtime.** Re-check if the guide is written much later.

## 2. Mods and patches

| Fact | Source |
|---|---|
| No OpenRAC mod targets rac4: the 67 catalogue entries declare only rac1 (44) and rac2 (34). "Dead Aim" is a Going Commando mod that imitates Deadlocked's controls. | https://openrac.dev/mods.json |
| Patch file for the owner's CRC `9BFBCD42` holds two patches: 16:9 widescreen, and "60 FPS split-screen" (split-screen modes only, needs 180% EE overclock). **No single-player 60 FPS patch in it.** The game also has a built-in widescreen option, which the widescreen patch forces on. | https://github.com/PCSX2/pcsx2_patches/blob/main/patches/SCUS-97465_9BFBCD42.pnach |
| The HD texture pack already listed in `game.json` was not checked. | https://www.reddit.com/r/RatchetAndClank/comments/1e6kvtr/ |

## 3. PCSX2 on the Deck

| Fact | Source |
|---|---|
| GameIndex `SCUS-97465`: compat 5; `EETimingHack` (SPR errors going in-game); `disablePartialInvalidation: 1` (geometry vanishing on pause or vendor), `halfPixelOffset: 4`, `nativeScaling: 1`, `autoFlush: 2`. Applied automatically. | https://github.com/PCSX2/pcsx2/blob/master/bin/resources/GameIndex.yaml |
| Weather effects cut off at the bottom of the screen (2023 regression): fixed. | https://github.com/PCSX2/pcsx2/issues/10198 |
| LOD/mipmap garbage textures: closed as a duplicate, described as a known software-renderer issue. Use a hardware renderer. | https://github.com/PCSX2/pcsx2/issues/11061 |

No Steam Deck performance report for this game was found. **Deck performance is unknown.**

## 4. Difficulty

| Fact | Source |
|---|---|
| First game in the series with a difficulty setting; challenge mode adds a harder level than the previous top one. | https://en.wikipedia.org/wiki/Ratchet:_Deadlocked |
| Five levels: Couch Potato, Contestant, Gladiator, Hero, Exterminator (summary). Not "Cadet". | https://ratchetandclank.fandom.com/wiki/Difficulty (402) |
| **Changeable mid-game**: load a save and the game asks which difficulty to use (summary). | https://gamefaqs.gamespot.com/boards/927167-ratchet-deadlocked/46338467 |
| Exterminator unlocks after finishing the story (summary). Sources differ on whether the clear must be on a particular level. | https://gamefaqs.gamespot.com/ps2/927167-ratchet-deadlocked/cheats |
| It changes damage dealt and taken, enemy health, orb healing, challenge time limits and goals, and Glamour Stars paid (summary). Exact multipliers unverified. | https://ratchetandclank.fandom.com/wiki/Difficulty |
| 3 skill points need Exterminator: Catacrom 4 "Tough as Nails", Orxon "Don't Be a Wimp", Torval "Hard Luck". | https://ratchet-galaxy.com/en/games/ps2/ratchet-deadlocked/solutions/skill-points |
| RA has Exterminator achievements for 10, 25 and 50 challenges, a card for finishing the game and all challenges, and per-challenge Omega-mod ones (summary). | https://www.exophase.com/game/ratchet-deadlocked-ratchet-gladiator-retro/achievements/ (403) |
| Challenge Mode: weapons level past 10 up to 99, more mods on sale, Nanotech up to 999. | https://en.wikipedia.org/wiki/Ratchet:_Deadlocked |
| Each weapon is taken to level 10, then bought as Mega (summary). | https://www.playstationtrophies.org/game/ratchet-deadlocked-hd/guide/ |
| Challenge Mode bolt multiplier reaches x20 (RA achievement, summary). | https://www.exophase.com/game/ratchet-deadlocked-ratchet-gladiator-retro/achievements/ |
| Challenge Mode enemy HP and damage are raised, wiki multipliers 1.5 to 2.5 (summary, table not readable). | https://ratchetandclank.fandom.com/wiki/Difficulty |

Omega mods are Deadlocked's effect mods (acid, freeze, shock and so on) and are not Challenge Mode only; Alpha mods are stat boosts (https://en.wikipedia.org/wiki/Ratchet:_Deadlocked).

**Max difficulty, proposed:** Exterminator in Challenge Mode. Whether to do the first playthrough on Hero or lower is an owner question.

## 5. 100% scope

| Item | Finding | Source |
|---|---|---|
| Skill points | 165: 15 each for the Battledome station and 10 planets/areas. | https://ratchet-galaxy.com/en/games/ps2/ratchet-deadlocked/solutions/skill-points |
| Gold / Titanium Bolts | None found for this game; skins cost Glamour Stars earned from challenges (summary). Confirm from game data. | https://ratchetandclank.fandom.com/wiki/Skins |
| Skins | All of them needs an Exterminator Challenge Mode playthrough (summary). One list gates the Jak skin behind co-op (summary): verify. | https://ratchetandclank.fandom.com/wiki/Skins |
| Exterminator trading cards | 6 or 7, sources differ (summary). All unlock a skin and Ninja Mode. | https://ratchetandclank.fandom.com/wiki/Exterminator_trading_cards |
| Weapons | Ten, each with Alpha and Omega mods. A Harbinger weapon is also bought (trophy list). | https://en.wikipedia.org/wiki/Ratchet:_Deadlocked ; https://www.exophase.com/game/ratchet-deadlocked-ps3/trophies/ |
| Dreadzone challenges | A guide mentions 89 challenges (summary): **count unverified**, derive from game data. "Arena" content is the Dreadzone tournaments. | https://gamefaqs.gamespot.com/ps2/927167-ratchet-deadlocked/faqs/40687 |
| Vehicles | Four: Hoverbike, Hovership, Puma, Landstalker. | https://en.wikipedia.org/wiki/Ratchet:_Deadlocked |
| Bots | Two combat bots, with upgradable paint, heads and weapons. | same |
| Co-op story | Two players, the second replaces the bots. | same |
| Online / local multiplayer | **Skip.** PS2 servers closed 2012-06-28; local multiplayer is for up to 4. | same |
| Co-op-only items | The RA game has co-op time entries (some are leaderboards, not achievements) (summary). Whether any achievement, skill point or skin needs a second player is **open**. No co-op requirement seen in the skill point list. | https://retroachievements.org/game/10873 |
| HD/PS3 guides | Trophy lists are for the PS3 remaster; check each item against PS2. | https://www.exophase.com/game/ratchet-deadlocked-ps3/trophies/ |

## 6. RetroAchievements

| Fact | Source |
|---|---|
| Game id 10873 (PlayStation 2) (summary). | https://retroachievements.org/game/10873 |
| 133 achievements, 1,095 points (summary). | same |
| No subset found by search; not confirmed absent. | same |
| **The owner's version is supported**: a search summary quotes a USA hash `cc1ef0856c25bbd31a5bad7d2c07aca3`, identical to the one computed locally. The hashes page itself returned 403. | https://retroachievements.org/game/10873/hashes |

The owner ticks achievements by hand and does not rely on RA.

## Blocked and not worked around

RetroAchievements, GameFAQs, StrategyWiki, Exophase, Neoseeker, PlayStationTrophies forum (403), Fandom (402). The achievement list, challenge list, skill point texts and card conditions will need a relay request (owner paste) or decoding from the disc. The disc's Deadlocked text appears to be compressed: a raw string search mostly finds cutscene subtitles and leftover Up Your Arsenal strings, so do not quote those as Deadlocked rules.

## Intake implications

- Runtime: PCSX2. `game.json` already says so.
- Ask the owner: difficulty for the first playthrough; co-op items (second controller or exclude); whether RA's set defines part of the 100%; widescreen on or off.
