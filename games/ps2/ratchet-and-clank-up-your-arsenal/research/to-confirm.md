# To confirm while playing — Up Your Arsenal

Generated 2026-12-24 from every step's `verify` attribute. Each phase note records what was checked.

## Open

### 00-setup-picture
- **Question**: No one has reported this game on a Steam Deck, so whether it holds full speed with the Vulkan renderer, and at what internal resolution, is unknown. The game is reported to be heavy on the PS2's main processor, with slowdown when many small enemies are on screen, and a PCSX2 forum thread reports freezes at Daxx and Blackwater City (its fix wasn't read). To be confirmed while playing
- **Tried**: see `phase-notes/00-setup.md`.

### 00-setup-steam-shortcut
- **Question**: The launch options were not tried on a Deck. If the game doesn't start straight away, the quoted path or the Discover version's file access may need adjusting. To be confirmed while playing
- **Tried**: see `phase-notes/00-setup.md`.

### 00-setup-app-switching
- **Question**: R4 switching hasn't been tried with PCSX2 in Gaming Mode: whether buttons pass to the game behind the guide, and whether sleep and wake work with PCSX2 running, are unchecked. To be confirmed while playing
- **Tried**: see `phase-notes/00-setup.md`.

### 00-setup-saves
- **Question**: The game's own text shows it auto-saves, and that a failed save turns auto-save off until you save by hand, but no source says when it auto-saves (on landing, after a mission, or both) or whether the AUTOSAVE entry in its menus is a switch. The game code was searched too: the AUTOSAVE label is filed next to help-message titles rather than menu labels, and no code or table reference to it, or to an auto-save trigger, was found. To be confirmed while playing
- **Tried**: see `phase-notes/00-setup.md`; game code searched 2026-12-24 (`data.md` P3-7).

### 02-florana-skreeducks
- **Question**: Neither walkthrough mentions Skreeducks on Florana, so where they fly and whether they can be reached on the first visit are unknown. Searched both walkthroughs and the achievement list; the only Skreeducks described are at a later planet's crash site. To be confirmed while playing
- **Tried**: see `phase-notes/02-florana.md`.

### 02-florana-qwark
- **Question**: Whether the Plasma Whip's ammo lasts the whole fight without a pickup, and whether loading the save puts you back near this fight or at the landing pad, aren't stated by either walkthrough. To be confirmed while playing
- **Tried**: see `phase-notes/02-florana.md`.

### 03-phoenix-vr-path-timed
- **Question**: The achievement asks for the Path of Death within 42 seconds; the sources mention no on-screen timer and don't say exactly where the timing starts and stops (assumed: from stepping onto the first falling platform to reaching the vendor at the end), or how to get back to the start after a run. To be confirmed while playing
- **Tried**: see `phase-notes/03-phoenix-vr.md`; RA trigger logic not available locally (ra-set.json holds titles and descriptions only; R-A01 comments silent), 2026-12-24.

### 04-marcadia-keeping-the-peace
- **Question**: Cranking the bolts is done with the wrench, and no source says whether that counts as using it. Searched both walkthroughs and the achievement list. To be confirmed while playing
- **Tried**: see `phase-notes/04-marcadia.md`; RA trigger logic not available locally (ra-set.json, R-A01 comments silent), 2026-12-24.

### 04-marcadia-cut-area
- **Question**: The achievement asks you to explore a cut secret area on Marcadia. Neither walkthrough describes it and the game data wasn't searched for it, so where it is and how you get in are unknown. To be confirmed while playing
- **Tried**: see `phase-notes/04-marcadia.md`; RA trigger logic not available locally (ra-set.json, R-A01 comments silent), 2026-12-24.

### 05-vid-comic-1-tutu
- **Question**: The code is from one walkthrough, which says only that it's entered during a vid-comic, not whether while playing or from the comic's pause screen. The vid-comics FAQ has no codes. To be confirmed while playing
- **Tried**: see `phase-notes/05-vid-comic-1.md`.

