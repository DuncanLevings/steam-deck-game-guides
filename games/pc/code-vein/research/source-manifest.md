# Source manifest

## Private library

- Location: source-notes/ (git-ignored)
- Backup/restore: not configured
- Availability: S010 to S013 notes, decoded data and tools

## Sources

All accessed 2026-12-23. Not captured unless an entry says so.

### S001: Fextralife wiki, Endings
- URL: https://codevein.wiki.fextralife.com/Endings
- Read through a model extraction. Used for: ending conditions

### S002: Fextralife wiki, New Game Plus
- URL: https://codevein.wiki.fextralife.com/New+Game+Plus
- Read through a model extraction. Used for: carry-over and enhanced difficulty

### S003: Fextralife wiki, Trophy & Achievement Guide
- URL: https://codevein.wiki.fextralife.com/Trophy+%26+Achievement+Guide
- PlayStation-style list (43 including the Platinum); the Steam list is unchecked. Used for: playthrough count

### S004: Nexus Mods, Code Vein top mods
- URL: https://www.nexusmods.com/codevein/mods/top
- Read in the built-in browser, top 30 only. Used for: mods.md

### S005: ProtonDB, CODE VEIN
- URL: https://www.protondb.com/app/678960
- First page of reports, partly read. Used for: device-compat.md

### S006: Steam DLC list
- URL: https://store.steampowered.com/dlc/678960/
- Read through a model extraction. The main store page is behind an age gate and wasn't read. Used for: DLC names

### S007: Fextralife wiki, Paid DLC
- URL: https://codevein.wiki.fextralife.com/Subcontent:DLC_3_Paid_DLC
- Read through a model extraction. Used for: DLC contents

### S008: Fextralife wiki, single Blood Code pages
- URL: https://codevein.wiki.fextralife.com/ (Fighter, Atlas, Queenslayer, Harmonia, Prometheus, Isis)
- Read through a model extraction. Used for: decoder check in data.md

### S009: Nexus Mods, single mod pages
- URL: https://www.nexusmods.com/codevein/mods/ (32, 95, 340, 392, 439, 457, 479, 576, 590, 649, 736, 742)
- First 1500 characters of each description read. Used for: mods.md

### S010: TrueAchievements, CODE VEIN walkthrough
- URL: https://www.trueachievements.com/game/CODE-VEIN/walkthrough (pages 1 to 16)
- Console achievement guide; no PC or difficulty notes. Accessed 2026-12-23
- Capture status: extraction, source-notes/S010-trueachievements.md. All 16 pages read; button icons and linked achievement guides missing
- WebFetch gets 403; the built-in browser reads it normally
- Used for: route order, endings plan

### S011: Gamepressure, Code Vein guide
- URL: https://www.gamepressure.com/code-vein/
- Accessed 2026-12-23. Capture status: extraction, source-notes/S011-gamepressure.md, made from summarised fetches, so names and numbers need checking
- Reviewed: 39 sub-area pages, endings, 17 boss pages, FAQ and core mechanics
- Missing: New Game Plus, companion recruitment, most Blood Code unlocks, depths maps, side quests except one. Its boss pages disagree with its walkthrough on where the Successor of the Throat and Skull King are fought
- Used for: second walkthrough for route order and endings

### S012: achievements, endings and missables (several pages)
- Capture status: extraction, source-notes/S012-achievements-missables.md, which lists each page's URL and what was blocked
- Main pages: a 2021 Steam guide read in full, a GameFAQs trophy list, Steam discussions, Fextralife
- Blocked: Exophase and PSNProfiles (bot check). Not needed now that S019 holds the list
- Used for: missables.md, rates.md

### S013: systems, depths, farming, builds and Deck (several pages)
- Capture status: extraction, source-notes/S013-systems.md, which lists every URL with an evidence tag
- Main pages: Fextralife system, depths and trial pages; Steam discussions; Bandai Namco patch notes
- Blocked: Reddit, GameFAQs boards, PCGamingWiki. Some claims there come from search summaries only and are tagged
- Excluded: tcrf.net/Code_Vein, which served text posing as instructions to AI agents
- Used for: systems.md, stages.md, builds.md, device-compat.md

### S014: Dexerto, best builds
- URL: https://dexerto.com/gaming/best-code-vein-builds-to-suit-every-playstyle-1663535 (updated 2024-05-03)
- Read through a model extraction. Used for: builds.md. Closely mirrors S015

### S015: Fextralife wiki, Builds
- URL: https://codevein.wiki.fextralife.com/Builds
- Read through a model extraction. Used for: builds.md

### S016: Fextralife wiki, Blood Code
- URL: https://codevein.wiki.fextralife.com/Blood_Code
- Read through a model extraction. Used for: builds.md

### S017: Fextralife wiki, Gifts
- URL: https://codevein.wiki.fextralife.com/Gifts
- Read in part. Used for: builds.md

### S018: Fextralife, best Blood Codes
- URL: https://fextralife.com/code-vein-best-blood-codes/ (2019-10-08)
- Read through a model extraction. Used for: builds.md

### S019: Steam, CODE VEIN achievements
- URL: https://steamcommunity.com/stats/678960/achievements
- Official. All 43 names and requirements read in the built-in browser, 2026-12-23
- Used for: coverage.json

### S020: Steam discussions on parrying
- URLs: https://steamcommunity.com/app/678960/discussions/0/2639604717636680781 (2019) and https://steamcommunity.com/app/678960/discussions/0/2996548176290733148 (2020)
- Both read in full in the built-in browser, 2026-12-23
- Used for: systems.md → Parrying

### S021: Fextralife wiki, side quests and partners
- URLs: https://codevein.wiki.fextralife.com pages for Shang, Daryl, Matthew, Gustav, Self-Important Revenant, Richard, Lyle, Sophie, Dominic, Companions
- Read through a model extraction, 2026-12-23. Notes: source-notes/S021-side-quests.md
- Used for: phases 08, 12, 14, 17, 20, 22, 24

### S022: Fextralife wiki, DLC maps, bosses and trials
- URLs: https://codevein.wiki.fextralife.com pages for the three DLC Depths, their bosses and the Horror Hunting Trials
- Read through a model extraction, 2026-12-23. Notes: source-notes/S022-dlc-maps.md. Thin: no move lists for two of the three bosses
- Used for: phases 20, 28, 30, 32

### S023: Fextralife wiki, Depths, towers and New Game Plus
- URLs: https://codevein.wiki.fextralife.com pages for each Depths map, Tower of Trials I to III, Mark of Honor, New Game Plus
- Read through a model extraction, 2026-12-23. Notes: source-notes/S023-depths-ngplus.md
- Used for: phases 04, 08, 12, 14, 17, 24, 26, 34 and handbook 08 and 10
