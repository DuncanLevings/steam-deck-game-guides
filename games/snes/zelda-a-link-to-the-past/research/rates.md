# Rates and budgets — The Legend of Zelda: A Link to the Past (vanilla USA 1.0, Redux noted)

Original summary, 2026-12-21. The game has no levelling, so the only grinds are **rupees** (shop and pond costs), **fairies/potions** (bottle fills) and **magic jars**. Nothing here is a measured speedrun rate: where a number is a game-data fact (the ROM tables in S092, JP1.0 build, to be re-confirmed on USA 1.0 by `data.md`) it is marked **ROM**; where it is a time per attempt it is a **budget** (never `verify`; AGENTS.md rule 4). Source IDs: `source-notes/manifest-systems.md`. Claim IDs are permanent. The USA prices, packs and pond numbers below were cross-checked against `data.md` (DA-010, DA-011, DA-016 to DA-018), which decoded the USA disassembly.

## 1. What 100% costs in rupees

- **RT-001 Total cost of the 100% scope: 2,220 rupees of required spending.** Items and the source of each price:

  | Purchase | Rupees | Source |
  |---|---|---|
  | Zora's Flippers (King Zora) | 500 | S092 bank_05.asm:5153; S071 |
  | Bottle (Kakariko merchant), the first of four | 100 | S092 bank_05.asm:19368; S072 |
  | Kiki the monkey: 10 to follow, 100 to open the Palace of Darkness door | 110 | S092 bank_1E.asm:17471, 17680; S076 |
  | Tempering the sword (Dwarven Swordsmiths) | 10 | S070 |
  | Super Bomb (for the Pyramid: Golden Sword and Silver Arrows) | 100 | S092 bank_1E.asm:17099; S091 |
  | Pond of Happiness, all 14 upgrades (7 bombs, 7 arrows) at 100 each | 1,400 | S092 bank_06.asm; S085 |
  | **Total required** | **2,220** | |

  Not required but in the strongest state: filling four bottles with potions instead of fairies (Green 60, Red 120, Blue 160; up to 640 if all are Blue) [S092 bank_05.asm:21787, 21892, 21998]; replacing a lost Super Bomb (+100 each time); stolen-shield replacement (50). The Dark World Red Shield (500) is not needed because the waterfall fairy gives it free. [S070]
