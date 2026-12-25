# Route skeleton — Ratchet & Clank Future: Tools of Destruction (PS3, USA BCUS98127 v02.00, RPCS3)

Stage 3, 2026-12-24. **Awaiting owner approval.** Story in planet order (phases 01-18, with the Mukow and Ardolis revisits placed where their gadgets open them, the RYNO detour and a separate story save before the finale), then one Challenge Mode (CM) run (19-35) with four farm phases interleaved from Reepor on (29, 31, 33, 34). Stubs are in `phases/` and `handbook/`; planned steps sit in each phase's `<!-- Planned steps -->` comment with kind/priority and the coverage ids they close. Generator (private): `source-notes/tools/skeleton/` (`node gen.cjs <pack> [--table|--map]`, copied from Secret Agent Clank; writes the phase and handbook stubs and the `game.json` lists, and fails if any non-excluded coverage id is unplaced or placed twice, a phase is over 90m, or "--" appears inside a planned-steps comment). Check: **209/209 ids placed once, 0 excluded.** `npm run validate`: 0 errors for this pack; only the expected empty-section warnings. No ids.lock.json changed.

## Run structure and totals

| Block | Phases | Time |
|---|---|---|
| Setup | 00 | 45m |
| Story: planets in order, every collectible, skill point and arena win on its efficient visit; RYNO detour; story save | 01-18 | 20h15m |
| CM run: story missions, Trillium, Raritanium trees, Omega buys, Golden Groovitron, dance list | 19-28, 30, 32, 35 | 12h10m |
| CM farms (first measures the rate) | 29, 31, 33, 34 | 6h |
| **Total** | 36 phases | **39h10m** (Stage 5: phases 02 70m, 03 65m, 10 75m, 12 85m as written) |

Longest phase 90m (11, and each farm); no phase over 90m. Every time is a planning budget from `rates.md` §0 (no source times any grind): story = rates' ≈18 h plus the two revisits and the RYNO detour; CM = rates' ≈11 h plus the Cobalia detour and the Fastoon timing step; farms = R3's 4-5 h weapon-XP farm plus R4's 1 h hero contingency.

## Farm budget arithmetic (planning budget)

**Bolts.** CM must buy 147,500,000 (15 Omegas 137.5 M, Trillium 10 M; `endgame.md`), plus devices. Income in the run, from data, before farming:

| Source | Bolts | Basis |
|---|---|---|
| Placed-enemy pools × average multiplier ×3 | ≈ 110 M | 37.87 M pools (`level.csv`); ×3 is the rates R1 assumption; space and Clank sections are unmultiplied |
| Leviathan Souls, sold once on Sargasso | 16.8 M | 21 souls × 800,000 (27 per run: 3 + 8 + 16, 6 traded; data D§9) |
| Arena first wins ×100 | 12.1 M | 121,000 × 100; **T-ARENA** (first CM win of Deadlines are Brutal should show 400,000) |
| Second wins of Crushto and Zorthan ×100 | 1.1 M | W06 tiers |
| Boss bounties | ≈ 0.85 M | `bot.csv` |
| **Run total** | **≈ 140 M** | |

Shortfall ≈ 7.5 M (≈ 20 M if T-ARENA fails). The CM run buys in this order: Trillium at Mukow (21), then Omegas in order of use (Plasma Beasts 3 M, Nano-Swarmers 9 M, Fusion Grenade 6.5 M, Shard Reaper 7.5 M, then the rest by price), so normal CM play levels them; the **Omega RYNO (50 M) is last**, bought in farm 3 (33). The soul sale (24) is the single biggest payment.

**Weapon XP.** Need ≈ 1,201,895 XP to take all 15 Omegas from level 6 to 10 (`weapon.csv`), plus whatever level 5 the story left unfinished (story pools give 166,500 of the 259,811 needed for level 5 on all). XP is paid per hit and stops at level 5 until the Omega is bought, so the CM run rotates weapons below 5 and buys Omegas early. CM pools (724,870 hero-XP equivalent) cover part; rates R3 leaves **400-500 k** for the farm at a **100 k XP/h** budget for the weapon in hand ⇒ 4-5 h. Hero level 98 (989,000 XP) arrives during the same farm (R4, 1 h contingency) ⇒ **6 h = four 90m farm phases.** The farms run on CM spawned enemies (Reepor and the Fastoon return pay double per spawned enemy) at a high multiplier, budget 5-8 M bolts/h, so the bolt shortfall is covered inside the XP farm: 4.5 h × 5 M ≈ 22 M.

