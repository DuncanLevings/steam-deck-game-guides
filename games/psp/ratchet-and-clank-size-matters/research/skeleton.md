# Route skeleton — Ratchet & Clank: Size Matters (PSP, USA UCUS-98633 v1.01, standalone PPSSPP)

Stage 3, 2026-12-24. **Waiting on the owner.** Story (phases 01-14), Challenge Mode 1 with the Treehouse and the first farm block (15-27), Challenge Mode 2 through Inside Clank (28-31), then the last farm block and levels in the CM2 save (32-38). Stubs are in `phases/` and `handbook/`; planned steps sit in each phase's `<!-- Planned steps -->` comment with the coverage ids they close. Generator (private): `source-notes/tools/skeleton/` (`node gen.cjs <pack> [--table|--map]`; writes the phase and handbook stubs and the `game.json` lists, and fails if any non-excluded coverage id is unplaced or placed twice, or a phase is over 90m). `source-notes/tools/sync_coverage.cjs` fills `coverage.json` steps from written steps in Stage 4. Check: **321/321 ids placed once** (105 achievements + 216 collectibles; `skin-dan` and `cheat-hardcore-mode` excluded). `npm run validate`: 0 errors for this pack; only the expected empty-section and not-mapped warnings.

## Run structure and totals

| Block | Phases | Time |
|---|---|---|
| Setup | 00 | 40m |
| Story: planets in order, cleanup before the finale | 01-14 | 13h05m |
| Challenge Mode 1: replay, Hyperborean, Treehouse, Titans, first farm block, RYNO | 15-27 | 16h25m (Treehouse 2h, farms 8h) |
| Challenge Mode 2: Chameleon armour, through Inside Clank | 28-31 | 3h50m |
| Final farm block, Titan V8, RYNOCERATOR | 32-38 | 10h |
| **Total** | 39 phases | **44h** |

Longest phase 90m (the farm phases). Every time is a planning budget from `rates.md` (no source times a grind or measures a bolt rate). rates.md puts the full plan at 30-45 h; this skeleton sits at the top because the farm block is budgeted by explicit arithmetic (below), not the 15-25 h CM line in rates.md §4, which does not add up once both runs are counted.

