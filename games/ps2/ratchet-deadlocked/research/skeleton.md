# Route skeleton — Ratchet: Deadlocked (PS2 NTSC-U v1.00, PCSX2)

Stage 3, 2026-12-23. **Waiting on the owner.** Story on Hero (phases 01-20), then Challenge Mode on Exterminator (21-42). Stubs are in `phases/` and `handbook/`; planned steps sit in each phase's `<!-- Planned steps -->` comment with the coverage ids they close. Generator (private): `source-notes/tools/skeleton/` (`node gen.cjs <pack>`; it fails if any coverage id is unplaced or doubled). Check: **437/437 ids placed once** (133 RA + 304 collectibles). `npm run validate`: 0 errors; only the expected empty-section and not-mapped warnings.

## Handbook
| Topic | Covers |
|---|---|
| 01-links | kept as is |
| 02-basics | Deck controls, HUD and menus, the challenge loop, health and Nanotech, saving and restarting, difficulty in brief |
| 03-difficulty | the five settings, Hero vs Exterminator numbers, always declining the lower-difficulty offer, CM planet factors, what needs Exterminator |
| 04-challenges-and-dread-points | challenges, planet order and gates, Dread Points, prizes on replays, medals and ranks, run traps |
| 05-weapons-and-mods | ten weapons, V1-V10, Omega and alpha mods, moving mods, buying order |
| 06-bots-and-wrench | bots, d-pad orders, Al's shop, seven wrench tiers |
| 07-vehicles-and-gadgets | Landstalker, Hoverbike, Puma, Hovership, four gadgets |
| 08-skill-points | condition types, run planning, the return trip, cheats |
| 09-challenge-mode-and-money | what CM keeps, bolt multiplier, Megas and V99, alpha mods for sale, Endzone farm, money plan |
| 10-cards-skins-and-stats | six cards and when they are awarded, skins and stars, kill statistics |

No topic is spoiler-gated (`firstSeen`): story phases link to the Challenge Mode and card topics (leave the Harbinger, Dread Point top-up). Late details get `:spoiler[]` when written.

## Phases
| Phase | Title | Est | Coverage ids |
|---|---|---|---|
| 00-setup | Setup (PCSX2) | 45m | 0 |
| 01-boot-camp-marauder | Boot Camp and the Marauder rank | 45m | 16 |
| 02-catacrom-four | Catacrom Four | 70m | 22 |
| 03-sarathos | Sarathos | 60m | 18 |
| 04-kronos-cathedral | Kronos: into the Cathedral | 55m | 10 |
| 05-kronos-showdown | Kronos: Showdown with Shellshock | 50m | 10 |
| 06-avenger-tournament | Avenger Tournament | 45m | 10 |
| 07-shaar-deathbowl | Shaar: the main challenges | 65m | 18 |
| 08-shaar-sides | Shaar: the side challenges | 45m | 7 |
| 09-orxon | Orxon | 75m | 21 |
| 10-crusader-tournament | Crusader Tournament | 65m | 12 |
| 11-valix-belt | The Valix Belt | 70m | 16 |
| 12-valix-sides-return | Valix sides and the return trip | 75m | 18 |
| 13-torval | Planet Torval | 65m | 19 |
| 14-vindicator-tournament | Vindicator Tournament | 50m | 8 |
| 15-stygia | Stygia | 65m | 20 |
| 16-maraxus | Maraxus | 75m | 17 |
| 17-liberator-tournament | Maraxus sides and the Liberator Tournament | 80m | 14 |
| 18-ghost-station | Ghost Station | 75m | 20 |
| 19-story-wrap-up | Story wrap-up | 40m | 3 |
| 20-vox | Gleeman Vox | 45m | 1 |
| 21-cm-start | CM: the Marauder challenges | 60m | 5 |
| 22-cm-catacrom | CM: Catacrom Four | 70m | 15 |
| 23-cm-sarathos | CM: Sarathos | 55m | 7 |
| 24-cm-kronos | CM: Kronos | 80m | 12 |
| 25-cm-avenger | CM: Avenger Tournament | 45m | 7 |
| 26-cm-shaar | CM: Shaar | 65m | 8 |
| 27-cm-orxon | CM: Orxon | 55m | 9 |
| 28-cm-crusader | CM: Crusader Tournament | 55m | 7 |
| 29-cm-farm-1 | Endzone farm 1: Harbinger and the farm Megas | 45m | 7 |
| 30-cm-valix | CM: the Valix Belt | 55m | 9 |
| 31-cm-torval | CM: Planet Torval | 50m | 8 |
| 32-cm-farm-2 | Endzone farm 2: four more Megas | 45m | 6 |
| 33-cm-vindicator | CM: Vindicator Tournament | 50m | 7 |
| 34-cm-stygia | CM: Stygia | 40m | 5 |
| 35-cm-maraxus | CM: Maraxus | 55m | 7 |
| 36-cm-farm-3 | Endzone farm 3: the last Megas | 45m | 3 |
| 37-cm-liberator | CM: Liberator Tournament | 55m | 10 |
| 38-cm-ghost-station | CM: Ghost Station | 45m | 6 |
| 39-cm-vox | CM: Gleeman Vox | 55m | 7 |
| 40-cm-farm-4 | Endzone farm 4: V99 and a million bolts | 60m | 2 |
| 41-cm-alpha-and-speed | Alpha mods and the weapon achievements | 60m | 3 |
| 42-cm-final | Skins and kill counts | 60m | 7 |

