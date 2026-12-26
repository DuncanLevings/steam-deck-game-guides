# Relay requests

Sources the agent couldn't read. Each request is a ready-made prompt for ChatGPT; see docs/research/relay-request-template.md.

| ID | Topic | Prompt file | Unblocks | Status |
|---|---|---|---|---|
| R01 | Magic Armor Rupee drain and hit cost in HD and Hero Mode (Zelda Wiki, Zelda Dungeon wiki) | R01-magic-armor.prompt.md | systems.md SY-153, difficulty.md DF-014, rates.md RT-031 (the GameCube code gives a planning figure meanwhile) | partly answered: HD drain and Hero Mode hit cost still unstated; wikis conflict |
| R02 | Permanently missable items, unrevisitable areas, Sky Cannon save softlock, Hyrule Castle after the credits (Zelda Wiki) | R02-missables.prompt.md | missables.md MI-012, MI-040; endgame.md EG-020, EG-022 | partly answered: Sky Cannon softlock, Bulblin roast, post-credits castle and save still open |
| R03 | Postman letter triggers, Ooccoo's two letters (Zelda Wiki) | R03-letters.prompt.md | coverage.json letter-01..16 timing; missables.md MI-002 | partly answered: Ooccoo's two settled; other 14 triggers and the Jr. sender still open |
| R04 | Kakariko Gorge lantern cavern path; female ant's house (Zelda Dungeon) | R04-gorge-cavern.prompt.md | coverage.md C-04, stages.md C-04 (poh-08, the cavern Poe, stamp O, the female ant) | partly answered: cavern paths and female ant house both still open |

Blocked and not requested (nothing depends on them): Prima TPHD eGuide (403; the HD walkthroughs S001, S003 and S004 cover the route), Zelda Dungeon walkthrough beyond R04, GameFAQs, StrategyWiki, Neoseeker, GameRevolution (403; route already covered by three HD walkthroughs). See `../gate.md`.

## Owner tasks (files ChatGPT can't open, e.g. a readme inside a download)

| # | File | Why | Status |
|---|---|---|---|
