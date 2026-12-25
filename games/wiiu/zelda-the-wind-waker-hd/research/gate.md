# Research gate — The Wind Waker HD (Wii U, USA)

Stage 2 ended 2026-12-24. Each line is ticked or listed as an open gap with its reason. **Approved by the owner 2026-12-24** (answers below).

- [x] **Core sources in the manifest.** `source-manifest.md`: D01–D04 (TWWHD Randomizer tables, checked against the dump), S001 Prima HD eGuide (150 pages) and S002 Zelda Central (37 pages) as the two complete walkthroughs, reviewed end to end; S003 Gamer Guides (HD differences only), S004 Zelda Xtreme HD lists; S050–S058 systems; S100–S113 Minimap HD; S200–S219 Cemu, the native port, EmuDeck and the e-manual. Missing material: Prima's images and dungeon maps.
- [x] **Game data read.** `data.md` DATA-001 to DATA-009: the owner's `.wua` is USA base v0 (no update). 300 file-backed locations checked against the randomizer's table (275 exact, 25 explained). Decoded directly: all 46 Treasure Charts' sunken treasure (45 match the walkthroughs; TC 18 is 1 Rupee, not 50), all eight Triforce Shards, dungeon chest rooms, 134 gallery figurines, wallet caps 500/1,000/5,000. Not decoded (in code): auction lots and prices, Hero Mode multipliers, figurine subject per pedestal, magic and Magic Armor costs.
- [x] **Every story segment and map in `stages.md`** (ST-001 to ST-152, 15 segments) from S001 and S002, which agree on order. 18 conflicts: 9 resolved (5 by the data), 9 open; none changes the route order (list below).
- [x] **Every system in `systems.md`** (SY-001 to SY-130) with unlock point, caps and efficient use; Hero Mode in `difficulty.md` (DF-001 to DF-037); strongest state in `endgame.md` (EG-001 to EG-032).
- [x] **Recruitable characters / classes:** not applicable.
- [x] **Every coverage item has a method and a phase.** `coverage.md` (CV-001 to CV-099) and `../coverage.json`: 272 tracked items in 16 groups plus 5 exclusions. Counts settled: 44 Pieces of Heart, 6 Heart Containers, 46 Treasure Charts, 3 Triforce Charts and 8 shards, 12 special charts, 4 bottles, 5 Tingle Statues, 6 songs, 8 Great Fairies, 134 figurines, 49 sea squares, 7 submarines, 6 reef fortresses, 6 Big Octos.
- [x] **Every missable has a deadline** (`missables.md` MI-001 to MI-046). Only Nintendo Gallery photo windows are permanent, plus the end of Ganon's Tower. Gohdan's window is single-source (flagged).
- [x] **Build guides:** not applicable.
- [x] **Grinds in `rates.md`** (RT-001 to RT-077). No source gives a measured HD rate: every time figure is a labelled budget. Sunken treasure pays about 5,550 Rupees against about 8,000–9,000 spent, so the top-up is Fishman target practice or rupee salvage.
- [x] **Post-game mapped.** There is none on the finished file: everything is done before Ganon's Tower's last door. The Second Quest is a new file (excluded, question 3).
- [x] **Mod changes from the mod's own files.** `mods.md` MOD-001 to MOD-047: Minimap HD 1.4, US v0 supported, author-tested on Cemu 2.6; it adds D-pad left/right/down and L3 map controls. The native port's reimplementation has listed gaps.
- [x] **Exploit classification.** Fishman target practice, auction tactics and Rupee salvage are intended systems. Cemu's Picto-Box Fix graphic pack is a cheat and stays off. No bug-based method is routed.
- [x] **Device research done; `00-setup` planned.** `device-compat.md` (DC-001 to DC-108): Cemu 2.6 via EmuDeck recommended (no save states or rewind at all). Hardware not verified: on-device checklist at the end of that file.
- [x] **Relay requests:** none needed. Blocked: Zelda Dungeon (403 and a Cloudflare check), StrategyWiki, Zelda Universe, Game8, GameSpot, Neoseeker, neowin (403); IGN, Link's Hideaway and Thonky have no WWHD pages (404). The HD sources above covered the same ground.
- [x] **Source registry updated** (Zelda section: WWHD walkthroughs, the TWWHD Randomizer as a data key, Minimap HD, blocked list).

## Open gaps (owner to accept)

Settled at each phase's own research pass in Stage 4, or flagged `verify` with a fallback; none blocks the route skeleton.

| Gap | Why open | Effect |
| --- | --- | --- |
| Swift Sail speed (×2 vs +50%) and first auction night (C-06) | sources disagree; auction conditions are in code | route takes it at the first auction after the Wind Waker either way |
| Kogoli photo deadline (C-05) | before Dragon Roost Cavern vs before the Earth Temple | route takes the photo before Dragon Roost Cavern, which meets both |
| Kreeb's condition (C-02) | lighthouse lit vs windmill turning | route lights the lighthouse with a Fire Arrow, which meets both |
| Zunari's trading start (C-17), trading order and fees | one GameCube-era table | phase research reads both walkthroughs again; fees are small |
| Tingle's Chart / IN-credible Chart in HD, cost (C-28); Beedle's special ship opening (C-29); Beedle points | sources disagree | at most a few hundred Rupees; route visits after the first wallet upgrade |
| Magic meter units, Hurricane Spin and Magic Armor costs, Elixir Soup attack, scripted hearts and swimming damage in Hero Mode | in code, not decoded; few sources | handbook states what is sourced; boss plans don't rely on the open values |
| Tingle Statue room descriptions (except Forbidden, confirmed) | single source | rooms checked against dungeon maps in Stage 4 |
| Ghost Ship moon-phase map (MI-044) | sources disagree on detail | phase research |
| Cemu on the Deck: performance, R4 freeze/resume, sleep/wake, Nintendo Gallery crash report | no measured reports | on-device checklist; `verified: false` |
| Tingle Bottle offline content | no source says any exists | excluded |

## Owner questions

1. **Runtime:** Cemu 2.6 via EmuDeck (recommended: no save states exist), or the native port (GamePad overlay, built-in gyro, optional 60 fps, but save states sit in its only settings menu and can't be removed)?
2. **Gyro aiming:** install SteamDeckGyroDSU (a third-party background service EmuDeck sets up) for real gyro, or use Steam Input's gyro-to-right-stick with nothing extra installed?
3. **Second Quest:** excluded as a new file. Figurines carry over into it, so the gallery windows could be caught on a second run; the guide treats them as deadlines on this one file. Agree?
4. **Accept the open gaps above?**

## Owner answers (2026-12-24)

1. Runtime: **Cemu 2.6 via EmuDeck.**
2. Gyro: **Steam Input gyro to right stick**; no SteamDeckGyroDSU.
3. Second Quest: **excluded**; Nintendo Gallery windows are hard deadlines on this one file.
4. Open gaps: **accepted**; settle each in its phase's research pass or flag `verify` with a fallback.
