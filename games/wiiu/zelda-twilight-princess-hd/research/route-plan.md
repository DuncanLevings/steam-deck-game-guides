# Route plan — Twilight Princess HD (Stage 3 skeleton, synced to Stage 4)

Stage 3, 2026-12-26. **Approved by the owner 2026-12-26.** Inputs: `gate.md` (approved), `stages.md`, `systems.md`, `missables.md`, `rates.md`, `endgame.md`, `difficulty.md`, `coverage.md` and `../coverage.json`, `mods.md`, `device-compat.md`, `data.md`, `reconcile.md`. Phase stubs are in `../phases/` (planned steps in a comment in each), handbook stubs in `../handbook/`.

## Principles used

- **Story order (ST-001), with optional sweeps right after the tool that opens them:** bombs and bow (11), Clawshot (19–22), Spinner (25), Ball and Chain (28), powered Dominion Rod (35), Double Clawshots (38). Lantern caves and areas with night Poes are visited once, after the Master Sword, so caves with both a Poe and a chest (Kakariko Gorge, Lake Hylia) need one trip.
- **Compounding unlocks first:** four bottles as early as each opens (Sera 01, Coro 04, Fishing Hole 15, Jovani 21); the Big Wallet from Agitha's first bug (14), before Lanayru's Rupee chests and long before the 598-Rupee armor (SY-151); bomb bags and the Giant Bomb Bag on the first river visit (15); Hylian Shield as soon as it is sold (08); Hidden Skills taken the moment each Golden Wolf can be reached (04, 07, 14, 19, 23, 28, 35), since the order is fixed (MI-023); Magic Armor straight after the Master Sword window's donations (22, DF-024); Giant Wallet (33) before Rollgoal's wallet-filling last board (43) and Charlo (44).
- **Hero Mode** (`difficulty.md`): every dungeon phase opens with a prep step (DF-030 to DF-038: full bottles, fairies, potions, soup in Snowpeak). No heart drops, so bottles and Pieces of Heart are taken as early as their item allows (DF-021, DF-022). Cave of Ordeals comes after the Palace of Twilight for the light-charged sword, with Magic Armor, the Giant Wallet full and four bottles (DF-040).
- **Rupees:** one-off costs about 3,200 plus Charlo's 1,000 and the 300 cannon fee (RT-010, SY-154), against bug income of 1,650 (RT-020), the bell and river chests (RT-021, RT-022), Plumm, Cave of Ordeals and Rollgoal. One labelled top-up (RT-030) sits before the donations (20). Full-wallet chests are put back and can be reopened (RC-10); payouts over the cap are lost, so wallets come before big payouts (MI-041).
- **Directions** are written for Hero Mode as shipped (RC-00): sources are flipped, landmarks first, and the toggle gets variants where a left/right remains (MOD-015 to MOD-017).
- **No post-game on the finished file** (ST-243, EG-020): all 100% work is done before the throne-room door, and Hyrule Castle's two stamps are taken on the way in (EG-022).
- **Times are planning budgets** from `rates.md` (RT-030 to RT-037) and the walkthrough lengths; no source measures HD times. Each phase is 40–90 minutes.

## Phases

