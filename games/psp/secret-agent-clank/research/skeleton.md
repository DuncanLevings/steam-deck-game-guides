# Route skeleton — Secret Agent Clank (PSP, USA UCUS-98697 v1.01, standalone PPSSPP)

Stage 3, 2026-12-24. **Approved by the owner 2026-12-24.** Story in mission order (phases 01-24), story cleanup and the finale (25-26), then one Challenge Mode run: the replay with all 27 alien codes and the Treehouse (27-36, with the first farm phase at 33), the farm block (37-39), and Titan and RYNO levels (40-41). Stubs are in `phases/` and `handbook/`; planned steps sit in each phase's `<!-- Planned steps -->` comment with the coverage ids they close. Generator (private): `source-notes/tools/skeleton/` (`node gen.cjs <pack> [--table|--map]`, copied from Size Matters; writes the phase and handbook stubs and the `game.json` lists, and fails if any non-excluded coverage id is unplaced or placed twice, or a phase is over 90m). Check: **424/424 ids placed once** (188 achievements + 236 collectibles; 9 excluded). `npm run validate`: 0 errors for this pack; only the expected empty-section and not-mapped warnings.

## Run structure and totals

| Block | Phases | Time |
|---|---|---|
| Setup | 00 | 40m |
| Story: missions in order, every challenge, bolt and skill point on the visit | 01-24 | 19h10m |
| Story cleanup and the finale | 25-26 | 2h05m |
| Challenge Mode run: shades, 27 codes, keycards, Treehouse, Protos | 27-32, 34-36 | 8h40m |
| Farm block (first phase measures the rate) | 33, 37-39 | 6h |
| Titan and RYNO levels, health caps, final check | 40-41 | 6h15m |
| **Total** | 42 phases | **42h50m** |

Longest phase 41 at 285m (the arena restart loop, played over several sittings; the farm rework of 2026-12-24 found Ratchet needs about 213,000 arena XP after the big buys, rates.md §4); every other phase 90m or less. Every time is a planning budget from `rates.md` (no source times a grind or measures a bolt rate). Story = rates.md's 11 h of chapter play plus the top of its 4-8 h skill point retry budget, spread over the phases by how many hard skill points each holds. The Challenge Mode run = rates.md's 7.5 h plus the Treehouse and Proto stragglers. The total sits about 4 h above rates.md's 26-35 h because the cleanup (90m), the Titan levelling that the 5,000,000 hold pushes to the end and both health caps are counted as their own phases; the farm rework (2026-12-24, `confirm-code.md` §8) adds about 3.5 h of arena restarts for Ratchet's health and the Titans.

**Farm budget arithmetic (planning budget).** Challenge Mode must buy 7,300,000 (Hot Foot 2.1 200,000; three Clank mods 400,000; six Protos 1,500,000; RYNO 2,000,000; eight Titans 3,200,000) plus ammo; with the story's 563,000 the fixed total is 7,863,000 (endgame.md §2). Assumed (rates.md §4): about 0.2 M carried from the story; the replay itself at x12 brings about 2 M (13 Clank levels × 21,000 at ×1 × 2 for Challenge Mode × 3.5 average multiplier, plus first-win prizes), which pays Clank's gear (2.1 M) as it goes. The farm must then earn the held-back 5.2 M (RYNO and Titans) plus about 0.2 M ammo = 5.4 M. The farm replays Clank levels from Case Files at x12: the code pays each level's full enemy bolts on three visits per run (×2 in Challenge Mode, × multiplier; arena kills and repeat prizes are unmultiplied and damped, so arena loops are out). A rich level ≈ 30,000 × 2 × 7.5 = 450,000 per 30-minute replay ⇒ 0.9 M per hour (budget) ⇒ 6 h = 12 replays: four 90m farm phases (33, 37, 38, 39). Nothing held back is bought before the balance reaches 5,000,000 at the end of 39, so Jingling Pockets costs no extra bolts. **The first farm phase (33) measures bolts per hour for a full Mine Shafts replay at x12 against the Venantonio lab's endless drone spawner (and, optionally, the Cells pillars); 37-39 are re-budgeted from that measurement** (minutes per session = 1,350,000 × 60 ÷ rate; the balance targets end the sessions).

## Phases

