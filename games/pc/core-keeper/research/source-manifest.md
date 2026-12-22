# Source manifest

## Private library

- Location: source-notes/ (git-ignored): decoded data, tools, reader source lists
- Backup/restore: not configured. The decode can be rebuilt from the game install (data.md).

## Core sources

| ID | Source | Version | Reviewed | Used for |
|---|---|---|---|---|
| D1 | Owner's install, build 27381780 | 1.3.1.3 | Items, recipes, loot, bosses, scenes, walls, tools, pets, achievements | Every fact it holds |
| G1 | Steam guide 3704463043, LostWorld | April 2026 | In full | Route order, fights |
| G2 | Core Codex I to IV, core-codex.com | 1.3.0.6 | II: pages 2-5, 80-83, 86-89 | Order, gates, late areas |
| G3 | Steam guide 3766943994, Thexus | July 2026 | In full | Order, skill training, food |
| B10 | Steam guide 3853541666, domenicom-ck (same author as G2) | 1.3.1 | In full | Build starts |
| M1 | Steam guide 3751865657, Apostles authors | mod 1.1 | In full | mod-data.md |
| M2-M11 | Mod pages | December 2026 | In full | mod-data.md |
| W, Y, B, K | Lists kept in source-notes/readers/ and device-compat.md | mixed | As marked there | stages, systems, builds, Deck |

G2 and B10 share an author and read the same game data as D1, so agreement between them is not independent evidence.

## Blocked

core-keeper.fandom.com (402), corekeeper.atma.gg (403), PCGamingWiki (403), reddit (refused). Not needed for the route: D1, G1 and G2 cover them. Core Codex text needs the owner's download (relay/requests.md).

## Downloads added 2026-12-21 (owner approved)

Core Codex 1.1 (game 1.3.0.6, CC BY-SA 4.0), from https://core-codex.com/dl.php?codex=II (also III, IV). Kept in source-notes/raw/core-codex/ with extracted text; not committed. To restore, download again and run `pdftotext -layout`.

| File | Pages | SHA-256 starts |
|---|---|---|
| codex-II.pdf | 98 | 2049a1ad7720a697 |
| codex-III.pdf | 80 | 40e72edb353e8239 |
| codex-IV.pdf | 68 | b181ef5630a23bce |
