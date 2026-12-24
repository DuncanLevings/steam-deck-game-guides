# Research gate — The Legend of Zelda: Ocarina of Time 3D (3DS, USA; normal-quest main-path clear, then 100% in Master Quest; Ocarina ReFramed toggle)

Stage 2, 2026-12-24. **Approved by the owner 2026-12-24** (decisions recorded at the end). Each line is ticked, or open with its reason.

- [x] **Source manifest.** `source-manifest.md` lists S001–S004, S050–S057, S100–S121, S200, S220–S228 and D01–D05, with capture status, reviewed sections, missing material and blocked URLs.
  - Normal quest: S001 (IGN OoT3D wiki, 3DS) and S002 (Thonky, N64 with 3DS notes) are independent. S002 was read in full. S001's dungeon pages were read against `stages.md` in a second pass (ST-256 to ST-271, G-01 resolved for chests).
  - Master Quest: S050 (Wikibooks, the same text as StrategyWiki S055, so one voice) and S051 (Zelda Central) are independent, with S052 (Zelda Collection) as tie-breaker, checked by section.
  - Neither Master Quest walkthrough is 3DS-native: both are GameCube text, so `stages-mq.md` gives GameCube directions and the 3DS route must swap left and right (DF-003). A 3DS Master Quest FAQ (S056, GameFAQs) is an optional owner paste.
