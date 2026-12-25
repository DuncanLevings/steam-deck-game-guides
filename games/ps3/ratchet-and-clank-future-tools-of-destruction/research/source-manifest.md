# Source manifest — Ratchet & Clank Future: Tools of Destruction

Private library: `source-notes/` (git-ignored). Accessed 2026-12-24. To restore: recapture the URLs on line 1 of each file in `source-notes/raw/` (Ratchet Galaxy by direct download; Fandom and GameRevolution in the in-app browser), re-paste the files listed in `relay/requests.md`, then run `npm run raw-map -- games/ps3/ratchet-and-clank-future-tools-of-destruction` (writes `source-notes/raw-map.md`).

| Id | Source | Location | Capture / review status | Used for |
|---|---|---|---|---|
| D01 | Owner's disc image, USA `BCUS98127` v02.00 | source-notes/data/ | Decoded separately; see `data.md` | Primary evidence for game data |
| S001 | Darren Kuzela (HellViper69), FAQ/Walkthrough v6.0 final, posted 2008-01-10: https://www.gamerevolution.com/guides/39639-ratchet-clank-future-tools-of-destruction-faq-walkthrough (also GameFAQs 50670) | source-notes/raw/S001-gamerevolution-faq-p01.md | raw, complete (in-app browser; WebFetch 403). Headings and contents checked only | Walkthrough 1: story route, skill points, gold bolts, holo-plans, cheats/skins |
| S002 | PieingDutchman, walkthrough v1.02 (GameFAQs 51688) | source-notes/raw/S002-walkthrough-pieingdutchman-p01.md | blocked; paste P01 | Walkthrough 2 |
| S003 | PS2Marinerfan, Skill Point FAQ (GameFAQs 50619) | source-notes/raw/S003-skill-points-ps2marinerfan-p01.md | blocked; paste P02 | Skill point methods |
| S004 | outsider90909, Weapon FAQ v1.65 (GameFAQs 50639) | source-notes/raw/S004-weapon-faq-outsider90909-p01.md | blocked; paste P03 | Weapon levels, upgrade grid, holo-plans |
| RG01 | Ratchet Galaxy, skill points: https://ratchet-galaxy.com/en/games/ps3/ratchet-and-clank-future-tools-of-destruction/solutions/skill-points | source-notes/raw/RG01-skill-points-p01.md | raw (page text) | Skill points |
| RG02 | Ratchet Galaxy, gold bolts (`/solutions/gold-bolts`); states it came from the Ratchet wiki, so **not independent of W08** | source-notes/raw/RG02-gold-bolts-p01.md | raw | Gold bolts |
| RG03 | Ratchet Galaxy, holo-plans (`/solutions/holo-plans`) | source-notes/raw/RG03-holo-plans-p01.md | raw | Holo-plans |
| RG04 | Ratchet Galaxy, 16 weapon pages (`/inventory/weapons/*`) | source-notes/raw/RG04-weapons-p01.md | raw | Prices, per-level stats, Raritanium upgrade costs |
| RG05 | Ratchet Galaxy, device pages | source-notes/raw/RG05-devices-p01.md | raw | Devices |
| RG06 | Ratchet Galaxy, armour and gadget pages | source-notes/raw/RG06-armour-gadgets-p01.md | raw | Armour, gadgets |
| RG07 | Ratchet Galaxy, 18 location pages (partly from the wiki) | source-notes/raw/RG07-locations-p01.md | raw | Per-planet vendor items and collectibles |
| W01 | Fandom: Raritanium (rev. 2026-12-16) | source-notes/raw/W01-raritanium-p01.md | raw (wikitext) | Upgrade system |
| W02 | Fandom: game page (rev. 2026-12-12) | source-notes/raw/W02-ratchet-clank-future-tools-of-destruction-p01.md | raw | Overview, scope |
| W03 | Fandom: Smuggler | source-notes/raw/W03-smuggler-p01.md | raw | Leviathan soul trades |
| W04 | Fandom: Challenge mode (series page) | source-notes/raw/W04-challenge-mode-p01.md | raw | Challenge Mode |
| W05 | Fandom: Holo-plan (series page) | source-notes/raw/W05-holo-plan-p01.md | raw | Holo-plans |
| W06 | Fandom: Imperial Fight Festival | source-notes/raw/W06-imperial-fight-festival-p01.md | raw | Arena challenge list; Challenge Mode multiplier method |
| W07 | Fandom: skill points list | source-notes/raw/W07-tools-of-destruction-skill-points-p01.md | raw | Skill points |
| W08 | Fandom: gold bolt locations | source-notes/raw/W08-tools-of-destruction-gold-bolt-locations-p01.md | raw | Gold bolts |
| W09 | Fandom: Bolts (series page) | source-notes/raw/W09-bolts-p01.md | raw | Multiplier |
| W10 | Fandom: RYNO IV | source-notes/raw/W10-ryno-iv-p01.md | raw | RYNO |
| W11 | Fandom: Leviathan soul | source-notes/raw/W11-leviathan-soul-p01.md | raw | Souls |
| W12 | Fandom: Difficulty (series page) | source-notes/raw/W12-difficulty-p01.md | raw | No difficulty setting; hidden dynamic difficulty |
| W13 | Fandom: holo-plan locations | source-notes/raw/W13-tools-of-destruction-holo-plan-locations-p01.md | raw | Holo-plans |
| W14 | Fandom: armor | source-notes/raw/W14-tools-of-destruction-armor-p01.md | raw | Armour |
| W15 | Fandom: Special bolts | source-notes/raw/W15-special-bolts-p01.md | raw | Gold bolt totals and rewards |
| W16 | Fandom: Extras menu | source-notes/raw/W16-tools-of-destruction-extras-menu-p01.md | raw | Cheats, skins, concept art, cinematics |
| W17 | Fandom: vendors | source-notes/raw/W17-tools-of-destruction-vendors-p01.md | raw | Vendor stock and prices |
| C01 | RPCS3 wiki page for the game (runtime; see `device-compat.md`) | source-notes/raw/P04-rpcs3-wiki-tod-p01.md | blocked; paste P04 | Runtime settings |
| C02 | RPCS3 forum thread 197862 (see `device-compat.md`) | source-notes/raw/P05-rpcs3-forum-bcus98127-p01.md | blocked; paste P05 | Runtime reports |

## Gaps

- Second complete walkthrough awaits P01 (StrategyWiki has only a front page and an empty Walkthrough; no IGN, Gamer Guides or Ratchet Galaxy walkthrough turned up).
- No dedicated source found for Challenge Mode bolt or Raritanium farming: only W06 (arena method for the multiplier) and old GameFAQs board posts (Sargasso; not captured).
- No 100% speedrun route or missables list captured (speedrun.com guides return 403).
- Skill point totals differ by source (W07 states 55; RG01 appears to list more). Settle from D01.
- Fandom per-mission pages not captured.