| Phase | Title | Est | Coverage ids |
|---|---|---|---|
| 00-setup | Setup | 40m | 0 |
| 01-boltaire | Boltaire Museum | 50m | 19 |
| 02-max-security-cells | Prison Planet: Max-Security Cells | 40m | 15 |
| 03-asyanica-gadgebots | Asyanica: the Gadgebots | 45m | 10 |
| 04-asyanica-rooftops | Asyanica: rooftops and Qwark | 65m | 26 |
| 05-glaciara | Glaciara | 50m | 13 |
| 06-mess-hall | Prison Planet: Mess Hall | 40m | 13 |
| 07-azcotal-alley | Rionosis: Azcotal Alley | 60m | 16 |
| 08-gondola-jack | Rionosis: gondolas and Jack | 40m | 10 |
| 09-casino | The casino: Main Floor | 45m | 10 |
| 10-exercise-yard | Prison Planet: Exercise Yard | 40m | 14 |
| 11-high-stakes | The casino: High Stakes | 35m | 5 |
| 12-venantonio-lab | Venantonio: the Secret Laboratory | 55m | 14 |
| 13-canals | Venantonio: the Canals | 45m | 12 |
| 14-opera | Venantonio: Madame Butterqwark | 35m | 8 |
| 15-fort-sprocket | Fort Sprocket: the Mine Shafts | 45m | 11 |
| 16-vaultbreakers | Fort Sprocket: Vaultbreakers | 60m | 9 |
| 17-showers | Prison Planet: the Showers | 45m | 14 |
| 18-spaceship-graveyard | The Spaceship Graveyard | 60m | 14 |
| 19-saint-qwark-quasar | Saint Qwark and the Quasar Fields | 55m | 10 |
| 20-prison-breakout | Prison Planet: Breakout | 50m | 19 |
| 21-dams-edge | Hydrano: Dam's Edge | 45m | 13 |
| 22-qwark-dam | Hydrano: A Fictionful of Dollars! | 50m | 5 |
| 23-underwater-bunker | Underwater Base: the Gadgebots | 45m | 6 |
| 24-clank-under-glass | Underwater Base: Clank under glass | 50m | 8 |
| 25-story-cleanup | Story cleanup | 90m | 38 |
| 26-finale | All The Marbles | 35m | 7 |
| 27-cm-boltaire-cells | CM: Boltaire and the Cells | 60m | 18 |
| 28-cm-asyanica | CM: Asyanica | 45m | 4 |
| 29-cm-glaciara-rionosis | CM: Glaciara and Rionosis | 70m | 8 |
| 30-cm-casino | CM: the casino | 45m | 4 |
| 31-cm-venantonio | CM: Venantonio | 50m | 4 |
| 32-cm-fort-sprocket-showers | CM: Fort Sprocket and the Showers | 55m | 4 |
| 33-cm-farm-1 | CM: farm 1 (measure) | 90m | 0 |
| 34-cm-graveyard-breakout | CM: the Graveyard to the Breakout | 65m | 4 |
| 35-cm-hydrano-underwater | CM: Hydrano and the Underwater Base | 70m | 4 |
| 36-cm-treehouse | The HIG Treehouse | 60m | 14 |
| 37-cm-farm-2 | CM: farm 2 | 90m | 0 |
| 38-cm-farm-3 | CM: farm 3 | 90m | 0 |
| 39-cm-farm-4 | CM: farm 4 and the big buys | 90m | 2 |
| 40-cm-titan-levels | CM: levelling the Titans (restart test, 14 wins) | 90m | 0 |
| 41a-cm-last-wins | Last five full-price wins, Battle Royale restarts (sitting 1) | 80m | — |
| 41b-cm-breakout-restarts-2 | Battle Royale restarts (sitting 2) | 80m | — |
| 41c-cm-breakout-restarts-3 | Battle Royale restarts (sitting 3) | 80m | — |
| 41-final-levels | Last Titans, the RYNOCERATOR, health caps and the last check | 70m | 19 |

Phase design:
- Story: one phase per mission group in the game's own order (stages.md §A), with each level's titanium bolts, gear, arena, Gadgebot and vehicle challenges and skill points on the first visit. Levels with skill points that exclude each other get a Case Files replay inside the same phase: Gem Wing (01), rooftops (04), Azcotal Alley (07), the lab with the Blowtorch from the start (12), the Canals torpedo run (13), Vaultbreakers (16).
- Ratchet's arenas get all five challenges on the first visit (prizes now: two weapon mods, three wrench mods, the Bolt Extractor, the PDA, five titanium bolts), except Stainless Steel, which S003 advises doing later with better weapons (25).
- Vendor buys sit where each item is first sold, weapons before mods; whatever was unaffordable is bought in the cleanup (25). The Plasma Whip is bought in 12, before Whip It Good in the Breakout (20).
- The cleanup (25) comes before the finale because starting Challenge Mode overwrites the active save and clears Case Files. The finale (26) holds the last two skill points, so Spymaster and the Ratchet Pack cheat are ticked there.
- Challenge Mode replays only the story missions (Case Files reopen as the replay reaches them), taking each Clank level's three codes and the three keycards again. Clank's gear (Hot Foot 2.1, three Clank mods, six Protos) is bought as money arrives; the RYNO and the Titans are held back for the 5,000,000 hold.
- The Treehouse (36) comes right after the last codes (35); Proto V.4 is checked there, since Protos level through the Clank levels of the replay.
- Titans are levelled (40-41) in arena challenges not yet won in this run, which pay their full XP pool (the code pays a quarter once won), then by Restart Challenge on the Prison Breakout Mega Challenge, kept unwon. Titans earn plain kill XP (×1) in Challenge Mode; the RYNO ×16/×9/×4.

## Big grinds

| Grind | Where | Done when | Optional? |
|---|---|---|---|
| Story money (563,000: 5 weapons, 5 items, 14 mods) | route income and first-win challenge prizes (290,000) | all bought before the finale | Purchases required; no loop expected (rates §4); fallback the best-paying challenge in reach, up to 45m, inside 25 |
| Weapons to V4 (14) | rotation all story; Pumping Iron. Molten Iron. (10); lab spawner (12, optional); check and top-up in 25 | 14 weapons at V4 | Required (Titan/Proto purchase needs V4). Any weapon short finishes early in Challenge Mode and its upgrade waits |
| Hard skill point retries | in their own phases (budget inside each est) | each skill point | Required for 100%; a failed run is replayed from Case Files |
| Multiplier x12 | 27 | x12 once | Required (`ra-multiplicative-gains`); the farm needs it anyway |
| CM money 7.3 M | replay income (27-36), farm 33 (measured), 37-39 | every Challenge Mode purchase made | Purchases required; each farm phase is skippable only in the sense that it delays the RYNO and Titans; nothing is lost |
| Hold 5,000,000 | end of 39 | 5,000,000 held at once | Required (`ra-jingling-pockets`); free if the held-back buys wait |
| Proto V.4 (6) | through the replay; stragglers in 36 | all six at V.4, saved | Required |
| Titan V.4 (8), RYNOCERATOR | 40 (14 wins), 41 (5 wins and restarts) | all eight at V.4 and the RYNO at V4, saved after each | Required |
| Health 90 / 85 | arena wins and restarts in 40-41 (Ratchet); Clank levels' first two visits in the run and farm replays, then the lab spawner (Clank); checked in 41 | Ratchet level 70, Clank level 70 | Required (strongest state) |
| Clank weapon levelling at the lab spawner | 12 | every Clank weapon on track for V4 | **Optional**: skip if normal play is enough; the cleanup (25) checks |

## Missables and order traps

Nothing in scope is permanently missable (missables.md): every level replays from Case Files. Placement of the risks:

