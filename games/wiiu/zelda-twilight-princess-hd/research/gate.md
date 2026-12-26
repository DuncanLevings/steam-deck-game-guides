# Research gate — Twilight Princess HD (Wii U, USA v81)

Stage 2 ended 2026-12-26. Each line is ticked or listed as an open gap with its reason. **Approved by the owner 2026-12-26**, with the open gaps below accepted.

- [x] **Core sources in the manifest.** `source-manifest.md` (merged from four fragments): D00 the owner's dump, D01 zeldaret/tp decomp, D02 Twilight Princess Randomizer tables; S001 Zelda Central TPHD walkthrough (23 chapters) and S004 Zelda Collection English walkthrough (16 chapters plus reference pages) as the two complete HD walkthroughs, both reviewed end to end; S003 Zelda Xtreme TPHD (26 sections) as a third main-path check; S002 Thonky (route order only); S050–S058 collectibles and systems (Zelda Central collectible pages, Zelda's Palace stamps, ZeldaSpeedRuns 100% route for order only); S100–S112 device; S200–S207 mods. Missing material: images and maps; S004 is machine-translated (noted per claim).
- [x] **Game data read.** `data.md` DATA-001 to DATA-007: USA `WUP-P-AZAE` at v81 (the owner's build), `Zelda.rpx` hash recorded. 435 stage and room archives scanned (30,483 records, 1,016 item placements); 598 randomizer checks compared: 207 of 256 chests at the exact byte with the same item, 19 shifted, 29 replaced by HD stamps, 1 real difference; all 60 Poes and 24 bugs matched. Decoded from code: wallet table 500/1,000/2,000/9,999, the 16-entry letter table. Not decoded: shop prices, Hero Mode multiplier code, HD bomb-bag base, NPC/event rewards (identities from D02 and the walkthroughs).
- [x] **Every story chapter and map in `stages.md`** (ST-001 to ST-260, 25 segments) from S001, S003 and S004, which agree on order; S002 agrees on order. No enemy levels in this game. Conflicts: C-01, C-02, C-05 settled by the data; C-06 settled for routing; C-07 not a route problem; C-04 open (below). See `reconcile.md`.
- [x] **Every system in `systems.md`** (SY-001 to SY-181) with unlock point, caps and use; Hero Mode in `difficulty.md` (DF-001 to DF-041); strongest state in `endgame.md` (EG-001 to EG-022). Systems conflicts C-01 to C-03 settled (Sinking Lure, Rollgoal, Plumm). Magic Armor HD drain is partly settled (GameCube code; relay R01).
- [x] **Recruitable characters / classes:** not applicable.
- [x] **Every coverage item has a method and a phase.** `coverage.md` (CV-001 to CV-065) and `../coverage.json`: 251 tracked items plus 2 amiibo exclusions. Counts settled by the data: 45 Pieces of Heart (38 placed + 7 events), 8 Heart Containers, 60 Poe Souls, 24 Golden Bugs, 50 stamps (46 chests + 4 scripted; every source place matched), 16 letters, wallets 1,000/2,000, quivers 60/100, 3 bomb bags + Giant, 4 bottles, 7 Hidden Skills, 6 journal fish, 2 lures, Rollgoal (present in HD), Cave of Ordeals floor 50. Segment buckets CV-020 to CV-031. Grotto stamps are placed by source names; which field entrance loads which grotto layer is not decoded.
- [x] **Every missable has a deadline** (`missables.md` MI-001 to MI-073). Permanent: Hero Mode at file creation and Ooccoo's two letters (MI-070); castle sewers, roof and tower room close (MI-071). Palace of Twilight is not one-way (data). Still `verify`: Sky Cannon save softlock in HD (MI-040, conservative no-save rule), Bulblin roast window (MI-012, route takes it first). Relays R02, R03.
- [x] **Build guides:** not applicable.
- [x] **Grinds in `rates.md`** (RT-001 to RT-037). No source gives a measured rate: every time figure is a labelled budget. One-off costs about 3,200 Rupees plus fees; income from bugs 1,650 to 1,800 (RT-020), Gengle 200 per visit, Rollgoal, Cave of Ordeals, the bell.
- [x] **Post-game mapped.** None on the finished file: after the credits the game reloads a save from before the final battle (ST-243, S001 and S004). All 100% work goes before the final door; Hyrule Castle's two stamps on the way in (EG-022). Whether the castle can be re-entered from that reload is asked in R02; the route doesn't depend on it.
- [x] **Mod changes from the mod's own files.** `mods.md` MOD-001 to MOD-020: Screen Mirroring v7 read from its `rules.txt` and patch; its module checksum matches the owner's `Zelda.rpx`; it only rewrites the mirror flag. Direction-flip table for the toggle. Caveat MOD-011 (a brand-new Hero file may stay mirrored until reloaded) is an on-device check.
- [x] **Exploit classification.** Rollgoal (fills the wallet at 64 boards), Gengle's payout, the bell bomb-arrow reward, Magic Armor, Cave of Ordeals pickups and the HD full-wallet chest put-back are intended systems. Speedrun skips and glitches in S056 are excluded (S056 is used for order only). Mods > Disable Mirroring, Mega Cheats and amiibo stay off. No unclear case.
- [x] **Device research done; `00-setup` planned.** `device-compat.md` (DC-001 to DC-082): Cemu wiki rating Perfect; no Deck report on Cemu 2.x beyond a fixed HUD bug; 00-setup plan of 13 steps and a 7-item on-device checklist. Hardware not verified (`verified: false`).
- [ ] **Relay requests answered.** Owner pastes folded in (S060 to S067): R01, R02 and R03 partly answered, R04 not answered in substance (`relay/requests.md`). None blocks the route skeleton.
- [x] **Source registry updated** (Zelda section: TPHD walkthroughs, data keys, Cemu packs, blocked list).

## Open gaps (owner to accept)

Settled at each phase's own research pass in Stage 4, or flagged `verify` with a fallback; none blocks the route skeleton.

| Gap | Why open | Effect |
| --- | --- | --- |
| Magic Armor HD drain and Hero Mode hit cost (SY-153, DF-014) | HD code not located; pasted wikis give no HD figure and disagree (1 or 2 a second; 12 per attack) | budgets use the GameCube values (about 2.7 Rupees a second, 10 to 12 per hit unit); fights keep a reserve |
| Sky Cannon save softlock in HD (MI-040) | pasted page says nothing about it (R02) | no save from Renado's basement with the book until the cannon has left Kakariko |
| Triggers of the other 14 letters; who signs "Jr." (CV-014) | flags not decoded; the Letter page has no list (R03) | settle at the phase passes and in play |
| Kakariko Gorge cavern turns; female ant house (coverage C-04, stages C-04) | not in the data; no pasted page covers either (R04) | landmark wording; directions flipped for Hero Mode |
| Bulblin roast window (MI-012) | event reward, not in stage data; pasted lists silent (R02) | taken before the camp gate |
| Grotto entrance → grotto contents | field scene-exit tables not mapped | grottos placed from S050/S052 names |
| Hero Mode multiplier code, shop prices, HD bomb-bag base, Cave of Ordeals buried hearts in Hero Mode | in code, not decoded; single sources | sourced values used; boss plans don't rely on exact numbers; no buried hearts planned |
| Cemu on the Deck: frame rate, bow reticle, freeze/resume, sleep/wake, save creation | no Deck reports on Cemu 2.x | on-device checklist in `device-compat.md`; `verified: false` |
| Screen Mirroring on a brand-new Hero file (MOD-011) | patch skips the new-file write | 00-setup note: if still mirrored, save, quit, load; MOD-020 check |
| Button names for map and mini-map | manual symbols not extractable (Collection screen is D-pad down, from the Postman's HD line [R03A]) | read from in-game prompts before writing the controls topic |
| Post-game reload and Hyrule Castle revisit (EG-020, EG-022) | not stated (R02) | all 100% work before the final door; castle stamps on the way in |

## Runtime recommendation

**Cemu 2.6, native Linux AppImage, through EmuDeck** (DC-001), with Vulkan and async shader compile, the v81 `.wua` as is (no update install), controller 1 = Wii U GamePad, single-screen layout with L4 swapping to the GamePad picture and taps as GamePad touch (DC-045), L5 long-press quit as the reset (the game has no soft-reset combo, DC-063). Cemu has no save states or rewind (DC-070). For gyro, the same choice the owner made for The Wind Waker HD is recommended: Steam Input gyro to right stick, no SteamDeckGyroDSU (DC-052; gyro is optional, the stick aims too). The native Dusk port is the GameCube game, not this edition (DC-002).

## Stage 3 plan

- Phases follow ST-001: `00-setup`, Ordon days, Twilight/Faron, Forest Temple, Eldin, Goron Mines, Lanayru, the Lake Hylia/Zora side window, Lakebed, Master Sword, the post-Master Sword window (Poes, Malo Mart, STAR 1, Magic Armor), Gerudo and Arbiter's Grounds, Snowpeak and its Ruins, Sacred Grove and Temple of Time, Hidden Village and the Sky Book, City in the Sky, the pre-Palace cleanup (STAR 2, Cave of Ordeals, last Poes, bugs, stamps, letters, Rollgoal, fishing), Palace of Twilight, Hyrule Castle and the finale. Long grinds split to stay under about 90 minutes.
- Handbook: controls and GamePad on the Deck; Hero Mode and healing without heart drops; mirrored directions and the toggle; wolf form and senses; Hidden Skills; bottles; wallets and the Rupee plan; Magic Armor; Poe Souls; Golden Bugs; stamps; letters; Ooccoo; fishing and lures; Rollgoal; Cave of Ordeals; zero-loss save discipline.
- Directions written for Hero Mode (sources flipped, `reconcile.md` RC-00), landmark-first, with Screen Mirroring variants where a direction remains.

## Owner questions

1. **Runtime and gyro:** Cemu 2.6 via EmuDeck with Steam Input gyro to right stick, as for The Wind Waker HD?
2. **Scope of unscored extras:** keep the Fish Journal (6 fish), both lures, all 64 Rollgoal boards and all 16 letters in the 100% list as skippable optional grinds (recommended), or drop any of them?
3. **Relay requests R01–R04:** run them now (prompts in `relay/`), or accept those gaps to be settled at the phase passes and in play?
4. **Accept the open gaps above?**

## Owner answers (2026-12-26)

1. Runtime: Cemu 2.6 via EmuDeck, Steam Input gyro to right stick (as The Wind Waker HD).
2. Extras: Fish Journal, both lures, all 64 Rollgoal boards and all 16 letters stay in the 100% list as skippable grinds.
3. Relays: ChatGPT unavailable; the owner pastes the blocked pages instead (`source-notes/raw/R01A…R04B-*-p01.md`, URL on line 1). R04's walkthrough chapter has no paste file: the cavern path stays a phase-pass item or `verify`.
4. Gate approval follows once the pastes are folded in.
