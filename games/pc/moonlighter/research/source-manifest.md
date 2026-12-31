# Source manifest

## Private library

- Location: source-notes/ (git-ignored)
- Backup/restore: not configured. The game data can be decoded again from the install with `source-notes/tools`
- Availability: present on 2026-12-30

All sources were accessed 2026-12-30.

## Sources

| ID | Source | Captured in source-notes/ | Reviewed | Used for |
|---|---|---|---|---|
| S001 | Owner's Steam install, build 16760112 (primary) | `data/` | Partly: see data.md | Every rule and number |
| S002 | Steam store page, app 606150 and its DLC | `raw/store.json`, `raw/store-dlc.json` | Yes | Edition, DLC, controller and cloud support |
| S003 | Valve Deck compatibility report | `raw/deck.json` | Yes | device-compat.md |
| S004 | ProtonDB summary | `raw/protondb.json` | Summary only | device-compat.md |
| S005 | Steam achievement list | `raw/ach-steam.html` | Yes | coverage.json |
| S010 | TrueAchievements walkthrough | not captured; read in the built-in browser | Pages 1 to 7 whole, page 8 in part, page 9 unread | Route order, recipe check |
| S011 | Steam guide 1712327712, 100% achievements | `raw/sg-1712327712.txt` | Yes | Achievement methods |
| S012 | Steam guide 1757126124, prices | `raw/sg-1757126124.txt` | Yes, by script | Price check |
| S013 | Steam guide 1830484775, DLC prices | `raw/sg-1830484775.txt` | Yes | DLC prices |
| S014 | Steam guide 1998503383, the Banker | `raw/sg-1998503383.txt` | Yes | Banker |
| S015 | Nexus Mods list and BepInEx page | not captured; read in the built-in browser | Listing pages | mods.md |
| S020 | Web survey: Fandom wiki, TheGamer, Japanese boss blog, speedrun.com, ProtonDB, patch notes | `readers/web.md`, `raw/web-*.txt` | Yes | Boss tactics, bugs, Deck reports, conflicts |
| S021 | Steam guide 2267446935, all main bosses | `raw/sg-2267446935.txt` | Yes | bosses.md |
| S022 | Steam guide 3011197863, perfect bosses in New Game+ | `raw/sg-3011197863.txt` | Yes | bosses.md |
| S031 | trophieshunter.com, Perfect Energy Flux: three reposted player guides (read 2026-12-30 through a fetch agent; no local copy) | link only | Notes only | Boss retry, shield against Energy Flux |
| S032 | trueachievements.com walkthrough | blocked, HTTP 403 | No | Nothing depends on it |

Steam answered 429 to about 15 further guides; none is needed so far. TrueAchievements, Nexus and Fandom return 403 to plain requests. No full written guide to the DLC was readable, and S010 is the only complete base-game walkthrough.
