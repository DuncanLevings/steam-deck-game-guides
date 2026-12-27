# Research state

Updated 2026-12-26. **Paused by the owner.** Stage 1 is done: all eight recommendations approved. Stage 2 had only just begun: source access was checked, nothing captured.

- Read first: [intake](../intake.md) (questions Q1 to Q8, mod survey, first Deck findings), [source manifest](source-manifest.md), [shared survey](../../../../docs/research/fire-emblem-guide-slate.md).
- No owner files for this game on `D:/Steam Deck Game Files` (checked 2026-12-26, read-only). Never use the key and firmware archives there: they are not established as the owner's own dumps, and this project runs no decryption.
- The original game only: No Monastery was removed from `game.json` and the links page.
- **Waiting on the owner:** extracted `exefs` and `romfs` (1.2.0 merged), the DLC folders, confirmation that they have the Expansion Pass (they agreed to include it), and a cover image. Written-source research can start without them.

## Next, when the owner resumes

1. Q1 decides the evidence. With extracted `romfs`: find the community format notes, write and validate decoders, print every raw enemy flag, and test AI behaviour against written battle notes before anything else. Without it: two written sources for every fact, recorded in `data.md`.
2. Device research: FE3H Deck Recomp, then Eden. Settings, controls (R4 free), cheats menu locked out, soft reset, freeze and resume.
3. Then stages, recruitment, supports, paralogues, quests and missables for all four routes, up to the research gate.

## Source access (2026-12-26)

- Fire Emblem Wiki raw text (`index.php?title=<page>&action=raw`) reads with curl. Useful pages: `List_of_chapters_in_Fire_Emblem:_Three_Houses`, `Downloadable_content_in_Fire_Emblem:_Three_Houses`, `Difficulty`, `New_Game_+`, `Renown`, `Turn_rewind`, `Battle_save`, `Abyss`.
- Serenes Forest's Three Houses section and Nintendo's [update history](https://en-americas-support.nintendo.com/app/answers/detail/a_id/46816) read with curl. GameBanana reads through its API. GitHub reads with `gh api`.

- Also readable with plain requests: Triangle Attack (https://fe3h.com, mechanics and lectures), Samurai Gamers, Game8, GameWith, RPG Site, and Fire Emblem WoD (https://www.fireemblemwod.com/fe16.htm; no English page at `ENG_fe16.htm`).
- Blocked (403): GameFAQs, IGN, StrategyWiki, Neoseeker, SuperCheats. Make paste files if one is needed. Gamer Guides and Thonky returned 404 at the addresses tried.

## Leads to check, not settled

- A [GamesRadar report](https://www.gamesradar.com/fire-emblem-three-houses-silver-maiden-bug) says saving on the Preparations screen of The Silver Maiden (Azure Moon) can lock a save file. Find out whether 1.2.0 fixed it.
- Sources disagree on which route is easiest on Maddening. Settle the route order in Stage 3.
- The full support log may need both Byleths. Check which S supports each one can reach and whether the log is shared between files.