| Risk | Handled in |
|---|---|
| Starting Challenge Mode overwrites the active save and clears Case Files | 25 finishes every story-only item; 26 saves a backup slot before the final sequence; 00 plans the two slots |
| Min Maxing: 1,075 in the story, 1,550 in Challenge Mode | 19, before Challenge Mode; cleanup check in 25 |
| No-hit and no-detection skill points are easier on story enemies | all in story phases; Challenge Mode is not used for any skill point |
| Run-long skill points (Furious Fists + Silent Night, Gem Wing pair, Robot Finds Ninja / Black Tie Affair, alley pair, Beat The House, Lucky Sevens, opera trio, Revenant, Perfect Mirror, Clank under glass trio, Klunk pair) | each in its phase, paired as missables.md allows; replay from Case Files on a fail |
| Boltaire titanium bolts need the Jet Boots from the end of the level | 01, walk back in the same mission |
| Azcotal bolts and codes are hard during the chase | 07 and 29, walk back before the tunnel |
| Whip It Good needs the Plasma Whip | bought in 12, used in 20 |
| Keycards may not carry into Challenge Mode | picked up on both runs (04/16/19 and 28/32/34); the Treehouse wall (36) shows the result |
| Robo-Ratchet and Klunk skins listed only after the credits | 4 titanium bolts kept in 25, spent in 27 |
| Treehouse concept art marks unearned skill points (bug) | 36: check 65 skill points first, then view it |
| Never close PPSSPP during the Klunk fight (soft-lock report) | 26, backup slot before it |
| Lucky Sevens exactly 77,700 | 11, stop scoring at 77,700 |
| Ratchet weapon XP is cut on challenges already won in Challenge Mode | 40 uses challenges not yet won in this run |
| Hardcore Mode cheat | never selected (00, 26) |

## Handbook

| Topic | Sections |
|---|---|
| 01-links | kept as is |
| 02-basics | Controls on the Steam Deck; The four heroes; Case Files and replays; Saving, retrying and restarting; How this guide counts 100% |
| 03-stealth | Being seen; Takedowns; Disguises and cover; The stealth bonus; Stealth skill points |
| 04-gadgets-clank-fu | Gadgets; Bought items; Clank-Fu; The Agency PDA |
| 05-rhythm | Timing on the cursor; The Rhythm Bonus; Gem Wing; The Tango; High Stakes poker and Lucky Sevens; Input lag on the Deck |
| 06-weapons | Clank's weapons; Ratchet's weapons; How weapons level up; Buying order and story money; Ammo |
| 07-upgrades-ryno-mods | Titan and Proto upgrades; Prices and buying order; The RYNO; Weapon mods |
| 08-health | Hero levels and max health; Story and Challenge Mode caps; Healing |
| 09-bolts-and-farming | Clank's bolts and Ratchet's prison money; The Bolt Extractor; The bolt multiplier; The money plan and holding 5,000,000; Farm loops and measuring your rate |
| 10-prison-arenas | How arenas work; The five arenas; Prizes; Wrench mods; Replays and weapon XP |
| 11-gadgebots | Commands; Puzzle types; The eight challenges; Timed skill points |
| 12-vehicles | Snowboard; Hydrofoil; Car; Rings and kill counts |
| 13-qwark | How Qwark plays; The five tales; Qwark skill points |
| 14-giant-clank | Controls and scoring; Min Maxing; MegaRock dreadnoughts |
| 15-challenge-mode | No difficulty menu; Starting Challenge Mode overwrites the save; What carries over and what is cleared; What Challenge Mode adds; Hardcore Mode stays off |
| 16-skill-points-cheats | How skill points work; Run-long conditions and replays; Cheats |
| 17-titanium-bolts-skins | Titanium bolts; Skins and their cost; The Zoni code; Skins this guide leaves out |
| 18-alien-codes-treehouse | Therm-Optic Shades; Finding alien codes; The HIG Treehouse; The Dallas Chalice; The concept art warning |
| 19-final-boss | Takedown sequences; Ammo and the Agency PDA; The final skill points; Never quit mid-fight |
| 20-checklist-missables | What counts; Before Challenge Mode; Challenge Mode only; Run-long conditions |

20 topics: systems.md's 19-topic outline renumbered after 01-links. Armour is not a topic (no armour system in the data). The final boss topic and the Treehouse and Chalice details get `:spoiler[]` or `firstSeen` when written.

## Choices the research forced

- **RA set 2758 kept as the checklist** (owner): 188 hand-ticked entries (Prior Heroics excluded). Where the game and RA wording differ (stages.md §F8), steps aim at the stricter reading: Turn The Tables 4 in a row, All Slime Must Burn Blowtorch only, Empty The Warrens 90+, Modesty no damage.
- **Every skill point in the story.** All 65 are reachable before Challenge Mode, so Spymaster and every cheat are done by 26, and the Treehouse concept art (36) can never credit an unearned one.
- **Clank's gear first in Challenge Mode, RYNO and Titans last**, so the 5,000,000 hold is free (endgame.md §2). The cost: Titans level after the farm (40-41) instead of during it.
- **Keycards on both runs**, because whether story keycards carry over is not stated (missables M6).
- **No Challenge Mode finale.** No coverage item needs Klunk beaten again; Treehouse access needs only the 27 codes.
- **Skins split 11 + 2**: 19 titanium bolts buy the 11 listed in the story (25); 4 are kept for Robo-Ratchet and Klunk (27). The Zoni code is entered in 25.

## Device and 00-setup

Standalone PPSSPP, the same install and layout as Size Matters (`device-compat.md`). compat.ini has only DeswizzleDepth for this game. Vulkan, native render resolution (bloom issue 19370 still open), Skip buffer effects off. Stick calibration plus Circular stick input. Right stick left/right mapped to L/R for the camera; L4 to Escape; R4 left empty for the guide (`00-setup-app-switching`). Save states, rewind and fast-forward removed and hidden; in-game saves only, two slots (active, and the finished-story backup made in 26). Reset = PPSSPP Reset, then load the in-game save; clean exit = save, then PPSSPP Exit. No Size Matters save step (owner excluded those skins). No Steam Deck report exists, so performance, rhythm and takedown input timing, the right-stick direction and sleep/wake are `verify`.

