# Relay and paste requests

Sources the agent couldn't read. Paste each page's full text into the named file under `research/source-notes/raw/` (git-ignored). For long pages, split into `-p01`, `-p02`, … files.

## Owner paste list (2026-12-22)

| ID | Page | Paste into | Why | Status |
|---|---|---|---|---|
| P01 | RetroAchievements game 3072, achievement list: https://retroachievements.org/game/3072 | `R-A01-retroachievements-3072-p01.md` | the 199 achievements for `coverage.json` (site blocks agents) | open |
| P02 | Same page, comments (open "comments" at the bottom, or https://retroachievements.org/game/3072/comments) | `R-A02-retroachievements-comments-p01.md` | tricky-achievement methods | open, optional |
| P03 | GameFAQs, PS2 Going Commando FAQ list: the most complete **full walkthrough** (open it with `?single=1` added to the guide URL so it shows on one page) | `S001-<author>-walkthrough-p01.md` | walkthrough 1 of 2 required for `stages.md` (GameFAQs and Supercheats return 403 or a Cloudflare check to the agent; Almar's Guides only has cheat codes; StrategyWiki is stubs) | open |
| P04 | GameFAQs, a second, different author's full walkthrough (same `?single=1` tip) | `S002-<author>-walkthrough-p01.md` | walkthrough 2 of 2 | open |
| P05 | GameFAQs, a platinum bolt / skill point / 100% FAQ if one is listed | `S003-<author>-collectibles-p01.md` | cross-check of the 40 platinum bolts, 30 skill points, 10 Nanotech Boosts | open, optional |

Supercheats lists PS2 walkthroughs by Mattias, Suicidal Lemmings, Gbness, Shotgunnova and Oyhitar; any two complete ones by different authors will do.

## Relay requests (ChatGPT)

None yet. If the owner prefers, P03–P05 can be relayed instead with `docs/research/relay-request-template.md`.
