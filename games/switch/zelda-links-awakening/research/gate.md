# Research gate — The Legend of Zelda: Link’s Awakening (Switch 2019, update 1.1.0, Hero Mode, no mods)

Stage 2, 2026-12-22. Waiting for owner approval before Stage 3. Each line is ticked, or open with its reason.

- [x] **Source manifest.** `source-manifest.md` lists S001–S004, S100–S120 (device sources are in `device-compat.md` → Sources), D01 and D02, with capture status and missing material.
  - Both required walkthroughs were read in full, chapter by chapter: S001 (Zelda Dungeon, Switch) and S002 (Gamer Guides, Switch). They are independent.
  - S003 (Zelda Wiki) is a third reference source. S004 (StrategyWiki) is a stub for the remake and isn't used.
  - Not captured: Zelda Dungeon's interactive map and its Characters, Enemies and Photographs pages (not needed for stages).
- [x] **Game data** (`data.md`). No owner dump (intake), so no owner files were read.
  - D01 is the LAS Randomizer logic: 344 vanilla item checks, used for counts and check contents.
  - D02 is `la-re-notes`, a public YAML dump of the game's datasheets. It covers crane prizes, fishing, shop stock and conditions, Dampé rewards, warps and autosave flags (DA-002 to DA-009). **Owner decision 2:** whether D02 may be used.
  - Not readable: HP, damage, Hero Mode values and prices.
- [x] **Stages.** `stages.md` has ST-001 to ST-134, covering every overworld stretch, all 8 dungeons, the Color Dungeon and the Egg, from both walkthroughs.
  - Dungeon check counts match D01 once owl statues are set aside.
  - Conflicts are C-01 to C-18. C-03 (Turtle Rock song) is settled by D01: the Frog's Song of Soul.
  - Gaps are G-01 to G-17. G-16 (update number) is settled by device-compat.
  - The game has no enemy levels.
- [x] **Systems.** `systems.md` has SY-001 to SY-090. Its one gap, manual saving and Game Over (SY-081), is partly answered by S120 and asked in relay R01.
- [x] **Unlocks.** There are no recruits or classes. Every item, upgrade, song, instrument and trade has its timing in `stages.md` and `coverage.md`.
- [x] **Coverage.** `../coverage.json` has 198 tracked collectibles and 1 excluded. There are no achievements, and no in-game completion percentage (CV-001).
  - Groups: Seashells 50, Pieces of Heart 32, Heart Containers 9 (8 bosses plus Dampé, DA-001), Chamber Stones 14, Chamber Dungeon challenges 24, figures 10, trades 15, equipment and upgrades 26, instruments 8, songs 3, Golden Leaves 5, story 2.
  - Excluded: the amiibo-only chambers, which need hardware the guide can't assume.
  - All 50 shells and 32 pieces map one-to-one across S001, S002 and D01.
- [x] **Missables** (`missables.md` MI-001 to MI-032). No collectible is permanently missable. The real risks are:
  - shop theft;
  - the Shovel trade with the Goriya;
  - the Mad Batter upgrade choice (single source);
  - the no-Game-Over ending, which is route-shaping and fits the zero-loss policy if an unsaved death isn't counted (R01 Q1);
  - the point of no return at the Egg (keep a save from before the Egg; post-credits behaviour is asked in R01 Q9).
- [x] **Rates** (`rates.md`).
  - Fixed spending is 10,640 rupees (RT-001). 8,960 of it is seven shop Chamber Stones at 1,280 each, a single-source price, in to-confirm.
  - Fixed income is about 6,850, leaving a shortfall of about 5,400, mostly after Turtle Rock.
  - The shortfall is covered by Dampé's Level 4 challenges (3,600, one-time) and Ol' Baron fishing (D02 payouts).
  - Trendy Game, Rapids, fishing prizes, the shell sweep and the Chamber Dungeon have budgets labelled as budgets.