## Mods

None (intake). The cosmetic HD texture pack is left out.

## Exclusions

Nine, all already marked in `coverage.json`:

| Id | Reason |
|---|---|
| `cheat-hardcore-mode` | owner never plays Hardcore modes; it starts a no-save, one-life game |
| `skin-ratchet-super-incognito`, `skin-ratchet-tropical-vacation`, `skin-ratchet-plundering-pirate-captain`, `skin-ratchet-ratchetzilla` | owner decision at the gate: the Size Matters save import is not used |
| `ra-prior-heroics` | same decision (the RA entry for the import) |
| `item-map-o-matic`, `item-box-breaker`, `item-hypershot` | unused records left from Size Matters: in no vendor stock, never met in S005's full inventory catalogue |

The Treehouse concept-art skill point credit is not used (bug, owner).

## Open items, by phase

| Item | Phase |
|---|---|
| Deck performance, bloom, right-stick direction, sleep and wake | 00 |
| Rhythm and takedown input latency on PPSSPP | 00, then 01 (Gem Wing) |
| F10 Boltaire titanium bolt 1 spot wording | 01 |
| M-replay: skill points count on a Case Files replay | 01 (first replay); applies to 04, 07, 12, 13, 16 |
| Clank Fu Kick and Holo-Knuckles affordable when first listed | 01, 04 (fallback 25) |
| F12 Hypno-Watch first vendor (Lv11 or the casino) | 08 / 09 |
| F1 Lucky Sevens: does going over 77,700 fail | 11 |
| F11 Go Long objective | 16 |
| F11 Mission: Possible objective | 23 |
| Towel and Cowboy skins listed by the cleanup | 25 (fallback 27) |
| Repeat prizes and multiplier on prizes in Challenge Mode | 27, 33 |
| Clank mods visible on the Agency PDA before Hot Foot 2.1 | 27 |
| Real farm rate (bolts per hour, replay vs drone spawner) | 33, then re-budget 37-39 |
| Keycards carried into Challenge Mode | 28 / 32 / 34, result at 36 |
| Arena 20% weapon XP on challenges already won | 40 |
| Hero XP per kill (health 90 / 85 timing) | 41 |
| Cover image | outstanding (state.md) |

Each becomes a `verify` step in Stage 4 with what was tried, listed in `to-confirm.md`. Times stay budgets.

## Coverage map

Every non-excluded coverage id, in route order, with its phase (`node gen.cjs <pack> --map`).