### 08-aquatos-office
- **Question**: The achievement asks you to kill a Tyhrranoid during this disguise section and escape down the pipe without dying. Neither walkthrough covers it. The plan uses the left Tyhrranoid of the pair at the bridge, the only ones one walkthrough places with no force field in the way; whether the disguise can be worn again after attacking is unknown. Searched both walkthroughs and the achievement list. To be confirmed while playing
- **Tried**: see `phase-notes/08-aquatos.md`.

### 09-tyhrranosis-momma
- **Question**: Neither walkthrough says where a Tyhrranoid small enough for the Suck Cannon first shows up in this fight; both only mention the small ones in the corridor between the two rooms. To be confirmed while playing
- **Tried**: see `phase-notes/09-tyhrranosis.md`.

### 12-annihilation-nation-2-map-check
- **Question**: The game's planet-unlock order couldn't be read from its data (the unlock routine was found, but most planets are unlocked by a shared object whose target planet is filled in at run time, not stored in the level files), and the two walkthroughs visit the next planets in different orders. This guide follows the one with a numbered mission chart: the Phoenix for comic 3, Obani Gemini, Blackwater City, a Marcadia revisit, then Holostar Studios. To be confirmed while playing
- **Tried**: see `phase-notes/12-annihilation-nation-2.md`; unlock routine traced 2026-12-24; targets set at run time (`data.md` P3-7).

### 17-holostar-studios-useless-switch
- **Question**: Neither walkthrough says where the switch that does nothing is. Its unlock rate is a little higher than finishing the film shoot, so it is most likely on Clank's sets; the plan below covers every switch there and on Ratchet's escape. To be confirmed while playing
- **Tried**: see `phase-notes/17-holostar-studios.md`.

### 17-holostar-studios-snow
- **Question**: One weather button is documented, in the last room. The game's own (unused) task text says all the weather generators must make snow, so there may be another button, possibly on the rainy graveyard set. To be confirmed while playing
- **Tried**: see `phase-notes/17-holostar-studios.md`.

### 18-obani-draco-course
- **Question**: Neither walkthrough says where the course officially starts. Taking no damage from the ship to the boss cutscene covers it wherever it starts. To be confirmed while playing
- **Tried**: see `phase-notes/18-obani-draco.md`; RA trigger logic not available locally (ra-set.json, R-A01 comments silent), 2026-12-24.

### 23-crash-site-no-damage
- **Question**: No walkthrough says which point counts as reaching the crash site; this guide uses the Datadisk cutscene, which covers any earlier point. If the achievement only checks a point after the cutscene, it can't be retried until Challenge Mode. To be confirmed while playing
- **Tried**: see `phase-notes/23-crash-site.md`; RA trigger logic not available locally (ra-set.json, R-A01 comments silent), 2026-12-24.

### 25-aridia-tyhrranoid-tunnels
- **Question**: No walkthrough covers this achievement. The plan reads 'as a tyhrranoid' as wearing the Tyhrra-Guise from the start of Part 1 until it ends; whether a replay of Part 1 also counts is unknown. RetroAchievements' trigger logic isn't in the local evidence (the saved set lists only titles and descriptions, and no player comment covers it). To be confirmed while playing
- **Tried**: see `phase-notes/25-aridia.md`; RA trigger logic not available locally (ra-set.json, R-A01).

### 25-aridia-reclaim-the-valley
- **Question**: RetroAchievements asks for 20 Refractor kills on Aridia, the skill point 10. Whether Part 4 holds 20 Mechs, and whether the count carries across parts, isn't recorded, and RetroAchievements' counter logic isn't in the local evidence (the saved set lists only titles and descriptions). To be confirmed while playing
- **Tried**: see `phase-notes/25-aridia.md`; RA trigger logic not available locally (ra-set.json, R-A01).

### 50-cm-command-center-save-leave
- **Question**: Neither walkthrough says how to leave this planet from the end of the level (a teleporter, or walking back), or where a saved game here puts you when it's loaded. To be confirmed while playing
- **Tried**: see `phase-notes/50-cm-command-center.md`.

