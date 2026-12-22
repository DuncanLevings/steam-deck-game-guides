# Source manifest

## Private library

- Location: source-notes/ (git-ignored)
- Backup/restore: not configured
- Availability: not checked

Keep credentials and private access links out of this file. If captures are unavailable, record the limit and use existing original research summaries before re-fetching.

## Sources

Add one entry per stable source ID:

### S001 — Steam Community global achievements

- URL: https://steamcommunity.com/stats/107100/achievements
- Accessed: 2026-12-22
- Capture status: not captured
- Reviewed sections: 19 visible achievements; the 5 hidden ones show no name or condition
- Original research files: ../sources.md, ../coverage.json

### S002 — Steam store API

- URL: https://store.steampowered.com/api/appdetails?appids=107100
- Accessed: 2026-12-22
- Capture status: not captured
- Reviewed sections: platforms, DLC, controller support, modes, highlighted achievements
- Original research files: ../sources.md, ../coverage.json

### S003 — ProtonDB summary

- URL: https://www.protondb.com/api/v1/reports/summaries/107100.json
- Accessed: 2026-12-22
- Capture status: not captured
- Reviewed sections: rating only (Platinum, 36 reports), no individual reports
- Original research files: ../sources.md, ../coverage.json

### S004 — Complete Achievement Guide, LawfulGoodness (Steam, 2021)

- URL: https://steamcommunity.com/sharedfiles/filedetails/?id=2584710379
- Accessed: 2026-12-22
- Reviewed: full text, spoiler blocks hidden in the page
- Capture: read in browser, not captured

### S005 — Score Attack and Hard Bargain FAQ, rarestMeow (Steam, 2021)

- URL: https://steamcommunity.com/sharedfiles/filedetails/?id=1889781771
- Accessed: 2026-12-22
- Reviewed: full
- Capture: read in browser, not captured

### S006 — Достижения (Steam, Russian)

- URL: https://steamcommunity.com/sharedfiles/filedetails/?id=196203715
- Accessed: 2026-12-22
- Reviewed: most entries
- Capture: source-notes/web/steam/196203715.txt

### S007 — The Kid and his weapons (Steam)

- URL: https://steamcommunity.com/sharedfiles/filedetails/?id=145217259
- Accessed: 2026-12-22
- Reviewed: to Army Carbine; Fire Bellows onwards unread
- Capture: source-notes/web/steam/145217259.txt

### S008 — Distillery Spirits Guide, bvguthrie (Steam, 2013)

- URL: https://steamcommunity.com/sharedfiles/filedetails/?id=121994126
- Accessed: 2026-12-22
- Reviewed: full
- Capture: source-notes/web/steam/121994126.txt

### S009 — Идолы / Боги (Steam, Russian)

- URL: https://steamcommunity.com/sharedfiles/filedetails/?id=171455507
- Accessed: 2026-12-22
- Reviewed: full
- Capture: source-notes/web/steam/171455507.txt

### S010 — Ludo.guide Bastion walkthrough

- URL: https://www.ludo.guide/guide/bastion
- Accessed: 2026-12-22
- Reviewed: all 28 pages; looks condensed from an older FAQ
- Capture: source-notes/web/ludo/

### S011 — StrategyWiki Bastion

- URL: https://strategywiki.org/wiki/Bastion
- Accessed: 2026-12-22
- Reviewed: levels 1–9, The Bastion, Gameplay, Controls, Idols, Dreams, Secret Skills, Proving Grounds to Boundless Bay
- Capture: read in browser, not captured; the rest was refused by a permission check, see relay/requests.md

### S012 — Hard Bargain Achievement Guide, miggi85 (Steam, 2016)

- URL: https://steamcommunity.com/sharedfiles/filedetails/?id=212238903
- Accessed: 2026-12-22
- Reviewed: full
- Capture: source-notes/web/steam/212238903.txt

### S013 — Just Like That guide, Wiljayhay (Steam, 2016)

- URL: https://steamcommunity.com/sharedfiles/filedetails/?id=398474222
- Accessed: 2026-12-22
- Reviewed: loadout; the strategy section was cut off
- Capture: read in browser, not captured

### S014 — PCGamingWiki Bastion

- URL: https://www.pcgamingwiki.com/wiki/Bastion
- Accessed: 2026-12-22
- Reviewed: full (table icons not readable)
- Capture: read in browser, not captured

### S015 — Proving Ground Challenges, Jimo (Steam, 2022)

- URL: https://steamcommunity.com/sharedfiles/filedetails/?id=162166477
- Accessed: 2026-12-22
- Reviewed: full
- Capture: source-notes/web/steam/162166477.txt

### S016 — Secrets Achievements, Biosim (Steam, 2014)

- URL: https://steamcommunity.com/sharedfiles/filedetails/?id=146736681
- Accessed: 2026-12-22
- Reviewed: full
- Capture: source-notes/web/steam/146736681.txt

### S020 — Speed Demos Archive knowledge base

- URL: https://kb.speeddemosarchive.com/Bastion
- Accessed: 2026-12-22
- Reviewed: mechanics, data, six level routes
- Capture: source-notes/web/sda/

### S021 — BastionMod readme

- URL: https://github.com/Lyrositor/BastionMod
- Accessed: 2026-12-22
- Reviewed: readme
- Capture: source-notes/web/bastionmod.md

### S030 — Bastion game files (owner's Steam install)

- Location: Steam library, build 3406487
- Accessed: 2026-12-22
- Reviewed: hub script, achievement triggers, weapon, Spirit and idol tables, world map, item placements, Vigil and New Game Plus code. Enemy tables and level scripts not reviewed yet
- Capture: none; see data.md

### S031 — Bastion mods

- URLs: https://github.com/Red-Buddha/BastionRandomizer, https://github.com/rdimaio/bastion-heaven-or-hell-mod
- Accessed: 2026-12-22
- Reviewed: readmes and releases; Nexus from a search summary; ModDB 403
- Capture: mods.md

### Blocked

- Bastion Wiki (Fandom), XboxAchievements: bot check in the browser. TrueAchievements, Supercheats, Gamerevolution: 403.
- StrategyWiki: 403 to curl; the browser read it until auto mode refused further pages.
- Steam guides: 429 after about ten direct fetches.

A full capture is not proof of full review. Different URLs that repeat the same underlying evidence do not count as independent sources.
