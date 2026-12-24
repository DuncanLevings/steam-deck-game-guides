# Route skeleton — Ratchet & Clank: Up Your Arsenal (PS2 NTSC-U v1.00, PCSX2)

Stage 3, 2026-12-24. **Waiting on the owner.** Story run (phases 01-33), then Challenge Mode, where the 100% finishes (34-56). Stubs are in `phases/` and `handbook/`; planned steps sit in each phase's `<!-- Planned steps -->` comment with the coverage ids they close. Generator (private): `source-notes/tools/skeleton/` (`node gen.cjs <pack>`; writes the phase and handbook stubs and `game.json` lists, and fails if any non-excluded coverage id is unplaced or doubled, or a phase is over 90m). Check: **354/354 ids placed once** (199 RA + 155 collectibles; `ra-all-of-you-thieves` excluded). `npm run validate`: 0 errors for this pack; only the expected empty-section and not-mapped warnings.

## Run structure and totals

| Block | Phases | Time |
|---|---|---|
| Setup | 00 | 45m |
| Story run: planets in story order, with optional battles, revisits and comics where they first fit | 01-30 | 31h25m |
| Story cleanup after the credits (warp back) | 31-33 | 3h35m |
| Challenge Mode replay with the money plan | 34-50 | 21h50m |
| Challenge Mode endgame: RY3NO, Omega, Museum, finale | 51-56 | 8h20m |
| **Total** | 57 phases | **about 66 h** |

Longest phase 90m. Estimates are planning budgets from `rates.md` (no source times most of these grinds). rates.md budgets 3-5 h of Challenge Mode money and 6-10 h of Omega levelling on top of the replay: the replay phases carry the money steps, and the three Omega phases (4.5 h) assume most XP comes during the replay.

Phase design:
- Story: one phase per planet; long planets split around their optional Ranger battle (Tyhrranosis, Metropolis). Each vid-comic is its own short Phoenix phase, as the story hands them out.
- Arena challenges are spread so each block needs only weapons owned by then: Deathcourse plus six (06), the gauntlets (12), seven rounds (16), the hardest six plus wrench-only fights after the credits (31), late-weapon challenges and Qwarktastic (32).
- The final fight (30) comes before the cleanup, so cleanup deaths can't count against `ra-a-true-hero`'s 50-death limit; the post-credits warp returns to the story save.
- Challenge Mode follows the story order (it is a full replay); arena first wins (x10) and VR (x20) are interleaved as money. The run stops before the CM final fight (50) so the Museum and the one-playthrough achievements finish inside this run, then 56 beats it and starts a second Challenge Mode.

## Phases

| Phase | Title | Est | Coverage ids |
|---|---|---|---|
| 00-setup | Setup | 45m | 0 |
| 01-veldin | Veldin | 25m | 1 |
| 02-florana | Florana | 60m | 14 |
| 03-phoenix-vr | Starship Phoenix and the VR Deck | 60m | 13 |
| 04-marcadia | Marcadia | 75m | 13 |
| 05-vid-comic-1 | Qwark Vid-Comic 1 | 35m | 6 |
| 06-annihilation-nation-1 | Annihilation Nation: Deathcourse | 80m | 14 |
| 07-vid-comic-2 | Qwark Vid-Comic 2 and Skrunch | 40m | 9 |
| 08-aquatos | Aquatos | 75m | 9 |
| 09-tyhrranosis | Tyhrranosis | 75m | 9 |
| 10-island-strike-training | Island Strike and gadget training | 80m | 12 |
| 11-daxx | Daxx | 60m | 8 |
| 12-annihilation-nation-2 | Annihilation Nation: Meet Courtney | 80m | 11 |
| 13-vid-comic-3 | Qwark Vid-Comic 3 | 30m | 5 |
| 14-obani-gemini | Obani Gemini | 65m | 7 |
| 15-blackwater-city | Blackwater City | 60m | 6 |
| 16-marcadia-arena | Marcadia revisit and arena rounds | 80m | 10 |
| 17-holostar-studios | Holostar Studios | 80m | 13 |
| 18-obani-draco | Obani Draco | 45m | 2 |
| 19-zeldrin-starport | Zeldrin Starport | 60m | 5 |
| 20-vid-comic-4 | Qwark Vid-Comic 4 | 40m | 5 |
| 21-metropolis | Metropolis | 70m | 7 |
| 22-urban-storm | Urban Storm | 70m | 15 |
| 23-crash-site | Zeldrin crash site | 70m | 11 |
| 24-vid-comic-5 | Qwark Vid-Comic 5 | 40m | 8 |
| 25-aridia | Aridia | 85m | 17 |
| 26-daxx-qwarks-hideout | Daxx revisit and Qwark's Hideout | 75m | 11 |
| 27-aquatos-sewers | Aquatos revisit and the sewers | 75m | 7 |
| 28-koros | Phoenix under attack and Koros | 85m | 16 |
| 29-command-center | Command Center | 70m | 6 |
| 30-final-fight | The final fight | 40m | 4 |
| 31-arena-wrench | Arena: wrench and no-hit challenges | 70m | 9 |
| 32-arena-champion | Arena champion and the Shield Charger | 85m | 8 |
| 33-story-cleanup | Story cleanup | 60m | 15 |
| 34-cm-start | CM: Veldin and Florana | 70m | 1 |
| 35-cm-phoenix-marcadia | CM: the VR Deck and Marcadia | 80m | 0 |
| 36-cm-nation-1 | CM: comic 1 and the Deathcourse | 85m | 0 |
| 37-cm-comic-2-aquatos | CM: Infernox, comic 2 and Aquatos | 85m | 5 |
| 38-cm-tyhrranosis | CM: Tyhrranosis | 75m | 0 |
| 39-cm-daxx-nation-2 | CM: Daxx and Meet Courtney | 90m | 0 |
| 40-cm-comic-3-obani-gemini | CM: comic 3 and Obani Gemini | 60m | 0 |
| 41-cm-blackwater-arena | CM: Blackwater City and arena rounds | 85m | 0 |
| 42-cm-holostar-draco | CM: Holostar Studios and Obani Draco | 80m | 0 |
| 43-cm-zeldrin-comic-4 | CM: Zeldrin Starport and comic 4 | 65m | 0 |
| 44-cm-arena-sewers | CM: arena rounds and the sewers | 90m | 0 |
| 45-cm-metropolis | CM: Metropolis | 70m | 0 |
| 46-cm-crash-site-comic-5 | CM: the crash site and comic 5 | 65m | 0 |
| 47-cm-aridia | CM: Aridia | 70m | 0 |
| 48-cm-qwark-koros | CM: Qwark's Hideout and Koros | 90m | 0 |
| 49-cm-arena-final | CM: the last arena challenges | 90m | 0 |
| 50-cm-command-center | CM: Command Center | 60m | 0 |
| 51-cm-ryno-riches | CM: five million and the RY3NO | 75m | 3 |
| 52-cm-omega-1 | CM: Omega weapons 1 | 90m | 7 |
| 53-cm-omega-2 | CM: Omega weapons 2 | 90m | 6 |
| 54-cm-omega-3 | CM: Omega Arsenal and 200 health | 90m | 11 |
| 55-cm-museum | CM: the Insomniac Museum | 85m | 11 |
| 56-cm-finale | CM: Legendary Lombax and the finale | 70m | 4 |