| # | id | Title | est | Gains | Deadline handled |
|---|---|---|---|---|---|
| 0 | 00-setup | Setup | 60m | Cemu 2.6, layout with L4 swap, gyro, lockdown, L5 quit, R4, Hero Mode file | **Hero Mode at file creation** (MI-001) |
| 1 | 01-ordon-village | Ordon Village, days 1 and 2 | 50m | Fishing Rod, Bottle 1 (Sera), Slingshot, Wooden Sword | — |
| 2 | 02-faron-woods-rescue | Faron Woods and the third day | 45m | Lantern, PoH 2 | — |
| 3 | 03-into-the-twilight | Into the Twilight | 50m | Ordon Sword and Shield | sewers and roof close later (MI-071, nothing collectible) |
| 4 | 04-faron-twilight | Faron Twilight | 70m | Hero's Clothes, Bottle 2 (Coro, 100), Ending Blow | — |
| 5 | 05-forest-temple | Forest Temple | 90m | Gale Boomerang, PoH 4, 5, stamps A, N, Diababa HC | **Ooccoo's first letter: never warp out with her here** (MI-070) |
| 6 | 06-eldin-twilight | Kakariko and the Eldin Twilight | 75m | PoH 6, Beetles, Postman's letter, Death Mountain Howling Stone | — |
| 7 | 07-ordon-and-the-iron-boots | Ordon and the Iron Boots | 60m | Ooccoo letter 1, Pill Bugs, PoH 7, Shield Attack, Iron Boots, PoH 1; ends riding into Kakariko | — |
| 8 | 08-death-mountain | King Bulblin, Kakariko and Death Mountain | 65m | King Bulblin joust, Ants, Hylian Shield, Gor Coron | wooden shield burns (MI-045) |
| 9 | 09-goron-mines | Goron Mines | 95m | Hero's Bow, PoH 21, 22, stamp H, Fyrus HC | **Ooccoo's second letter: one warp here** (MI-070; last chance Temple of Time) |
| 10 | 10-king-bulblin-and-kakariko | Kakariko's shops after the mines | 35m | bomb bag 1, PoH 16, Hawkeye | — |
| 11 | 11-eldin-sweep-with-bombs | Eldin with bombs and the bow | 55m | PoH 10, 17, 18, 20, Grasshoppers, Phasmids | — |
| 12 | 12-lanayru-twilight-castle-town-and-the-lake | Castle Town and the Lanayru Twilight | 55m | — | — |
| 13 | 13-lanayru-twilight-tears | Lanayru's Tears of Light | 60m | Upper Zora's River Howling Stone | — |
| 14 | 14-escort-and-zora-armor | Telma's wagon and the Zora Armor | 70m | Zora Armor, Water Bombs, Back Slice, **Big Wallet** | full wallet loses payouts (MI-041) |
| 15 | 15-zoras-river-and-fishing-hole | Zora's River and the Fishing Hole | 85m | bomb bags 2, 3, Giant Bomb Bag, Bottle 3, PoH 29 | — |
| 16 | 16-lake-hylia-and-lanayru-field | Lake Hylia and Lanayru's fields | 80m | PoH 25, stamps Cucco, W, F, Agitha; 9 Lanayru bugs | — |
| 17 | 17-lakebed-temple | Lakebed Temple | 110m | Clawshot, PoH 27, 28, stamps K, Y, Morpheel HC | — |
| 18 | 18-zant-and-the-master-sword | Zant and the Master Sword | 90m | Master Sword, Shadow Crystal, Poe 2, PoH 31, Male Snail, North Faron stone | sewers, roof and tower close for good (MI-071, nothing collectible) |
| 19 | 19-castle-town-after-the-sword | Castle Town and the Lanayru field at night | 80m | Helm Splitter, Poe 1, quiver 60, Female Butterfly, field Poes, grotto stamps | — |
| 20 | 20-eldin-poes-and-malo-mart | Eldin's Poes and the Malo Mart donations | 85m | Rupee top-up, 1,000 donation, PoH 19, 8, 11, stamps O, Piece of Heart, U, Eldin Poes | — |
| 21 | 21-lake-hylia-and-zora-poes | Lake Hylia and Zora's Domain at night | 90m | PoH 26, 23, 24, stamps J, Treasure Chest, S, Mortal Draw stone, lake and Zora Poes, **Bottle 4 and Ghost Lantern** | — |
| 22 | 22-faron-poes-and-magic-armor | Faron's Poes and the Magic Armor | 75m | Faron Poes (about 29 in all), grotto stamps, 200 donation, **Magic Armor**, Malo Mart stamp | — |
| 23 | 23-gerudo-desert | Gerudo Desert and the Bulblin Camp | 85m | desert and camp Poes, stamps R, Sad Midna, Dayflies, Mortal Draw, PoH 33, bridge home (opens Cave of Ordeals) | **roast Bullbo before the camp gate** (MI-012, conservative) |
| 24 | 24-arbiters-grounds | Arbiter's Grounds | 100m | Spinner, Poes 38–41, PoH 34, 35, stamps D, Surprised Midna, Stallord HC | — |
| 25 | 25-spinner-sweep | Spinner sweep | 60m | PoH 14, 13, Surprised Zelda stamp, leftover grottos | — |
| 26 | 26-road-to-snowpeak | The road to Snowpeak | 75m | Coral Earring, Reekfish, Snowpeak Poes, Snowpeak stone | night visit covers the tree Poe (C-06) |
| 27 | 27-snowpeak-ruins | Snowpeak Ruins | 105m | Ball and Chain, PoH 37, 38, Poes 46–48, stamps B, Q, Blizzeta HC | earlier soups replaced (MI-072, not 100%) |
| 28 | 28-sled-races-and-jump-strike | Sled races and the Jump Strike | 55m | PoH 36, 15, Poe 49, Jump Strike | — |
| 29 | 29-fishing-journal-and-lures | The Fish Journal and both lures | 45m | Frog Lure, journal fish, Sinking Lure (all optional) | Hena confiscates the Sinking Lure if hired (MI-044) |
| 30 | 30-rollgoal-boards-9-to-36 | Rollgoal, boards 9 to 36 | 60m | boards 9–36 (optional) | — |
| 31 | 31-sacred-grove-return | The Sacred Grove again | 60m | Poes 50, 51, stamp X, Female Snail (24th bug) | — |
| 32 | 32-temple-of-time | Temple of Time | 90m | Dominion Rod, Poes 52, 53, 54, PoH 39, 40, 32, stamps L, T, Armogohma HC | **Ooccoo's second letter, last chance** (MI-070); owl statues before leaving (MI-020); breakables (MI-073) |
| 33 | 33-ilias-memory | Ilia's memory | 75m | **Giant Wallet**, Horse Call | village fight resets if you leave (MI-031) |
| 34 | 34-hidden-village-and-sky-book | The Hidden Village and the Sky Book | 60m | PoH 41, Poe 55, Hidden Village Howling Stone, Sky Book | cats' Heart Piece before leaving (MI-032); no warp out (MI-024) |
| 35 | 35-owl-statues-and-sky-cannon | The six Owl Statues and the Sky Cannon | 80m | PoH 3, 12, stamp E, Shad's letter, **Great Spin** | **no save from the basement until the cannon leaves** (MI-040, `verify`) |
| 36 | 36-city-in-the-sky-part-1 | City in the Sky, part 1 | 80m | Double Clawshots | — |
| 37 | 37-city-in-the-sky-part-2 | City in the Sky, part 2 | 70m | PoH 42, 43, Poes 56, 57, stamps G, Z, Ooccoo, Argorok HC | — |
| 38 | 38-double-clawshot-sweep | Double Clawshot sweep | 80m | quiver 100, PoH 9, stamp V, count check | — |
| 39 | 39-palace-of-twilight-part-1 | Palace of Twilight, part 1 | 60m | first Sol, PoH 44, stamp Angry Midna | not one-way (RC-11) |
| 40 | 40-palace-of-twilight-part-2 | Palace of Twilight, part 2 | 90m | second Sol, light-charged Master Sword, PoH 45, stamp Zant, Zant HC | — |
| 41 | 41-cave-of-ordeals-floors-1-to-25 | Cave of Ordeals, floors 1 to 25 | 75m | stamps 10, 20, Poe 58 (optional) | **empty bottle for floor 50** (MI-043); leaving restarts (MI-030) |
| 42 | 42-cave-of-ordeals-floors-26-to-50 | Cave of Ordeals, floors 26 to 50 | 75m | stamps 30, 40, 50, Poes 59, 60, Great Fairy's Tears (optional) | — |
| 43 | 43-rollgoal-boards-37-to-64 | Rollgoal, boards 37 to 64 | 60m | all 64 boards, wallet filled (optional) | — |
| 44 | 44-final-sweep | Final sweep | 60m | PoH 30 (Charlo), Jovani at 60, Rupee stamp, letter and list check, strongest state | — |
| 45 | 45-hyrule-castle | Hyrule Castle | 90m | stamps Sad Zelda, Happy Zelda, Twili Midna | **both castle stamps on the way in** (EG-022, conservative) |
| 46 | 46-the-final-battle | The final battle | 40m | credits | **save before the throne-room door; point of no return** (MI-010) |