**Measure, then re-budget (as SAC did).** 25 times three Zorthan's Revenge repeats (bolts only, unmultiplied, 130,000 each); **29 (farm 1) times Reepor's spawned enemies** for bolts, Raritanium and weapon XP per 10 minutes; 32 times one Fastoon wave section. 31, 33 and 34 are then re-budgeted: minutes = XP left ÷ measured XP rate, split into ≤90m sessions; the bolt top-up, if still needed after the XP, uses whichever loop pays more bolts per hour. Done condition: every Omega at level 10 and hero level 98. If skipped: the Omega levels still missing, No, Up YOUR Arsenal (40) and The Hardest of Core (20); skipping only the RYNO farm loses the Omega RYNO and those two points; nothing else downstream changes.

Raritanium is not a separate grind (R2): CM pools are 3.69 M against ≈ 0.1 M of trees left after the story plus 2 M for the Golden Groovitron. Trees finish across 20-24 (drop-rate trees Combuster and Shock Ravager first; RYNO tree last); the Golden Groovitron is bought on a Cobalia detour in 27, with "after Reepor" as the fallback.

## Phases

| Phase | Title | Est | Coverage ids |
|---|---|---|---|
| 00-setup | Setup | 45m | 0 |
| 01-kerwan-cobalia | Kerwan and Cobalia | 70m | 15 |
| 02-kortog | Kortog: Stratus City | 70m | 9 |
| 03-fastoon-voron | Fastoon and the Voron Asteroid Belt | 65m | 4 |
| 04-mukow | Mukow: the Imperial Fight Festival | 75m | 15 |
| 05-nundac | The Nundac Asteroid Ring | 45m | 6 |
| 06-ardolis-rakar | Ardolis and the Rakar Star Cluster | 75m | 9 |
| 07-rykan-v | Rykan V | 60m | 10 |
| 08-sargasso | Sargasso | 80m | 10 |
| 09-mukow-revisit | Mukow: the Magnetum Tournament | 75m | 16 |
| 10-kreeli | The Kreeli Comet | 75m | 6 |
| 11-viceron-verdigris | Viceron and the Verdigris Black Hole | 90m | 10 |
| 12-jasindu | Jasindu | 85m | 11 |
| 13-ardolis-ublik | Back to Ardolis, then the Ublik Passage | 80m | 8 |
| 14-reepor | Reepor | 65m | 5 |
| 15-igliak | Igliak | 50m | 8 |
| 16-fastoon-return | Return to Fastoon | 60m | 0 |
| 17-court-ryno | The Court of Azimuth and the RYNO | 60m | 26 |
| 18-tachyon | Tachyon | 35m | 1 |
| 19-cm-kerwan-cobalia | CM: Kerwan and Cobalia | 50m | 0 |
| 20-cm-kortog-fastoon | CM: Kortog and Fastoon | 65m | 5 |
| 21-cm-voron-mukow | CM: Voron and Mukow | 60m | 1 |
| 22-cm-nundac-ardolis | CM: Nundac and Ardolis | 60m | 3 |
| 23-cm-rakar-rykan | CM: Rakar and Rykan V | 45m | 5 |
| 24-cm-sargasso | CM: Sargasso | 50m | 2 |
| 25-cm-mukow-revisit | CM: the Magnetum Tournament | 55m | 1 |
| 26-cm-kreeli-viceron | CM: the Kreeli Comet and Viceron | 80m | 0 |
| 27-cm-verdigris-jasindu | CM: Verdigris, Jasindu and the Golden Groovitron | 55m | 1 |
| 28-cm-ublik-reepor | CM: the Ublik Passage and Reepor | 75m | 0 |
| 29-cm-farm-1 | CM: farm 1 (measure) | 90m | 0 |
| 30-cm-igliak | CM: Igliak | 35m | 0 |
| 31-cm-farm-2 | CM: farm 2 | 90m | 0 |
| 32-cm-fastoon-return | CM: Return to Fastoon | 55m | 0 |
| 33-cm-farm-3 | CM: farm 3 and the Omega RYNO | 90m | 0 |
| 34-cm-farm-4 | CM: farm 4 and level 10 | 90m | 17 |
| 35-cm-tachyon | CM: Tachyon and the last check | 45m | 5 |