- **RT-002 One-time rupee income in the 100% scope: at least 1,950.** The 300-rupee finds: Lake Hylia thief cave, Hyrule Castle dungeon chest, Plains of Ruin (Dark World) cave, two Village of Outcasts chests = 1,500; the 100-rupee Eastern Palace chest; seven 50s (two near Sahasrahla's house, one Light World Death Mountain, four in the Dark World Death Mountain Hookshot cave) = 350. [S097 High-Denomination Rupees] This does not count ordinary chests, pots, grass, secret rupee rooms, tree rewards or fish. So **the scope is nearly self-funding**: the shortfall is 2,220 minus 1,950 = **270**, before ordinary pickups.
- **RT-003 Timing is the real constraint, not the total.** The 500 for Flippers is needed right after the second dungeon (`coverage.md` CV-009). The early one-time income that fits before it is the Lake Hylia 300 (needs bombs), the Eastern Palace 100 and the two 50s near Sahasrahla (needs bombs) = 500. [S097] Late income (Hyrule Castle 300, Plains 300, Outcasts 600, Death Mountain 50 and 200) funds the Pond, which only needs Flippers. Stage 3 should therefore sequence the Pond after the big Dark World chests.
- **RT-004 Wallet cap is 999.** Anything over 999 is lost. The Pond takes 100 per upgrade: spend in batches. [S092 bank_0D.asm:13593 to 13597]
- **RT-005 Planning cap for farming.** If the route spends all one-time income as it comes and ordinary pickups bring nothing extra, the farm budget is **at most about 1,000 rupees** (the 270 shortfall plus slack for ordering and gambles; a planning cap, not a measured need). At the pull rate below (RT-011) that is **about 13 red pulls, 15 to 25 minutes (budget)**. Real need is usually lower.

## 2. Rupee methods, ranked

All of these are intended systems: see the classification table in section 5.

- **RT-010 Prize-pack and tree drops (background).** Enemy drops are 50% per kill and cycle a fixed eight-item list per pack, so no kill-streak boost exists; pack 2 (e.g. Octorok) averages about 5.9 rupees per drop (about 2.9 per kill). Not worth farming; they accrue. [S092 bank_06.asm:24688 to 24780]
- **RT-011 Rupee pull (the best repeatable method).** Setup: kill at least four enemies without being hurt, then pull a pullable object (four red rupees = **80** per pull); with a hit since the last pull it is four blue (20); with one to three kills it is four green (4); zero kills gives nothing. The counters are global and reset only on a pull. Done condition: the wallet target. **ROM rate 80 per pull. Time budget 60 to 90 seconds per pull including the four kills = about 55 to 80 rupees a minute (budget).** Assumptions: enemies are close to a pullable object, such as the bees before Agahnim ("beat four bees with one spin" per a forum post) or the soldier groves; the object respawns when you leave and re-enter the screen (S095 poster says so; the ROM kills the object sprite on a pull, which implies it respawns on re-entry like other sprites; mark for first-play confirm). [S092 bank_1D.asm:21196 to 21282; S095; S097 Pulling on Objects] Good sites: the east tree beside the Mountain Cave (before Agahnim), the Kakariko painting (always), Haunted Grove area, Dark World statues at the Pyramid foot and Plains of Ruin; full list SY-072.
- **RT-012 Tree bashing, Haunted Grove (after Agahnim).** Two trees give a red rupee each, every visit: **40 per trip** (S097, "Rupees"); leave and re-enter the screen to repeat; budget 30 to 45 seconds per trip = 50 to 80 a minute. Other rupee trees give one blue (earlier game) or red (later). **Budget**, assumptions as RT-011. [S097; S092 prize-pack code]
- **RT-013 Archery game (Village of Outcasts).** Costs 20, five arrows; prizes by successive target hit: 4, 8, 16, 32, 64, then 99 each, so five hits pay 124 and net **104** per perfect round (**ROM**, exact). Misses lose the stake. Done condition: wallet target. Budget 2 minutes per attempt, assuming a perfect five-hit round is about one in two attempts for a new player: about 50 rupees a minute, skill-dependent (budget). [S092 bank_05.asm:769 to 773; S089 Shooting Gallery]
- **RT-014 Lost Woods chest game (high stakes).** Costs 100, one chest from 16 prizes: 300 (6 of 16), 20 (5 of 16) or 1 (5 of 16). Expected return 119.06, so **+19 per play on average**, but a 99-rupee loss one time in three. **ROM.** Needs 100 in hand and reaching the game's cave (after Agahnim per S097). Budget 20 seconds per play = about 57 a minute expected with a large variance (budget). [S092 bank_1E.asm:19844, bank_01.asm:20585 to 20610 (`high_stakes`)]
- **RT-015 Kakariko chest game.** Costs 20, prizes 50 (6/16), 20 (5/16), 1 (5/16): expected 25.3, **+5.3 per play**. Not worth the walk. **ROM.** [S092 bank_1E.asm:19728 to 19780, bank_01.asm `low_stakes`]
- **RT-016 Village of Outcasts chest game (Heart Piece game).** Costs 30, two chests, each an independent draw from eight prizes: 100, 50, 1 rupee, a heart, one arrow, ten arrows, one bomb, or a Piece of Heart; once the piece is obtained the slot gives 100 rupees instead. A small "nudge" avoids two identical results in a row. Expected rupees per play 2 x (100 + 50 + 1) / 8 = **37.8 for a 30 stake: +7.8**, plus a 23% chance of the piece per play. **ROM.** [S092 bank_01.asm:20365 to 20385, 20527 to 20582; S089]
- **RT-017 Digging game (Dark World).** Costs 80, a 30-second timer. Each hole: 1/8 red rupee, 1/8 blue, 1/8 green, 1/8 small magic jar, 3/8 nothing, 1/8 grand prize (the Piece of Heart, only once and only when the dig counter has reached 25, then 1 in 4; so **1 in 32 per hole**). Expected money per hole 3.25, so a game is **not** profitable unless you dig 25 or more holes in 30 seconds; its purpose is the Heart Piece. The dig counter is not reset between plays in the code I read (it is shared with another counter and set to 0 elsewhere), so the first 25 holes can be spread over several plays; **USA to confirm**. Budget: **3 to 5 plays (240 to 400 rupees stake) for the Piece of Heart**, assuming 15 to 25 holes per play (assumption; no source gives hole speed). [S092 bank_1D.asm:21350, 21508 to 21640; S089 Digging Game] **Correction 2026-12-21 (Stage 4, game data):** the 25-hole counter resets on every paid play (zelda3 `sprite_main.c` 19181–19182; check in `player.c` 6632–6644), so the Piece of Heart can only appear from the 25th hole of a single 30-second play.
- **RT-018 Fish and Good Bee to the Kakariko Bottle Merchant.** A fish gives a bundle (red rupee, large magic jar, 8 bombs, 10 arrows, green rupee), once per fish; releasing the Good Bee near him pays 100. Fish come from draining the Great Swamp pond. One-off. [S091]
- **RT-019 Secret rupee rooms.** Some dungeons and caves hide rooms of blue rupees (the Palace of Darkness basement is named); the amount is not in the sources read and each is one-time (pick all; leftovers vanish per a forum post). [S076; S094] Unquantified; do not plan on them.

## 3. Fairy, bee, potion and magic refills

- **RT-020 Fairy supply (to fill bottles).** Setup: Bug-Catching Net (from the sick boy, needs a bottle in the pack) and an empty bottle. **Fountains**: 15 fairy fountains, 9 Light and 6 Dark, hold fairies that reappear on each entry [S073; S090 Bug Net page]; **trees and statues**: 14 listed that give one fairy per dash, same every visit (Link's House west, Hyrule Castle west, Magic Shop west, Kakariko NW, Haunted Grove south, Great Swamp statue, the two clusters west of Sanctuary and south of Eastern Palace, Eastern Palace gold tree, Pyramid foot, Palace of Darkness grove, Skeleton Forest east) [S097 Fairy]. Done condition: every empty bottle holds a fairy. **Budget: 1 to 3 minutes per fairy** including the walk, since the nearest fountain is normally on the route (assumption). The fairy flutters and must be netted quickly; the Great Swamp statue's fairy often heals Link before it can be netted.
- **RT-021 Magic Powder fairies.** Powder on Buzz Blobs and Anti-Fairies makes fairies; a Fire Faerie becomes a usable fairy. [S090] Magic cost 8 (SY-021). Spare method; no rate.
- **RT-022 Large magic jar tree.** One tree south of the Lost Woods always gives a large jar (full meter); leave and re-enter to repeat; **budget 30 seconds per refill**. Magic is therefore not a grind. [S097 Magic Decanter]
- **RT-023 Potions.** Witch's Magic Shop (Red 120, Green 60, Blue 160); needs only rupees. Budget one visit. [S092]
- **RT-024 Good Bee loop (unresolved).** Releasing the Good Bee near the Bottle Merchant pays 100 (S091), and a forum poster calls it 100 each time (S095). Only one Good Bee is known, and whether the bee can be re-caught after the sale is **not established**, so it is **not routed**. Reading the sprite code: a Good Bee is prevented from spawning if you already have one (S092 bank_06.asm:3936).
- **RT-025 Pond luck for drops.** A pond throw can grant 10 guaranteed drops (25%) or 10 drop-less kills (25%); costs the throw, so only a side benefit. [S092]

## 4. Heart-piece gambles and totals

- **RT-030 Expected plays.** Outcasts chest game: P(piece) about 1 - (7/8)^2 = 23% per play, so about **4.3 plays**, about 130 rupees staked, and each play returns about 38 on average, so the **net cost is about 0 to 35 rupees**. [RT-016, derived]
- **RT-031 Digging game.** About 25 holes before the piece can appear, then a 1/32 chance per hole: expected total about 24 + 32 = **56 holes**, roughly **3 to 4 plays at 15 to 25 holes each**, staking about 240 to 320 rupees and winning about 180 back on average: **net cost roughly 60 to 140** (budget). [RT-017, derived] **Correction 2026-12-21 (Stage 4, game data):** superseded by RT-017's correction: holes don't carry over between plays, so the piece needs 25+ holes in one play; the multi-play budget above is wrong.
- **RT-032 Combined rupee plan.** Required 2,220 + gamble nets about 60 to 175 + potions 0 to 640 = **about 2,300 to 3,000**. One-time income 1,950 plus ordinary pickups; farm **0 to 1,000 rupees** at 55 to 80 a minute is **about 0 to 20 minutes** of RT-011/RT-012 (budget).

## 5. Exploit-policy classification

Policy: only actual exploits and bugs are excluded; every intended system is fair game, however extreme.

| Method | Class | Evidence | Routed? |
|---|---|---|---|
| Rupee pull with kill/hurt counters | **Intended system** | Dedicated routine `RupeePull_SpawnPrize` with three coin tiers keyed on the counters [S092 bank_1D.asm:21196]; the GameFAQs appendix lists every pullable object as ordinary play [S097] | Yes |
| Tree bashing (Boots dash) | Intended | Fixed per-tree rewards by design, "same drop on each visit" [S097; S092 secret-spawn code bank_06.asm:600 to 640] | Yes |
| Archery, chest games, digging game | Intended | Prize tables and stakes are explicit data [S092] | Yes (archery, Lost Woods; digging only for the Heart Piece) |
| Re-entering a screen to respawn trees, fairies, enemies | Intended | Sprites reload on entry; the guide's own "fairy fountains" and the Pond text rely on it [S073; S097] | Yes |
| Pond luck draw | Intended | `LakeHyliaFairy_GrantLuck` [S092] | Side benefit only |
| Fairy fountain netting | Intended | The Net's own purpose [S071; S090] | Yes |
| Prize-pack drops | Intended | [S092] | Passive |
| Good Bee resale | **Unclear** | Single-source claims on repeatability [S091; S095]; code says only one Good Bee can exist [S092] | No; not needed; if the owner wants it, it is a question |
| Chris Houlihan room (secret blue rupee room) | **Glitch** | Coverage notes S041 calls the achievement room a glitch (`coverage.md` CV-001); Zelda Wiki lists it among rupee formations [S076] | No |
| Pond refund / wallet overflow | **Bug** | Redux's own source calls the original behaviour a bug that overwrote Heart Pieces [S093] | Avoid; do not donate once both types are maxed |
| Save-state/rewind rupee loops, memory cheats | Excluded by project rule | AGENTS.md rules 11 and 12; S095 poster's cheat addresses not used | No |
| "Stalfos / blue-rupee trick" | **No evidence found** | No source read describes one in this game; searched the rupee farm threads [S094, S095] | No |

## 6. Derived time estimates for Stage 4 (budgets)

- Farming (RT-005, RT-011): 0 to 25 minutes in the whole run, split into 5 to 10 minute blocks before the Flippers and before the Pond.
- Fairies and potions (RT-020 to RT-023): about 10 minutes in total.
- Heart-piece gambles (RT-030, RT-031): about 10 to 15 minutes in total.
- Pond trips: 14 upgrades x 2 throws x about 10 seconds plus walking: about 8 minutes once rupees are in hand.
- Totals are budgets under the stated assumptions; the first full play should replace them.
