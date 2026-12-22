# Source manifest — Ratchet & Clank: Going Commando (PS2)

## Private library

- Location: `source-notes/` (git-ignored).
  - `data/disc/rc2.iso`: the owner's disc, extracted from the CHD. `tools/rac2-decomp/`: shallow clone of the decomp, with `baserom/us2/` dumps (boot + 27 level programs) made by its own `tools/levels.py dump --version us2`.
  - `tools/dec/`: Node decoding tools copied from the first game's pack.
  - `captures/`: openrac.dev mod pages as text, `openrac-llms-full.txt`, OpenRAC port docs (KNOWN_ISSUES.md, RAC2_NOTES.md).
  - `S007-*-extraction.md`: own-words extractions of Fandom pages.
  - `raw/`: owner paste files (see `relay/requests.md`).
- Rebuild: `chdman extractcd -i <chd> -o rc2.cue -ob rc2.iso`; `git clone --depth 1 https://github.com/OpenRAC/rac2-decomp`, copy the ISO to `baserom/SCUS_972.68_v2.00.iso`, run `python -I tools/levels.py dump --version us2`. Fandom pages re-read in the in-app browser through the wiki API (revision IDs below are the ones read).
- Availability: present on the owner's PC (2026-12-22).

## Sources

### D001 — Owner's disc image (NTSC-U v2.00, SCUS-97268)
- `Downloads\ratchetclankgoingcommando.chd` (CHD SHA-1 d2f1ec3c4ba8c291e11890daaebab211ee995145) → `rc2.iso`, 3,824,615,424 bytes, SHA-256 eda31b4519d16014164090e8a36733af63ef8e458a96d37d6054b65c00ec6e72 (= rac2-decomp `us2` and OpenRAC `rac2/ntsc2`). SYSTEM.CNF `VER = 2.00`, `VMODE = NTSC`.
- Dumps: all 28 programs equal the decomp's `config/programs.tsv` SHA-1s (2026-12-22). Decoded tables: `data.md`.

### D002 — OpenRAC rac2-decomp
- https://github.com/OpenRAC/rac2-decomp (mirror of git.openrac.dev), commit 5a72676 (2026-12-22). 100% code matched. Primary version USA v1.01; v2.00 from the same tree (`src/us2/`, `config/us2/`).
- Reviewed: README, docs/build/versions.md, docs/build/levels.md. Further reading: `data.md`.
- Independence: primary evidence (the game's own code).

### D003 — OpenRAC launcher, port and mods
- github.com/OpenRAC/OpenRAC (README, games/README.md, games/rac2/README.md and game.json, baserom/README.md, docs/port/KNOWN_ISSUES.md, docs/port/RAC2_NOTES.md), openrac.dev/llms-full.txt, openrac.dev/mods pages for NG++ 0.6.23, Steam Deck Pack 0.3.1, Difficulty 1.5.2, Ammo at the most 1.2.0, Boldan Nanotech at any hour 1.0.0, Encore 0.5.21, Cutscene Manager 0.2.1, Dead Aim 0.4.3. Accessed 2026-12-22. Capture: `captures/`. Claims: `device-compat.md`, `mods.md`.

### S007 — Ratchet & Clank Wiki (Fandom), Going Commando pages
- Read 2026-12-22 in the in-app browser (wiki API). 344 pages fetched: every member of the Going Commando categories for missions (75), side missions, skill points, space combat, arena challenges, hoverbike races, weapons, gadgets, items, locations, bosses, armor, Star Explorer upgrades, trophies; plus the platinum bolt, skill point, Nanotech boost, vendors, Challenge mode, Special menu, Ship Shack, armor, controls and hoverbike racing pages.
- Extractions (own words): F01 skill points (30), F02 platinum bolts (40), F03 Nanotech Boosts (10), F04 vendors and prices, F05 Challenge Mode.
- Not yet reviewed: mission walkthrough prose (many mission pages are stubs without infobox data), arena/race/space-combat prizes (on the parent pages Galactic Gladiators, Megacorp Games, Hoverbike racing), Special menu, Ship Shack, armor.
- Capture: none beyond extractions (the page text can't be saved from the browser to disk; re-read through the API).
- Independence: community wiki; independent of the GameFAQs authors as far as known.

### S004 — Gbness (Richard Beast), FAQ/Walkthrough, Version Final (2006-08-05)
- Owner paste 2026-12-22 from the Supercheats walkthrough list → `source-notes/raw/S004-gbness-walkthrough-p01.md` (4,879 lines, complete: walkthrough VIIIa–z, collectibles, puzzle solutions, Challenge Mode).
- Extraction: `source-notes/S004-gbness-extraction.md`. Used by stages.md and missables.md.
- The main walkthrough. The second, independent route source is S007. Shotgunnova's guide was unavailable: the site links both list entries to this one (owner, 2026-12-22). GameFAQs is blocked for the agent.

### S001 — Mattias, short FAQ (Supercheats walkthrough01.txt, 2004)
- Owner paste → `raw/S001-mattias-faq-p01.md`. 4 kB: cheats, last-boss notes, Hypnomatic parts. Minor.

### S003 — Suicidal Lemmings, Monsterpedia (Supercheats walkthrough03.txt, 2004)
- Owner paste → `raw/S003-suicidal-lemmings-monsterpedia-p01.md`. Enemy list; reference for enemy and boss names.

### S008 — RetroAchievements game 3072
- 199 achievements, 1,182 points, set by zizom. Owner paste 2026-12-22 → `raw/R-A01-retroachievements-3072-p01.md`, parsed to `source-notes/data/ra-set.json` and `coverage.json` achievements (ids `ra-<name slug>`). Comments → `raw/R-A02-retroachievements-comments-p01.md` (method tips).

### Rejected or unavailable
- Supercheats walkthrough .txt files (Cloudflare 403). Almar's Guides (cheat codes and controls only). StrategyWiki (four stub pages). LP Archive (no Going Commando LP found at the guessed URL). psnprofiles (403).