Spoiler titles: story phases show "Story, part N" until reached, 17 "Before the finale", 18 "The finale", CM phases "Challenge Mode", 35 "The end"; no later planet or boss name appears in a spoiler title.

## Big grinds

| Grind | Where | Optional? |
|---|---|---|
| Weapon XP to Omega level 10 (≈1.2 M XP) | CM run rotation; farms 29, 31, 33, 34 | Required for 100% (No, Up YOUR Arsenal; The Hardest of Core). Skipping loses those two and the unfinished Omegas only |
| CM bolts (147.5 M) | run income; covered inside the XP farm | Same; the Omega RYNO (50 M) is the skippable tail |
| Hero level 98 | arrives in the farms; check in 34 | Required (`prog-hero-max-level`); a 1 h contingency inside the farm budget |
| Raritanium trees and Golden Groovitron | CM 20-24, 27 | No grind; fallback after Reepor |
| Story money (1.33 M purchases vs ≈1.07 M pools) | soul sale, Rogar and Magnetum first wins | Fallback in 16: arena repeat prizes for any weapon still unbought |
| Rogar cup at story strength (Return of Crushto in 1:00) | 04 | Any challenge not won within the budget moves to 09 |

## Missables and deadlines (`missables.md`)

| ID | Handled in |
|---|---|
| M1 souls: never sell before Sargasso | 01 (hold), 05 (trade 3, hold), 08 (sell); CM 19, 24 |
| M2 Taste o' Yer Own Medicine | 06, retry in 13 |
| M3 kill counts (Giant Hunter, Extinction, Head Examiner) | 01, 08 on the first visit |
| M4 Wrench Ninja 3 | end of 02, after the docks are clear |
| M5 Been Around (11 pads, one attempt) | 02 |
| M6 space-combat single-run points | 03, 06, 11 (T-SPACE: replay from the map unconfirmed) |
| M7 RYNO detour before Tachyon | 17 (red pad, Sargasso Smuggler, back) |
| M8 Reepor gold bolts after the reunion | 14 |
| M9 Mukow gold bolts 3-4, peephole | 09 |
| M10 Ardolis gold bolts 2-3 (disguise) | 13 |
| M11, M12, M13 CM-only items | 21 (Trillium), 27 (Golden Groovitron), 34 (Omegas), 35 |
| M14 CM vs story save | 00 (slot plan), 18 (own slot first) |
| M15 Fast and the Fiery-ous before the archway | 04 |
| M16 Ardolis plan before the Lounge elevator; Mukow peephole crates | 06; 04 |
| M17 Gotta Catch 'Em All, Saucy Wrench, Live Strong | 14 (leave and return); 10 (after clearing); 07 (first tunnel run) |
| M18 Everybody Dance Now (once-a-run enemy types) | running list from 19, notes in 22, 24, 28; finished at Tachyon in 35 |

Also handled: Nundac station not re-enterable (05 takes its rewards on the way); Kortog bridge must not be raised before the gel-cube point (02); skins bought only in 17 (S001 rumour that a skin can block skill points). Skill point totals: the story reaches exactly 600 points (44 planet + 11 general), so Script to Screen is checked in 17; the CM run adds Say Hello (25), No, Up YOUR Arsenal (34), Everybody Dance Now, Even Better and The Hardest of Core (35) for 750 and Ratchet Paintings.

## Handbook