| Id | Phase |
|---|---|
| `ra-sharp-dresser` | 01-boltaire |
| `item-blackout-pen` | 01-boltaire |
| `ra-blotter` | 01-boltaire |
| `sp-furious-fists-of-fury` | 01-boltaire |
| `ra-furious-fists-of-fury` | 01-boltaire |
| `sp-silent-night` | 01-boltaire |
| `ra-silent-night` | 01-boltaire |
| `ra-dual-wieldable` | 01-boltaire |
| `item-clank-fu-kick` | 01-boltaire |
| `ra-fleet-feet` | 01-boltaire |
| `item-jet-boots` | 01-boltaire |
| `tb-l1-1` | 01-boltaire |
| `tb-l1-2` | 01-boltaire |
| `ra-these-belong-in-a-wait-a-minute` | 01-boltaire |
| `sp-triple-platinum-record` | 01-boltaire |
| `ra-triple-platinum-record` | 01-boltaire |
| `ra-do-a-flip` | 01-boltaire |
| `sp-pyrrhic-victory` | 01-boltaire |
| `ra-pyrrhic-victory` | 01-boltaire |
| `arena-max-security-cells-1` | 02-max-security-cells |
| `wrench-fire-bomb` | 02-max-security-cells |
| `ra-from-brushing-teeth-to-smashing-them` | 02-max-security-cells |
| `arena-max-security-cells-2` | 02-max-security-cells |
| `mod-charge-up` | 02-max-security-cells |
| `arena-max-security-cells-3` | 02-max-security-cells |
| `mod-earthquake` | 02-max-security-cells |
| `arena-max-security-cells-4` | 02-max-security-cells |
| `wrench-shock-crystal` | 02-max-security-cells |
| `ra-shock-horror` | 02-max-security-cells |
| `sp-playing-with-fire` | 02-max-security-cells |
| `ra-playing-with-fire` | 02-max-security-cells |
| `arena-max-security-cells-5` | 02-max-security-cells |
| `tb-l3-1` | 02-max-security-cells |
| `ra-maximum-overlombax` | 02-max-security-cells |
| `ra-lost-and-found` | 03-asyanica-gadgebots |
| `gb-rescue-clank` | 03-asyanica-gadgebots |
| `ra-the-turkey-is-in-the-dishwasher` | 03-asyanica-gadgebots |
| `sp-speed-demon` | 03-asyanica-gadgebots |
| `ra-speed-demon` | 03-asyanica-gadgebots |
| `sp-perfect-chrome-finish` | 03-asyanica-gadgebots |
| `ra-perfect-chrome-finish` | 03-asyanica-gadgebots |
| `gb-working-down` | 03-asyanica-gadgebots |
| `gb-great-divide` | 03-asyanica-gadgebots |
| `ra-small-bots-big-city` | 03-asyanica-gadgebots |
| `item-omni-key` | 04-asyanica-rooftops |
| `ra-locks-ha` | 04-asyanica-rooftops |
| `tb-l4-1` | 04-asyanica-rooftops |
| `ra-who-leaves-change-this-high-up` | 04-asyanica-rooftops |
| `ra-off-the-cuff` | 04-asyanica-rooftops |
| `ra-balls-that-seek` | 04-asyanica-rooftops |
| `ra-wham` | 04-asyanica-rooftops |
| `mod-seeker` | 04-asyanica-rooftops |
| `mod-hunter` | 04-asyanica-rooftops |
| `mod-icy-halo` | 04-asyanica-rooftops |
| `mod-lightning-speed` | 04-asyanica-rooftops |
| `ra-dualie-noted` | 04-asyanica-rooftops |
| `ra-piece-of-mind` | 04-asyanica-rooftops |
| `ra-earthed-strike` | 04-asyanica-rooftops |
| `sp-robot-finds-ninja` | 04-asyanica-rooftops |
| `ra-robot-finds-ninja` | 04-asyanica-rooftops |
| `sp-like-the-wind` | 04-asyanica-rooftops |
| `ra-like-the-wind` | 04-asyanica-rooftops |
| `ra-woo-got-played` | 04-asyanica-rooftops |
| `sp-black-tie-affair` | 04-asyanica-rooftops |
| `ra-black-tie-affair` | 04-asyanica-rooftops |
| `sp-inverse-ninja-law` | 04-asyanica-rooftops |
| `ra-inverse-ninja-law` | 04-asyanica-rooftops |
| `sp-blaster-overload` | 04-asyanica-rooftops |
| `ra-blaster-overload` | 04-asyanica-rooftops |
| `ra-adjusting-a-doo-hicky` | 04-asyanica-rooftops |
| `sp-perfect-tango` | 05-glaciara |
| `ra-perfect-tango` | 05-glaciara |
| `veh-villa-escape` | 05-glaciara |
| `sp-black-diamond` | 05-glaciara |
| `ra-black-diamond` | 05-glaciara |
| `ra-death-defying-dancing` | 05-glaciara |
| `veh-black-diamond` | 05-glaciara |
| `sp-smooth-moves` | 05-glaciara |
| `ra-smooth-moves` | 05-glaciara |
| `veh-go-for-the-gold` | 05-glaciara |
| `sp-ringleader` | 05-glaciara |
| `ra-ringleader` | 05-glaciara |
| `ra-extreme-sports-mode-activated` | 05-glaciara |
| `arena-mess-hall-1` | 06-mess-hall |
| `item-slim-cognito-s-bolt-extractor` | 06-mess-hall |
| `ra-messy-eaters` | 06-mess-hall |
| `arena-mess-hall-2` | 06-mess-hall |
| `sp-empty-the-warrens` | 06-mess-hall |
| `ra-empty-the-warrens` | 06-mess-hall |
| `arena-mess-hall-3` | 06-mess-hall |
| `arena-mess-hall-4` | 06-mess-hall |
| `arena-mess-hall-5` | 06-mess-hall |
| `tb-l9-1` | 06-mess-hall |
| `sp-antaeus` | 06-mess-hall |
| `ra-antaeus` | 06-mess-hall |
| `ra-chow-time` | 06-mess-hall |
| `ra-plants-vs-robots` | 07-azcotal-alley |
| `ra-angry-bee-noises` | 07-azcotal-alley |
| `tb-l10-1` | 07-azcotal-alley |
| `tb-l10-2` | 07-azcotal-alley |
| `tb-l10-3` | 07-azcotal-alley |
| `item-agency-pda` | 07-azcotal-alley |
| `ra-pretty-dang-awesome` | 07-azcotal-alley |
| `mod-ordnance` | 07-azcotal-alley |
| `mod-persistence` | 07-azcotal-alley |
| `ra-major-seekage` | 07-azcotal-alley |
| `sp-trash-talk` | 07-azcotal-alley |
| `ra-trash-talk` | 07-azcotal-alley |
| `sp-deadly-hands` | 07-azcotal-alley |
| `ra-deadly-hands` | 07-azcotal-alley |
| `sp-master-of-disguise` | 07-azcotal-alley |
| `ra-master-of-disguise` | 07-azcotal-alley |
| `sp-steel-rain` | 08-gondola-jack |
| `ra-steel-rain` | 08-gondola-jack |
| `tb-l11-1` | 08-gondola-jack |
| `ra-tourists-will-lose-anything` | 08-gondola-jack |
| `sp-52-card-pickup` | 08-gondola-jack |
| `ra-52-card-pickup` | 08-gondola-jack |
| `sp-dress-for-success` | 08-gondola-jack |
| `ra-dress-for-success` | 08-gondola-jack |
| `ra-publisher-s-notes` | 08-gondola-jack |
| `ra-ace-up-the-sleeve` | 08-gondola-jack |
| `item-holo-monocle` | 09-casino |
| `ra-spiffing-eyeware-old-chap` | 09-casino |
| `tb-l13-1` | 09-casino |
| `ra-now-these-are-real-chips` | 09-casino |
| `ra-makin-bacon` | 09-casino |
| `item-hypno-watch` | 09-casino |
| `ra-you-are-feeling-very-sleeeepyyyy` | 09-casino |
| `mod-killer-honey` | 09-casino |
| `sp-beat-the-house` | 09-casino |
| `ra-beat-the-house` | 09-casino |
| `arena-exercise-yard-1` | 10-exercise-yard |
| `ra-playtime` | 10-exercise-yard |
| `sp-indian-burn` | 10-exercise-yard |
| `ra-indian-burn` | 10-exercise-yard |
| `arena-exercise-yard-2` | 10-exercise-yard |
| `wrench-wild-burst` | 10-exercise-yard |
| `ra-wild-wrench` | 10-exercise-yard |
| `arena-exercise-yard-3` | 10-exercise-yard |
| `arena-exercise-yard-4` | 10-exercise-yard |
| `arena-exercise-yard-5` | 10-exercise-yard |
| `tb-l14-1` | 10-exercise-yard |
| `sp-the-law-can-t-touch-me` | 10-exercise-yard |
| `ra-the-law-can-t-touch-me` | 10-exercise-yard |
| `ra-pumping-raritanium` | 10-exercise-yard |
| `sp-lucky-sevens` | 11-high-stakes |
| `ra-lucky-sevens` | 11-high-stakes |
| `sp-a-gadgebot-stands-alone` | 11-high-stakes |
| `ra-a-gadgebot-stands-alone` | 11-high-stakes |
| `ra-an-exchange-of-quips` | 11-high-stakes |
| `ra-melt-the-locks-off` | 12-venantonio-lab |
| `tb-l16-1` | 12-venantonio-lab |
| `tb-l16-2` | 12-venantonio-lab |
| `ra-experimental-currency` | 12-venantonio-lab |
| `ra-loud-stick` | 12-venantonio-lab |
| `ra-long-hot-and-flexible` | 12-venantonio-lab |
| `item-clank-fu-hot-foot` | 12-venantonio-lab |
| `ra-a-fire-in-my-sole` | 12-venantonio-lab |
| `mod-explosive-nature` | 12-venantonio-lab |
| `ra-the-bee-does-not-care-what-others-think` | 12-venantonio-lab |
| `sp-all-slime-must-burn` | 12-venantonio-lab |
| `ra-all-slime-must-burn` | 12-venantonio-lab |
| `sp-ramming-speed` | 12-venantonio-lab |
| `ra-ramming-speed` | 12-venantonio-lab |
| `veh-great-escape` | 13-canals |
| `sp-deep-six` | 13-canals |
| `ra-deep-six` | 13-canals |
| `sp-wake-of-destruction` | 13-canals |
| `ra-wake-of-destruction` | 13-canals |
| `sp-evasive-maneuvers` | 13-canals |
| `ra-evasive-manoeuvres` | 13-canals |
| `veh-speedboating` | 13-canals |
| `veh-threading-the-needle` | 13-canals |
| `sp-ringmaster` | 13-canals |
| `ra-ringmaster` | 13-canals |
| `ra-turning-the-tide` | 13-canals |
| `sp-magnum-opus` | 14-opera |
| `ra-magnum-opus` | 14-opera |
| `sp-sold-out` | 14-opera |
| `ra-sold-out` | 14-opera |
| `sp-twinkle-toes` | 14-opera |
| `ra-twinkle-toes` | 14-opera |
| `ra-good-ol-marv` | 14-opera |
| `ra-beam-me-up` | 14-opera |
| `ra-no-bottles-here` | 15-fort-sprocket |
| `item-bolt-grabber` | 15-fort-sprocket |
| `ra-attractive-for-a-robot` | 15-fort-sprocket |
| `tb-l19-1` | 15-fort-sprocket |
| `tb-l19-2` | 15-fort-sprocket |
| `tb-l19-3` | 15-fort-sprocket |
| `ra-straight-from-the-source` | 15-fort-sprocket |
| `sp-with-interest` | 15-fort-sprocket |
| `ra-with-interest` | 15-fort-sprocket |
| `sp-androids-in-disguise` | 15-fort-sprocket |
| `ra-androids-in-disguise` | 15-fort-sprocket |
| `gb-vaultbreakers` | 16-vaultbreakers |
| `ra-the-porcupine-has-eaten-the-snowman` | 16-vaultbreakers |
| `sp-vault-vault` | 16-vaultbreakers |
| `ra-vault-vault` | 16-vaultbreakers |
| `sp-el-d-a-de-los-muertos` | 16-vaultbreakers |
| `ra-el-dia-de-los-muertos` | 16-vaultbreakers |
| `gb-dark-helmet` | 16-vaultbreakers |
| `gb-go-long` | 16-vaultbreakers |
| `ra-tiny-heist` | 16-vaultbreakers |
| `arena-showers-1` | 17-showers |
| `item-pda` | 17-showers |
| `ra-de-briefing` | 17-showers |
| `sp-ruba-dub-club` | 17-showers |
| `ra-ruba-dub-club` | 17-showers |
| `mod-war-pigs` | 17-showers |
| `arena-showers-2` | 17-showers |
| `arena-showers-3` | 17-showers |
| `arena-showers-4` | 17-showers |
| `arena-showers-5` | 17-showers |
| `tb-l21-1` | 17-showers |
| `sp-modesty` | 17-showers |
| `ra-modesty` | 17-showers |
| `ra-don-t-drop-the-soap` | 17-showers |
| `tb-l22-1` | 18-spaceship-graveyard |
| `tb-l22-2` | 18-spaceship-graveyard |
| `tb-l22-3` | 18-spaceship-graveyard |
| `tb-l22-4` | 18-spaceship-graveyard |
| `ra-graverobbing` | 18-spaceship-graveyard |
| `sp-it-s-a-delicacy-somewhere` | 18-spaceship-graveyard |
| `ra-it-s-a-delicacy-somewhere` | 18-spaceship-graveyard |
| `sp-revenant` | 18-spaceship-graveyard |
| `ra-revenant` | 18-spaceship-graveyard |
| `ra-i-never-learned-to-drive-stick` | 18-spaceship-graveyard |
| `mod-tasty-pigs` | 18-spaceship-graveyard |
| `mod-fire-snake` | 18-spaceship-graveyard |
| `mod-static-charge` | 18-spaceship-graveyard |
| `ra-butchers-delight` | 18-spaceship-graveyard |
| `sp-punchy` | 19-saint-qwark-quasar |
| `ra-punchy` | 19-saint-qwark-quasar |
| `sp-sour-victory` | 19-saint-qwark-quasar |
| `ra-sour-victory` | 19-saint-qwark-quasar |
| `ra-spacenuns-and-orphans` | 19-saint-qwark-quasar |
| `sp-min-maxing` | 19-saint-qwark-quasar |
| `ra-min-maxing` | 19-saint-qwark-quasar |
| `sp-i-kill-the-rock` | 19-saint-qwark-quasar |
| `ra-i-kill-the-rock` | 19-saint-qwark-quasar |
| `ra-the-iron-giant` | 19-saint-qwark-quasar |
| `arena-prison-breakout-1` | 20-prison-breakout |
| `wrench-triple-wave` | 20-prison-breakout |
| `ra-ride-the-wave` | 20-prison-breakout |
| `ra-catch-me-if-you-can` | 20-prison-breakout |
| `sp-hanging-judge` | 20-prison-breakout |
| `ra-hanging-judge` | 20-prison-breakout |
| `mod-flame-trails` | 20-prison-breakout |
| `mod-taser` | 20-prison-breakout |
| `ra-the-fourth-state-of-kickass` | 20-prison-breakout |
| `ra-emp-and-dynamite` | 20-prison-breakout |
| `arena-prison-breakout-2` | 20-prison-breakout |
| `sp-whip-it-good` | 20-prison-breakout |
| `ra-whip-it-good` | 20-prison-breakout |
| `arena-prison-breakout-3` | 20-prison-breakout |
| `arena-prison-breakout-4` | 20-prison-breakout |
| `arena-prison-breakout-5` | 20-prison-breakout |
| `tb-l25-1` | 20-prison-breakout |
| `ra-prison-dosh` | 20-prison-breakout |
| `ra-the-great-escape-in-spaaaaace` | 20-prison-breakout |
| `veh-chasing-a-lead` | 21-dams-edge |
| `ra-clank-s-incredible-car` | 21-dams-edge |
| `sp-yeeee-haaaaaw` | 21-dams-edge |
| `ra-yeeee-haaaaaw` | 21-dams-edge |
| `sp-slippery-slope` | 21-dams-edge |
| `ra-slippery-slope` | 21-dams-edge |
| `veh-rush-hour` | 21-dams-edge |
| `sp-offensive-driver` | 21-dams-edge |
| `ra-offensive-driver` | 21-dams-edge |
| `veh-driving-test` | 21-dams-edge |
| `sp-ring-around-the-rosie` | 21-dams-edge |
| `ra-ring-around-the-rosie` | 21-dams-edge |
| `ra-rush-hour-rampage` | 21-dams-edge |
| `sp-perfect-mirror` | 22-qwark-dam |
| `ra-perfect-mirror` | 22-qwark-dam |
| `sp-he-cleans-pools-too` | 22-qwark-dam |
| `ra-he-cleans-pools-too` | 22-qwark-dam |
| `ra-down-to-his-skivvies` | 22-qwark-dam |
| `gb-knockin-on-klunk-s-door` | 23-underwater-bunker |
| `ra-cold-call-bots` | 23-underwater-bunker |
| `sp-cereal-decoder-ring` | 23-underwater-bunker |
| `ra-cereal-decoder-ring` | 23-underwater-bunker |
| `gb-mission-possible` | 23-underwater-bunker |
| `ra-bots-in-a-bubble` | 23-underwater-bunker |
| `tb-l29-1` | 24-clank-under-glass |
| `ra-stealing-from-the-villain` | 24-clank-under-glass |
| `sp-i-m-not-there` | 24-clank-under-glass |
| `ra-i-m-not-there` | 24-clank-under-glass |
| `sp-rust-proof` | 24-clank-under-glass |
| `ra-rust-proof` | 24-clank-under-glass |
| `sp-l33t-h4xx0r` | 24-clank-under-glass |
| `ra-l33t-h4xx0r` | 24-clank-under-glass |
| `sp-stainless-steel` | 25-story-cleanup |
| `ra-stainless-steel` | 25-story-cleanup |
| `skin-ratchet-towel` | 25-story-cleanup |
| `skin-ratchet-kung-fu-ratchet` | 25-story-cleanup |
| `skin-ratchet-zombie-ratchet` | 25-story-cleanup |
| `skin-ratchet-dan` | 25-story-cleanup |
| `skin-clank-cowboy` | 25-story-cleanup |
| `skin-clank-70s-clank` | 25-story-cleanup |
| `skin-clank-cop-clank` | 25-story-cleanup |
| `skin-clank-blender` | 25-story-cleanup |
| `skin-qwark-cowboy` | 25-story-cleanup |
| `skin-qwark-maid-qwark` | 25-story-cleanup |
| `skin-qwark-lucha-libre-qwark` | 25-story-cleanup |
| `ra-lombaxxx` | 25-story-cleanup |
| `ra-i-know-clank-fu` | 25-story-cleanup |
| `ra-rotten-lombax` | 25-story-cleanup |
| `ra-a-friend-dearly-missed` | 25-story-cleanup |
| `ra-giddy-up-robo-bronco` | 25-story-cleanup |
| `ra-let-s-boogie` | 25-story-cleanup |
| `ra-the-long-metal-arm-of-the-law` | 25-story-cleanup |
| `ra-will-it-blend` | 25-story-cleanup |
| `ra-20-gallon-hat` | 25-story-cleanup |
| `ra-housekeeping` | 25-story-cleanup |
| `ra-el-qwarko` | 25-story-cleanup |
| `skin-clank-zoni` | 25-story-cleanup |
| `ra-zoni` | 25-story-cleanup |
| `cheat-big-headed-clank` | 25-story-cleanup |
| `cheat-big-headed-ratchet` | 25-story-cleanup |
| `cheat-mirrored-levels` | 25-story-cleanup |
| `cheat-weapon-switching` | 25-story-cleanup |
| `cheat-big-headed-enemies` | 25-story-cleanup |
| `cheat-super-bloom` | 25-story-cleanup |
| `cheat-old-timey` | 25-story-cleanup |
| `cheat-expat-exchange` | 25-story-cleanup |
| `cheat-bolt-confusion` | 25-story-cleanup |
| `cheat-pumpkin-heads` | 25-story-cleanup |
| `cheat-snowman-heads` | 25-story-cleanup |
| `cheat-kapow` | 25-story-cleanup |
| `sp-turn-the-tables` | 26-finale |
| `ra-turn-the-tables` | 26-finale |
| `sp-a-pretty-good-likeness` | 26-finale |
| `ra-a-pretty-good-likeness` | 26-finale |
| `ra-evil-suck-vac-3000` | 26-finale |
| `ra-spymaster` | 26-finale |
| `cheat-ratchet-pack` | 26-finale |
| `item-clank-fu-hot-foot-2-1-beta` | 27-cm-boltaire-cells |
| `ra-an-inferno-where-i-tread` | 27-cm-boltaire-cells |
| `mod-molten-bolt` | 27-cm-boltaire-cells |
| `mod-xeno-s-capacitor` | 27-cm-boltaire-cells |
| `mod-thundercloud` | 27-cm-boltaire-cells |
| `ra-inductive` | 27-cm-boltaire-cells |
| `ra-capacitive` | 27-cm-boltaire-cells |
| `skin-ratchet-robo-ratchet` | 27-cm-boltaire-cells |
| `skin-clank-klunk` | 27-cm-boltaire-cells |
| `ra-robo-hero` | 27-cm-boltaire-cells |
| `ra-clan-klunk` | 27-cm-boltaire-cells |
| `item-therm-optic-shades` | 27-cm-boltaire-cells |
| `ra-nice-shades-dude` | 27-cm-boltaire-cells |
| `ac-l1-1` | 27-cm-boltaire-cells |
| `ac-l1-2` | 27-cm-boltaire-cells |
| `ac-l1-3` | 27-cm-boltaire-cells |
| `ra-messages-from-the-past` | 27-cm-boltaire-cells |
| `ra-multiplicative-gains` | 27-cm-boltaire-cells |
| `ac-l4-1` | 28-cm-asyanica |
| `ac-l4-2` | 28-cm-asyanica |
| `ac-l4-3` | 28-cm-asyanica |
| `ra-rooftop-graffiti` | 28-cm-asyanica |
| `ac-l10-1` | 29-cm-glaciara-rionosis |
| `ac-l10-2` | 29-cm-glaciara-rionosis |
| `ac-l10-3` | 29-cm-glaciara-rionosis |
| `ra-wall-scrawl` | 29-cm-glaciara-rionosis |
| `ac-l11-1` | 29-cm-glaciara-rionosis |
| `ac-l11-2` | 29-cm-glaciara-rionosis |
| `ac-l11-3` | 29-cm-glaciara-rionosis |
| `ra-sky-writing` | 29-cm-glaciara-rionosis |
| `ac-l13-1` | 30-cm-casino |
| `ac-l13-2` | 30-cm-casino |
| `ac-l13-3` | 30-cm-casino |
| `ra-the-house-always-writes` | 30-cm-casino |
| `ac-l16-1` | 31-cm-venantonio |
| `ac-l16-2` | 31-cm-venantonio |
| `ac-l16-3` | 31-cm-venantonio |
| `ra-solana-science-journal` | 31-cm-venantonio |
| `ac-l19-1` | 32-cm-fort-sprocket-showers |
| `ac-l19-2` | 32-cm-fort-sprocket-showers |
| `ac-l19-3` | 32-cm-fort-sprocket-showers |
| `ra-blank-cheque` | 32-cm-fort-sprocket-showers |
| `ac-l22-1` | 34-cm-graveyard-breakout |
| `ac-l22-2` | 34-cm-graveyard-breakout |
| `ac-l22-3` | 34-cm-graveyard-breakout |
| `ra-encoded-epitaphs` | 34-cm-graveyard-breakout |
| `ac-l29-1` | 35-cm-hydrano-underwater |
| `ac-l29-2` | 35-cm-hydrano-underwater |
| `ac-l29-3` | 35-cm-hydrano-underwater |
| `ra-klunky-codes` | 35-cm-hydrano-underwater |
| `ra-no-gurlz-alowd` | 36-cm-treehouse |
| `ra-who-is-dallas` | 36-cm-treehouse |
| `wmax-whirlwind-throwtie` | 36-cm-treehouse |
| `wmax-wrist-mortar` | 36-cm-treehouse |
| `wmax-kudzu-tangle` | 36-cm-treehouse |
| `wmax-hardlight-fist` | 36-cm-treehouse |
| `wmax-hellfire-haversack` | 36-cm-treehouse |
| `wmax-lightning-rod` | 36-cm-treehouse |
| `ra-razor-whit` | 36-cm-treehouse |
| `ra-mortar-fyring` | 36-cm-treehouse |
| `ra-it-s-deadly-fun` | 36-cm-treehouse |
| `ra-ka-pow` | 36-cm-treehouse |
| `ra-a-fire-upon-the-deep` | 36-cm-treehouse |
| `ra-very-very-frightening` | 36-cm-treehouse |
| `ra-jingling-pockets` | 39-cm-farm-4 |
| `ra-that-one-gun` | 39-cm-farm-4 |
| `wmax-dual-vindicators` | 41-final-levels |
| `wmax-shard-cannon` | 41-final-levels |
| `wmax-killer-bee-mine` | 41-final-levels |
| `wmax-shock-barrage` | 41-final-levels |
| `wmax-marauder` | 41-final-levels |
| `wmax-plasma-cord` | 41-final-levels |
| `wmax-meat-mortar` | 41-final-levels |
| `wmax-ordnance-launcher` | 41-final-levels |
| `ra-memories-of-dreadzone` | 41-final-levels |
| `ra-broadside` | 41-final-levels |
| `ra-oh-bother` | 41-final-levels |
| `ra-it-s-got-a-lot-of-kick` | 41-final-levels |
| `ra-one-hell-of-a-punch` | 41-final-levels |
| `ra-quantam-foam` | 41-final-levels |
| `ra-meat-lovers` | 41-final-levels |
| `ra-mine-d-your-business` | 41-final-levels |
| `wmax-ryno` | 41-final-levels |
| `ra-rip-ya-new-one` | 41-final-levels |
| `health-max` | 41-final-levels |


**Split 2026-12-24 (farm rework):** phase 41 (285m) split into 41a, 41b, 41c (80m each, new step ids) and 41 (70m); no ids renamed. Total unchanged at about 42h50m.
