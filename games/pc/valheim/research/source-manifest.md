# Source manifest

## Private library

- Location: source-notes/ (git-ignored): decoded data, tools, walkthrough captures. Mod zips are in ../mods/ (git-ignored).
- Backup/restore: not configured. The decode can be rebuilt from the game install with source-notes/tools; mods re-download with fetch-mods.cjs at the versions in ../game.json.

Keep credentials and private access links out of this file.

## Core sources

| ID | Source | Version | Reviewed | Used for |
|---|---|---|---|---|
| D | Owner's install, build 27032906: data tables and code | 1.0.32 | Claims D1 to D17 in data.md | Every fact it holds |
| M | The 21 mod packages, hashes in mod-data.md | as pinned | Files and default settings (mod-data.md, mod-content.md, loadout.md) | Everything the mods add |
| W1 | requnix.com Ashlands-titled full guide, David Allen | 1.0 | Meadows to the ending. Not read: mod list, link lists | Route order |
| W2 | valheim-guides.com progression guide and seven linked pages | 1.0 | Progression, Kall and Deep North pages in full; the others as marked in stages.md | Route order, late bosses |
| W3 to W12 | Listed in stages.md with date, coverage and gaps | mostly 1.0 | As marked there | Cross-checks |
| V1 to V3 | Listed in data.md | 1.0 | The tables compared | Validating recipes and traders |
| Y3 to Y9 | Lists in systems.md, difficulty.md and endgame.md | 1.0.x | As marked there | Cross-checks |
| S1 to S9 | Listed in loadout.md | mixed | As marked there | Mod settings |
| S01 onwards | Listed in device-compat.md (separate numbering) | mixed | As marked there | Deck setup |
| A1 to A12 | Listed in achievement-methods.md | mostly 1.0 | As marked there; A8, A9, A11 and A12 are search summaries only | Achievement methods |

W12 repeats W3, and W8 says it was compiled with AI help, so neither counts as independent evidence. Y1 and Y2 are the same game data as D.

## Blocked

| Site | Result | Effect |
|---|---|---|
| TrueAchievements, NerdBurglars | 403 | None: the rules were read from the code |
| valheim.fandom.com | 402 | None so far |
| Nexus Mods | 403 | None: Thunderstore carries the same mods |

No relay request is open.