| Id | Title | Sections |
|---|---|---|
| 01-links | Links | kept as it is |
| 02-basics | Basics | controls on the Deck; motion controls and the stick; Quick Select; saving, retrying and restarting; map and blast-off screen; how 100% is counted |
| 03-weapons | Weapons and levelling | the 15 weapons; XP to level 5; Omega 6-10; what to level first; buying order |
| 04-raritanium | Raritanium upgrades | grid; special nodes; story priorities; finishing in CM |
| 05-armour-health-devices | Armour, health and devices | armour; hero levels; devices; Golden Groovitron |
| 06-gadgets-clank | Gadgets, items and Clank | gadgets; disguise; items; Zoni |
| 07-space-combat | Space combat | controls; missiles and rolls; bonus targets; skill points |
| 08-smuggler-souls | The Smuggler, Leviathan Souls and the RYNO | souls; trades and selling; holo-plans and RYNO IV; stock |
| 09-arena | The Imperial Fight Festival | how it works; Rogar; Magnetum; prizes and repeats; CM prizes |
| 10-skill-points-extras | Skill points, gold bolts, skins and extras | skill points; dancing and penguins; gold bolts and skins; cheats |
| 11-challenge-mode | Difficulty and Challenge Mode | no menu; adaptive difficulty; starting CM and the save; carry-over; additions; multiplier |
| 12-farming | Money, weapon XP and farming | bolt plan; Omega order; XP plan; farm spots; measuring |
| 13-checklist-missables | 100% checklist and deadlines | what counts; deadlines; before CM; CM only |

## Device and 00-setup

