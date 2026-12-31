# Source manifest

## Private library

- Location: `source-notes/` (git-ignored). Walkthrough captures are in `source-notes/raw/ws/`; decoded data and the scripts that rebuild it are in `source-notes/data/` and `source-notes/tools/`.
- Backup: not configured. Restore the data by rerunning the tools on the installed game.

## Sources

| ID | Source | Version | Accessed | Status | Used by |
|---|---|---|---|---|---|
| DATA | The owner's Steam install, decoded | Build 83031 | 2026-12-31 | Read and checked, see `data.md` | `locations.md`, `databank.md`, `rates.md`, `systems.md`, `endgame.md` |
| WS01 to WS12 | Walkthroughs, wiki and topic guides | see file | 2026-12-31 | Per-source record in `walkthrough-manifest.md`. WS01 and WS03 are the two independent full walkthroughs | `stages.md`, `missables.md` |
| DV | Steam Deck reports | see file | 2026-12-31 | Extraction, links beside each claim | `device-compat.md` |
| MR | Mod pages on Nexus and the mods' public source code | Versions in `mod-downloads.md` | 2026-12-31 | Extraction, links beside each claim. Nexus bug replies were not readable without signing in | `mods-story.md`, `mods-convenience.md`, `mod-downloads.md` |

## Blocked

GameFAQs, IGN, Neoseeker, PSNProfiles, subnautica.wiki.gg, PCGamingWiki, SteamDB. No fact the route needs depends on them, so no relay request was made.
