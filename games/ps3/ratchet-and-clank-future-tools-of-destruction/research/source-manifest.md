# Source manifest — Ratchet & Clank Future: Tools of Destruction

Private library: `source-notes/` (git-ignored). Accessed 2026-12-24. To restore: recapture the URLs on line 1 of each file in `source-notes/raw/` (Ratchet Galaxy by direct download; Fandom and GameRevolution in the in-app browser), re-paste the files listed in `relay/requests.md`, then run `npm run raw-map -- games/ps3/ratchet-and-clank-future-tools-of-destruction` (writes `source-notes/raw-map.md`).

| Id | Source | Location | Capture / review status | Used for |
|---|---|---|---|---|
| D01 | Owner's disc image, USA `BCUS98127` v02.00 | source-notes/data/ | Decoded separately; see `data.md` | Primary evidence for game data |
| D01-EBOOT | Owner-decrypted executable `EBOOT.elf` (RPCS3, 2026-12-25; SHA-256 0ee9a841…2468c) | source-notes/data/eboot/ | Read with `source-notes/tools/eboot/`; see `data.md` §13 and `confirm-code.md` | Skin/skill point/cheat tables, CM save, arena prize rule, multiplier, O2 Mask, Convict code |
| S001 | Darren Kuzela (HellViper69), FAQ/Walkthrough v6.0 final, posted 2008-01-10: https://www.gamerevolution.com/guides/39639-ratchet-clank-future-tools-of-destruction-faq-walkthrough (also GameFAQs 50670) | source-notes/raw/S001-gamerevolution-faq-p01.md | raw, complete (in-app browser; WebFetch 403). **Reviewed in full 2026-12-24** (walkthrough L819-3619, skill points L3621-4641, gold bolts L4645-5257, holo-plans L5261-5513, cheats/skins L5517-5639) → stages.md, systems.md, missables.md | Walkthrough 1: story route, skill points, gold bolts, holo-plans, cheats/skins |
| S002 | Tim van der Meij (PieingDutchman), Completist Game Guide v1.02 (2014; PAL build): https://gamefaqs.gamespot.com/ps3/932369-ratchet-and-clank-future-tools-of-destruction/faqs/51688 | source-notes/raw/S002-walkthrough-pieingdutchman-p01.md | raw, complete (owner paste P01, 5,724 lines). **Reviewed in full 2026-12-24** (mechanics L300-431, walkthrough L462-4868, arena L2152-2274 and L3405-3566, Challenge Mode L4876-4977, general skill points L4986-5183, cheats L5191-5314, skins L5320-5372, FAQ L5551-5701) → stages.md §G, to-confirm.md, rates.md, missables.md, systems.md, difficulty.md | Walkthrough 2: planet-by-planet check, arena prizes, CM rules |
| S003 | Josh Simmons (PS2Marinerfan), Skill Point FAQ v1.95 (2008-01-31): https://gamefaqs.gamespot.com/ps3/932369-ratchet-and-clank-future-tools-of-destruction/faqs/50619 | source-notes/raw/S003-skill-points-ps2marinerfan-p01.md | raw, complete (owner paste P02). **Reviewed in full 2026-12-24**: 60 skill points, values, methods, extras list → stages.md §D, §F; to-confirm.md T-SP. Not fully independent of S001 (credits HellViper69 among its contributors) | Skill point list, values and methods |
| S004 | Brian Cook (outsider90909), Weapons/Holo-Plan FAQ v1.65 (2007, hosts cbt711's holo-plan list): https://gamefaqs.gamespot.com/ps3/932369-ratchet-and-clank-future-tools-of-destruction/faqs/50639 | source-notes/raw/S004-weapon-faq-outsider90909-p01.md | raw, complete (owner paste P03). **Reviewed in full 2026-12-24**: levelling rules, 15 upgrade grids (all tree totals match `mods.csv`), base and Omega prices (all match `vendor.csv`), Omega power, holo-plans and RYNO, CM multiplier → to-confirm.md T-WXP/T-OMEGA/T-MULT, rates.md R3, systems.md | Weapon levels, upgrade grids, Omega, holo-plans |
| RG01 | Ratchet Galaxy, skill points: https://ratchet-galaxy.com/en/games/ps3/ratchet-and-clank-future-tools-of-destruction/solutions/skill-points | source-notes/raw/RG01-skill-points-p01.md | raw; reviewed in full 2026-12-24 (60 skill points, agrees with S001/W07) | Skill points |
| RG02 | Ratchet Galaxy, gold bolts (`/solutions/gold-bolts`); states it came from the Ratchet wiki, so **not independent of W08** | source-notes/raw/RG02-gold-bolts-p01.md | raw; counts checked against data only (not independent of W08) | Gold bolts |
| RG03 | Ratchet Galaxy, holo-plans (`/solutions/holo-plans`) | source-notes/raw/RG03-holo-plans-p01.md | raw; counts checked only | Holo-plans |
| RG04 | Ratchet Galaxy, 16 weapon pages (`/inventory/weapons/*`) | source-notes/raw/RG04-weapons-p01.md | raw; not yet reviewed (prices and tree totals taken from D01 instead) | Prices, per-level stats, Raritanium upgrade costs |
| RG05 | Ratchet Galaxy, device pages | source-notes/raw/RG05-devices-p01.md | raw; not yet reviewed (device list from D01) | Devices |
| RG06 | Ratchet Galaxy, armour and gadget pages | source-notes/raw/RG06-armour-gadgets-p01.md | raw; gadget/armour acquisition lines reviewed 2026-12-24 | Armour, gadgets |
| RG07 | Ratchet Galaxy, 18 location pages (partly from the wiki) | source-notes/raw/RG07-locations-p01.md | raw; not yet reviewed | Per-planet vendor items and collectibles |
| W01 | Fandom: Raritanium (rev. 2026-12-16) | source-notes/raw/W01-raritanium-p01.md | raw (wikitext); ToD section reviewed 2026-12-24 | Upgrade system |
| W02 | Fandom: game page (rev. 2026-12-12) | source-notes/raw/W02-ratchet-clank-future-tools-of-destruction-p01.md | raw; gameplay and cut-content sections reviewed 2026-12-24 | Overview, scope |
| W03 | Fandom: Smuggler | source-notes/raw/W03-smuggler-p01.md | raw; ToD section reviewed 2026-12-24 | Leviathan soul trades |
| W04 | Fandom: Challenge mode (series page) | source-notes/raw/W04-challenge-mode-p01.md | raw; ToD section and GC multiplier table reviewed 2026-12-24 (the table is Going Commando's) | Challenge Mode |
| W05 | Fandom: Holo-plan (series page) | source-notes/raw/W05-holo-plan-p01.md | raw; ToD lines reviewed | Holo-plans |
| W06 | Fandom: Imperial Fight Festival | source-notes/raw/W06-imperial-fight-festival-p01.md | raw; reviewed in full 2026-12-24 (18 challenges, prize tiers) | Arena challenge list; Challenge Mode multiplier method |
| W07 | Fandom: skill points list | source-notes/raw/W07-tools-of-destruction-skill-points-p01.md | raw; table and per-point notes reviewed 2026-12-24 (table = 60 rows, 750 points; lead sentence says 55) | Skill points |
| W08 | Fandom: gold bolt locations | source-notes/raw/W08-tools-of-destruction-gold-bolt-locations-p01.md | raw; not yet reviewed (gold bolt locations from S001 + data) | Gold bolts |
| W09 | Fandom: Bolts (series page) | source-notes/raw/W09-bolts-p01.md | raw; ToD lines reviewed (no ToD multiplier rule) | Multiplier |
| W10 | Fandom: RYNO IV | source-notes/raw/W10-ryno-iv-p01.md | raw; reviewed in full 2026-12-24 | RYNO |
| W11 | Fandom: Leviathan soul | source-notes/raw/W11-leviathan-soul-p01.md | raw; reviewed in full 2026-12-24 | Souls |
| W12 | Fandom: Difficulty (series page) | source-notes/raw/W12-difficulty-p01.md | raw; ToD section reviewed 2026-12-24 | No difficulty setting; hidden dynamic difficulty |
| W13 | Fandom: holo-plan locations | source-notes/raw/W13-tools-of-destruction-holo-plan-locations-p01.md | raw; intro reviewed (locations from S001 + data) | Holo-plans |
| W14 | Fandom: armor | source-notes/raw/W14-tools-of-destruction-armor-p01.md | raw; reviewed in full 2026-12-24 | Armour |
| W15 | Fandom: Special bolts | source-notes/raw/W15-special-bolts-p01.md | raw; ToD section reviewed 2026-12-24 | Gold bolt totals and rewards |
| W16 | Fandom: Extras menu | source-notes/raw/W16-tools-of-destruction-extras-menu-p01.md | raw; reviewed in full 2026-12-24 | Cheats, skins, concept art, cinematics |
| W17 | Fandom: vendors | source-notes/raw/W17-tools-of-destruction-vendors-p01.md | raw; intro and pricing table head reviewed 2026-12-24 | Vendor stock and prices |
| C01 | RPCS3 wiki page for the game (runtime; see `device-compat.md`) | source-notes/raw/P04-rpcs3-wiki-tod-p01.md | captured (owner paste P04); reviewed in full 2026-12-24 | Runtime settings |
| C02 | RPCS3 forum thread 197862 (see `device-compat.md`) | source-notes/raw/P05-rpcs3-forum-bcus98127-p01.md | captured (owner paste P05), page 1; page 2 in `P06-rpcs3-forum-bcus98127-p02.md` (owner paste P06); both reviewed in full 2026-12-24 | Runtime reports |

## Gaps

- Second complete walkthrough: S002, captured and reviewed 2026-12-24 (PAL build; mission names and some cheat thresholds differ from the USA disc, `stages.md` §F).
- No dedicated source found for Challenge Mode bolt or Raritanium farming: only W06 (arena method for the multiplier) and old GameFAQs board posts (Sargasso; not captured).
- No 100% speedrun route or missables list captured (speedrun.com guides return 403).
- Skill point total settled 2026-12-24: 60 (750 points); see `stages.md` §D.
- Fandom per-mission pages not captured.