- [x] **Game data** (`data.md`). The owner's decrypted USA cartridge image (Rev 0, DATA-002, DATA-009) was extracted with the agent's own tools.
  - Master Quest uses parallel `_dd` scene files for its 12 dungeons. Every other scene is shared (DATA-003).
  - Gold Skulltulas: 100 per quest, matching D01 (the OoT3D Randomizer's vanilla table) exactly (DATA-004).
  - Chests: 158 normal and 148 Master Quest. 278 of 300 D01 entries match, 17 aren't comparable and 5 disagree, where the data wins (DATA-005).
  - Pieces of Heart: 36 (DATA-006). Shop prices: 28 of 31 match (DATA-007). The game's message file confirmed magic costs, Double Defense, jump-attack damage and the buyer's prices (S220).
  - Not decoded (DATA-008): the double-damage code, Boss Challenge data, grotto mapping, NPC rewards and scrub prices.
  - **Build match:** the data is Rev 0. If the owner plays Rev 1 (gate decision 1), the tables stay provisional until rerun on Rev 1. The decomp says both revisions share the same `code.bin` (MOD-012), but RomFS differences are unchecked.
- [x] **Stages.** `stages.md` (ST-001 to ST-284) covers the normal quest area by area, with main-path and optional marks and chest tables from the data. `stages-mq.md` (MQ-001 to MQ-279) covers all 12 Master Quest dungeons with chest tables (125 rows) and small-key totals that match the data in every dungeon.
  - Normal-quest conflicts C-01 to C-14: C-01 to C-03 (night-only skulltulas) are settled by the data (CV-011). The others are listed with sources.
  - Master Quest conflicts MC-01 to MC-19: MC-04, MC-07 and MC-08 are resolved by the data, and MC-03, MC-10 and MC-15 are narrowed. MC-01 (heart drops) is still open, see Difficulty.
  - Gaps: G-02 to G-06 and MG-01 to MG-07, open where listed. The game has no enemy levels.
- [x] **Systems.** `systems.md` (SY-001 to SY-151) covers 16 systems from controls to Boss Challenge, each with its unlock, caps and efficient use, plus a coverage sweep. Open questions: the 3DS damage and magic numbers (not decoded), and where the clock is frozen.
- [x] **Unlocks.** There are no recruits or classes. Every item, upgrade, song, stone, medallion and trade has its timing in `stages.md` and `coverage.md`.
- [x] **Coverage.** `../coverage.json` has 261 tracked collectibles and 7 exclusions, all for the Master Quest file (CV-001 to CV-060).
  - Groups: Gold Skulltulas 100 (56 overworld and 44 Master Quest dungeon), Pieces of Heart 36, Heart Containers 8, stones and medallions 9, songs 12, Great Fairy gifts 6, inventory 16, equipment 10, upgrades 18, Quest Status items 2, bottles 4, child and adult trades 18, Big Poes 10, Boss Challenge 9, story milestones 3.
  - Excluded: Sheikah Stones (none in Master Quest), the normal-quest file's collectibles (nothing carries over, MI-001) and the others listed in `coverage.md`.
  - No achievements exist on 3DS. Whether any screen shows a token count is Q-01 (relay R01).
- [x] **Missables** (`missables.md` MI-001 to MI-054). No tracked collectible is permanently missable on either file. The real risks are:
  - not watching the whole ending of the normal quest, which keeps Master Quest locked (MI-002);
  - Master Quest ordering that forces return visits, for example the Water Temple token that needs Fire Arrows after Morpha;
  - the Shadow Temple brown-block stranding;
  - the end sequence: the N64 code reloads any late save at the Ganon's Tower entrance, and nothing saves after the credits (MI-030, MI-031). This is N64 code, so it's a lead to confirm on 3DS during the normal-quest clear, and it's in relay R01.
- [x] **Rates** (`rates.md` RT-001 to RT-027). Two money farms have sourced rates: Castle Town pots at about 30 rupees a minute, and the adult Lost Woods Skull Kid at 200 per visit. Every other grind (fishing, Big Poes, the token sweep, minigames, the Biggoron wait) has a labelled budget. A full Master Quest file costs about 1,500 rupees, including retries (budget).
- [x] **Post-game** (`endgame.md` EG-001 to EG-033). The strongest state is:
  - 20 hearts, Double Defense, Biggoron's Sword and double magic;
  - every shield, tunic, boot, spell, arrow and song;
  - max capacities and 100 tokens.
  Double Defense is only reachable inside Ganon's Castle (Golden Gauntlets from the Spirit trial), so it's fetched before the tower. Boss Challenge and the Gauntlet are in coverage. Their unlock rule is conflict C-11 (relay R01).
- [x] **Mods** (`mods.md` MOD-001 to MOD-073). Ocarina ReFramed 2.5.1 (single-screen) changes are taken from its own README, releases and source (S100 to S105).
  - **The 2.5.1 patch targets USA Rev 1 only.** The owner's cartridge image is Rev 0 (CRC32 `2ac8aa30`, MOD-010), so the ROM patch won't apply (MOD-011).
  - The mod-folder install should still work on Rev 0, because the executables match (MOD-012, strong inference). The owner's legit CIA is probably Rev 1 but encrypted (MOD-013). **Gate decision 1.**
  - What still needs touch is listed in mods.md. The project claims Master Quest support, but no release note shows a Master Quest test (MOD-050).
  - Keep ReFramed's movement, roll and jump options at their defaults.
- [x] **Exploit policy.** Every routed grind is an intended system: shops, minigames, the Skull Kid's repeat rupee, the token payout, selling bottled goods. A Gerudo's Fortress heart piece that the data places but that is probably unreachable is a lead only (Q-03), not routed.
  - **Bug refill loop** (RT-006): releasing one bottled bug lets you catch several. The agent recommends classing it as intended, since bugs come in groups by design, so it would be fair game. It saves little either way. **Gate decision 3.**
- [x] **Device** (`device-compat.md` DC-001 to DC-074, all `verified: false`).
  - Recommended runtime: **Azahar 2127.1.1** AppImage, pinned (SHA-256 in DC-003). The libretro core is not recommended (RetroArch state and rewind hotkeys).
  - It runs the decrypted `.3ds`. The encrypted CIA won't run.
  - Layouts: vanilla is Large Screen proportion 2 (top 914×549, lower 366×274, with lower-screen readability to check). ReFramed is Single Screen, top only (1280×768). Swap on L4, R4 cleared, both saved per game.
  - Save lockdown: unbind the Select+R1 and Select+L1 save and load states from EmuDeck's template, plus Azahar's state hotkeys (DC-061, DC-063).
  - Reset: OoT3D has no soft-reset combo (manual, S120), so use Azahar's Restart on an L5 long press. **A+B+X+Y at boot erases all saves:** `00-setup` warns about it.
  - Switching: pause in background on, plus the R4 step. No Deck reports on freeze and resume. Open Azahar issue 2664 is a Steam Deck launch crash.
  - The owner's on-device check list is in DC section "On-device checks".
- [x] **Relay requests.** R01 (`relay/R01-oot3d-master-quest-rules.prompt.md`) asks about Master Quest healing, the unlock, Boss Challenge and the Gauntlet, end-of-game saves, the token counter and 3DS changes, from the blocked Zelda Wiki and Zelda Dungeon pages. ChatGPT is rate-limited, so R01 is replaced by four owner pastes (`relay/requests.md`, tasks 2–5); Q5 (late-save reload point) stays a to-confirm item. Anything not pasted stays an item to confirm while playing. None blocks the route order. **Gate decision 2.**
- [x] **Source registry** updated (`docs/research/source-registry.md`, Zelda section).

## Owner decisions

1. **Which copy to play.**
   - **Recommended:** play the decrypted Rev 0 cartridge image you already have, with ReFramed installed as a mod folder. It should work, because the executables match. If ReFramed misbehaves on it, fall back to option b.
   - **Option b:** make a decrypted copy of your `.cia` with GodMode9 now (probably Rev 1, the version ReFramed officially targets). The agent would then rerun the data tools on it.
   - Either way, the runtime is Azahar 2127.1.1.
2. **R01 pastes.** Paste the Zelda Wiki and Zelda Dungeon pages into the four files listed in `relay/requests.md` (tasks 2–5; task 4 is optional), or accept their questions as items to confirm while playing.
3. **Bug refill loop.** Treat it as intended and fair game (recommended), or leave it out.
4. **Optional paste.** Paste the GameFAQs Master Quest FAQ into `research/source-notes/raw/S056-gamefaqs-oot3d-mq-75450-p01.md` for a 3DS-native Master Quest cross-check, or skip it.

## Owner decision (2026-12-24)

Owner: "Pastes done, approve".

1. **Play copy:** as recommended, the decrypted Rev 0 cartridge image with Ocarina ReFramed installed as a mod folder, on Azahar 2127.1.1. If ReFramed misbehaves on Rev 0, fall back to a decrypted Rev 1 copy of the CIA. Q-08 stays open until then.
2. **R01:** answered by owner pastes S053 (two Zelda Wiki pages), S057 and S058. Folded in as endgame.md EG-034..038 (C-11 and Q-05 settled), difficulty.md DF-032..034 (MC-01 still open), rates.md RT-029. Q-01 (token counter) and Q5 (late-save reload, MI-030/031) stay to-confirm items.
3. **Bug refill loop:** intended, fair game (rates.md RT-028).
4. **S056 GameFAQs:** pasted; the cross-check against stages-mq.md is recorded there (MQ-280 onward).