**Total: 3,360 minutes, 56 hours** (55 h without setup; updated at Stage 4). Golden Bugs, letters and grotto stamps are picked up all along; the sweeps at 25 and 38 catch what's left.

Coverage check: every Piece of Heart (45), Heart Container (8), Poe (60: 29 by phase 22, then 30–37 desert, 38–41 Arbiter's, 42–49 Snowpeak, 50–55 grove, temple and village, 56–57 city, 58–60 cave), bug (24), stamp (50), Hidden Skill (7), bottle (4), upgrade (8), fish (6), lure (2), Rollgoal, key item (19), Cave of Ordeals floor 50 and letter (16) in `coverage.json` has a phase above; Stage 4 fills the step ids. The grotto stamps (C, I, M, P, S, four Link faces) are split across 19, 20, 21, 22 and 25 by region; which field entrance leads to which grotto is settled at those phase passes (gate open gap).

## Big grinds

| Grind | Phase | Budget | Optional? |
|---|---|---|---|
| Rupees for the donations and armor (RT-030) | 20 | 20–30 min | yes (Magic Armor chain) |
| Poe sweeps after the Master Sword (RT-032) | 19, 20, 21, 22 | 60–90 min across four phases | yes (Jovani's bottle and Ghost Lantern at 20; Rupee stamp and Gengle at 60) |
| Golden Bugs (RT-033) | along the route; 06, 07, 08, 11, 15, 16, 18, 19, 23, 31 | 45–60 min, mostly in travel | yes (Big and Giant Wallets, Agitha stamp) |
| Magic Armor upkeep (RT-031) | before major fights from 22 | 10 min per stock-up | yes |
| Rapid Ride, STAR Games, Plumm, Flight-by-Fowl, sled races (RT-035) | 15, 19, 38, 21, 16, 28 | 10–20 min each | yes (Giant Bomb Bag, quivers, PoH) |
| Fish Journal and lures (RT-034) | 29 (Reekfish in 26 is story) | 30–45 min | yes (no other effect) |
| Rollgoal, 64 boards (RT-037) | 29 (1–8), 30 (9–36), 43 (37–64) | 60+ min, budgeted 2 h 15 m with the Frog Lure | yes (Frog Lure at 8; last board fills the wallet) |
| Cave of Ordeals, one run (RT-036) | 41–42 | 60–90 min, budgeted 150 min in Hero Mode | yes (3 Poes, 5 stamps, Tears) |
| Charlo's 1,000 Rupees | 44 | paid from Rollgoal and Gengle | yes (PoH 30) |

Skipping adapts downstream in Stage 4 through `ifSkipped`/`affects` (CV-060 to CV-065): no bugs → wallet stays 500, so Magic Armor is unaffordable and the Cave of Ordeals plan uses the no-armor fallback (DF-041); no Poes past 20 → no Rupee stamp, no Gengle, and the Twili Midna stamp drops; no Cave of Ordeals → 3 Poes and 5 stamps drop (60-Poe and 50-stamp steps drop with them); no Rollgoal → Charlo is paid from Gengle and ordinary income; no STAR or Rapid Ride → smaller ammo.

## Missables and deadlines

The only permanent losses are Hero Mode itself, Ooccoo's two letters, and anything left at the final door (`missables.md`). Each is a `missable=` step placed **before** the event that closes it:

| Missable | Phase | How it's handled |
|---|---|---|
| Hero Mode (MI-001) | 00-setup | chosen at file creation |
| Ooccoo's first letter (MI-070) | 05, letter read in 07 | take her, finish the temple without warping out |
| Ooccoo's second letter (MI-070) | 09 (first chance), 32 (last) | one Ooccoo warp in Goron Mines; fallback step in the Temple of Time |
| Roast Bullbo PoH (MI-012, `verify`) | 23 | taken before the camp gate; covers both readings |
| Castle sewers, roof, tower (MI-071) | 03, 18 | info only: nothing in `coverage.json` is there |
| Hyrule Castle stamps (EG-022) | 45 | conservative `missable=`: return after the ending is unconfirmed |
| Final door (MI-010, EG-020) | 46 | save outside; all 100% done in 44 |

Recoverable but ordered: Temple of Time owl statues (MI-020) in 32; Cave of Ordeals floor 31 after the restored Rod (MI-022) in 41; Hidden Village fight and cats (MI-031, MI-032) in 33–34; Great Spin needs a leave-and-return as a wolf (MI-024): howl in 34, learned in 35; Sky Cannon no-save rule (MI-040) in 35; empty bottle for floor 50 (MI-043) in 41; Sinking Lure without Hena (MI-044) in 29; wooden shield burns (MI-045) in 08.

## How Screen Mirroring changes the route

Route order is the same with it on or off (`mods.md`). Effects:
- `00-setup`: one mod-only step: tick the pack with preset Off/Normal (GameCube), never with Mods > Disable Mirroring (MOD-010, MOD-012); if a brand-new Hero file stays mirrored, save, quit and load (MOD-011); on-device check MOD-020.
- `05-mirrored-directions`: the shared topic explains Hero Mode's mirrored world; a mod-only variant explains what flips with the pack on (MOD-006 to MOD-008, the flip table).
- Steps: directions by landmark first; where a left/right, east/west or clockwise cue remains, a `:::variant{when="mod:screen-mirroring"}` gives the flipped version. Fixed push sequences get both versions (MOD-015): Sacred Grove statues (18, 31), the ice-block cave (28), the Kakariko Gorge Lantern Cavern turns (20).
- No other effect: damage, drops, items and saves are unchanged.

## Device and `00-setup`

Cemu 2.6 via EmuDeck, the v81 `.wua` as is (no update install), Vulkan with async shaders, all TPHD packs unticked by default. Controller 1 = Wii U GamePad; Steam Input gyro to the right stick, no SteamDeckGyroDSU (owner answer 1). Single screen: TV picture full size, **L4** swaps to the GamePad picture (taps as GamePad touch for items and transforming), **L5 long press** quits Cemu, which is the reset (the game has no soft-reset combo, DC-063), **R4** empty for the guide, Select+Start removed. Cemu has no save states or rewind (DC-070); the lockdown step makes sure no hotkey can restore anything. Save, L5 quit and reload are practised on a test file; the save folder for `1019e500` is backed up for loss only. New Hero Mode file, motion controls on. Hardware checks stay `verified: false` (device-compat.md, 7-item on-device checklist).

## Exclusions

The 2 in `coverage.json`: the Cave of Shadows and the Colossal Wallet, both reachable only with the Wolf Link amiibo, which the owner excluded at intake (ST-260, SY-171). Mods > Disable Mirroring, Mega Cheats and the Ganondorf amiibo stay off (DF-006). All 251 tracked items map to a phase above.

## Handbook topics

01 Links · 02 Basics and controls · 03 Saving, resets and zero-loss · 04 Hero Mode · 05 Mirrored directions (mod variant inside) · 06 Wolf form, senses and Midna · 07 Combat and Hidden Skills · 08 Items, bottles and upgrades (hearts included) · 09 Rupees, donations and Magic Armor · 10 Poe Souls and Jovani (from 18) · 11 Golden Bugs and Agitha · 12 Stamps · 13 Letters and Ooccoo · 14 Fishing, the Fish Journal and lures · 15 Rollgoal and minigames · 16 Cave of Ordeals (from 23) · 17 Dungeons · 18 Bosses (from 05) · 19 Checklist and missables.

## Open items carried from the gate

Settled at each phase's research pass or flagged `verify` with a fallback (gate.md → Open gaps): Magic Armor HD drain and Hero Mode hit cost (budgets on GameCube values, 20–22, 41–42); Sky Cannon softlock in HD (35); the other 14 letter triggers and "Jr." (44 checks the list); Kakariko Gorge cavern turns and the female ant house (11, 20); roast window (23); grotto entrances (19–25); Hero Mode multiplier, shop prices, HD bomb-bag base, buried hearts in the cave (no plan depends on them); map and mini-map button names (02); post-game castle revisit (45). New at Stage 3: whether the Hylian Shield is on sale before Goron Mines (10 buys it; 08 only warns that the wooden shield burns), and that the world stays open between Zant and Hyrule Castle for 41–44 (EG-021 places the cave before the castle; RC-11 shows the Palace is not one-way); both checked at their phase passes.

## Stage 4 changes

Written 2026-12-26; the table above now matches the phase files (393 steps, 3,360 minutes).

- **King Bulblin joust moved from 10 to 08.** Three walkthroughs put the chase and Bridge of Eldin joust on the return to Kakariko with the Iron Boots, before Death Mountain (stages.md ST-001, ST-080 updated). 07 ends riding into Kakariko; 08 is now "King Bulblin, Kakariko and Death Mountain" (65m) and also buys the Hylian Shield, which is on sale before the mines (settled), and catches both Golden Ants (moved from 11, 70m → 55m). 10 is now "Kakariko's shops after the mines" (35m; id kept).
- **Ooccoo's first letter** arrives on the ride out of Kakariko in 07, not 06; 06 takes the Postman's first letter.
- **Great Spin** is learned in 35, after Shad's letter; 34 only howls at the Hidden Village stone.
- **Palace of Twilight split:** 39 ends when the first Sol is placed (60m); the second wing, its Sol, PoH 45 and the Zant stamp moved to 40 (90m).
- **Estimates raised** for 09 (95m), 15 (85m), 17 (110m), 21 (90m), 24 (100m), 27 (105m) to match the written steps.
- **The nine grotto stamps** each have one step in their region (19: P, I, M, Angry Link; 20: C, Sad Link; 21: S; 22: Happy Link, Wolf Link); 25 lists them as catch-ups only.
- **Letters:** each letter with a phase step maps there; Kakariko Goods, the three Barnes letters, Telma, Agitha and Lanayru Tourism map to `44-final-sweep-letters`. Ooccoo's second letter maps only to 09; the 32 step is a fallback without the coverage id.