**Farm budget arithmetic (planning budget).** Challenge Mode must buy 28.1 M (12 Titans 10.55 M, RYNO 9.999 M, 10 CM mods 7.55 M) plus ammo (RYNO refill 250,000). Assumed: the two runs at x12 bring about 4.5 M; loops earn 1.25 M per hour (middle of rates.md's 1.0-1.5 M). That leaves about 24 M, roughly 19 h of loops; the skeleton carries 30m of measured loops (21) plus 11 farm phases of 90m (16.5 h), and Titan and RYNO XP come during the same loops. **The first CM farm session (21) measures bolts and minutes per loop; phases 22-37 are re-budgeted from that measurement** (add or drop farm phases before they are written; nothing else in the order changes).

## Phases

| Phase | Title | Est | Coverage ids |
|---|---|---|---|
| 00-setup | Setup | 40m | 0 |
| 01-pokitaru | Pokitaru | 40m | 14 |
| 02-ryllus | Ryllus | 45m | 16 |
| 03-kalidon | Kalidon | 70m | 29 |
| 04-metalis-arena | Metalis: the Clank arena | 70m | 24 |
| 05-giant-clank-dreamtime | Giant Clank and Dreamtime | 70m | 16 |
| 06-moo-metalis-return | Medical Outpost Omega and the Metalis bolt | 75m | 22 |
| 07-challax-orbit | Challax: Giant Clank in orbit | 30m | 3 |
| 08-technomite-city | Challax: Technomite City | 65m | 16 |
| 09-dayni-arena | Dayni Moon: the Clank arena | 60m | 25 |
| 10-dayni-moon | Dayni Moon and the Pokitaru crabs | 55m | 11 |
| 11-inside-clank | Inside Clank | 40m | 12 |
| 12-quodrona | Quodrona | 45m | 6 |
| 13-story-cleanup | Story cleanup | 80m | 41 |
| 14-quodrona-finale | The finale | 40m | 3 |
| 15-cm1-pokitaru | CM1: Pokitaru | 45m | 4 |
| 16-treehouse-1 | The Treehouse, part 1 | 60m | 5 |
| 17-cm1-ryllus-kalidon | CM1: Ryllus and Kalidon | 80m | 7 |
| 18-treehouse-2 | The Treehouse, part 2 | 60m | 4 |
| 19-cm1-metalis-dreamtime | CM1: Metalis and Dreamtime | 65m | 7 |
| 20-cm1-moo-challax | CM1: Medical Outpost Omega and Challax | 80m | 8 |
| 21-cm1-dayni | CM1: Dayni Moon and the first farm | 70m | 4 |
| 22-cm1-farm-1 | CM1: farm 1 | 90m | 2 |
| 23-cm1-farm-2 | CM1: farm 2 | 90m | 2 |
| 24-cm1-farm-3 | CM1: farm 3 | 90m | 0 |
| 25-cm1-farm-4 | CM1: farm 4 | 90m | 0 |
| 26-cm1-farm-5 | CM1: farm 5 and the RYNO | 90m | 2 |
| 27-cm1-finale | CM1: Inside Clank and the finale | 75m | 2 |
| 28-cm2-pokitaru-ryllus | CM2: Pokitaru and Ryllus | 50m | 1 |
| 29-cm2-kalidon-dreamtime | CM2: Kalidon to Dreamtime | 65m | 1 |
| 30-cm2-moo-challax | CM2: the outpost and Challax | 60m | 1 |
| 31-cm2-dayni-inside-clank | CM2: Dayni Moon and Inside Clank | 55m | 4 |
| 32-cm2-farm-1 | CM2: farm 1 | 90m | 2 |
| 33-cm2-farm-2 | CM2: farm 2 | 90m | 2 |
| 34-cm2-farm-3 | CM2: farm 3 | 90m | 5 |
| 35-cm2-farm-4 | CM2: farm 4 | 90m | 2 |
| 36-cm2-farm-5 | CM2: farm 5 | 90m | 1 |
| 37-cm2-farm-6 | CM2: farm 6 | 90m | 3 |
| 38-final-levels | Titan V8 and the RYNOCERATOR | 60m | 14 |

Phase design:
- Story: one phase per planet in story order, with each planet's titanium bolts, armour, races, arena and skill points on the first visit. Metalis splits into the arena (04) and the Giant Clank section, which joins Dreamtime (05); Challax splits into the orbit (07, with Giant Clank score retries) and Technomite City (08); Dayni splits into the arena (09, first, because the Mootator protects Wool Protest) and the planet (10). The Metalis titanium bolt joins MOO (06), right after the Polarizer.
- The story stops before the first Otto encounter (12) for the cleanup (13); the finale (14) holds Elite Annihilation, the last story skill point.
- Challenge Mode 1 follows the story order in pairs of planets. Treehouse phases (16, 18) are interleaved after the first two CM1 phases, because the Treehouse cheat needs all 25 skill points and Elite Annihilation (14) is the 25th.
- Titans are bought cheapest first as money arrives (15-23), the RYNO after the first farm block and before Quodrona (26) so it levels through the rest of the guide, then the two most expensive Titans (32-33) before the CM mods (34-37), so every Titan levels during the farms.
- CM1 is finished (27) before more farming because whether the game allows play after the credits is unconfirmed; everything CM1-only (Hyperborean, Treehouse) is done by then. CM2 goes only through Inside Clank (owner); the rest of the farming happens in that save, where Dayni, Metalis and Challax are open.

## Big grinds

| Grind | Where | Done when | Optional? |
|---|---|---|---|
| Story money (795,000: 9 weapons, 4 items, 13 mods) | route income; optional Dayni ship-crate loop in 13 | all bought before the finale | Loop optional (skip if income covered it; the weapons come first, mods wait); purchases required |
| Weapons to V4 | rotation all story; check in 13 | 12 weapons at V4 | Required (Titan purchase needs V4). Any short levels early in CM1 with catch-up XP; its Titan then waits |
| Nanotech 50 / 75 | 13 / 31 | 50; 75 | Required; normal play, no dedicated grind expected |
| CM money 28.1 M + ammo | 21 (measured), 22-26, 32-37 | every Titan, the RYNO and all 10 CM mods bought | Purchases required (100% and `ra-upgrade-matters`); each farm phase is skippable only in the sense that it delays its purchase |
| Titan V5-V8 (3.92 M XP), RYNO to RYNOCERATOR (1.43 M XP) | during farms; stragglers in 38 | all 12 Titans at V8; RYNOCERATOR | Required |
| Multiplier x12 | 21 | x12 once | Required (`ra-bolt-juggler`); the farm needs it anyway |
| Treehouse challenges | 16, 18 | four won, fifth checked | Required |

## Missables and order traps

Nothing in scope is permanently missable when story, CM1 and CM2 are all played (missables.md). Placement of the risks:

| Risk | Handled in |
|---|---|
| Friends Don't Hurt Friends: one Giant Clank fight per playthrough | 05, `missable=`, save before; CM1 is the retry |
| Dreamtime bolt 3 (one try over the collapsing path), Night Terrors | 05, save before each |
| MOO titanium bolt under the escape timer | 06, second spot noted |
| Run-long skill points: Wool Protest (10), Ratchet... Just Ratchet and Not the Shock of Me Now (11), High-Tech Weapons Master and Take Them Down a Shock (08), Super Lombax (03), Bury the Pygmies (02), Don't Rock the Boat (01), Ship It (02) | each in its planet phase with the reset rule; fallbacks: 13 cleanup, CM1 replay, Stalker set in CM2 for Ratchet... Just Ratchet |
| Giant Clank thresholds rise in CM (950, 2,000) | 05 and 07 in the story, aiming for the checklist's 1,900 |
| Titans need V4 | rotation all story, checked in 13 |
| Do Cows needs the Mootator | 09 arena before 10; story return in 10; CM1 Pokitaru fallback (15) |
| Metalis bolt needs the Polarizer | 06, straight after the first MOO race |
| Post-credits return unconfirmed (G-8) | cleanup before the finale (13); CM1 finished before the last farm block |
| Starting Challenge Mode may overwrite the slot | 00 plans three slots; new slot in 14 and 27 |
| Hardcore Mode cheat | never selected (00, 13) |
| Treehouse Sprout-O-Matic freeze | 16, save before entering |
| Quodrona CM mods: CM2 stops before Quodrona | 31 finishes Inside Clank so Quodrona's mod vendor opens; mods bought in 37 (or at the end of CM1 if bolts allow) |

## Handbook

| Topic | Sections |
|---|---|
| 01-links | kept as is |
| 02-basics | Controls on the Steam Deck; The HUD and menus; Planets and the ship; Health and nanotech; Saving, retrying and restarting; How this guide counts 100% |
| 03-challenge-mode | No difficulty menu; What Challenge Mode keeps and changes; Enemy strength per planet; Challenge Mode twice: Hyperborean and Chameleon; Hardcore Mode stays off |
| 04-weapons | How weapons level up; Buying order and story money; Ammo, vendors and the PDA; Titan weapons; The RYNO; Weapon mods |
| 05-armour | Pieces and damage reduction; Full set effects; Combination sets; Where each set comes from |
| 06-gadgets-items | Hypershot; Sprout-O-Matic and mimic plants; Shrink Ray locks and Grind Boots; Polarizer; Bought items |
| 07-collectibles | Titanium bolts and skins; Skill points and cheats; The achievement checklist |
| 08-clank | Clank arena basics; Destruction Derby; Gadgebot Toss; Gadgebot Survival; Prizes and repeat pay; Giant Clank and scoring; The Treehouse challenges |
| 09-skyboard | Racing basics; Pads, fuel and boost; The eight races; The racing skill points |
| 10-money-and-farming | The bolt multiplier; Crates; The money plan; Farm loops; Measuring your rate |

No topic is spoiler-gated (`firstSeen`); late-planet and Treehouse details get `:spoiler[]` when written.

## Choices the research forced

- **PS2 checklist included** (owner): 105 hand-ticked items. Bury the Pygmies 5, Lights, Camera, Action! 11 and No More Varmints! over 1,900 are the targets in 02 and 07 (one higher than the skill points; doing the higher number earns both). `coverage.json` marks those three as differing and included. Steps never wait for a pop-up.
- **Elite Annihilation is in the finale**, so 25 skill points (the Treehouse) come only after the credits: the Treehouse is in CM1 (16, 18). Its 40,000 bolts no longer matter to story money.
- **Do Cows Get Crabby? on a story return** (10), not CM1, because it levels the Mootator toward V4 and its Titan; CM1 Pokitaru is the fallback.
- **Weapons before mods** in the story; Challax and Quodrona story mods (250,000) are bought in the cleanup.
- **`ra-fashion-victim`** is placed at the first combination set the route completes, Wildburst (Wildfire body/gloves/boots + Sludge Helmet), at the end of 04.
- **Cheats** are ticked in one check in 13 (24 skill points by then); Climb the Treehouse in 16.
- **Grind Boots** are placed in 03 (the first Shrink Ray lock grinds), as a check.
- **Titan V8 and the RYNOCERATOR** are ticked in 38; most levels arrive during the farm phases.

## Device and 00-setup

Standalone PPSSPP (not the libretro core, which keeps the diagonal-walk issue 15491). compat.ini fixes for UCUS98633 apply automatically. Native render resolution unless the bloom issue (19370) is fixed; Skip buffer effects off. Stick calibration plus Circular stick input. Right stick left/right mapped to L/R for the camera; R4 left empty for the guide. Save states, rewind and fast-forward shortcuts removed; in-game saves only, three slots. Steam shortcut for Gaming Mode. No Steam Deck report exists, so performance and R4 switching are `verify`. **`device-compat.md` (gate G-11) is still unwritten**: it must be written from intake-findings.md §2 before 00-setup is written in Stage 4.

## Mods

None (intake).

## Exclusions

`skin-dan` (multiplayer reward; multiplayer out of scope) and `cheat-hardcore-mode` (owner never plays Hardcore modes; it also disables saving). The clock trick and the Skyboard fall-off shortcut are not routed (exploit policy). No achievement is excluded.

## Open gaps from gate.md, by phase

| Gap | Phase |
|---|---|
| G-1 bolts per loop and loop time | 21 (measure), then re-budget 22-37 |
| G-2 multiplier on crates and prizes | 21 |
| G-3 Hyperborean Body / Helmet, Chameleon Boots spots | 19 / 20 / 28 |
| G-4 Super Incognito skin | 13 |
| G-5 repeat pay in CM (arena, races, Treehouse) | 19 |
| G-6 Treehouse challenges 1-3 (play-time steps), fifth challenge | 16, 18 |
| G-7 Static Barrier hit and the multiplier | 21 |
| G-8 post-credits warp | 14 (cleanup is before the finale anyway) |
| G-9 Titan names | 15 |
| G-10 Storm the Front not awarded | 12 |
| G-11 device-compat.md | 00 (before writing) |
| Gadget carry-over into CM | 15 |
| Which MOO race is the master challenge | 06 |
| Grind Boots source | 03 |
| Giant Clank section replay within a playthrough | 05, 07 |
| Ryllus Clank temple crates on a revisit | 02 (fallback 13) |
| Do Cows crab count on a story return | 10 |
| Bolt cap | 26 |
| Starting Challenge Mode overwrites the slot? | 14 |

Each becomes a `verify` step in Stage 4 with what was tried, listed in `to-confirm.md`. Times stay budgets.

## Coverage map

Every non-excluded coverage id, in route order, with its phase (`node gen.cjs <pack> --map`).

| Id | Phase |
|---|---|
| `weapon-lacerator` | 01-pokitaru |
| `weapon-acid-bomb-glove` | 01-pokitaru |
| `gadget-hypershot` | 01-pokitaru |
| `sp-train-faster` | 01-pokitaru |
| `ra-train-faster` | 01-pokitaru |
| `armour-wildfire-body` | 01-pokitaru |
| `ra-ratchet-the-maggot` | 01-pokitaru |
| `tb-pokitaru-1` | 01-pokitaru |
| `armour-wildfire-gloves` | 01-pokitaru |
| `tb-pokitaru-2` | 01-pokitaru |
| `sp-dont-rock-the-boat` | 01-pokitaru |
| `ra-dont-rock-the-boat` | 01-pokitaru |
| `ra-the-jowai-resort` | 01-pokitaru |
| `ra-pokitaru-explorer` | 01-pokitaru |
| `tb-ryllus-1` | 02-ryllus |
| `weapon-concussion-gun` | 02-ryllus |
| `ra-concussion-gun` | 02-ryllus |
| `sp-lights-camera-action` | 02-ryllus |
| `ra-lights-camera-action` | 02-ryllus |
| `gadget-sprout-o-matic` | 02-ryllus |
| `ra-sprout-o-matic` | 02-ryllus |
| `armour-sludge-boots` | 02-ryllus |
| `tb-ryllus-2` | 02-ryllus |
| `armour-wildfire-helmet` | 02-ryllus |
| `sp-bury-the-pygmies` | 02-ryllus |
| `ra-bury-the-pygmies` | 02-ryllus |
| `sp-ship-it` | 02-ryllus |
| `ra-ship-it` | 02-ryllus |
| `ra-vetega-jungle` | 02-ryllus |
| `ra-ryllus-explorer` | 02-ryllus |
| `tb-kalidon-1` | 03-kalidon |
| `weapon-agents-of-doom` | 03-kalidon |
| `ra-agents-of-doom` | 03-kalidon |
| `weapon-scorcher` | 03-kalidon |
| `ra-scorcher` | 03-kalidon |
| `mod-lacerator-lock-on` | 03-kalidon |
| `mod-concussion-gun-wide-barrel` | 03-kalidon |
| `skyboard-kalidon-learners-permit` | 03-kalidon |
| `gadget-shrink-ray` | 03-kalidon |
| `ra-shrink-ray` | 03-kalidon |
| `sp-be-a-cool-skyboarder` | 03-kalidon |
| `ra-be-a-cool-skyboarder` | 03-kalidon |
| `skyboard-kalidon-speeding-ticket` | 03-kalidon |
| `skyboard-kalidon-tricky-air` | 03-kalidon |
| `skyboard-kalidon-masters-challenge` | 03-kalidon |
| `armour-sludge-gloves` | 03-kalidon |
| `gadget-grind-boots` | 03-kalidon |
| `tb-kalidon-2` | 03-kalidon |
| `sp-super-lombax` | 03-kalidon |
| `ra-super-lombax` | 03-kalidon |
| `armour-wildfire-boots` | 03-kalidon |
| `ra-wildfire-armor` | 03-kalidon |
| `tb-kalidon-3` | 03-kalidon |
| `sp-explosive-ordnance-disposal` | 03-kalidon |
| `ra-explosive-ordonance-disposal` | 03-kalidon |
| `armour-sludge-body` | 03-kalidon |
| `ra-the-mechanoid-factory` | 03-kalidon |
| `ra-kalidon-explorer` | 03-kalidon |
| `ra-ratchet-the-fly` | 03-kalidon |
| `clank-metalis-buzzsaw-blitz` | 04-metalis-arena |
| `clank-metalis-charge` | 04-metalis-arena |
| `clank-metalis-electric-boogaloo` | 04-metalis-arena |
| `clank-metalis-showdown` | 04-metalis-arena |
| `clank-metalis-smasherbots-revenge` | 04-metalis-arena |
| `armour-crystallix-helmet` | 04-metalis-arena |
| `clank-metalis-little-league` | 04-metalis-arena |
| `clank-metalis-varsity-bracket` | 04-metalis-arena |
| `clank-metalis-collegiate-division` | 04-metalis-arena |
| `clank-metalis-professional-level` | 04-metalis-arena |
| `clank-metalis-the-uber-finals` | 04-metalis-arena |
| `armour-crystallix-gloves` | 04-metalis-arena |
| `sp-shutout` | 04-metalis-arena |
| `ra-shutout` | 04-metalis-arena |
| `clank-metalis-take-two-for-the-team` | 04-metalis-arena |
| `clank-metalis-bridge-the-gap` | 04-metalis-arena |
| `clank-metalis-of-trapeze-and-teleporters` | 04-metalis-arena |
| `clank-metalis-brain-trip` | 04-metalis-arena |
| `clank-metalis-nigh-impossible` | 04-metalis-arena |
| `armour-sludge-helmet` | 04-metalis-arena |
| `ra-sludge-mk-9-armor` | 04-metalis-arena |
| `sp-ultimate-gladiator-metalis` | 04-metalis-arena |
| `ra-metalis-ultimate-gladiator` | 04-metalis-arena |
| `ra-fashion-victim` | 04-metalis-arena |
| `armour-electroshock-gloves` | 05-giant-clank-dreamtime |
| `sp-terror-of-the-skies` | 05-giant-clank-dreamtime |
| `ra-terror-of-the-skies` | 05-giant-clank-dreamtime |
| `ra-the-junkyard-lxiv` | 05-giant-clank-dreamtime |
| `weapon-suck-cannon` | 05-giant-clank-dreamtime |
| `ra-suck-cannon` | 05-giant-clank-dreamtime |
| `tb-dreamtime-1` | 05-giant-clank-dreamtime |
| `tb-dreamtime-2` | 05-giant-clank-dreamtime |
| `tb-dreamtime-3` | 05-giant-clank-dreamtime |
| `sp-night-terrors` | 05-giant-clank-dreamtime |
| `ra-night-terrors` | 05-giant-clank-dreamtime |
| `sp-friends-dont-hurt-friends` | 05-giant-clank-dreamtime |
| `ra-friends-dont-hurt-friends` | 05-giant-clank-dreamtime |
| `armour-crystallix-body` | 05-giant-clank-dreamtime |
| `ra-the-dreamtime` | 05-giant-clank-dreamtime |
| `ra-dream-explorer` | 05-giant-clank-dreamtime |
| `armour-crystallix-boots` | 06-moo-metalis-return |
| `ra-crystallix-armor` | 06-moo-metalis-return |
| `weapon-bee-mine-glove` | 06-moo-metalis-return |
| `ra-bee-mine-glove` | 06-moo-metalis-return |
| `gadget-bolt-grabber` | 06-moo-metalis-return |
| `ra-bolt-grabber` | 06-moo-metalis-return |
| `gadget-box-breaker` | 06-moo-metalis-return |
| `ra-box-breaker` | 06-moo-metalis-return |
| `tb-moo-1` | 06-moo-metalis-return |
| `ra-medical-outpost-explorer` | 06-moo-metalis-return |
| `ra-the-surgical-facility` | 06-moo-metalis-return |
| `skyboard-moo-interior-decorating` | 06-moo-metalis-return |
| `gadget-polarizer` | 06-moo-metalis-return |
| `ra-polarizer` | 06-moo-metalis-return |
| `skyboard-moo-danger-high-voltage` | 06-moo-metalis-return |
| `skyboard-moo-the-vortex` | 06-moo-metalis-return |
| `skyboard-moo-vertigo` | 06-moo-metalis-return |
| `armour-electroshock-boots` | 06-moo-metalis-return |
| `sp-be-an-awesome-skyboarder` | 06-moo-metalis-return |
| `ra-be-an-awesome-skyboarder` | 06-moo-metalis-return |
| `tb-metalis-1` | 06-moo-metalis-return |
| `ra-metalis-explorer` | 06-moo-metalis-return |
| `armour-electroshock-body` | 07-challax-orbit |
| `sp-no-more-varmints` | 07-challax-orbit |
| `ra-no-more-varmints` | 07-challax-orbit |
| `tb-challax-1` | 08-technomite-city |
| `weapon-sniper-mine` | 08-technomite-city |
| `ra-sniper-mine` | 08-technomite-city |
| `gadget-pda` | 08-technomite-city |
| `ra-pda` | 08-technomite-city |
| `tb-challax-2` | 08-technomite-city |
| `sp-take-them-down-a-shock` | 08-technomite-city |
| `ra-take-them-down-a-shock` | 08-technomite-city |
| `tb-challax-3` | 08-technomite-city |
| `sp-high-tech-weapons-master` | 08-technomite-city |
| `ra-high-tech-weapons-master` | 08-technomite-city |
| `armour-electroshock-helmet` | 08-technomite-city |
| `ra-electroshock-armor` | 08-technomite-city |
| `ra-technomite-city` | 08-technomite-city |
| `ra-challax-explorer` | 08-technomite-city |
| `ra-ratchet-the-healthy` | 08-technomite-city |
| `weapon-shock-rocket` | 09-dayni-arena |
| `ra-shock-rocket` | 09-dayni-arena |
| `gadget-map-o-matic` | 09-dayni-arena |
| `ra-map-o-matic` | 09-dayni-arena |
| `clank-dayni-welcome-to-dayni` | 09-dayni-arena |
| `clank-dayni-round-up` | 09-dayni-arena |
| `clank-dayni-variety-is-shocking` | 09-dayni-arena |
| `clank-dayni-tom-sawyer` | 09-dayni-arena |
| `clank-dayni-smasherbot-returns` | 09-dayni-arena |
| `clank-dayni-hay-re-we-are` | 09-dayni-arena |
| `clank-dayni-tri-bomb-tournament` | 09-dayni-arena |
| `clank-dayni-around-the-bend` | 09-dayni-arena |
| `clank-dayni-the-thin-bouncy-line` | 09-dayni-arena |
| `clank-dayni-the-ultimate-showdown` | 09-dayni-arena |
| `armour-megabomb-gloves` | 09-dayni-arena |
| `clank-dayni-twos-a-crowd` | 09-dayni-arena |
| `clank-dayni-reverse-into-victory` | 09-dayni-arena |
| `clank-dayni-emergency-bridge` | 09-dayni-arena |
| `clank-dayni-leap-of-faith` | 09-dayni-arena |
| `clank-dayni-infinite-improbability` | 09-dayni-arena |
| `armour-megabomb-boots` | 09-dayni-arena |
| `sp-ultimate-gladiator-dayni` | 09-dayni-arena |
| `ra-dainy-moon-ultimate-gladiator` | 09-dayni-arena |
| `weapon-mootator` | 09-dayni-arena |
| `ra-mootator` | 09-dayni-arena |
| `sp-wool-protest` | 10-dayni-moon |
| `ra-wool-protest` | 10-dayni-moon |
| `tb-dayni-1` | 10-dayni-moon |
| `sp-bouncy-bouncy-bouncy` | 10-dayni-moon |
| `ra-bouncy-bouncy-bouncy` | 10-dayni-moon |
| `tb-dayni-2` | 10-dayni-moon |
| `armour-megabomb-helmet` | 10-dayni-moon |
| `ra-the-farming-cooperative` | 10-dayni-moon |
| `ra-dayni-moon-explorer` | 10-dayni-moon |
| `sp-do-cows-get-crabby` | 10-dayni-moon |
| `ra-do-cows-get-crabby` | 10-dayni-moon |
| `weapon-static-barrier` | 11-inside-clank |
| `ra-static-barrier` | 11-inside-clank |
| `sp-ratchet-just-ratchet` | 11-inside-clank |
| `ra-ratchet-just-ratchet` | 11-inside-clank |
| `tb-inside-clank-1` | 11-inside-clank |
| `tb-inside-clank-2` | 11-inside-clank |
| `sp-not-the-shock-of-me-now` | 11-inside-clank |
| `ra-not-the-shock-of-me-now` | 11-inside-clank |
| `armour-megabomb-body` | 11-inside-clank |
| `ra-mega-bomb-armor` | 11-inside-clank |
| `ra-inside-clank` | 11-inside-clank |
| `ra-clank-explorer` | 11-inside-clank |
| `weapon-laser-tracer` | 12-quodrona |
| `ra-laser-tracer` | 12-quodrona |
| `tb-quodrona-1` | 12-quodrona |
| `ra-quodrona-explorer` | 12-quodrona |
| `sp-storm-the-front` | 12-quodrona |
| `ra-storm-the-front` | 12-quodrona |
| `mod-lacerator-double-barrel` | 13-story-cleanup |
| `mod-concussion-gun-lock-on` | 13-story-cleanup |
| `mod-concussion-gun-charge-up` | 13-story-cleanup |
| `mod-acid-bomb-glove-acid-burn` | 13-story-cleanup |
| `mod-acid-bomb-glove-epoxy` | 13-story-cleanup |
| `mod-bee-mine-glove-worker` | 13-story-cleanup |
| `mod-shock-rocket-lock-on` | 13-story-cleanup |
| `mod-shock-rocket-after-shock` | 13-story-cleanup |
| `mod-scorcher-spitfire` | 13-story-cleanup |
| `mod-agents-of-doom-launcher` | 13-story-cleanup |
| `mod-sniper-mine-split-beam` | 13-story-cleanup |
| `weapon-lacerator-v4` | 13-story-cleanup |
| `weapon-acid-bomb-glove-v4` | 13-story-cleanup |
| `weapon-concussion-gun-v4` | 13-story-cleanup |
| `weapon-agents-of-doom-v4` | 13-story-cleanup |
| `weapon-scorcher-v4` | 13-story-cleanup |
| `weapon-suck-cannon-v4` | 13-story-cleanup |
| `weapon-bee-mine-glove-v4` | 13-story-cleanup |
| `weapon-sniper-mine-v4` | 13-story-cleanup |
| `weapon-shock-rocket-v4` | 13-story-cleanup |
| `weapon-mootator-v4` | 13-story-cleanup |
| `weapon-static-barrier-v4` | 13-story-cleanup |
| `weapon-laser-tracer-v4` | 13-story-cleanup |
| `health-50` | 13-story-cleanup |
| `ra-ratchet-the-almighty` | 13-story-cleanup |
| `skin-tropical-vacation` | 13-story-cleanup |
| `skin-super-incognito` | 13-story-cleanup |
| `skin-plundering-pirate-captain` | 13-story-cleanup |
| `skin-ratchetzilla` | 13-story-cleanup |
| `cheat-big-headed-giant-clank` | 13-story-cleanup |
| `cheat-big-headed-clank` | 13-story-cleanup |
| `cheat-big-headed-ratchet` | 13-story-cleanup |
| `cheat-shes-on-fire` | 13-story-cleanup |
| `cheat-more-cowbell` | 13-story-cleanup |
| `cheat-mirrored-levels` | 13-story-cleanup |
| `cheat-super-bloom` | 13-story-cleanup |
| `cheat-big-headed-enemies` | 13-story-cleanup |
| `cheat-weapon-switching` | 13-story-cleanup |
| `cheat-bolt-confusion` | 13-story-cleanup |
| `cheat-old-timey` | 13-story-cleanup |
| `cheat-mooo` | 13-story-cleanup |
| `sp-elite-annihilation` | 14-quodrona-finale |
| `ra-elite-annihilation` | 14-quodrona-finale |
| `ra-the-clone-factory` | 14-quodrona-finale |
| `titan-lacerator` | 15-cm1-pokitaru |
| `ra-titan-dual-lacerator` | 15-cm1-pokitaru |
| `armour-hyperborean-gloves` | 15-cm1-pokitaru |
| `ra-back-to-pokitaru` | 15-cm1-pokitaru |
| `cheat-climb-the-treehouse` | 16-treehouse-1 |
| `treehouse-challenge-1` | 16-treehouse-1 |
| `ra-it-was-removed-for-a-reason` | 16-treehouse-1 |
| `treehouse-challenge-2` | 16-treehouse-1 |
| `ra-gadgetbot-survivor` | 16-treehouse-1 |
| `armour-hyperborean-boots` | 17-cm1-ryllus-kalidon |
| `ra-back-to-ryllus` | 17-cm1-ryllus-kalidon |
| `titan-acid-bomb-glove` | 17-cm1-ryllus-kalidon |
| `ra-titan-acid-detonator` | 17-cm1-ryllus-kalidon |
| `titan-concussion-gun` | 17-cm1-ryllus-kalidon |
| `ra-titan-concussion-cannon` | 17-cm1-ryllus-kalidon |
| `ra-back-to-kalidon` | 17-cm1-ryllus-kalidon |
| `treehouse-challenge-3` | 18-treehouse-2 |
| `ra-lamings` | 18-treehouse-2 |
| `treehouse-challenge-4` | 18-treehouse-2 |
| `ra-puppet-master` | 18-treehouse-2 |
| `ra-back-to-metalis` | 19-cm1-metalis-dreamtime |
| `titan-agents-of-doom` | 19-cm1-metalis-dreamtime |
| `ra-titan-agents-of-dread` | 19-cm1-metalis-dreamtime |
| `titan-scorcher` | 19-cm1-metalis-dreamtime |
| `ra-titan-incinerator` | 19-cm1-metalis-dreamtime |
| `armour-hyperborean-body` | 19-cm1-metalis-dreamtime |
| `ra-back-to-bed` | 19-cm1-metalis-dreamtime |
| `ra-back-to-the-medical-outpost-omega` | 20-cm1-moo-challax |
| `titan-bee-mine-glove` | 20-cm1-moo-challax |
| `ra-titan-killer-bee-mine` | 20-cm1-moo-challax |
| `titan-suck-cannon` | 20-cm1-moo-challax |
| `ra-titan-vortex-cannon` | 20-cm1-moo-challax |
| `armour-hyperborean-helmet` | 20-cm1-moo-challax |
| `ra-hyperborean-armor` | 20-cm1-moo-challax |
| `ra-back-to-challax` | 20-cm1-moo-challax |
| `ra-bolt-juggler` | 21-cm1-dayni |
| `ra-back-to-the-moon` | 21-cm1-dayni |
| `titan-sniper-mine` | 21-cm1-dayni |
| `ra-titan-deadeye-mine` | 21-cm1-dayni |
| `titan-shock-rocket` | 22-cm1-farm-1 |
| `ra-titan-electro-rocket` | 22-cm1-farm-1 |
| `titan-mootator` | 23-cm1-farm-2 |
| `ra-titan-armoogeddon` | 23-cm1-farm-2 |
| `weapon-ryno` | 26-cm1-farm-5 |
| `ra-ryno` | 26-cm1-farm-5 |
| `ra-back-into-clank` | 27-cm1-finale |
| `ra-back-to-quodrona` | 27-cm1-finale |
| `armour-chameleon-boots` | 28-cm2-pokitaru-ryllus |
| `armour-chameleon-body` | 29-cm2-kalidon-dreamtime |
| `armour-chameleon-gloves` | 30-cm2-moo-challax |
| `armour-chameleon-helmet` | 31-cm2-dayni-inside-clank |
| `ra-chameleon-armor` | 31-cm2-dayni-inside-clank |
| `health-75` | 31-cm2-dayni-inside-clank |
| `ra-lombaxosaurus-rex` | 31-cm2-dayni-inside-clank |
| `titan-static-barrier` | 32-cm2-farm-1 |
| `ra-titan-repulser-field` | 32-cm2-farm-1 |
| `titan-laser-tracer` | 33-cm2-farm-2 |
| `ra-titan-optical-laser-array` | 33-cm2-farm-2 |
| `mod-suck-cannon-bounce` | 34-cm2-farm-3 |
| `mod-agents-of-doom-explosive` | 34-cm2-farm-3 |
| `mod-static-barrier-reflection` | 34-cm2-farm-3 |
| `mod-scorcher-sunflare` | 34-cm2-farm-3 |
| `mod-bee-mine-glove-hive-bomb` | 34-cm2-farm-3 |
| `mod-sniper-mine-smart-reflector` | 35-cm2-farm-4 |
| `mod-laser-tracer-pierce` | 35-cm2-farm-4 |
| `mod-shock-rocket-multi-launcher` | 36-cm2-farm-5 |
| `mod-static-barrier-mirage` | 37-cm2-farm-6 |
| `mod-laser-tracer-ricochet` | 37-cm2-farm-6 |
| `ra-upgrade-matters` | 37-cm2-farm-6 |
| `titan-lacerator-v8` | 38-final-levels |
| `titan-acid-bomb-glove-v8` | 38-final-levels |
| `titan-concussion-gun-v8` | 38-final-levels |
| `titan-agents-of-doom-v8` | 38-final-levels |
| `titan-scorcher-v8` | 38-final-levels |
| `titan-suck-cannon-v8` | 38-final-levels |
| `titan-bee-mine-glove-v8` | 38-final-levels |
| `titan-sniper-mine-v8` | 38-final-levels |
| `titan-shock-rocket-v8` | 38-final-levels |
| `titan-mootator-v8` | 38-final-levels |
| `titan-static-barrier-v8` | 38-final-levels |
| `titan-laser-tracer-v8` | 38-final-levels |
| `weapon-ryno-v4` | 38-final-levels |
| `ra-rynocerator` | 38-final-levels |