From `device-compat.md`: RPCS3 AppImage or EmuDeck, a build after the 2026-10-02 freeze fix (PR #19606); firmware from Sony; the encrypted Redump ISO with its `.dkey` beside it loads directly (0.0.28+); no game update exists; system language English (US); RPCS3's per-title config (frame limit 60, MSAA off, ZCULL Approximate, SPU Block Size Mega) on Vulkan with LLVM; fallbacks only when seen (Write Color Buffers, Driver Wake-Up Delay, async shaders). Pads on SDL with the PS mapping cleared; R4 unbound everywhere. Lockdown: clear the Savestate, Savestate 1-4, Open Home Menu and Toggle Framelimit shortcuts and keep `savestates/` empty (Restart boots savestate 1 if one exists). Background input off, pause on focus loss on. The R4 step keeps id `00-setup-app-switching`. Gyro check for the Tornado Launcher (the stick cannot steer it), Sixaxis off for Robo-Wings and the Decryptor. Saves: active slot plus the finished-story slot; reset = RPCS3 Restart or Stop and relaunch, then load the in-game save; clean exit = save, wait, Exit Game. Mods: none (owner).

## Exclusions

None. All 209 coverage items are placed.

## Open items, by phase

- 00: PPU hash, frame rate by planet, gyro, rumble, sleep/wake and pause (device-compat Open).
- 03, 06, 11: T-SPACE (space levels replayable).
- 09: where the O2 Mask is given (no source says; the step checks it is owned when Promoted to Inspector pops).
- 12: whether the Kerchu onslaught holds enough enemies for 15 penguins (fallback: Sargasso's burrowing enemies, S003); Jasindu gold bolt 2 wording (stages §F).
- 17: where the Convict Ratchet code is entered (W16, P04).
- 18: T-CM-SAVE.
- 21: T-ARENA. 19-35: T-MULT, T-DIFF (budget only). 29: T-FARM. 34: hero cap 98 (`hero.csv`).

## Coverage map

| Coverage id | Phase |
|---|---|
| `gad-swingshot` | 01-kerwan-cobalia |
| `gad-grind-boots` | 01-kerwan-cobalia |
| `gad-gravity-boots` | 01-kerwan-cobalia |
| `gad-heli-pack` | 01-kerwan-cobalia |
| `gad-thruster-pack` | 01-kerwan-cobalia |
| `gad-hydro-pack` | 01-kerwan-cobalia |
| `sp-cheapskate` | 01-kerwan-cobalia |
| `arm-blackstar-armor` | 01-kerwan-cobalia |
| `dev-groovitron` | 01-kerwan-cobalia |
| `dev-leech-bomb` | 01-kerwan-cobalia |
| `gad-gelanator` | 01-kerwan-cobalia |
| `gb-cobalia-1` | 01-kerwan-cobalia |
| `sp-a-smashing-good-time` | 01-kerwan-cobalia |
| `sp-i-should-have-gone-down-in-a-barrel` | 01-kerwan-cobalia |
| `sp-giant-hunter` | 01-kerwan-cobalia |
| `gad-robo-wings` | 02-kortog |
| `dev-confuzzler-gas` | 02-kortog |
| `gb-stratus-city-1` | 02-kortog |
| `sp-been-around` | 02-kortog |
| `hp-stratus-city` | 02-kortog |
| `sp-surface-to-air-plasma-beasts` | 02-kortog |
| `gb-stratus-city-2` | 02-kortog |
| `sp-we-dont-need-no-stinkin-bridges` | 02-kortog |
| `sp-wrench-ninja-3` | 02-kortog |
| `gb-voron-asteroid-belt` | 03-fastoon-voron |
| `sp-collectors-addition` | 03-fastoon-voron |
| `sp-minesweeper` | 03-fastoon-voron |
| `sp-whats-that-r2` | 03-fastoon-voron |
| `gad-charge-boots` | 04-mukow |
| `gb-imperial-fight-festival-1` | 04-mukow |
| `gb-imperial-fight-festival-2` | 04-mukow |
| `hp-imperial-fight-festival` | 04-mukow |
| `sp-i-think-im-gonna-be-sick` | 04-mukow |
| `sp-fast-and-the-fiery-ous` | 04-mukow |
| `arena-noobius-maximus` | 04-mukow |
| `arena-introducing-crushto` | 04-mukow |
| `gad-heli-pods` | 04-mukow |
| `arena-deadlines-are-brutal` | 04-mukow |
| `arena-flaming-cragmite` | 04-mukow |
| `arena-the-lightning-round` | 04-mukow |
| `arena-smack-down-at-the-disco` | 04-mukow |
| `arena-return-of-crushto` | 04-mukow |
| `arena-get-your-dang-hands-off` | 04-mukow |
| `sp-alphabet-city` | 05-nundac |
| `gb-apogee-space-station-1` | 05-nundac |
| `hp-apogee-space-station` | 05-nundac |
| `sp-knock-you-down-to-size` | 05-nundac |
| `sp-dancin-with-the-stars` | 05-nundac |
| `gad-geo-laser` | 05-nundac |
| `gb-pirate-base-1` | 06-ardolis-rakar |
| `sp-taste-o-yer-own-medicine` | 06-ardolis-rakar |
| `sp-preemptive-strike` | 06-ardolis-rakar |
| `hp-pirate-base` | 06-ardolis-rakar |
| `gad-armor-magnetizer` | 06-ardolis-rakar |
| `gb-rakar-star-cluster` | 06-ardolis-rakar |
| `sp-you-sank-my-battleship` | 06-ardolis-rakar |
| `sp-pretty-lights` | 06-ardolis-rakar |
| `sp-ive-got-places-to-be` | 06-ardolis-rakar |
| `sp-chorus-line` | 07-rykan-v |
| `arm-helios-armor` | 07-rykan-v |
| `dev-mr-zurkon` | 07-rykan-v |
| `gad-gyro-cycle` | 07-rykan-v |
| `sp-the-consumer-is-not-always-right` | 07-rykan-v |
| `gb-rykan-v-1` | 07-rykan-v |
| `hp-rykan-v` | 07-rykan-v |
| `sp-live-strong` | 07-rykan-v |
| `sp-untouchable` | 07-rykan-v |
| `gb-rykan-v-2` | 07-rykan-v |
| `gad-decryptor` | 08-sargasso |
| `sp-extinction` | 08-sargasso |
| `sp-head-examiner` | 08-sargasso |
| `gb-sargasso-1` | 08-sargasso |
| `gb-sargasso-2` | 08-sargasso |
| `gb-sargasso-3` | 08-sargasso |
| `gb-sargasso-4` | 08-sargasso |
| `hp-sargasso` | 08-sargasso |
| `sp-it-sounded-like-a-freight-train` | 08-sargasso |
| `sp-bolts-in-the-bank` | 08-sargasso |
| `gb-imperial-fight-festival-3` | 09-mukow-revisit |
| `gb-imperial-fight-festival-4` | 09-mukow-revisit |
| `sp-one-heckuva-peephole` | 09-mukow-revisit |
| `arena-well-done-mustachio` | 09-mukow-revisit |
| `arena-introducing-zorthan` | 09-mukow-revisit |
| `gad-holo-pirate-disguise` | 09-mukow-revisit |
| `sp-promoted-to-inspector` | 09-mukow-revisit |
| `gad-o2-mask` | 09-mukow-revisit |
| `arena-variety-is-the-spice-of-death` | 09-mukow-revisit |
| `arena-they-were-on-sale` | 09-mukow-revisit |
| `arena-untouchable` | 09-mukow-revisit |
| `arena-tag-team` | 09-mukow-revisit |
| `arena-light-a-match-mustachio` | 09-mukow-revisit |
| `arena-heavy-hitters` | 09-mukow-revisit |
| `arena-zorthans-revenge` | 09-mukow-revisit |
| `arena-everyone-wants-a-piece-of-mustachio` | 09-mukow-revisit |
| `sp-disco-inferno` | 10-kreeli |
| `gb-iris-supercomputer-1` | 10-kreeli |
| `hp-iris-supercomputer` | 10-kreeli |
| `sp-lombaxes-dont-like-cold` | 10-kreeli |
| `sp-mow-down-hoedown` | 10-kreeli |
| `sp-saucy-wrench` | 10-kreeli |
| `gb-zordoom-prison-2` | 11-viceron-verdigris |
| `dev-visi-copter` | 11-viceron-verdigris |
| `sp-dancin-on-the-ceiling` | 11-viceron-verdigris |
| `sp-seared-ahi` | 11-viceron-verdigris |
| `gb-zordoom-prison-1` | 11-viceron-verdigris |
| `hp-zordoom-prison` | 11-viceron-verdigris |
| `gb-verdigris-black-hole` | 11-viceron-verdigris |
| `sp-expert-marksman` | 11-viceron-verdigris |
| `sp-cant-touch-this` | 11-viceron-verdigris |
| `sp-pyew-pyew` | 11-viceron-verdigris |
| `gad-box-basher-2000` | 12-jasindu |
| `gb-kerchu-city-1` | 12-jasindu |
| `dev-mega-leech-bomb` | 12-jasindu |
| `dev-transmorpher` | 12-jasindu |
| `hp-kerchu-city` | 12-jasindu |
| `gb-kerchu-city-2` | 12-jasindu |
| `sp-dead-aim` | 12-jasindu |
| `sp-fire-with-fire` | 12-jasindu |
| `sp-its-like-the-south-pole-here` | 12-jasindu |
| `sp-happy-feat` | 12-jasindu |
| `sp-roflcopter` | 12-jasindu |
| `gb-pirate-base-2` | 13-ardolis-ublik |
| `gb-pirate-base-3` | 13-ardolis-ublik |
| `sp-its-mutanty-capn` | 13-ardolis-ublik |
| `hp-slags-fleet` | 13-ardolis-ublik |
| `gb-slags-fleet-1` | 13-ardolis-ublik |
| `sp-six-gun-salute` | 13-ardolis-ublik |
| `gb-slags-fleet-2` | 13-ardolis-ublik |
| `gad-treasure-mapper` | 13-ardolis-ublik |
| `arm-terraflux-armor` | 14-reepor |
| `hp-cragmite-ruins` | 14-reepor |
| `gb-cragmite-ruins-1` | 14-reepor |
| `gb-cragmite-ruins-2` | 14-reepor |
| `sp-gotta-catch-em-all` | 14-reepor |
| `dev-death-springs` | 15-igliak |
| `sp-for-the-hoard` | 15-igliak |
| `gb-meridian-city-1` | 15-igliak |
| `gb-meridian-city-2` | 15-igliak |
| `hp-meridian-city` | 15-igliak |
| `sp-stay-still-so-i-can-shoot-you` | 15-igliak |
| `sp-now-boarding` | 15-igliak |
| `sp-low-flying-howls` | 15-igliak |
| `gb-return-to-fastoon-1` | 17-court-ryno |
| `hp-return-to-fastoon` | 17-court-ryno |
| `sp-golden-children` | 17-court-ryno |
| `sp-nowhere-to-hide` | 17-court-ryno |
| `sp-global-thermonuclear-war` | 17-court-ryno |
| `skin-mustachio-furioso` | 17-court-ryno |
| `skin-snowman` | 17-court-ryno |
| `skin-cronk` | 17-court-ryno |
| `skin-zephyr` | 17-court-ryno |
| `skin-dan-johnson` | 17-court-ryno |
| `skin-cragmite` | 17-court-ryno |
| `skin-rusty-pete` | 17-court-ryno |
| `skin-convict-ratchet` | 17-court-ryno |
| `cheat-2007-e3-trailer` | 17-court-ryno |
| `cheat-big-head-mode` | 17-court-ryno |
| `cheat-character-concept-art` | 17-court-ryno |
| `cheat-big-head-enemies` | 17-court-ryno |
| `cheat-2006-gdc-trailer` | 17-court-ryno |
| `cheat-tools-of-production` | 17-court-ryno |
| `cheat-environment-concept-art` | 17-court-ryno |
| `cheat-wrench-replacement` | 17-court-ryno |
| `cheat-how-to-draw-by-dave-guertin` | 17-court-ryno |
| `cheat-james-the-galactic-defender` | 17-court-ryno |
| `cheat-weapon-concept-art` | 17-court-ryno |
| `cheat-levels-are-mirrored` | 17-court-ryno |
| `cheat-script-to-screen` | 17-court-ryno |
| `prog-story-complete` | 18-tachyon |
| `rar-combuster` | 20-cm-kortog-fastoon |
| `rar-shock-ravager` | 20-cm-kortog-fastoon |
| `rar-fusion-grenade` | 20-cm-kortog-fastoon |
| `rar-plasma-beasts` | 20-cm-kortog-fastoon |
| `rar-predator-launcher` | 20-cm-kortog-fastoon |
| `arm-trillium-armor` | 21-cm-voron-mukow |
| `rar-tornado-launcher` | 22-cm-nundac-ardolis |
| `rar-shard-reaper` | 22-cm-nundac-ardolis |
| `rar-buzz-blades` | 22-cm-nundac-ardolis |
| `rar-nano-swarmers` | 23-cm-rakar-rykan |
| `rar-alpha-disruptor` | 23-cm-rakar-rykan |
| `rar-negotiator` | 23-cm-rakar-rykan |
| `rar-razor-claws` | 23-cm-rakar-rykan |
| `rar-pyro-blaster` | 23-cm-rakar-rykan |
| `rar-mag-net-launcher` | 24-cm-sargasso |
| `rar-ryno-iv` | 24-cm-sargasso |
| `sp-say-hello-to-my-little-friend` | 25-cm-mukow-revisit |
| `dev-golden-groovitron` | 27-cm-verdigris-jasindu |
| `wmax-combuster` | 34-cm-farm-4 |
| `wmax-fusion-grenade` | 34-cm-farm-4 |
| `wmax-plasma-beasts` | 34-cm-farm-4 |
| `wmax-tornado-launcher` | 34-cm-farm-4 |
| `wmax-predator-launcher` | 34-cm-farm-4 |
| `wmax-shock-ravager` | 34-cm-farm-4 |
| `wmax-shard-reaper` | 34-cm-farm-4 |
| `wmax-buzz-blades` | 34-cm-farm-4 |
| `wmax-nano-swarmers` | 34-cm-farm-4 |
| `wmax-alpha-disruptor` | 34-cm-farm-4 |
| `wmax-razor-claws` | 34-cm-farm-4 |
| `wmax-negotiator` | 34-cm-farm-4 |
| `wmax-pyro-blaster` | 34-cm-farm-4 |
| `wmax-mag-net-launcher` | 34-cm-farm-4 |
| `wmax-ryno-iv` | 34-cm-farm-4 |
| `sp-no-up-your-arsenal` | 34-cm-farm-4 |
| `prog-hero-max-level` | 34-cm-farm-4 |
| `sp-everybody-dance-now` | 35-cm-tachyon |
| `sp-even-better-the-second-time` | 35-cm-tachyon |
| `prog-challenge-mode-complete` | 35-cm-tachyon |
| `sp-the-hardest-of-core` | 35-cm-tachyon |
| `cheat-ratchet-paintings` | 35-cm-tachyon |
