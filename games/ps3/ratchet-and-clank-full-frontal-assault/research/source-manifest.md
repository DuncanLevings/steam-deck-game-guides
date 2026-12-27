# Source manifest — Ratchet & Clank: Full Frontal Assault

Private library: `source-notes/` (git-ignored). Accessed 2026-12-26. Third-party captures are in `source-notes/captures/<site>/`. Each file has its URL on line 1 and a capture note on line 2. The Fandom folder has an `_index.tsv` (file, title, revision, length). Owner pastes go in `source-notes/raw/`. The original-words digest is `source-notes/facts.md`.

**To restore:**
- Fandom: open any wiki page in the built-in browser. From the page, fetch `api.php?action=query&prop=revisions&rvprop=content|ids|timestamp&rvslots=main&formatversion=2&redirects=1&format=json&titles=A|B|…` (40 titles per call). The titles come from `list=categorymembers` on the `Category:* in Full Frontal Assault` categories (weapons, enemies, walkthroughs, locations, gadgets, trophies, skill points, DLC) plus `Category:Full Frontal Assault` and `Category:Defenses`. A large result is saved to a tool-results file; the result is a JSON string inside JSON, so parse twice and cut the "(captured at origin …)" trailer before splitting. curl and WebFetch are refused (403/402).
- Ratchet Galaxy, IGN, PlatPursuit, VGTimes, CheatCC: plain `curl` with a browser user agent, then HTML to text.
- RPCS3 GitHub and the RPCN repository: `gh api`. RPCS3 compatibility API: plain curl. RPCN community sheet: Google Sheets `/export?format=csv`.
- Re-paste the files listed in `relay/requests.md`.