- [x] **Post-game** (`endgame.md`): strongest state is 20 hearts, the L2 sword, the Mirror Shield, the Lv2 Bracelet, max capacities, a tunic, Secret Medicine and bottled fairies.
  - The 10th figure and the "all figures" Chamber Stone need the final boss beaten (DA-002), so a post-credits continuation is needed. Where the file resumes is asked in R01 Q9.
- [x] **Mods.** None (owner chose vanilla visuals).
- [x] **Exploit policy.** Every grind is an intended system: shops, minigames, Dampé, fishing (rates.md closing note). Shop stealing is avoided by route choice, not as an exploit.
  - MI-031, a reported raccoon crash with pause timing, is a bug, and the route avoids it.
  - No genuinely unclear case needs the owner.
- [x] **Device** (`device-compat.md` DC-001 to DC-083).
  - The latest update is 1.1.0 (3 June 2025, visuals and HDR only). It has the same game code as 1.0.1, which fixed a Marin soft-lock. Pin 1.1.0.
  - Recommended runtime: **LAS Recomp v0.6.4** (native port, Deck report of a steady 60 fps, the game's own atomic saves, no save states or rewind found).
  - Fallback: **Eden v0.2.1** Steam Deck build (no save-state hotkeys, but it needs keys and firmware too, and no Deck report for this game).
  - `00-setup` plan:
    - pinned AppImage, Steam shortcut with `APPIMAGE_EXTRACT_AND_RUN=1`, update check off;
    - leave the Cheats, Save Editor, Warp, Walk speed, Damage taken and One-hit KO options at their defaults;
    - reset is pause → System → Load, with LAS Reset Game as the fallback;
    - clean exit is an in-game save, then LAS Quit;
    - check that R4 is unbound;
    - the R4 guide-toggle step.
  - On-device checks are listed in DC section 5.
  - **Owner decisions 1, 3 and 4.**
- [x] **Relay requests.** R01 answered 2026-12-22 and folded in (to-confirm.md); originally: It covers saving and Game Over, Hero Mode healing, Secret Medicine and Chamber Stone prices, Rapids tiers, figure stands, fishing prizes, tunics and post-credits. It settles the 8 items in `to-confirm.md` and stages C-01, G-02 to G-04. If it isn't run, those stay `verify` items to confirm while playing. None of them blocks the route order.
- [x] **Source registry** updated (`docs/research/source-registry.md`).

## Owner decisions

1. **Runtime.** LAS Recomp v0.6.4 (recommended) or Eden v0.2.1. Either way you need your own dump of the game (update 1.1.0 merged) to play on the Deck. LAS Recomp needs only the extracted `exefs`/`romfs`; Eden also needs keys and firmware.
2. **Game data.** May the guide use D02 (public `la-re-notes` datasheet dump; private, never committed)? It's comparable to the disassembly used for A Link to the Past. Separately: since you'll have a dump for the runtime, may the agent read its datasheets? That would confirm D02 against your exact build. It's optional.
3. **Difficulty.** Hero Mode is the game's hardest setting. LAS Recomp also offers its own Damage taken multiplier (up to 8x) and One-hit KO. The recommendation is Hero Mode only, with those left at Default, since they aren't part of the game.
4. **Relay R01.** Run it now (prompt `research/relay/R01-saving-hero-mode-prizes.prompt.md`), or accept the 8 items as to-confirm-while-playing.

## Owner decision (2026-12-22)

Research gate approved as recommended:
1. Runtime: **LAS Recomp v0.6.4** (Eden v0.2.1 stays the documented fallback only).
2. D02 (public `la-re-notes` datasheets) may be used; kept private, never committed. The owner's own dump was not offered for reading.
3. Difficulty: **Hero Mode only**; LAS Recomp's Damage taken and One-hit KO stay at Default.
4. Relay R01 was run (response attached 2026-12-22) and folded in: five to-confirm items resolved, four narrowed and left open (to-confirm.md).
