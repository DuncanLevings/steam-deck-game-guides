# Source manifest — Secret Agent Clank

Private library: `source-notes/` (git-ignored). Restore: copy the owner's PSP image back to `source-notes/data/disc/` (SHA-256 below), rerun `py -I tools/iso9660.py <iso> tree` and the extracts listed in `data.md` §2 (`MSYS_NO_PATHCONV=1` in Git Bash), rerun `tools/dec/locdat.py` and `tools/dec/sac_tables.py`, re-paste P01–P08 from `relay/requests.md`, then run `npm run raw-map -- games/psp/secret-agent-clank` and `node source-notes/tools/coverage_gen.cjs` (from `research/`).

| Id | Source | Location | Capture / review status | Used for |
|---|---|---|---|---|
| D01 | Owner's UMD image, USA `UCUS-98697` v1.01 | source-notes/data/disc/Secret Agent Clank (USA) (En,Fr,De,Es,It).iso (SHA-256 2996d702…a4909e688c, 1,516,077,056 bytes) | PARAM.SFO, BOOT/EBOOT, LOCALDAT and the level PRXs extracted; text bank (2,599 strings) and tables decoded 2026-12-24 (`data.md`). Level WADs compressed, not decoded | data.md (all sections), coverage.json |
| R-A01 | RetroAchievements game 2758 (PSP) | source-notes/raw/R-A01-retroachievements-2758-p01.md | Pasted 2026-12-24, complete: 189 achievements, 1,242 points, author drisc. Parsed to data/ra-psp-set.json (private) | coverage.json achievements |
| R-A02 | RetroAchievements 2758 hashes | source-notes/raw/R-A02-retroachievements-2758-hashes-p01.md | Pasted 2026-12-24: only the Europe redump hash 20f410e4…; the owner's USA hash 72779557… is not supported | Hash support (checklist use only) |
| S001 | RyanHennessey, Walkthrough v1.4 (GameFAQs 53382) | source-notes/raw/S001-walkthrough-a-p01.md | Pasted 2026-12-24, complete as published: full story walkthrough; titanium bolts (Clank's), skill points and alien codes sections partial | Route source 1 |
| S002 | StrategyWiki Secret Agent Clank walkthrough | source-notes/raw/S002-walkthrough-b-p01.md | Pasted 2026-12-24: front page only; StrategyWiki has no walkthrough. No second full walkthrough exists for this game | — |
| S003 | n0m4ds0ul, Skill Point FAQ v1.08 (GameFAQs 53271) | source-notes/raw/S003-skill-points-p01.md | Pasted 2026-12-24, complete | Skill points |
| S004 | beebopbooty, Alien Code FAQ v1.2 (GameFAQs 54551) | source-notes/raw/S004-alien-codes-p01.md | Pasted 2026-12-24, complete | Alien codes (Challenge Mode) |
| W01 | Ratchet & Clank Wiki: SAC titanium bolt locations | source-notes/raw/W01-wiki-titanium-bolts-p01.md | Pasted 2026-12-24, complete | Titanium bolts |
| W02 | Ratchet & Clank Wiki: Secret Agent Clank (game) | source-notes/raw/W02-wiki-game-page-p01.md | Pasted 2026-12-24 (game page; overview, codes, Treehouse notes) | Scope cross-check |
| Q01 | GameFAQs Q&A 31178, Chalice of Power | source-notes/raw/Q01-gamefaqs-dallas-chalice-p01.md | Pasted 2026-12-24, complete | Dallas Chalice code timing; keycard door in the Treehouse |
| S005 | falconesque, Weapon Guide (GameFAQs Dual Pack 64306) | source-notes/raw/S005-weapon-guide-p01.md | Pasted 2026-12-24, complete (2,536 lines) | Weapon/mod/gadget sources, Titan/Proto prices, keycards |
| F01 | Deck compatibility research | device-compat.md | Complete for Stage 2 (URLs inside) | Runtime, 00-setup |

Missing material: none. Second-walkthrough rule: no second full walkthrough exists (GameFAQs has one, StrategyWiki none), so every stage rests on D01 (validated level, skill point, bolt, challenge tables) plus S001, cross-checked with S003, S004, W01 and the RA set.