| Id | Source | Location | Capture / review status | Used for |
|---|---|---|---|---|
| D01 | Owner's disc, USA `BCUS98380` v01.00, updates 01.04 and 01.05 | source-notes/data/ | Decoded by the data pass (`data.md`, disc v01.00 only; the updates are not decoded). Cross-checked in `stages.md` §E and `systems.md` | Primary evidence |
| W-L | Fandom per-level walkthroughs: Starship Phoenix II, Korgon Refinery, Hidden City of Balkai, GrummelNet Plasma Harvester, Balkai Snow Storm, Zurgo's Lair of Doom | captures/fandom/F024-F029 (F054 is a duplicate of F027) | raw wikitext. **Fully reviewed 2026-12-26** | **Walkthrough 1** (the only complete written walkthrough found) |
| W-H | Fandom hub pages: game page (F013), trophies (F015), skill points (F016, 117 entries), gold bolts (F017), multiplayer (F018), menu transcript (F022), controls (F023), Q-Force/promotions (F030), Defenses (F053), Challenge mode (F060), Difficulty (F061), Special bolts (F063) | captures/fandom/ | **Reviewed:** F013 Gameplay, DLC and Version updates; F015 full; F016 unlock table, intro and multiplayer/rank/Insomniac rows; F018 modes, ranks, custom unlocks, skins; F022 full; F030 FFA section; F053 full; F060 intro; F061 (no FFA section); F063 FFA section. F017 not reviewed (RG has the same text). The menu transcript copies in-game text, so it is not independent of D01 | Counts, trophy methods, prices, skins, patches |
| W-X | Fandom weapons (12), gadgets (3), enemies (15), locations, Hacker, Teleporter, Bolts, Node, Base, PDC | captures/fandom/ (rest of `_index.tsv`); Node, Base, PDC, Box Breaker read in the browser only | Weapon infobox `ffa` fields (where found, base and max ammo) extracted. Enemy pages: brawler and tank spot-checked. The rest not reviewed | Weapon availability per level, enemy list |
| RG | Ratchet Galaxy: gold bolts, skill points, trophies — https://ratchet-galaxy.com/en/games/ps3/ratchet-and-clank-full-frontal-assault/solutions/ | captures/ratchet-galaxy/RG-*.md (+ html/) | raw. Reviewed in full. **The gold bolt page says it was written for the Fandom wiki, so it is not independent of W.** The skill point list (117) matches W-H F016 in count and names; its origin is not stated | Gold bolt locations (20), skill point list |
| IGN | IGN wiki guide, competitive mode only (Robert Stewart, David Lee, walter6869, April 2013): https://www.ign.com/wikis/ratchet-clank-full-frontal-assault | captures/ign/I01-I18 (body text only; I02 "Gameplay" redirected) | raw. **Reviewed in full.** No campaign walkthrough | PvP rules, solo custom game, PSN-only matchmaking, PvP prices |
| T01 | PlatPursuit trophy list NPWR03529_00 | captures/trophies/T01-platpursuit.md | raw. Read: grades and PSN/PP rarity per trophy | Rarity (Hero Academy 10.1% PSN) |
| T02 | VGTimes trophy list (Russian) | captures/trophies/T02-vgtimes-ru.md | raw. Not reviewed (list only) | Backup list |
| T03 | CheatCC FFA trophy list | captures/trophies/T03-cheatcc.md | raw. Trophy names only | Backup list |
| GH | RPCS3 GitHub: issues 18390 (FFA invitations tested on RPCN, 2026-03-18), 19744, 19651, 19678, 15440; PR 18413 (message overlay, merged 2026-03-20) | captures/rpcs3/GH-*.md | raw | RPCN evidence (18390); device notes are the device pass's |
| RPCN | RipleyTom/rpcn repository: `servers.cfg`, `server_redirs.cfg`, `scoreboards.cfg` (read 2026-12-26) | captures/rpcs3/*.cfg | raw. NPWR03529 is in none of them (they only list games needing more than one server or world, redirects and custom scoreboards, so absence proves nothing) | RPCN support |
| RSH | Community RPCN compatibility sheet, Google Sheets `1Xp-662d12W13CZSzSiaBfB4BHwU2PyOFMdp_W4sA5Bo` | captures/rpcs3/rpcn-community-sheet.csv | raw. FFA is **not listed**; All 4 One is listed as not working online | RPCN support |
| API | RPCS3 compatibility API, BCUS98380 and BCES01594 | captures/rpcs3/compat-api-BCUS98380.json | raw. Ingame, 2018-09-29, thread 182647, `network: 0` (the device pass found 0 for every sampled title) | Status |
| P-DEV-01, 02, 03 | RPCS3 wiki page, forum thread 182647, RPCN list on the wiki | raw/ | **blocked** (403), paste files made by the device pass | Device and RPCN |
| P-DEV-05 | RPCS3 forum thread 207423, "Ratchet & Clank multiplayer question" | raw/P-DEV-05-rpcs3-forum-rc-multiplayer-207423.md | **blocked** (403 to curl and WebFetch), paste file created | Whether R&C online works over RPCN |
| P-DEV-06 | rpcs3.net/rpcn | raw/P-DEV-06-rpcs3-rpcn-page.md | **blocked** (Cloudflare check), paste file created | RPCN game list and status |
| P01 | PSNProfiles FFA trophy page and any guide | raw/P01-psnprofiles-ffa-trophies.md | **blocked** (403), paste file created (search link: the game id is unknown) | Trophy tips, solo custom-match reports, Ironmadman rates |
| P02 | PlayStationTrophies.org FFA guide | raw/P02-playstationtrophies-ffa-guide.md | **blocked** (403), paste file created | Second trophy roadmap |
| R01 | Relay: online trophies offline/solo, RPCN, Ironmadman rate | relay/R01-online-trophies.prompt.md | open | Settles OT1-OT5 in `systems.md` §T |

## Gaps

- **No GameFAQs guide exists** for the PS3 or the Vita version (indexes 672375 and 684598 list none, 2026-12-26). PowerPyx has no guide (404). The only complete written walkthrough is the Fandom set (W-L). The second source for the route is the decoded disc (D01, `data.md`), as the research gate allows.
- IGN covers only competitive mode.
- No source in the library times a grind or measures hoverboot speed (Ironmadman). See `rates.md`.
- Exophase (403), PSNProfiles (403) and PlayStationTrophies (403) refuse agents.
- Not captured: the Fandom DLC pages (they redirect to the multiplayer skins table), the per-skill-point pages (all redirect to F016), the Fandom script (F021, captured but not reviewed).

## New sites for the registry

- GameFAQs ids 672375 (PS3) and 684598 (Vita): no guides.
- RPCN facts: `gh api repos/RipleyTom/rpcn/contents/servers.cfg` and the community sheet CSV read without a block; rpcs3.net/rpcn is behind Cloudflare.
- IGN's FFA wiki is competitive-only; plain curl reads it.

## Owner pastes (2026-12-26)

| ID | Source | Coverage | Notes |
|---|---|---|---|
| P-DEV-01 | RPCS3 wiki game page | settings with reasons | in `device-compat.md` |
| P-DEV-02 | RPCS3 forum thread 182647 | 3 posts, 2017–2018 | historical only |
| P01 | PSNProfiles trophy list (PS3) | 23 trophy texts and earn rates | matches the disc text; no guide or tips on the page |
| P02 | PlayStationTrophies | none | page returns 404; no guide there |