**Total: about 41 h** (setup 45m, story 20h15m, Challenge Mode 20h05m). rates.md budgets 15-20 h each for story and CM; the story sits at the top of that because every skill point is done on Hero, with no lowered difficulty. The longest phase is 80 minutes.

Phase design:
- One phase per planet or tournament. Planets with more than about 75 minutes of play are split: Kronos (two halves around the Shellshock fights), Shaar (main chain, then sides), Valix (main chain, then sides plus the Sarathos and Kronos return trip), Maraxus (main chain, then its sides ahead of the Liberator Tournament).
- The eight Sarathos and Kronos skill points that need a later weapon or mod are taken in 12 (return trip). The three that need Exterminator are taken on the first CM win of their planet (22, 27, 31).

## Big grinds
| Grind | Where | Optional? |
|---|---|---|
| Dread Point top-up to 407,000 (second wins of three sides) | 19 | Required: Ace Hardlight card, if CM does not carry the totals |
| Story bolt check (replay a top-prize challenge if short) | 14 | Optional; skip if drops cover the story list (verify) |
| Endzone farm, about 23 M bolts at the 10 M/h budget | 29, 32, 36 (interleaved after Crusader, Torval and Maraxus), then 40-41 | Required for 100%: Megas, Reactor card, V99, 100 alpha mods, Speed mods, 1 M held. Skipping loses those items; the CM sweep alone pays 2.4 M. Phase 29 measures the real rate and replaces the budget |
| More weapons to V99, max health toward the CM cap | 40 | Optional strength only; no item needs it |
| Alpha mods to 100 owned | 41 | Required (RA) |
| Kill counters top-up | 42 | Required (six RA); amount depends on what carried over |

Farm phases total about 4 h including shopping and the achievement runs; pure farming at the budget rate is 2-3 h.

## Missables
| Risk | Handled in |
|---|---|
| Drunk For Joy Dropship trap; Dropship counts; Morph stalls; In A Row with an Omega mod | inside the step that plays each run (07, 09, 11-12, 15, 18, 24) |
| Ace Hardlight card: Dread Points must pass 399,999 | 19, before the finale |
| Control Level is one-way | 19: separate save slot before 20 |
| Slugga card: do not start another Challenge Mode after the CM credits | 39, with `missable=` |

Nothing else is permanently missable: every challenge replays at any time.

## Changes from stages.md
Placements that moved for money or timing (the generator for stages.md is unchanged; these are the route's choices):
- Harbinger, `ra-up-your-arsenal` and all ten Megas are bought in the farm phases (29, 32, 36), not at the planet whose CM flag opens them: CM starts with too few bolts for 1.75-3 M purchases. The flag order still decides which Megas can be bought first (verify).
- Shellshock card moves from CM Catacrom to 30 (first station return after the Harbinger). Reactor card to 38 (first return after the last Mega). Vox card to 32 (first station return after Hard Luck).
- `ra-you-re-the-hero-now` (50th Exterminator win) moves to 28 and `ra-you-re-exterminated` (75th) to 35: counting the 89 in route order, the 50th is the last Crusader win and the 75th falls in Maraxus. stages.md had C12 and C14.

## Device and 00-setup
PCSX2 (GameIndex compat 5; fixes for this serial apply automatically; 16:9 patch for CRC 9BFBCD42). OpenRAC's Deadlocked port only reaches the main menu: re-check when play starts. No Steam Deck report found, so performance is a `verify`. 00-setup plan: install PCSX2 and the owner's BIOS; add the disc and check serial and CRC; hardware renderer and the widescreen patch; a fresh memory card (no earlier saves); a Deck layout with R4 free; lockdown (unbind save-state, load-state, slot and rewind hotkeys, rewind and auto save state off); Steam shortcut; R4 guide switching (sleep and wake unchecked); in-game saves only; reset and clean exit through PCSX2's menu. Exact PCSX2 menu paths get researched for Stage 4.

## Mods
None. The 4K texture pack was left out at the gate.

## Exclusions
None. Nothing in the 133 RA achievements or 304 collectibles needs online or split-screen play. Cheats are cosmetic and not tracked; the Interior's 10 extra skill rows are outside the 165.

## Verify items carried into the phases
The 11 gate items: alpha mod source in the story (19, fallback 41); CM carry-over (21); Mega flag order (29); skin list and prices (42); cut rows absent from the menus (planet phases); High-Speed Hero and Weapon Roulette (10); Mini-Turret capacity (41); Exterminator unlock point (20); story money (14); farm rate (29); nanotech reaching 101 for the Eviscerator card (22).