## Big grinds

| Grind | Where | Done when | Optional? |
|---|---|---|---|
| Story money (14 weapons, Slim's 5, three armours, PDA: about 2.26 M) | route income (arena, VR, crystals, Rangers, drops), Koros runs in 28 | every story weapon, Aegis and the PDA bought | Koros runs optional (skip if drops covered it); purchases required (one RA each) |
| Sewer Crystals, 101 | 27 | all sold to the Waterworker | Required (skill point and RA) |
| Shield Charger to V5 in the Heat Street lava loop | 32 | it reads Tesla Barrier | Required (RA) |
| Remaining weapons to V5 | V5 checks in 22 and 28, finish in 33 | all 19 at their V5 name | Required (19 RA) |
| Max health 100 (story) | 33 | 100 | Required (RA); comes from normal play |
| CM money: Infernox 1 M, 19 Megas 8.74 M, RY3NO 3 M, 5 M held once | x10 arena first wins in 36, 39, 41, 44, 49 (4.4 M, Qwarktastic 2 M); VR x20 in 35; Ranger replays 35, 38, 45; sewer sweep 44; Koros 48 | every Mega, the RY3NO and Infernox bought; 5 M held (51) | Purchases required; each money source is skippable and the others cover it (arena alone is 4.4 M, drops at x20 the rest) |
| Mega to Omega, RY3NO to V5 | levelling through the replay, then 52-54 | every weapon Omega, RY3NO reads RYNOCIRATOR | Required (19 RA, Omega Arsenal trophy, Museum door) |
| Max health 200 | 54 | 200 | Required (Nano Finder trophy, Museum door) |
| Multiplier x20 / x40 | 34 / 51 | x20; x40 with a green crate | Required (RA) |

## Missables and deadlines

| Risk | Handled in |
|---|---|
| One-time story bosses and sections: Qwark whip-only no damage (02), Aquatos disguise kill and pipe escape (08), Momma Tyhrranoid Suck Cannon shot (09), Holostar film and ambush (17), Phoenix attack (28), starship escape (19), Giant Klunk (21) | each in its planet's phase with `missable=`; the Challenge Mode replay is the retry for the RA ones (34, 37, 38, 42) |
| Slot-machine jackpot only during the film shoot and ambush | 17 |
| Bugs to Birds before the Qwack-O-Ray reaches V5 | bought in 25 with the warning, done first thing in 26 |
| 50-death story limit (`ra-a-true-hero`) | intro in 00 and the handbook; final fight in 30 before any cleanup |
| No-damage runs that reset on entering the ship (Obani Draco course, Phoenix to the crash site) | 18 and 23, gone to directly |
| Laser-sword cheat may block Monkeying Around | 07: skill point first, then the code, then cheat off |
| `ra-vg9000-master` and `ra-legendary-lombax`: one Challenge Mode run | every comic replayed as picked up (36, 37, 40, 43, 46), never skipped; Museum comics in 55; check in 56 before the CM credits; second Challenge Mode only after (56) |

Nothing else is permanently missable: Titanium Bolts, Ranger parts, arena and VR challenges and the comics all replay.

## One-playthrough achievements

`ra-vg9000-master` counts all seven comics in one playthrough, and starting Challenge Mode resets it, so the count is built in the Challenge Mode run: comics 1-5 replayed as Challenge Mode hands them out, then both Museum comics once the Trophy Room opens. `ra-legendary-lombax` (every trophy, non-mission gadget and item, skin, ship upgrade and comic in one playthrough) is checked at the end of that same run, after the two CM-only floor trophies. Both are flagged `verify` for whether items carried into Challenge Mode count. `ra-beyond-challenged` is the last step of the guide.

## Handbook

| Topic | Sections |
|---|---|
| 01-links | kept as is |
| 02-basics | Controls on the Steam Deck; The HUD and menus; Planets, missions and the Phoenix; Health and Nanotech; Saving, retrying and restarting; Difficulty in brief |
| 03-difficulty | No difficulty menu; The story's hidden easing; The 50-death limit; Challenge Mode enemy factors |
| 04-weapons | How weapons level up; Buying order and money in the story; Ammo, vendors and the PDA; Slim Cognito's weapons; Mega, Giga and Omega; The RY3NO |
| 05-gadgets-armour-items | Gadgets in story order; Items; Armour tiers; The OmniWrench; What Challenge Mode takes away |
| 06-collectibles | Titanium Bolts; Skins; Skill points and cheats; Trophies and the Trophy Room; Sewer Crystals; Ship upgrades |
| 07-annihilation-nation | How challenges unlock; Gauntlets and round challenges; Prizes and repeat pay; The Twins and Scorpio; Qwarktastic Battle |
| 08-rangers-and-vr | Galactic Ranger battles; Hovership and turret parts; The VR Deck; Helga's gadget training |
| 09-vid-comics | How the comics play; Tokens and health upgrades; Time trials; Codes; The one-playthrough count |
| 10-special-sections | Clank and Skrunch; The Tyhrra-Guise; Hacker puzzles; Turbo-Slider and hovership |
| 11-challenge-mode-and-money | What Challenge Mode keeps and changes; The bolt multiplier; The money plan; Single-playthrough achievements; The Insomniac Museum; Starting Challenge Mode again |

No topic is spoiler-gated (`firstSeen`); Museum and late-planet details get `:spoiler[]` when written.

## Choices the research forced

- **Infernox in Challenge Mode.** The story can't fund it (about 1 M on top of 2.26 M), so Turn Up the Heat, the 30th skill point, lands in 37. That moves Skill Master, `ra-well-rounded` and `ra-shipped-out` (paints unlock by skill point count) to Challenge Mode too. 33 has an optional step to buy it in the story if bolts allow.
- **Final fight before the cleanup.** Whether arena deaths count toward the 50-death limit is unknown, so the hardest arena challenges and the wrench-only fights wait until after the credits (31-32).
- **Visit order after Daxx** follows S001's chart; a step in 12 checks what the map offers.
- **Weapon purchases** are placed at their first vendor with "when bolts allow"; the exact buying order is set per phase in Stage 4 from route income.
- **Old School Ratchet:** `ra-huge-wardrobe` sits in 56 after Constructobot, with a `verify`; if RA needs the earlier-save skin, it is excluded then (same for `ra-legendary-lombax`).

## Device and 00-setup

PCSX2 (GameIndex compat 5; fixes for SCUS-97353 apply automatically; 16:9 patch for CRC 45FE0CC4). OpenRAC's rac3 port re-checked 2026-12-24: still in progress, so PCSX2 stays. No Steam Deck report found, so performance is a `verify`. 00-setup plan as for Deadlocked: PCSX2 and own BIOS; disc check (serial, CRC); Vulkan and the widescreen patch; a fresh memory card with no earlier Ratchet saves; Deck layout with R4 free; lockdown (save-state, load-state, slot, rewind and speed hotkeys cleared, save state on shutdown off); Steam shortcut; R4 guide switching; in-game saves only; reset and clean exit through PCSX2's menu; new game with a note on the death-based easing.

## Mods

None (intake). The PCSX2 cosmetic patch set was not selected.

## Exclusions

`ra-all-of-you-thieves` (Sly 2 demo; owner). Online multiplayer is out of scope and has no coverage items. The 42-achievement RA bonus subset is out of scope.

## Open gaps from gate.md, by phase

| Gap | Phase |
|---|---|
| Visit order after Daxx | 12 |
| Holo Shield listing time | 09 |
| Obani Gemini bolt 1 route | 14 |
| Nano-pak source | 23 |
| Ranger prizes on Metropolis | 22 |
| Story-boss replays before Challenge Mode | 02 (first one-chance boss); retries in Challenge Mode |
| Ship upgrade prices | 03 |
| Ranger pay in Challenge Mode | 35 |
| Sewer Crystal respawn in Challenge Mode | 37 (check), 44 (sweep) |
| RA-only task locations: Florana Skreeducks, Marcadia cut area, Aquatos disguise kill, Holostar switch, Obani Draco course, Aridia Tyhrranoid mission | 02, 04, 08, 17, 18, 25 |
| Hit n' Run without the wrench | 04 |
| Green multiplier crate locations | 51 |
| Museum race route | 55 |
| Old School Ratchet and carried items for the one-playthrough checks | 56 |
| Which CM damage bytes are damage | not needed by the route |

Each becomes a `verify` step in Stage 4 with what was tried, listed in `to-confirm.md`.

## Coverage map

Every non-excluded coverage id, in route order, with its phase.

| Id | Phase |
|---|---|
| `ra-home-city` | 01-veldin |
| `ra-watch-me-whip` | 02-florana |
| `ra-storm-s-coming` | 02-florana |
| `ra-lifestyle-changing` | 02-florana |
| `trophy-ratchet` | 02-florana |
| `ra-hey-that-s-me` | 02-florana |
| `titanium-bolt-florana-1` | 02-florana |
| `ra-to-extinction` | 02-florana |
| `titanium-bolt-florana-2` | 02-florana |
| `skill-point-stay-squeaky-clean` | 02-florana |
| `ra-stay-squeaky-clean` | 02-florana |
| `ra-path-of-death` | 02-florana |
| `ra-the-titanium-bolts-sleep-tonight` | 02-florana |
| `ra-a-fallen-hero` | 02-florana |
| `ra-the-forest` | 02-florana |
| `ra-air-cleaner` | 03-phoenix-vr |
| `vr-warm-up` | 03-phoenix-vr |
| `vr-don-t-look-down` | 03-phoenix-vr |
| `vr-speed-round` | 03-phoenix-vr |
| `vr-shocker` | 03-phoenix-vr |
| `vr-hot-stepper` | 03-phoenix-vr |
| `vr-wrench-beatdown` | 03-phoenix-vr |
| `vr-90-seconds-slayer` | 03-phoenix-vr |
| `vr-nerves-of-titanium` | 03-phoenix-vr |
| `titanium-bolt-phoenix-1` | 03-phoenix-vr |
| `ra-nice-outfit` | 03-phoenix-vr |
| `ra-plague-inc` | 03-phoenix-vr |
| `ra-they-came-out-of-nowhere` | 03-phoenix-vr |
| `ra-lock-on-frenzy` | 04-marcadia |
| `ranger-mission-marcadia-secure-the-area` | 04-marcadia |
| `ranger-mission-marcadia-air-assault` | 04-marcadia |
| `ranger-mission-marcadia-turret-command` | 04-marcadia |
| `ranger-mission-marcadia-under-the-gun` | 04-marcadia |
| `ranger-mission-marcadia-hit-n-run` | 04-marcadia |
| `ra-keeping-the-peace` | 04-marcadia |
| `ra-a-gamer` | 04-marcadia |
| `titanium-bolt-marcadia-1` | 04-marcadia |
| `skill-point-reflect-on-how-to-score` | 04-marcadia |
| `ra-reflect-on-how-to-score` | 04-marcadia |
| `ra-the-cutting-room-floor` | 04-marcadia |
| `ra-growing-lombax` | 04-marcadia |
| `vid-comic-1` | 05-vid-comic-1 |
| `titanium-bolt-phoenix-2` | 05-vid-comic-1 |
| `ra-that-was-cool` | 05-vid-comic-1 |
| `skill-point-set-a-new-record-for-qwark-1` | 05-vid-comic-1 |
| `ra-pirate-booty` | 05-vid-comic-1 |
| `ra-ballerina` | 05-vid-comic-1 |
| `arena-heat-street` | 06-annihilation-nation-1 |
| `titanium-bolt-annihilation-nation-1` | 06-annihilation-nation-1 |
| `skill-point-lights-camera-action` | 06-annihilation-nation-1 |
| `ra-lights-camera-action` | 06-annihilation-nation-1 |
| `arena-practice-challenge` | 06-annihilation-nation-1 |
| `ra-i-am-one-of-them` | 06-annihilation-nation-1 |
| `skill-point-flee-flawlessly` | 06-annihilation-nation-1 |
| `ra-flee-flawlessly` | 06-annihilation-nation-1 |
| `arena-crispy-critter` | 06-annihilation-nation-1 |
| `arena-pyro-playground` | 06-annihilation-nation-1 |
| `arena-robot-rampage` | 06-annihilation-nation-1 |
| `arena-90-seconds-of-carnage` | 06-annihilation-nation-1 |
| `arena-whip-it-good` | 06-annihilation-nation-1 |
| `arena-the-terrible-two` | 06-annihilation-nation-1 |
| `ra-minions-that-s-cool` | 07-vid-comic-2 |
| `skill-point-monkeying-around` | 07-vid-comic-2 |
| `ra-monkeying-around` | 07-vid-comic-2 |
| `vid-comic-2` | 07-vid-comic-2 |
| `titanium-bolt-phoenix-3` | 07-vid-comic-2 |
| `ra-the-adventures-of-qwark-continue` | 07-vid-comic-2 |
| `skill-point-set-a-new-record-for-qwark-2` | 07-vid-comic-2 |
| `ra-arriba-amoeba` | 07-vid-comic-2 |
| `ra-jedi-master` | 07-vid-comic-2 |
| `ra-novice-sniper-work` | 08-aquatos |
| `titanium-bolt-aquatos-1` | 08-aquatos |
| `titanium-bolt-aquatos-2` | 08-aquatos |
| `skill-point-search-for-sunken-treasure` | 08-aquatos |
| `ra-search-for-sunken-treasure` | 08-aquatos |
| `ra-oh-this-brings-back-memories` | 08-aquatos |
| `ra-this-better-not-become-the-meteor-gun-again` | 08-aquatos |
| `ra-betrayal-of-the-false` | 08-aquatos |
| `ra-laboratory-underwater` | 08-aquatos |
| `ra-jrpg-means-junior-rocket-propelled-grenade` | 09-tyhrranosis |
| `ra-iron-man` | 09-tyhrranosis |
| `trophy-al` | 09-tyhrranosis |
| `ra-al-s-roboshack-it-s-qwark-tastic` | 09-tyhrranosis |
| `titanium-bolt-tyhrranosis-1` | 09-tyhrranosis |
| `skill-point-be-a-sharpshooter` | 09-tyhrranosis |
| `ra-be-a-sharpshooter` | 09-tyhrranosis |
| `ra-returning-to-a-better-home` | 09-tyhrranosis |
| `ra-chance` | 09-tyhrranosis |
| `ranger-mission-tyhrranosis-assault-on-kavu-island` | 10-island-strike-training |
| `ranger-mission-tyhrranosis-dogfight-over-kavu-island` | 10-island-strike-training |
| `ranger-mission-tyhrranosis-operation-thunderbolt` | 10-island-strike-training |
| `ranger-mission-tyhrranosis-the-final-battle` | 10-island-strike-training |
| `ra-encampment-destroyed` | 10-island-strike-training |
| `vr-gadget-training` | 10-island-strike-training |
| `titanium-bolt-phoenix-4` | 10-island-strike-training |
| `ra-pathetic-display` | 10-island-strike-training |
| `skill-point-beat-helga-s-best-time` | 10-island-strike-training |
| `ra-beat-helga-s-best-time` | 10-island-strike-training |
| `titanium-bolt-tyhrranosis-2` | 10-island-strike-training |
| `ra-an-island-with-gifts` | 10-island-strike-training |
| `ra-the-flash` | 11-daxx |
| `trophy-the-plumber` | 11-daxx |
| `ra-look-plumber-s-crack` | 11-daxx |
| `titanium-bolt-daxx-1` | 11-daxx |
| `ra-nice-pop-song` | 11-daxx |
| `titanium-bolt-daxx-2` | 11-daxx |
| `ra-the-ocean-s-bolts` | 11-daxx |
| `ra-report` | 11-daxx |
| `arena-bbq-boulevard` | 12-annihilation-nation-2 |
| `ra-it-s-you` | 12-annihilation-nation-2 |
| `arena-scorpio` | 12-annihilation-nation-2 |
| `arena-maze-of-blaze` | 12-annihilation-nation-2 |
| `titanium-bolt-annihilation-nation-2` | 12-annihilation-nation-2 |
| `ra-the-arena-s-treasury` | 12-annihilation-nation-2 |
| `arena-suicide-run` | 12-annihilation-nation-2 |
| `arena-cremation-station` | 12-annihilation-nation-2 |
| `arena-the-annihilator` | 12-annihilation-nation-2 |
| `skill-point-be-an-eight-time-champ` | 12-annihilation-nation-2 |
| `ra-be-an-eight-time-champ` | 12-annihilation-nation-2 |
| `vid-comic-3` | 13-vid-comic-3 |
| `titanium-bolt-phoenix-5` | 13-vid-comic-3 |
| `ra-the-memories-of-being-an-actual-hero` | 13-vid-comic-3 |
| `skill-point-set-a-new-record-for-qwark-3` | 13-vid-comic-3 |
| `ra-shadow-of-the-robot` | 13-vid-comic-3 |
| `titanium-bolt-obani-gemini-1` | 14-obani-gemini |
| `ra-yo-dude` | 14-obani-gemini |
| `titanium-bolt-obani-gemini-2` | 14-obani-gemini |
| `ra-what-an-adventure` | 14-obani-gemini |
| `skill-point-get-to-the-belt` | 14-obani-gemini |
| `ra-get-to-the-belt` | 14-obani-gemini |
| `ra-spinning-discs` | 14-obani-gemini |
| `ranger-mission-blackwater-city-the-battle-of-blackwater-city` | 15-blackwater-city |
| `ranger-mission-blackwater-city-the-bridge` | 15-blackwater-city |
| `skill-point-bash-the-party` | 15-blackwater-city |
| `ra-bash-the-party` | 15-blackwater-city |
| `ranger-mission-blackwater-city-counterattack` | 15-blackwater-city |
| `ra-the-night-deserves-peacefulness` | 15-blackwater-city |
| `titanium-bolt-marcadia-2` | 16-marcadia-arena |
| `titanium-bolt-marcadia-3` | 16-marcadia-arena |
| `ra-red-sky` | 16-marcadia-arena |
| `arena-two-minute-warning` | 16-marcadia-arena |
| `arena-onslaught` | 16-marcadia-arena |
| `arena-hydra-n-seek` | 16-marcadia-arena |
| `arena-time-to-suck` | 16-marcadia-arena |
| `arena-cycling-weapons` | 16-marcadia-arena |
| `arena-ninja-challenge` | 16-marcadia-arena |
| `arena-championship-bout` | 16-marcadia-arena |
| `ra-the-inducer` | 17-holostar-studios |
| `titanium-bolt-holostar-studios-1` | 17-holostar-studios |
| `ra-clank-secret-agent-clank` | 17-holostar-studios |
| `skill-point-feeling-lucky` | 17-holostar-studios |
| `ra-feeling-lucky` | 17-holostar-studios |
| `ra-what-were-you-intended-for` | 17-holostar-studios |
| `ra-that-s-got-a-much-better-tone` | 17-holostar-studios |
| `trophy-clank` | 17-holostar-studios |
| `ra-clank-trophy` | 17-holostar-studios |
| `titanium-bolt-holostar-studios-2` | 17-holostar-studios |
| `titanium-bolt-holostar-studios-3` | 17-holostar-studios |
| `ra-the-studio-s-mysteries` | 17-holostar-studios |
| `ra-ambush` | 17-holostar-studios |
| `ra-partying-only-allowed` | 18-obani-draco |
| `ra-dance-of-the-ages` | 18-obani-draco |
| `ra-they-all-come-to-me-now` | 19-zeldrin-starport |
| `titanium-bolt-zeldrin-starport-1` | 19-zeldrin-starport |
| `titanium-bolt-zeldrin-starport-2` | 19-zeldrin-starport |
| `ra-the-hidden-palace-s-stash` | 19-zeldrin-starport |
| `ra-death-of-a-friend` | 19-zeldrin-starport |
| `vid-comic-4` | 20-vid-comic-4 |
| `titanium-bolt-phoenix-6` | 20-vid-comic-4 |
| `ra-it-is-i-dr-nefarious` | 20-vid-comic-4 |
| `skill-point-set-a-new-record-for-qwark-4` | 20-vid-comic-4 |
| `ra-deja-q-all-over-again` | 20-vid-comic-4 |
| `trophy-skrunch` | 21-metropolis |
| `ra-the-monkey` | 21-metropolis |
| `skill-point-2002-was-a-good-year-in-the-city` | 21-metropolis |
| `ra-2002-was-a-good-year-in-the-city` | 21-metropolis |
| `titanium-bolt-metropolis-1` | 21-metropolis |
| `titanium-bolt-metropolis-2` | 21-metropolis |
| `ra-klunk` | 21-metropolis |
| `ranger-mission-metropolis-countdown` | 22-urban-storm |
| `ranger-mission-metropolis-urban-combat` | 22-urban-storm |
| `ranger-mission-metropolis-tower-attack` | 22-urban-storm |
| `titanium-bolt-metropolis-3` | 22-urban-storm |
| `ra-the-city-s-treasures` | 22-urban-storm |
| `ranger-mission-metropolis-air-superiority` | 22-urban-storm |
| `ranger-mission-metropolis-turret-command` | 22-urban-storm |
| `ra-a-respected-soldier` | 22-urban-storm |
| `ra-gun-goes-boom` | 22-urban-storm |
| `ra-nuclear-launcher` | 22-urban-storm |
| `ra-life-is-like-a-hurricane` | 22-urban-storm |
| `ra-quantum-of-solace` | 22-urban-storm |
| `ra-suckin-machine` | 22-urban-storm |
| `ra-shocking` | 22-urban-storm |
| `ra-enter-the-dreadzone` | 22-urban-storm |
| `ra-there-s-too-many-of-them-we-re-all-gonna-die` | 23-crash-site |
| `titanium-bolt-crash-site-1` | 23-crash-site |
| `ra-forgotten-valuables` | 23-crash-site |
| `skill-point-aim-high` | 23-crash-site |
| `ra-aim-high` | 23-crash-site |
| `ra-this-is-some-cool-new-technology` | 23-crash-site |
| `trophy-dr-nefarious` | 23-crash-site |
| `ra-dr-nefarious-trophy` | 23-crash-site |
| `skill-point-suck-it-up` | 23-crash-site |
| `ra-suck-it-up` | 23-crash-site |
| `ra-i-wonder-what-s-on-this` | 23-crash-site |
| `vid-comic-5` | 24-vid-comic-5 |
| `titanium-bolt-phoenix-7` | 24-vid-comic-5 |
| `ra-the-unreleased-vid-comic` | 24-vid-comic-5 |
| `ra-starbolter` | 24-vid-comic-5 |
| `skill-point-set-a-new-record-for-qwark-5` | 24-vid-comic-5 |
| `ra-the-shaming-of-the-q` | 24-vid-comic-5 |
| `skill-point-strive-for-arcade-perfection` | 24-vid-comic-5 |
| `ra-strive-for-arcade-perfection` | 24-vid-comic-5 |
| `ra-your-ducks-are-really-trying-my-patience` | 25-aridia |
| `ranger-mission-aridia-the-tunnels-of-outpost-x12` | 25-aridia |
| `ra-i-m-one-of-you-guys-i-swear` | 25-aridia |
| `ranger-mission-aridia-ambush-in-red-rock-valley` | 25-aridia |
| `ranger-mission-aridia-assassination` | 25-aridia |
| `ranger-mission-aridia-reclaim-the-valley` | 25-aridia |
| `skill-point-zap-back-at-ya` | 25-aridia |
| `ra-zap-back-at-ya` | 25-aridia |
| `skill-point-go-for-hang-time` | 25-aridia |
| `ra-go-for-hang-time` | 25-aridia |
| `ranger-mission-aridia-x12-endgame` | 25-aridia |
| `titanium-bolt-aridia-1` | 25-aridia |
| `titanium-bolt-aridia-2` | 25-aridia |
| `ra-lost-resources` | 25-aridia |
| `ra-your-service-is-appreciated` | 25-aridia |
| `trophy-friend-of-the-rangers` | 25-aridia |
| `ra-galactic-friend` | 25-aridia |
| `skill-point-bugs-to-birds` | 26-daxx-qwarks-hideout |
| `ra-bugs-to-birds` | 26-daxx-qwarks-hideout |
| `ra-public-display-of-affection` | 26-daxx-qwarks-hideout |
| `titanium-bolt-qwarks-hideout-1` | 26-daxx-qwarks-hideout |
| `ra-don-t-fall-into-the-ice` | 26-daxx-qwarks-hideout |
| `skill-point-break-the-dan` | 26-daxx-qwarks-hideout |
| `ra-break-the-dan` | 26-daxx-qwarks-hideout |
| `ra-it-s-steve` | 26-daxx-qwarks-hideout |
| `trophy-captain-qwark` | 26-daxx-qwarks-hideout |
| `ra-the-fallen-s-trophy` | 26-daxx-qwarks-hideout |
| `ra-an-old-favourite` | 26-daxx-qwarks-hideout |
| `titanium-bolt-aquatos-3` | 27-aquatos-sewers |
| `titanium-bolt-aquatos-4` | 27-aquatos-sewers |
| `titanium-bolt-aquatos-5` | 27-aquatos-sewers |
| `ra-there-s-too-many-of-them` | 27-aquatos-sewers |
| `sewer-crystals` | 27-aquatos-sewers |
| `skill-point-hit-the-motherload` | 27-aquatos-sewers |
| `ra-hit-the-motherload` | 27-aquatos-sewers |
| `ra-red-alert` | 28-koros |
| `titanium-bolt-koros-1` | 28-koros |
| `titanium-bolt-koros-2` | 28-koros |
| `ra-gate-closure` | 28-koros |
| `trophy-courtney-gears` | 28-koros |
| `ra-al-will-probably-like-this` | 28-koros |
| `skill-point-you-break-it-you-win-it` | 28-koros |
| `ra-you-break-it-you-win-it` | 28-koros |
| `ra-going-commando` | 28-koros |
| `ra-memory-lane` | 28-koros |
| `ra-change-of-heart` | 28-koros |
| `ra-sniper-specialist` | 28-koros |
| `ra-randc2-could-never` | 28-koros |
| `ra-these-fire-rockets-now` | 28-koros |
| `ra-rpg-means-rocket-propelled-grenade` | 28-koros |
| `ra-finally` | 28-koros |
| `titanium-bolt-command-center-1` | 29-command-center |
| `ra-someone-dropped-this` | 29-command-center |
| `trophy-lawrence` | 29-command-center |
| `ra-lawrence-trophy` | 29-command-center |
| `skill-point-spread-your-germs` | 29-command-center |
| `ra-spread-your-germs` | 29-command-center |
| `ra-limited-arsenal` | 30-final-fight |
| `ra-i-am-defeated` | 30-final-fight |
| `ra-i-don-t-suppose-you-play-drums` | 30-final-fight |
| `ra-a-true-hero` | 30-final-fight |
| `arena-one-hit-wonder` | 31-arena-wrench |
| `arena-dodge-the-twins` | 31-arena-wrench |
| `arena-more-cycling-weapons` | 31-arena-wrench |
| `arena-counting-ducks` | 31-arena-wrench |
| `arena-naptime` | 31-arena-wrench |
| `arena-championship-bout-ii` | 31-arena-wrench |
| `ra-the-terrible-two-challenge` | 31-arena-wrench |
| `skill-point-bash-the-bug` | 31-arena-wrench |
| `ra-bash-the-bug` | 31-arena-wrench |
| `ra-charging-up` | 32-arena-champion |
| `ra-protector-of-the-future` | 32-arena-champion |
| `arena-chop-chop` | 32-arena-champion |
| `arena-sleep-inducer` | 32-arena-champion |
| `arena-the-other-white-meat` | 32-arena-champion |
| `arena-qwarktastic-battle` | 32-arena-champion |
| `trophy-annihilation-nation-champion` | 32-arena-champion |
| `ra-the-real-champion` | 32-arena-champion |
| `ra-you-could-call-this-a-slice-of-life` | 33-story-cleanup |
| `ra-sucked-into-a-vortex` | 33-story-cleanup |
| `ra-one-of-nature-s-mysteries` | 33-story-cleanup |
| `ra-bouncy-bouncy` | 33-story-cleanup |
| `ra-hot-plasma` | 33-story-cleanup |
| `ra-professional` | 33-story-cleanup |
| `trophy-titanium-collector` | 33-story-cleanup |
| `ra-titanium-plated` | 33-story-cleanup |
| `ra-if-you-wanna-build-a-snowman` | 33-story-cleanup |
| `ra-fancy-ratchet` | 33-story-cleanup |
| `ra-arch-insect` | 33-story-cleanup |
| `ra-great-strategerist` | 33-story-cleanup |
| `ra-bugger-noid` | 33-story-cleanup |
| `ra-i-remember-these-guys` | 33-story-cleanup |
| `ra-i-am-the-robot` | 33-story-cleanup |
| `ra-bolt-crazy` | 34-cm-start |
| `skill-point-turn-up-the-heat` | 37-cm-comic-2-aquatos |
| `ra-turn-up-the-heat` | 37-cm-comic-2-aquatos |
| `trophy-skill-master` | 37-cm-comic-2-aquatos |
| `ra-well-rounded` | 37-cm-comic-2-aquatos |
| `ra-shipped-out` | 37-cm-comic-2-aquatos |
| `ra-rags-to-riches` | 51-cm-ryno-riches |
| `ra-ryno-for-your-robot` | 51-cm-ryno-riches |
| `ra-bolt-maniac` | 51-cm-ryno-riches |
| `ra-doctor-octagonapus` | 52-cm-omega-1 |
| `ra-vault-boy-special` | 52-cm-omega-1 |
| `ra-rock-you-like-a-hurricane` | 52-cm-omega-1 |
| `ra-whipped` | 52-cm-omega-1 |
| `ra-fireball` | 52-cm-omega-1 |
| `ra-manipulation` | 52-cm-omega-1 |
| `ra-electric-shock` | 52-cm-omega-1 |
| `ra-dreadful` | 53-cm-omega-2 |
| `ra-360-no-scope` | 53-cm-omega-2 |
| `ra-absolute-zero` | 53-cm-omega-2 |
| `ra-hands-free` | 53-cm-omega-2 |
| `ra-bfg-means-big-fu` | 53-cm-omega-2 |
| `ra-that-was-painful` | 53-cm-omega-2 |
| `ra-cut-that-s-a-wrap` | 54-cm-omega-3 |
| `ra-rift-apart` | 54-cm-omega-3 |
| `ra-that-s-ducked-up` | 54-cm-omega-3 |
| `ra-weapon-goes-bouncy-bouncy` | 54-cm-omega-3 |
| `ra-supercell` | 54-cm-omega-3 |
| `ra-last-line-of-defense` | 54-cm-omega-3 |
| `ra-a-weapon-so-deadly` | 54-cm-omega-3 |
| `trophy-omega-arsenal` | 54-cm-omega-3 |
| `ra-professional-weapon-master` | 54-cm-omega-3 |
| `ra-nanotech-nology` | 54-cm-omega-3 |
| `trophy-nano-finder` | 54-cm-omega-3 |
| `ra-3-a-m-in-metropolis` | 55-cm-museum |
| `ra-racer` | 55-cm-museum |
| `vid-comic-museum-special` | 55-cm-museum |
| `ra-pirate-wish` | 55-cm-museum |
| `ra-quest-for-booty` | 55-cm-museum |
| `ra-go-go-go` | 55-cm-museum |
| `vid-comic-museum-unused` | 55-cm-museum |
| `ra-that-felt-different` | 55-cm-museum |
| `ra-galactic-hero` | 55-cm-museum |
| `ra-time-to-move` | 55-cm-museum |
| `ra-vg9000-master` | 55-cm-museum |
| `ra-legendary-lombax` | 56-cm-finale |
| `ra-all-rounder` | 56-cm-finale |
| `ra-huge-wardrobe` | 56-cm-finale |
| `ra-beyond-challenged` | 56-cm-finale |