### 55-cm-museum-race
- **Question**: Where the race starts, its route and what RetroAchievements treats as a shortcut aren't in either walkthrough; only the condition (under 1:30, no shortcuts) is recorded. To be confirmed while playing
- **Tried**: see `phase-notes/55-cm-museum.md`; RA trigger logic not available locally (ra-set.json, R-A01 comments silent), 2026-12-24.

### 55-cm-museum-special
- **Question**: How the door to the Museum's comic room opens, and where the game shows a comic's token count and finishing time, aren't in any source; the vid-comics FAQ says only that both comics are picked from a sofa inside, and has no token map for them. To be confirmed while playing
- **Tried**: see `phase-notes/55-cm-museum.md`.

### 56-cm-finale-wardrobe
- **Question**: Old School Ratchet comes only from an earlier-game save, which this guide doesn't use, and it's never sold. The achievement asks for every skin bought, so it should not need Old School Ratchet, but that isn't confirmed. If it hasn't unlocked with every buyable skin owned, record that it needs Old School Ratchet and exclude it. RetroAchievements' trigger logic isn't in the local evidence (the saved set lists only titles and descriptions, and no player comment covers it). To be confirmed while playing
- **Tried**: see `phase-notes/56-cm-finale.md`; RA trigger logic not available locally (ra-set.json, R-A01).

### 56-cm-finale-legendary
- **Question**: Whether RetroAchievements counts the skins, ship parts and items carried over from the story as part of this run isn't known, and whether it needs Old School Ratchet isn't either. If the list below is complete and it still hasn't unlocked after the final fight, record what's missing. RetroAchievements' trigger logic isn't in the local evidence (the saved set lists only titles and descriptions, and no player comment covers it). To be confirmed while playing
- **Tried**: see `phase-notes/56-cm-finale.md`; RA trigger logic not available locally (ra-set.json, R-A01).

## Resolved

- **05-vid-comic-1-tokens**: S003 maps all 100 tokens and puts the health upgrade in plain view in the tutorial; route written into the step, check is the Titanium Bolt (`phase-notes/05-vid-comic-1.md`).
- **07-vid-comic-2-tokens**: S003 maps all 100 tokens; the health upgrade is behind a punchable wall left of the top of the rising platform (`phase-notes/07-vid-comic-2.md`).
- **13-vid-comic-3-play**: S003 maps all 100 tokens; the health upgrade is in a gap before the second barrel stretch, with a ladder out (`phase-notes/13-vid-comic-3.md`).
- **03-phoenix-vr-tour**: Game data (ship upgrade table 01:0x2BD340): wings 2,000 each, noses 4,000 each, paints 500-9,000 by skill point count, 88,000 in all (`data.md` P3-1).
- **09-tyhrranosis-vendor**: Not for sale before the boss: the Holo Shield Glove's vendor flag is set only when Momma Tyhrranoid dies; buy it at the first vendor after her (`data.md` P3-5).
- **22-urban-storm-countdown**: Game data confirms 10,000 / 35,000 / 20,000 / 15,000 / 20,000 (level 26 part records, `data.md` P3-2).
- **35-cm-phoenix-marcadia-iron-shield-replay**: Challenge Mode pays Marcadia's Ranger prizes x15 (450,000 first clears); first replay a third (150,000), later a tenth, rounded down to 100 (`data.md` P3-2).
- **37-cm-comic-2-aquatos-crystal-check**: They reset: a new Challenge Mode reloads every per-level save block, the crystals' pickup map included, from the disc's default save (`data.md` P3-3).
- **38-cm-tyhrranosis-island-strike**: Challenge Mode pays Island Strike x7: 56,000 / 84,000 / 112,000 / 140,000, 392,000 in all; replays a third, then a tenth (`data.md` P3-2).
- **51-cm-ryno-riches-x40**: Koros's level file places two green multiplier crates, and per-level data resets each Challenge Mode, so both are there on every run's first visit (`data.md` P3-6).
- **56-cm-finale-constructobot**: The Phoenix sets the Constructobot flag just after it loads when all trophies but Omega Arsenal are held (`data.md` P3-4).
